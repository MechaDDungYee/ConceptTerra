import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import worker from '../dist/server/index.js';
import {localDb} from './local-db.mjs';

test('the built worker serves browser scripts without changing their source', async () => {
  for (const name of ['game.js','effect-help.js','rules.js']) {
    const response = await worker.fetch(new Request('https://table.test/'+name),{});
    assert.equal(response.status,200,name);
    assert.match(response.headers.get('Content-Type'),/^text\/javascript\b/,name);
    const expected = await readFile(new URL('../public/'+name,import.meta.url),'utf8');
    assert.ok(await response.text()===expected,name+' was changed by the build');
  }
});

test('the Dark Halo combat poses are served as individual WebP assets',async()=>{
  for(const pose of ['ready','attack','hurt','guard','down','clash','shift']){
    const response=await worker.fetch(new Request('https://table.test/battle-art/dark-halo-'+pose+'.webp'),{});
    assert.equal(response.status,200,pose);
    assert.equal(response.headers.get('Content-Type'),'image/webp',pose);
    const bytes=Buffer.from(await response.arrayBuffer());
    assert.equal(bytes.subarray(8,12).toString(),'WEBP',pose);
  }
});

test('built-in stage art and all custom battle image slots are served through their normal routes',async()=>{
  const DB=localDb();
  const origin='https://table.test';
  const response=await worker.fetch(new Request(origin+'/battle-stage/alley-background.webp'),{DB});
  assert.equal(response.status,200);
  assert.equal(response.headers.get('Content-Type'),'image/webp');
  const bytes=Buffer.from(await response.arrayBuffer());
  assert.equal(bytes.subarray(8,12).toString(),'WEBP');
  const highResolution=await worker.fetch(new Request(origin+'/battle-stage/alley-battle-hd.webp'),{DB});
  assert.equal(highResolution.status,200);
  assert.equal(highResolution.headers.get('Content-Type'),'image/webp');
  const image='data:image/webp;base64,'+bytes.toString('base64');
  const host=await worker.fetch(new Request(origin+'/api/rooms',{method:'POST',body:JSON.stringify({name:'GM',title:'이미지 테스트'})}),{DB});
  const {code}=await host.json();
  const Cookie=host.headers.getSetCookie().map(cookie=>cookie.split(';')[0]).join('; ');
  const endpoint=origin+'/api/rooms/'+code+'/game';
  const start=visuals=>worker.fetch(new Request(endpoint+'?import=1',{method:'POST',headers:{Cookie},
    body:JSON.stringify({action:'start',mode:'custom',solo:true,bots:0,revision:0,visuals})}),{DB});
  assert.equal((await start({background:'https://example.com/image.png'})).status,400);
  const dialogue=await worker.fetch(new Request(origin+'/battle-stage/dialogue-blackout-background.webp'),{DB});
  assert.equal(dialogue.status,200);
  assert.equal(dialogue.headers.get('Content-Type'),'image/webp');
  const started=await start({background:image,tile:image,enemy:image,dialogue:image});
  assert.equal(started.status,200);
  const {battle}=await started.json();
  assert.deepEqual(battle.visuals,['background','tile','enemy','dialogue']);
  for(const [slot,unit] of [['background','board'],['tile','board'],['enemy','enemy'],['dialogue','board']]){
    const url=endpoint+'?'+new URLSearchParams({v:battle.id,unit,art:'battle.'+slot});
    const asset=await worker.fetch(new Request(url,{headers:{Cookie}}),{DB});
    assert.equal(asset.status,200);
    assert.deepEqual(Buffer.from(await asset.arrayBuffer()),bytes);
  }
});

test('separate sessions, host-only assignments, four players plus one GM', async () => {
  const DB = localDb();
  async function call(path, input, cookie) {
    const headers = cookie ? {Cookie:cookie} : {};
    const init = input === undefined ? {headers} : {method:'POST',headers,body:JSON.stringify(input)};
    const r = await worker.fetch(new Request('https://table.test'+path,init),{DB});
    return {status:r.status, data:await r.json(), cookie:r.headers.get('Set-Cookie')?.split(';')[0]};
  }
  const host = await call('/api/rooms',{name:'방장',title:'안개 도시'});
  assert.equal(host.status,200);
  const room = '/api/rooms/'+host.data.code;
  assert.equal((await call(room)).data.invitation,true);
  const guests = await Promise.all(Array.from({length:5},(_,i)=>call(room+'/join',{name:'손님 '+i,seat:0,owner:true})));
  assert.equal(guests.every(g=>g.data.members.find(m=>m.id===g.data.me).seat===null),true);
  assert.equal((await call(room+'/seat',{id:guests[0].data.me,seat:1},guests[0].cookie)).status,403);
  const claim = await Promise.all(guests.slice(0,2).map(g=>call(room+'/seat',{id:g.data.me,seat:1},host.cookie)));
  assert.deepEqual(claim.map(x=>x.status).sort(),[200,409]);
  const winner = guests[claim.findIndex(result => result.status === 200)];
  await call(room+"/seat",{id:winner.data.me,seat:null},host.cookie);
  for (const [i,g] of guests.entries()) {
    if (i < 4) assert.equal((await call(room+'/seat',{id:g.data.me,seat:i+1},host.cookie)).status,200);
  }
  assert.equal((await call(room+'/seat',{id:guests[4].data.me,seat:0},host.cookie)).status,409);
  await call(room+'/seat',{id:host.data.me,seat:null},host.cookie);
  await call(room+'/seat',{id:guests[4].data.me,seat:0},host.cookie);
  const state = await call(room,undefined,guests[1].cookie);
  assert.equal(state.status,200, JSON.stringify(state));
  assert.ok(state.data.members, JSON.stringify(state));
  assert.equal(state.data.members.filter(m=>m.seat>0).length,4);
  assert.equal(state.data.members.find(m=>m.seat===0).id,guests[4].data.me);
  assert.equal((await call(room+'/seat',{id:host.data.me,seat:0},guests[4].cookie)).status,403);
  assert.equal((await call(room+'/leave',{},guests[1].cookie)).status,200);
  assert.equal((await call(room,undefined,guests[1].cookie)).data.invitation,true);
  assert.equal((await call(room,undefined,host.cookie)).data.ownerId,host.data.me);
});
