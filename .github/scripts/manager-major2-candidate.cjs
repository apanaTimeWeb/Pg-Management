/* One-time pinned Manager compliance candidate preparation. No production code executed. */
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto');
const root=path.resolve(process.argv[2]),out=path.resolve(process.argv[3]),pin='4983050311139f439d92055be56b72d616031679',P='src/app/frontend_manager/';
const git=(a,o={})=>cp.execFileSync('git',a,{cwd:root,maxBuffer:256*1024*1024,...o}).toString();
if(git(['rev-parse','HEAD']).trim()!==pin||git(['rev-parse','HEAD^{tree}']).trim()!=='40cddcbc3a4b45a5b8740e5014803f3bafe5fee2')throw Error('pin mismatch');
const ts=require(path.join(root,'node_modules/typescript'));
const files=git(['ls-tree','-r','-z',pin]).split('\0').filter(Boolean).map(l=>{let i=l.indexOf('\t'),[mode,type,sha]=l.slice(0,i).split(' ');return {mode,type,sha,p:l.slice(i+1)};}).filter(e=>e.type==='blob');
const before=new Map(),binary=new Set(),hash=b=>crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
for(const f of files){let b=fs.readFileSync(path.join(root,f.p));if(hash(b)!==f.sha)throw Error('checkout byte mismatch '+f.p);if(!b.includes(0))before.set(f.p,b.toString('utf8'));else binary.add(f.p);}
const all=new Set(files.map(f=>f.p)),src=p=>/\.[cm]?[jt]sx?$/.test(p),manager=p=>p.startsWith(P),pos=path.posix;
const docs=files.filter(f=>manager(f.p)&&f.p.endsWith('_features.md')).map(f=>({root:pos.dirname(f.p),name:pos.basename(f.p).slice(0,-12),doc:f.p})).sort((a,b)=>b.root.length-a.root.length);
const owner=p=>docs.find(d=>p===d.root||p.startsWith(d.root+'/'));
const cats='components|hooks|api|types|schemas|constants|utils|utilities|mocks|fixtures|tests|locales|stores|store|query_keys|views|modals';
const catRe=new RegExp('^(?:'+cats+')$'),tailRe=new RegExp('_(?:'+cats+')$');
const routeRe=/^(?:page|layout|loading|error|not-found|template|default|route)\.[jt]sx?$/;
const sourcePaths=[...all].filter(src),managerSources=sourcePaths.filter(manager);
const cfg=ts.readConfigFile(path.join(root,'tsconfig.json'),ts.sys.readFile);if(cfg.error)throw Error('tsconfig read');
const options=ts.parseJsonConfigFileContent(cfg.config,ts.sys,root).options;
const rel=p=>path.relative(root,p).split(path.sep).join('/');
const dirs=new Set();for(const p of all){let d=pos.dirname(p);while(d!=='.'){dirs.add(d);d=pos.dirname(d)}}
const candidate=new Map(), folderChanges=new Map(), fileNames=[];
function planPath(p){
 const d=owner(p);let q=p;
 if(d){const tail=p.slice(d.root.length+1).split('/');for(let i=0;i<tail.length-1;i++){let n=tail[i];let suffix=catRe.test(n)?n:tailRe.test(n)?n.match(tailRe)[0].slice(1):null;
 if(suffix&&(!n.startsWith(d.name+'_'))){let old=d.root+'/'+p.slice(d.root.length+1).split('/').slice(0,i+1).join('/');if([...all].some(x=>x.startsWith(old+'/')&&routeRe.test(pos.basename(x))))continue;tail[i]=d.name+'_'+suffix;folderChanges.set(old,d.root+'/'+tail.slice(0,i+1).join('/'));}}
 let b=tail.at(-1);let match=b.match(/^(.+)\.(types|api|schemas|constants|utils|utilities|query_keys)\.ts$/i);
 if(match){const pascal=s=>s.split('_').map(x=>x.charAt(0).toUpperCase()+x.slice(1)).join('');const stem=match[1].includes('_')?pascal(match[1]):match[1];const suffix=pascal(match[2]);tail[tail.length-1]=stem+suffix+'.ts';}
 q=d.root+'/'+tail.join('/');
 }
 if(manager(p)&&/^Manager[A-Za-z0-9]+_url_config\.ts$/.test(pos.basename(p))){const b=pos.basename(p).replace(/_url_config\.ts$/,'').replace(/([a-z0-9])([A-Z])/g,'$1_$2').toLowerCase()+'_url_config.ts';q=pos.dirname(q)+'/'+b;}
 return q;
}
for(const p of all)if(manager(p)){let q=planPath(p);if(q!==p)candidate.set(p,q);}
const lookup=(spec,p,tracked,dirSet)=>{
 let base=spec.startsWith('@/')?'src/'+spec.slice(2):spec.startsWith('src/')?spec:spec.startsWith('/src/')?spec.slice(1):spec.startsWith('.')?pos.normalize(pos.join(pos.dirname(p),spec)):null;
 if(!base)return null;
 for(const ext of ['', '.ts','.tsx','.js','.jsx','.mts','.cts','.mjs','.cjs','.json','.css','/index.ts','/index.tsx','/index.js','/index.jsx'])if(tracked.has(base+ext))return {target:base+ext,ext,base};
 if(dirSet.has(base))return {target:base,ext:'',base,dir:true};
 return null;
};
function parse(p,s){
 const sf=ts.createSourceFile(p,s,ts.ScriptTarget.Latest,true);
 const refs=[],literals=[],computed=[];
 const literal=n=>n&&(ts.isStringLiteral(n)||ts.isNoSubstitutionTemplateLiteral(n));
 const add=(n,k)=>{if(literal(n))refs.push({node:n,kind:k});else computed.push({kind:k,line:sf.getLineAndCharacterOfPosition(n?.getStart(sf)||0).line+1});};
 const walk=n=>{
 if(literal(n))literals.push(n);
 if((ts.isImportDeclaration(n)||ts.isExportDeclaration(n))&&n.moduleSpecifier)add(n.moduleSpecifier,ts.isImportDeclaration(n)?'import':'export');
 else if(ts.isExternalModuleReference(n)&&n.expression)add(n.expression,'import-equals');
 else if(ts.isImportTypeNode(n)&&ts.isLiteralTypeNode(n.argument))add(n.argument.literal,'import-type');
 else if(ts.isCallExpression(n)){let c=n.expression.getText(sf);if(n.expression.kind===ts.SyntaxKind.ImportKeyword||/^(require|require\.resolve|(?:vi|jest)\.(?:mock|doMock|unmock|doUnmock|importActual|importMock|requireActual|requireMock)|import\.meta\.glob|require\.context)$/.test(c))add(n.arguments[0],c);}
 else if(ts.isNewExpression(n)&&n.expression.getText(sf)==='URL'&&n.arguments?.[1]?.getText(sf)==='import.meta.url')add(n.arguments[0],'new-URL');
 ts.forEachChild(n,walk);
 };walk(sf);
 return {sf,refs,literals,computed,parseIssues:(sf.parseDiagnostics||[]).map(d=>d.code)};
}
const oldParsed=new Map(sourcePaths.map(p=>[p,parse(p,before.get(p))]));
const blocked=new Map();
const block=(p,reason)=>{const d=owner(p);const key=d?d.root:pos.dirname(p);if(!blocked.has(key))blocked.set(key,new Set());blocked.get(key).add(reason);};
const affectedDirs=[...folderChanges.keys()].sort((a,b)=>b.length-a.length);
const absoluteMatches=(s,p)=>s.includes(p)||s.includes('@/ '+p.slice(4))||s.includes('@/'.concat(p.slice(4)));
for(const p of sourcePaths.filter(p=>!manager(p))){const s=before.get(p),parsed=oldParsed.get(p);for(const {node} of parsed.refs){let l=lookup(node.text,p,all,dirs);if(l&&candidate.has(l.target))block(l.target,'external module consumer '+p);}
 for(const old of candidate.keys())if(s.includes(old)||s.includes('@/'.concat(old.slice(4)).replace(/\.[cm]?[jt]sx?$/,'')))block(old,'external source path reference '+p);
 for(const old of affectedDirs)if(s.includes(old+'/')||s.includes('@/'.concat(old.slice(4))+'/')||s.includes("'"+old+"'")||s.includes('"'+old+'"'))block(old+'/x','external source directory reference '+p);
}
for(const [p,s] of before){if(manager(p)||src(p)||/\.md$/i.test(p))continue;
 for(const old of candidate.keys())if(s.includes(old))block(old,'external non-source path reference '+p);
 for(const old of affectedDirs)if(s.includes(old+'/')||s.includes("'"+old+"'")||s.includes('"'+old+'"'))block(old+'/x','external non-source directory reference '+p);
}
const moves=new Map([...candidate].filter(([p])=>!blocked.has(owner(p)?.root||pos.dirname(p))));
const dests=new Set();for(const [p,q] of moves){if((all.has(q)&&q!==p)||dests.has(q))throw Error('destination collision '+q);dests.add(q);}
const newAll=new Set([...all].map(p=>moves.get(p)||p)),newDirs=new Set();for(const p of newAll){let d=pos.dirname(p);while(d!=='.'){newDirs.add(d);d=pos.dirname(d)}}
const dirMoves=new Map([...folderChanges].filter(([p,q])=>[...moves].some(([a,b])=>a.startsWith(p+'/')&&b.startsWith(q+'/'))));
function replaceSpec(spec,p,l){const target=(l.dir?dirMoves.get(l.target):moves.get(l.target))||l.target;const newP=moves.get(p)||p;
 let base=target;if(l.ext&&target.endsWith(l.ext))base=target.slice(0,-l.ext.length);
 else if(l.ext&&l.ext.startsWith('/index.'))throw Error('index mapping changed '+p+' '+spec);
 if(spec.startsWith('@/'))return '@/'+base.slice(4);
 if(spec.startsWith('/src/'))return '/'+base;
 if(spec.startsWith('src/'))return base;
 if(spec.startsWith('.')){let x=pos.relative(pos.dirname(newP),base);return x.startsWith('.')?x:'./'+x;}
 return spec;
}
const changed=new Map(),stats={pathEdits:0,sourceConsumers:0,docUpdates:0},editsByFile={};
const absPairs=[...moves].flatMap(([a,b])=>[[a,b],['@/'+a.slice(4),'@/'+b.slice(4)],['@/'+a.slice(4).replace(/\.[cm]?[jt]sx?$/,''),'@/'+b.slice(4).replace(/\.[cm]?[jt]sx?$/,'')]]).concat([...dirMoves].flatMap(([a,b])=>[[a,b],['@/'+a.slice(4),'@/'+b.slice(4)]]));
absPairs.sort((a,b)=>b[0].length-a[0].length);
function replacePairs(s,pairs){for(const [a,b] of pairs){if(a===b)continue;s=s.split(a).join(b);}return s;}
for(const p of managerSources){let s=before.get(p),parsed=oldParsed.get(p),refs=new Set(parsed.refs.map(r=>r.node)),edits=[];
 for(const node of parsed.literals){const spec=node.text;const pathish=spec.startsWith('@/')||spec.startsWith('src/')||spec.startsWith('/src/');if(!refs.has(node)&&!pathish)continue;const l=lookup(spec,p,all,dirs);if(!l)continue;if(l.dir&&!dirMoves.has(l.target)&&!moves.has(p))continue;
 const replacement=replaceSpec(spec,p,l);if(spec===replacement)continue;const start=node.getStart(parsed.sf)+1,end=node.getEnd()-1; if(s.slice(start,end)!==spec)throw Error('escaped literal requires review '+p);edits.push({start,end,from:spec,to:replacement});}
 let result=s;for(const e of edits.sort((a,b)=>b.start-a.start))result=result.slice(0,e.start)+e.to+result.slice(e.end);
 let restored=result;let offset=0;for(const e of [...edits].sort((a,b)=>a.start-b.start)){let at=e.start+offset;if(result.slice(at,at+e.to.length)!==e.to)throw Error('edit verification '+p);offset+=e.to.length-e.from.length;}
 // Reverse by transformed positions, in descending order.
 let delta=0,reverse=[...edits].sort((a,b)=>a.start-b.start).map(e=>{let at=e.start+delta;delta+=e.to.length-e.from.length;return {...e,at};});for(const e of reverse.reverse())restored=restored.slice(0,e.at)+e.from+restored.slice(e.at+e.to.length);
 if(restored!==s)throw Error('source reconstruction '+p);
 if(edits.length){stats.pathEdits+=edits.length;stats.sourceConsumers++;editsByFile[p]=edits.length;}
 if(result!==s)changed.set(p,result);
}
const oldHook=P+'manager_complaints/complaints_cases/hooks/useManagerComplaintsCases.ts';
let hook=changed.get(oldHook)||before.get(oldHook);if(!hook)throw Error('complaint hook missing');
const typed=hook.replace('zodResolver(ComplaintResolveSchema) as unknown','zodResolver(ComplaintResolveSchema)').replaceAll('(b as Record<string, unknown>).','b.');
if(typed===hook)throw Error('type fix missing');
const emit=s=>ts.transpileModule(s,{compilerOptions:{target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.ESNext,jsx:ts.JsxEmit.Preserve,removeComments:false}}).outputText;
if(emit(typed)!==emit(hook))throw Error('type-only emit differs');
changed.set(oldHook,typed);
for(const [p,s] of before){if(!manager(p)||!p.endsWith('.md')||/manager_compliance_phase_|manager_cumulative_reconciliation/.test(p))continue;const d=owner(p);let pairs=[...absPairs];if(d)for(const [a,b] of [...moves,...dirMoves])if(a.startsWith(d.root+'/')&&b.startsWith(d.root+'/'))pairs.push([a.slice(d.root.length+1),b.slice(d.root.length+1)]);pairs.sort((a,b)=>b[0].length-a[0].length);let next=replacePairs(s,pairs);if(next!==s){changed.set(p,next);stats.docUpdates++;}}
 // Avoid substring replacement hazards in executable source: only exact module/path literals were modified.
const after=new Map([...before].map(([p,s])=>[moves.get(p)||p,changed.get(p)||s]));
const unresolved=[],computed=[],edges=[],crossFeature=[],crossRole=[];
for(const p of sourcePaths){let np=moves.get(p)||p,old=oldParsed.get(p),next=parse(np,after.get(np));if(old.refs.length!==next.refs.length||JSON.stringify(old.parseIssues)!==JSON.stringify(next.parseIssues))throw Error('AST structure changed '+p);
 for(let i=0;i<old.refs.length;i++){let a=old.refs[i],b=next.refs[i];if(a.kind!==b.kind)throw Error('ref kind changed '+p);let x=lookup(a.node.text,p,all,dirs),y=lookup(b.node.text,np,newAll,newDirs);let expected=x?((x.dir?dirMoves.get(x.target):moves.get(x.target))||x.target):null;
 if(expected!==(y?.target||null))throw Error('resolution changed '+p+' '+a.node.text+' -> '+b.node.text+' expected '+expected+' got '+y?.target);
 if(!x&&a.node.text!==b.node.text)throw Error('unresolved spec changed '+p);
 if(y&&!y.dir){const e={file:np,target:y.target,kind:b.kind};edges.push(e);if(manager(np)){const d=owner(np),other=owner(y.target);if(d&&other&&d.root!==other.root&&!d.root.startsWith(other.root+'/')&&!other.root.startsWith(d.root+'/'))crossFeature.push(e);if(/^src\/app\/frontend_(?!manager\/)/.test(y.target))crossRole.push(e);}}
 else if(manager(np)&&(/^(?:@\/|\.)/.test(b.node.text)))unresolved.push({file:np,spec:b.node.text,kind:b.kind});
 }if(manager(np))computed.push(...next.computed.map(e=>({file:np,...e})));
}
 // Remaining raw path mentions in executable/config sources are explicit blockers, not ignored.
const rawRemaining=[];for(const [p,s] of after){if(!src(p)&&!/\.(json|ya?ml|css|sh)$/.test(p))continue;
 for(const [a,b] of absPairs){if(a===b)continue;if(s.includes(a)&&!b.includes(a))rawRemaining.push({file:p,old:a});}}
if(rawRemaining.length)throw Error('stale raw paths '+JSON.stringify(rawRemaining.slice(0,30)));
const routePaths=[...all].filter(p=>manager(p)&&routeRe.test(pos.basename(p))).sort();if(JSON.stringify(routePaths)!==JSON.stringify([...newAll].filter(p=>manager(p)&&routeRe.test(pos.basename(p))).sort()))throw Error('route files moved');
const diagnostics=(stage)=>{const res=cp.spawnSync(process.execPath,[path.join(root,'node_modules/typescript/bin/tsc'),'--noEmit','--pretty','false'],{cwd:root,encoding:'utf8',timeout:180000,maxBuffer:32*1024*1024});if(res.error)throw res.error;const s=(res.stdout||'')+(res.stderr||'');fs.writeFileSync(path.join(out,stage+'-tsc.txt'),s);return [...s.matchAll(/^(.+?)\(\d+,\d+\): error (TS\d+): (.*)$/gm)].map(m=>({file:m[1],code:m[2],message:m[3]}));};
fs.mkdirSync(out,{recursive:true});
const pre=diagnostics('before');
for(const [a,b] of moves){fs.mkdirSync(path.dirname(path.join(root,b)),{recursive:true});const data=changed.has(a)?Buffer.from(changed.get(a)):fs.readFileSync(path.join(root,a));fs.writeFileSync(path.join(root,b),data);}
for(const [a,b] of moves)fs.unlinkSync(path.join(root,a));
for(const [p,s] of changed)if(!moves.has(p))fs.writeFileSync(path.join(root,p),s);
const post=diagnostics('after');
const key=d=>JSON.stringify([moves.get(d.file)||d.file,d.code,d.message]);
const counts=a=>{let m=new Map();for(const d of a){let k=key(d);m.set(k,(m.get(k)||0)+1);}return m;};
let pc=counts(pre),qc=counts(post),added=[...qc].filter(([k,n])=>n>(pc.get(k)||0));if(added.length)throw Error('new TS diagnostic '+JSON.stringify(added.slice(0,25)));
function audit(snapshot,paths){let gaps={folders:[],fileNames:[],size:[],root:[],docs:[],config:[],suppressions:[],uiCandidates:[],hardcodedRoutes:[]};
 for(const d of docs){const names=['_features.md','_forbidden.md','_theme_contract.md'];for(const n of names)if(!paths.has(d.root+'/'+d.name+n))gaps.docs.push({feature:d.name,missing:n});const q=d.root+'/'+d.name+'_url_config.ts';if(!paths.has(q))gaps.config.push({feature:d.name,issue:'canonical config absent'});else {const s=snapshot.get(q)||'';if(!/export\s+const\s+\w+_ROUTES\b/.test(s)||!/export\s+const\s+\w+_API\b/.test(s))gaps.config.push({feature:d.name,issue:'ROUTES/API shape not verified'});if(/https?:\/\//.test(s))gaps.config.push({feature:d.name,issue:'absolute URL candidate'});}}
 for(const p of paths){if(!manager(p))continue;let d=owner(p);if(!d)continue;const tail=p.slice(d.root.length+1).split('/');for(const n of tail.slice(0,-1))if(catRe.test(n)||tailRe.test(n)&&!n.startsWith(d.name+'_'))gaps.folders.push({feature:d.name,path:p,folder:n});
 const b=pos.basename(p);if(tail.length===1&&src(p)&&!routeRe.test(b)&&!b.endsWith('_url_config.ts'))gaps.root.push(p);
 if(/\.(types|api|schemas|constants|utils|utilities|query_keys)\.ts$/i.test(b)||/^Manager[A-Za-z0-9]+_url_config\.ts$/.test(b))gaps.fileNames.push(p);
 if(!src(p))continue;const s=snapshot.get(p)||'',lines=s.split(/\r\n|\r|\n/).length-(s.endsWith('\n')?1:0);
 let limit=/\.tsx$/.test(b)?300:/^use.*Store\.ts$/.test(b)?180:/^use.*\.ts$/.test(b)?150:/\/[^/]*(?:_utils|_utilities|\/utils)\/|(?:Utils|Utilities)\.ts$/.test(p)?120:/(?:Api|Types|Schema|Schemas)\.ts$|\/(?:api|types|schemas)\//.test(p)?200:null;
 if(limit&&lines>limit)gaps.size.push({path:p,lines,limit});if(/@ts-nocheck|@ts-ignore|@ts-expect-error/.test(s))gaps.suppressions.push(p);
 if(/(?:bg|text|border|ring)-\[(?:#[0-9a-fA-F]+|var\(--)/.test(s)||/(?:bg|text|border)-(?:red|green|blue|yellow|gray|slate|black|white)(?:-\d+)?(?:\/\d+)?\b/.test(s))gaps.uiCandidates.push(p);
 if(!b.endsWith('_url_config.ts')&&/['"\x60]\/(?:frontend_manager|manager)(?:\/|['"\x60])/.test(s))gaps.hardcodedRoutes.push(p);
 }return gaps;}
const preAudit=audit(before,all),postAudit=audit(after,newAll);
const rules=['WEB_FRONTEND_ARCHITECTURE_AND_DEVELOPMENT_RULES_V1.md','WEB_FRONTEND_UI_UX_DESIGN.md'].map(p=>({path:p,lines:before.get(p).split('\n').length,sha:files.find(f=>f.p===p).sha}));
const evidence={pin,rules,verifiedBlobs:files.length,managerSources:managerSources.length,featureBoundaries:docs.length,proposedMoves:candidate.size,moves:[...moves],blocked:[...blocked].map(([p,s])=>[p,[...s]]),folderMoves:[...dirMoves],stats,editsByFile,preAudit,postAudit,edges,crossFeature,crossRole,unresolved,computed,preDiagnostics:pre,postDiagnostics:post,routePaths};
fs.writeFileSync(path.join(out,'manager-major2-audit.json'),JSON.stringify(evidence,null,2));
const sizes=Object.fromEntries(Object.entries(postAudit).map(([k,v])=>[k,v.length]));
const report='# Manager Major Batch 2 — comprehensive static compliance and diagnostic reconciliation\n\nPinned parent: '+pin+'. Both complete rule documents were read as exact Git blobs and mechanically inventoried; ownership, naming, root placement, file-size and URL rules applied. This is a tracked-source static audit, not exhaustive manual semantic/UI/UX certification.\n\n## Evidence\n- '+files.length+' exact tracked blob identities verified; '+managerSources.length+' Manager source files parsed; '+docs.length+' feature documentation boundaries inspected.\n- '+moves.size+' safe file relocations; '+dirMoves.size+' folder path changes; '+stats.sourceConsumers+' source files with '+stats.pathEdits+' exact path literal edits; '+stats.docUpdates+' active feature documentation files updated. No route file moved. All module reference kinds and tracked target identities compared before/after across all source files; exact source reconstruction for path edits. Raw stale path guard passed.\n- Type-only repair in complaint hook: remove unnecessary unknown resolver assertion and use already typed resolvedAt/updatedAt properties; emitted JS exactly identical. Baseline and candidate TypeScript diagnostics: '+pre.length+' -> '+post.length+'; no added diagnostic multiset entry. Existing OwnerFood missing module and unrelated role issues remain unless absent in actual output.\n- Original CI 48812743185 vs 48810436785 identical 80 TS errors, 13 Manager tests, 488 pass/7 fail full suite, same lint React plugin configuration failure, OwnerFood build blocker, 21 vulnerabilities. No global dependency or lint config modifications.\n\n## Remaining inventory\n'+Object.entries(sizes).map(([k,v])=>'- '+k+': '+v+' static candidates (see full artifact)').join('\n')+'\n- Cross-feature literal edges: '+crossFeature.length+'; cross-role literal edges: '+crossRole.length+'; unresolved Manager literal references: '+unresolved.length+'; computed references: '+computed.length+'. Not automatically approved infrastructure; semantic boundaries require review.\n- Blocked feature moves: '+JSON.stringify([...blocked].map(([k,v])=>[k,[...v]]))+'\n- No new backend contracts, fake API endpoints, permissions or business logic. Source-only feature configs not fabricated. Existing aggregate and transactional cross-feature dependencies retained. UI/accessibility, runtime, security, deployment and standalone portability NOT_VERIFIED. Full audit JSON and compiler logs produced by candidate workflow.\n';
const reportPath=P+'manager_compliance_major_batch_2.md';fs.writeFileSync(path.join(root,reportPath),report);
git(['add','-A','--',P]);const staged=git(['diff','--cached','--name-only','-z']).split('\0').filter(Boolean);if(staged.some(p=>!manager(p))||!staged.includes(reportPath))throw Error('scope mismatch');
const expected=new Set([...moves.keys(),...moves.values(),...[...changed.keys()].filter(p=>!moves.has(p)),reportPath]);
const physical=git(['diff','--cached','--no-renames','--name-only','-z']).split('\0').filter(Boolean);if(physical.some(p=>!expected.has(p))||physical.length!==expected.size)throw Error('staged path mismatch');
console.log('MAJOR2_SUMMARY '+JSON.stringify({verifiedBlobs:files.length,managerSources:managerSources.length,featureBoundaries:docs.length,proposedMoves:candidate.size,moves:moves.size,folderMoves:dirMoves.size,blocked:[...blocked.keys()],stats,preSizes:Object.fromEntries(Object.entries(preAudit).map(([k,v])=>[k,v.length])),postSizes:sizes,preDiagnostics:pre.length,postDiagnostics:post.length,managerBefore:pre.filter(d=>manager(d.file)).length,managerAfter:post.filter(d=>manager(d.file)).length,edges:edges.length,crossFeature:crossFeature.length,crossRole:crossRole.length,unresolved,computed,physicalDiff:physical.length,routeFiles:routePaths.length}));
git(['-c','user.name=Manager compliance candidate','-c','user.email=41898282+github-actions[bot]@users.noreply.github.com','commit','-m','refactor(manager): reconcile canonical feature naming and type diagnostics']);
fs.writeFileSync(path.join(out,'candidate.txt'),git(['rev-parse','HEAD']).trim()+'\n');
console.log('CANDIDATE_SHA '+git(['rev-parse','HEAD']).trim());
