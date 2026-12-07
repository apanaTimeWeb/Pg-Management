import {describe,expect,it} from 'vitest';
import {readdirSync} from 'node:fs';
import {join} from 'node:path';
const role=join(process.cwd(),'src/app/frontend_superadmin');
const business=new Set(['components','hooks','api','state','types','schemas','constants','utils']);
const dirs=(path:string)=>readdirSync(path,{withFileTypes:true}).filter(x=>x.isDirectory()).map(x=>x.name);
const count=(path:string):number=>readdirSync(path,{withFileTypes:true}).reduce((n,x)=>n+(x.isDirectory()?count(join(path,x.name)):/\.(ts|tsx)$/.test(x.name)?1:0),0);
describe('capability executable count',()=>{it('retains approved roots and target-range capability counts',()=>{const roots=dirs(role);expect(roots).toHaveLength(22);const caps=roots.filter(x=>x!=='superadmin_navigation').flatMap(root=>dirs(join(role,root)).map(cap=>join(role,root,cap)));expect(caps).toHaveLength(26);for(const cap of caps){const size=dirs(cap).filter(x=>business.has(x)).reduce((sum,x)=>sum+count(join(cap,x)),0);expect(size,cap).toBeGreaterThanOrEqual(5);expect(size,cap).toBeLessThanOrEqual(20);}});});
