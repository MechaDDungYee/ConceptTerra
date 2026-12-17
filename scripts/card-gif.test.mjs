import test from 'node:test';
import assert from 'node:assert/strict';
import {cardGifLayout,cardGifVariants} from '../public/card-gif.js';
import {cardGifPath,maxCardGifBytes} from '../public/rules.js';
import worker from '../dist/server/index.js';
import {localDb} from './local-db.mjs';

const still=Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7','base64');
const loop=Buffer.from([0x21,0xff,11,...Buffer.from('NETSCAPE2.0'),3,1,1,0,0]);
const layout=cardGifLayout(still);
const frame=still.subarray(layout.first.control[0],layout.first.frame[1]);
const gif=Buffer.concat([still.subarray(0,layout.header),loop,frame,frame,Buffer.from([0x3b])]);

test('GIF previews produce a single-frame poster, one pass, or an infinite loop',async()=>{
  const variants=await cardGifVariants(new Blob([gif]));
  const bytes={};
  for(const [mode,blob] of Object.entries(variants))bytes[mode]=new Uint8Array(await blob.arrayBuffer());
  assert.equal(cardGifLayout(bytes.off).loops.length,0);
  assert.equal(bytes.off.length,still.length);
  assert.equal(cardGifLayout(bytes.once).loops.length,0);
  assert.equal(bytes.once.length,still.length+frame.length);
  assert.deepEqual(cardGifLayout(bytes.loop).loops.map(([start,end])=>[...bytes.loop.subarray(end-3,end)]),[[0,0,0]]);
  await assert.rejects(()=>cardGifVariants(new Blob([gif.subarray(0,-3)])));
});

test('the room API streams GIF bytes into the asset bucket and saves a small card reference',async()=>{
  const DB=localDb();
  const files=new Map();
  const BUCKET={
    async put(key,body){
      files.set(key,new Uint8Array(await new Response(body).arrayBuffer()));
    },
    async head(key){return files.has(key)?{size:files.get(key).length}:null;},
    async get(key){return files.has(key)?{size:files.get(key).length,body:files.get(key)}:null;}
  };
  const origin='https://table.test';
  const env={DB,BUCKET};
  const host=await worker.fetch(new Request(origin+'/api/rooms',{method:'POST',
    body:JSON.stringify({name:'검수자',title:'GIF 업로드'})}),env);
  const {code}=await host.json();
  const Cookie=host.headers.getSetCookie().map(value=>value.split(';')[0]).join('; ');
  const endpoint=origin+'/api/rooms/'+code+'/game';
  const submitGif=(size,body,headers={Cookie})=>worker.fetch(new Request(endpoint+'?cardGif=1&size='+size,
    {method:'POST',headers,body}),env);
  assert.equal((await submitGif(gif.length,gif,{})).status,401);
  assert.equal(maxCardGifBytes,25_000_000);
  const tooLarge=await submitGif(maxCardGifBytes+1,gif);
  assert.equal(tooLarge.status,400);
  assert.match((await tooLarge.json()).error,/25MB/);
  assert.equal((await submitGif(gif.length,Buffer.alloc(gif.length))).status,400);
  const upload=await submitGif(gif.length,gif);
  assert.equal(upload.status,200);
  const {image}=await upload.json();
  assert.ok(cardGifPath(image));
  const read=await worker.fetch(new Request(origin+image),env);
  assert.equal(read.headers.get('Content-Type'),'image/gif');
  assert.deepEqual(Buffer.from(await read.arrayBuffer()),gif);
  const state=await worker.fetch(new Request(endpoint,{headers:{Cookie}}),env).then(response=>response.json());
  const saved=await worker.fetch(new Request(endpoint,{method:'POST',headers:{Cookie},body:JSON.stringify({
    action:'card',revision:state.revision,collectionRevision:state.collectionRevision,
    card:{name:'GIF 카드',role:'normal',target:1,range:'1',power:'2',effects:[],image}
  })}),env);
  assert.equal(saved.status,200);
  assert.equal((await saved.json()).profile.cards.find(card=>card.name==='GIF 카드')?.image,image);
});
