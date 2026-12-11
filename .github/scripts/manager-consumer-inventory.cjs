/* Read-only pinned repository consumer inventory. No application imports are executed. */
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const root = path.resolve(process.argv[2]);
const pin = process.argv[3];
const output = path.resolve(process.argv[4]);
const ts = require(path.join(root, 'node_modules/typescript'));
const git = (args, opts = {}) => cp.execFileSync('git', args, { cwd: root, maxBuffer: 256 * 1024 * 1024, ...opts });
const actual = git(['rev-parse', 'HEAD']).toString().trim();
if (actual !== pin) throw Error('checkout pin mismatch');
const tree = git(['rev-parse', 'HEAD^{tree}']).toString().trim();
const entries = git(['ls-tree', '-r', '-z', pin]).toString().split('\0').filter(Boolean).map(line => {
  const i = line.indexOf('\t');
  const [mode, type, sha] = line.slice(0, i).split(' ');
  return { mode, type, sha, file: line.slice(i + 1) };
});
const blobs = entries.filter(e => e.type === 'blob');
const tracked = new Set(blobs.map(e => e.file));
const sourcePattern = /\.[cm]?[jt]sx?$/i;
const prefix = 'src/app/frontend_manager/';
const targets = blobs.filter(e => e.file.startsWith(prefix) &&
  ((/^(manager_components|manager_lib)\//.test(e.file.slice(prefix.length)) && sourcePattern.test(e.file)) ||
   e.file.endsWith('.url_config.ts')));
const sources = blobs.filter(e => sourcePattern.test(e.file));
if (blobs.length !== 2794 || sources.length !== 2147 || targets.length !== 45 ||
    targets.filter(e => e.file.endsWith('.url_config.ts')).length !== 28 ||
    tree !== '7cb46bcdb4a6451d9b74c12559ee9d7b7f86d762') throw Error('inventory pin/count mismatch');
const buf = git(['cat-file', '--batch'], { input: blobs.map(e => e.sha).join('\n') + '\n' });
let offset = 0;
const contents = new Map();
for (const e of blobs) {
  const nl = buf.indexOf(10, offset);
  const [sha, type, sizeStr] = buf.subarray(offset, nl).toString().split(' ');
  const size = Number(sizeStr);
  if (sha !== e.sha || type !== 'blob' || !Number.isSafeInteger(size)) throw Error('blob response mismatch ' + e.file);
  const data = buf.subarray(nl + 1, nl + 1 + size);
  const hash = crypto.createHash('sha1').update('blob ' + size + '\0').update(data).digest('hex');
  if (data.length !== size || hash !== sha || buf[nl + 1 + size] !== 10) throw Error('blob verification failed ' + e.file);
  offset = nl + 2 + size;
  if (sourcePattern.test(e.file) || !data.includes(0)) contents.set(e.file, data.toString('utf8'));
}
if (offset !== buf.length) throw Error('unexpected trailing blob data');
const cfg = ts.readConfigFile(path.join(root, 'tsconfig.json'), ts.sys.readFile);
if (cfg.error) throw Error('cannot read tsconfig');
const opts = ts.parseJsonConfigFileContent(cfg.config, ts.sys, root).options;
const host = ts.sys;
const edges = [], unresolved = [], computed = [], parseIssues = [];
const seen = new Set();
const relative = p => path.relative(root, p).split(path.sep).join('/');
function resolve(file, spec) {
  const result = ts.resolveModuleName(spec, path.join(root, file), opts, host).resolvedModule;
  if (result && tracked.has(relative(result.resolvedFileName))) return relative(result.resolvedFileName);
  if (result && !spec.startsWith('.') && !spec.startsWith('@/')) return null;
  const base = spec.startsWith('@/') ? 'src/' + spec.slice(2) :
    spec.startsWith('.') ? path.posix.normalize(path.posix.join(path.posix.dirname(file), spec)) : null;
  if (base) {
    for (const ext of ['', '.ts', '.tsx', '.js', '.jsx', '.mts', '.cts', '.mjs', '.cjs', '.json', '/index.ts', '/index.tsx', '/index.js', '/index.jsx']) {
      if (tracked.has(base + ext)) return base + ext;
    }
  }
  return null;
}
function add(file, sf, node, kind, spec) {
  const line = sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;
  const target = resolve(file, spec);
  const key = JSON.stringify([file, line, kind, spec]);
  if (seen.has(key)) return;
  seen.add(key);
  if (target) edges.push({ file, line, kind, target });
  else if (spec.startsWith('.') || spec.startsWith('@/') || targets.some(t => spec.includes(path.posix.basename(t.file).replace(/\.[^.]+$/, ''))))
    unresolved.push({ file, line, kind, spec });
}
function literal(node) { return node && (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)); }
for (const e of sources) {
  const file = e.file, source = contents.get(file);
  if (source === undefined) throw Error('source not read ' + file);
  const sf = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
  for (const d of sf.parseDiagnostics || []) parseIssues.push({ file, code: d.code, line: sf.getLineAndCharacterOfPosition(d.start || 0).line + 1 });
  function ref(node, arg, kind) {
    if (literal(arg)) add(file, sf, arg, kind, arg.text);
    else computed.push({ file, line: sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1, kind });
  }
  function walk(n) {
    if ((ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) && n.moduleSpecifier) ref(n, n.moduleSpecifier, ts.isExportDeclaration(n) ? 'reexport' : 'import');
    else if (ts.isExternalModuleReference(n) && n.expression) ref(n, n.expression, 'import-equals');
    else if (ts.isImportTypeNode(n) && ts.isLiteralTypeNode(n.argument)) ref(n, n.argument.literal, 'import-type');
    else if (ts.isCallExpression(n)) {
      const callee = n.expression.getText(sf);
      if (n.expression.kind === ts.SyntaxKind.ImportKeyword || /^(?:require|require\.resolve|(?:vi|jest)\.(?:mock|doMock|unmock|doUnmock|importActual|importMock|requireActual|requireMock)|import\.meta\.glob|require\.context)$/.test(callee)) ref(n, n.arguments[0], callee);
    } else if (ts.isNewExpression(n) && n.expression.getText(sf) === 'URL' && n.arguments?.[1]?.getText(sf) === 'import.meta.url') ref(n, n.arguments[0], 'new-URL');
    ts.forEachChild(n, walk);
  }
  walk(sf);
  for (const r of sf.referencedFiles || []) {
    const spec = r.fileName.startsWith('.') ? r.fileName : './' + r.fileName;
    const target = resolve(file, spec);
    const line = sf.getLineAndCharacterOfPosition(r.pos).line + 1;
    if (target) edges.push({ file, line, kind: 'triple-slash', target });
    else unresolved.push({ file, line, kind: 'triple-slash', spec });
  }
}
const incoming = new Map();
for (const e of edges) {
  if (!incoming.has(e.target)) incoming.set(e.target, []);
  incoming.get(e.target).push(e);
}
function transitive(target) {
  const visited = new Set([target]), queue = [target];
  for (let i = 0; i < queue.length; i++) {
    for (const e of incoming.get(queue[i]) || []) if (!visited.has(e.file)) { visited.add(e.file); queue.push(e.file); }
  }
  return queue.slice(1).sort();
}
const rows = targets.map(t => {
  const direct = incoming.get(t.file) || [];
  const stem = path.posix.basename(t.file).replace(/\.[^.]+$/, '');
  const mentioned = [...contents].filter(([f, c]) => f !== t.file && c.includes(stem)).map(([f]) => f);
  const directFiles = new Set(direct.map(e => e.file));
  const rawOnlySource = mentioned.filter(f => sourcePattern.test(f) && !directFiles.has(f));
  const rawOnlyOther = mentioned.filter(f => !sourcePattern.test(f) && !directFiles.has(f));
  return { target: t.file, sha: t.sha, direct, transitive: transitive(t.file), outgoing: edges.filter(e => e.file === t.file), rawOnlySource, rawOnlyOther };
});
const result = { pin, tree, typescript: ts.version, files: blobs.length, verifiedBlobs: blobs.length,
  sourceCount: sources.length, sourceInventory: sources, textBlobs: contents.size, nonTextBlobs: blobs.length - contents.size,
  targets: rows, edges, unresolved, computed, parseIssues,
  limitation: 'Static module graph only; computed references, non-source loaders, runtime injection and semantic aggregate member use require review.' };
fs.writeFileSync(output, JSON.stringify(result, null, 2));
console.log('INVENTORY_SUMMARY ' + JSON.stringify({ pin, tree, typescript: ts.version, files: blobs.length, sources: sources.length, targets: rows.length, verifiedBlobs: blobs.length, textBlobs: contents.size, nonTextBlobs: blobs.length - contents.size, edges: edges.length, unresolved: unresolved.length, computed: computed.length, parseIssues: parseIssues.length }));
for (const r of rows) console.log('TARGET ' + JSON.stringify({ target: r.target, sha: r.sha, direct: r.direct.map(e => [e.file,e.line,e.kind]), transitiveCount: r.transitive.length, rawOnlySource: r.rawOnlySource, rawOnlyOtherCount: r.rawOnlyOther.length }));
for (const u of unresolved.filter(e => e.file.startsWith(prefix) || e.spec.includes('frontend_manager'))) console.log('MANAGER_UNRESOLVED ' + JSON.stringify(u));
for (const e of computed) console.log('COMPUTED ' + JSON.stringify(e));
for (const e of parseIssues) console.log('PARSE_ISSUE ' + JSON.stringify(e));
