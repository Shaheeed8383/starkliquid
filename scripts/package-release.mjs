import {execFileSync} from 'node:child_process';
import {existsSync,mkdirSync,mkdtempSync,copyFileSync,writeFileSync,readFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {tmpdir} from 'node:os';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const target=resolve(process.argv[2]||'dist');
const git=existsSync('.tools/MinGit/cmd/git.exe')?resolve('.tools/MinGit/cmd/git.exe'):'git';
const run=(cmd,args,opts={})=>execFileSync(cmd,args,{encoding:'utf8',...opts});
assert.equal(run(git,['status','--porcelain']).trim(),'','Commit the tested changes before packaging');
run(process.execPath,['--test','scripts/check.test.mjs','scripts/api.test.mjs'],{stdio:'inherit'});
const release=mkdtempSync(join(tmpdir(),'starkliquid-release-'));
mkdirSync(join(release,'public'));mkdirSync(join(release,'netlify','functions'),{recursive:true});
for(const f of ['_redirects','index.html'])copyFileSync(join('coming-soon',f),join(release,'public',f));
writeFileSync(join(release,'package.json'),JSON.stringify({name:'stark-liquid-teaser',private:true,version:'1.0.0'}));
writeFileSync(join(release,'netlify','functions','.gitkeep'),'');
const teaser=join(target,'Coming-Soon'),app=join(target,'Full-App');
for(const path of [teaser,app])mkdirSync(path,{recursive:true});
const full=join(app,'starkliquid-project.zip'),early=join(teaser,'starkliquid-project.zip');
run(git,['archive','--format=zip','--output='+full,'HEAD','public','netlify','src','contracts','package.json','package-lock.json','.gitignore']);
run('tar',['-a','-cf',early,'public','netlify','package.json'],{cwd:release});
const staticZip=join(teaser,'static-only.zip');
run('tar',['-a','-cf',staticZip,'index.html','_redirects'],{cwd:'coming-soon'});
const summary=[run(git,['rev-parse','HEAD']).trim()];
for(const z of [early,full,staticZip]){
 const entries=run('tar',['-tf',z]).split(/\r?\n/);
 assert.ok(entries.includes(z===staticZip?'index.html':'public/index.html'));
 assert.ok(!entries.some(x=>/node_modules|\.env|\.tools|\.git\//.test(x)));
 if(z!==full)assert.ok(!entries.some(x=>/\.(m?js|webmanifest)$/.test(x)));
 else for(const key of ['public/vendor/charts-4.1.3.js','public/privy/bridge.js','netlify/functions/api.mjs','netlify/functions/anchor-hourly.mjs','public/sw.js','public/manifest.webmanifest'])assert.ok(entries.includes(key));
 summary.push(createHash('sha256').update(readFileSync(z)).digest('hex')+'  '+z.slice(target.length+1));
}
writeFileSync(join(target,'checksums.txt'),summary.join('\n')+'\n');
console.log(summary.join('\n'));
