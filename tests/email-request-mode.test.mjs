import assert from 'node:assert/strict';
import {cpSync,mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {test} from 'node:test';
import {ROOT,publicationProblems} from '../scripts/lib/lumitale-package.mjs';

function fixture(run) {
 const dir=mkdtempSync(path.join(tmpdir(),'lumitale-email-mode-'));
 try {cpSync(path.join(ROOT,'vendor/lumitale/legal'),dir,{recursive:true});run(dir);}
 finally {rmSync(dir,{recursive:true,force:true});}
}
function metadata(dir,changes) {
 const file=path.join(dir,'deletion-request.json');
 writeFileSync(file,JSON.stringify({...JSON.parse(readFileSync(file,'utf8')),...changes}));
}
test('accepted email intake needs no public backend key',()=>fixture(dir=>assert.deepEqual(publicationProblems(dir),[])));
test('unaccepted operation, wrong contact and automatic deletion stay blocked',()=>{
 for(const changes of [{operationally_verified:false},{email:'other@example.invalid'},{automatic_deletion:true},{mode:'unknown'}]) fixture(dir=>{metadata(dir,changes);assert.ok(publicationProblems(dir).length>0);});
});
test('email mode refuses backend credentials',()=>fixture(dir=>{
 writeFileSync(path.join(dir,'assets/config.js'),'const config={supabaseUrl: "https://example.invalid", publishableKey: "sb_secret_offline_fixture"};');
 assert.ok(publicationProblems(dir).includes('email request: backend configuration must be empty'));
}));
test('email mode refuses scripts and forms',()=>{
 for(const extra of ['<script src="/lumitale/assets/client.js"></script>','<FORM action="/delete"></FORM>']) fixture(dir=>{
  const file=path.join(dir,'delete-account/index.html');writeFileSync(file,readFileSync(file,'utf8')+extra);
  assert.ok(publicationProblems(dir).includes('email request: scripts and forms are forbidden'));
 });
});
test('missing request link and wrong canonical remain blocked',()=>fixture(dir=>{
 const file=path.join(dir,'delete-account/index.html');writeFileSync(file,readFileSync(file,'utf8').replace('id="external-deletion-request"','id="removed"').replace('href="https://nkdigitalworks.com/lumitale/delete-account"','href="https://example.invalid"'));
 const problems=publicationProblems(dir);assert.ok(problems.includes('email request: prominent request link missing'));assert.ok(problems.some(p=>p.includes('canonical URL')));
}));
test('malformed metadata fails closed',()=>fixture(dir=>{
 writeFileSync(path.join(dir,'deletion-request.json'),'{');assert.ok(publicationProblems(dir).includes('email request: invalid metadata'));
}));
test('legacy direct-form mode still requires a safe key',()=>fixture(dir=>{
 rmSync(path.join(dir,'deletion-request.json'));
 assert.ok(publicationProblems(dir).includes('config: publishable key not set'));
 writeFileSync(path.join(dir,'assets/config.js'),'const config={supabaseUrl: "https://jvvjjoplfyruyzsuxmkd.supabase.co", publishableKey: "sb_secret_offline_fixture_secret"};');
 assert.ok(publicationProblems(dir).includes('config: a privileged key must never be published'));
}));
