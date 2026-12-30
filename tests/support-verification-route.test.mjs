import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
test('only the approved verification page is reachable with preparation-only CSP', async () => {
 const port=await new Promise(resolve=>{const s=createServer().listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>resolve(p));});});
 const child=spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port',String(port)],{stdio:'ignore'});
 const base=`http://127.0.0.1:${port}`;
 try {
  let ready=false;
  for(let i=0;i<100;i++){try{await fetch(base);ready=true;break;}catch{await new Promise(r=>setTimeout(r,100));}}
  assert.ok(ready,'server ready');
  const response=await fetch(base+'/lumitale/verify-deletion-request');
  assert.equal(response.status,200);
  assert.match(response.headers.get('content-type'),/text\/html/);
  assert.match(response.headers.get('x-robots-tag'),/noindex/);
  const csp=response.headers.get('content-security-policy');
  assert.match(csp,/https:\/\/bpqqbwyiwgafeorsdsth.supabase.co/);
  assert.doesNotMatch(csp,/jvvjjoplfyruyzsuxmkd|unsafe-inline|unsafe-eval/);
  const body=await response.text();
  assert.doesNotMatch(body,/UNPUBLISHED|data-draft-banner|href="\/lumitale\/delete-account"/);
  assert.match(body,/Verifying your email does not delete your account/);
  const assets=[...body.matchAll(/(?:src|href)="(\/support-verification-assets\/[^\"]+)"/g)].map(x=>x[1]);
  assert.equal(assets.length,4);
  for(const asset of assets)assert.equal((await fetch(base+asset)).status,200,asset);
  for(const page of ['privacy','terms','delete-account'])assert.equal((await fetch(base+'/lumitale/'+page)).status,404,page+' remains held');
  const config=await (await fetch(base+'/support-verification-assets/verify-request-config.js')).text();
  assert.match(config,/sb_publishable_/);
  assert.doesNotMatch(config,/service_role|sb_secret_|resend|re_[A-Za-z0-9]{20}/);
  assert.equal((await fetch(base+'/lumitale/verify-deletion-request',{method:'POST'})).status,405,'GET page cannot accept verification or deletion');
 }finally{child.kill();}
});
