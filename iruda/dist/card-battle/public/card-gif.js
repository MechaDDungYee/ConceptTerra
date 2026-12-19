import {serverFetch} from './site-paths.js';
import {cardGifPath} from './rules.js';

const preferenceKey='conceptterra.cardGifMode';
let preferredMode;
export const cardGifModes=[['loop','반복 재생'],['once','한 번만 재생 · 드로우, 사용, 발동'],['off','재생 안 함']];
export function cardGifMode(){
  if(preferredMode)return preferredMode;
  try{
    const mode=localStorage.getItem(preferenceKey);
    if(cardGifModes.some(([option])=>option===mode))return mode;
  }catch{}
  return 'loop';
}

export function isCardGifFile(file){
  return !!file?.size&&(file.type==='image/gif'||/\.gif$/i.test(file.name||''));
}

const signature=new TextEncoder().encode('GIF89a');
const loopExtension=Uint8Array.of(0x21,0xff,11,78,69,84,83,67,65,80,69,50,46,48,3,1,0,0,0);
const trailer=Uint8Array.of(0x3b);
const ascii=(bytes,start,end)=>String.fromCharCode(...bytes.subarray(start,end));

export function cardGifLayout(bytes){
  const invalid=()=>{throw new Error('올바른 GIF 이미지를 선택하세요.');};
  if(bytes.length<14||!['GIF87a','GIF89a'].includes(ascii(bytes,0,6))||
    !(bytes[6]||bytes[7])||!(bytes[8]||bytes[9]))invalid();
  const paletteSize=flags=>flags&0x80?3*(2<<(flags&7)):0;
  const header=13+paletteSize(bytes[10]);
  const skipBlocks=start=>{
    while(start<bytes.length){
      const length=bytes[start++];
      if(!length)return start;
      start+=length;
    }
    invalid();
  };
  let control,first;
  const loops=[];
  for(let pos=header;pos<bytes.length;){
    const kind=bytes[pos];
    if(kind===0x3b&&first)return {header,first,loops,end:pos+1};
    if(kind===0x21){
      const label=bytes[pos+1];
      const end=skipBlocks(pos+2);
      if(label===0xf9)control=[pos,end];
      if(label===0xff&&bytes[pos+2]===11&&['NETSCAPE2.0','ANIMEXTS1.0'].includes(ascii(bytes,pos+3,pos+14)))
        loops.push([pos,end]);
      pos=end;
    }else if(kind===0x2c&&pos+10<bytes.length){
      const end=skipBlocks(pos+11+paletteSize(bytes[pos+9]));
      first??={control,frame:[pos,end]};
      control=null;
      pos=end;
    }else invalid();
  }
  invalid();
}

export async function cardGifVariants(blob){
  // Uploaded cards may still reference GIFs saved under the previous 100 MB limit.
  if(!blob.size||blob.size>100_000_000)throw new Error('GIF를 표시할 수 없어요.');
  const {header,first,loops,end}=cardGifLayout(new Uint8Array(await blob.arrayBuffer()));
  const still=[blob.slice(0,header)];
  if(first.control)still.push(blob.slice(...first.control));
  still.push(blob.slice(...first.frame),trailer);
  const frames=[];
  let start=header;
  for(const [left,right] of loops){
    frames.push(blob.slice(start,left));
    start=right;
  }
  frames.push(blob.slice(start,end));
  const common=[signature,blob.slice(6,header)];
  const wrap=parts=>new Blob(parts,{type:'image/gif'});
  return {off:wrap(still),once:wrap([...common,...frames]),loop:wrap([...common,loopExtension,...frames])};
}

const records=new Map();
const artRecords=new WeakMap();
const remoteGifs=new Map();
const localGifs=new WeakMap();
function readGif(source){
  const cache=typeof source==='string'?remoteGifs:localGifs;
  if(!cache.has(source)){
    const data=(typeof source==='string'?serverFetch(source).then(response=>{
      if(!response.ok)throw new Error('GIF를 불러올 수 없어요.');
      return response.blob();
    }):Promise.resolve(source)).then(cardGifVariants);
    cache.set(source,data);
    void data.catch(()=>{if(cache.get(source)===data)cache.delete(source);});
    if(cache===remoteGifs&&cache.size>4)cache.delete(cache.keys().next().value);
  }
  return cache.get(source);
}

export async function validateCardGif(file){
  await readGif(file);
}

function release(record){
  if(record.url)URL.revokeObjectURL(record.url);
  record.url=null;
}

function show(record,play=false){
  if(!record.image.isConnected)return;
  const preference=cardGifMode();
  const mode=preference==='once'&&!play?'off':preference;
  if(record.mode===mode&&!play)return;
  record.mode=mode;
  const request=++record.request;
  void readGif(record.source).then(variants=>{
    if(!record.image.isConnected||record.request!==request)return;
    release(record);
    record.url=URL.createObjectURL(variants[mode]);
    record.image.src=record.url;
    record.image.dataset.gifPlayback=mode;
  }).catch(()=>{
    if(record.request===request)record.image.dataset.gifPlayback='error';
  });
}

const inView=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    if(!isIntersecting)continue;
    inView.unobserve(target);
    const record=records.get(target);
    if(record)show(record,record.event);
  }
}):null;
let removalObserver;
function observeRemoval(){
  if(removalObserver||typeof MutationObserver!=='function')return;
  removalObserver=new MutationObserver(() => {
    for(const [image,record] of records){
      if(image.isConnected)continue;
      inView?.unobserve(image);
      release(record);
      records.delete(image);
    }
    if(!records.size){
      removalObserver.disconnect();
      removalObserver=null;
    }
  });
  removalObserver.observe(document.documentElement,{childList:true,subtree:true});
}

export function cardArtImage(source,{className='',alt='',cardId,event=false,lazy=false}={}){
  const image=document.createElement('img');
  image.className=className;
  image.alt=alt;
  image.decoding='async';
  if(!(source instanceof Blob)&&!cardGifPath(source)){
    if(lazy)image.loading='lazy';
    image.src=source;
    return image;
  }
  if(cardId)image.dataset.cardGifId=cardId;
  const record={image,source,request:0,event};
  artRecords.set(image,record);
  requestAnimationFrame(()=>{
    if(!image.isConnected)return;
    records.set(image,record);
    observeRemoval();
    if(record.event||!inView)show(record,record.event);
    else inView.observe(image);
  });
  return image;
}

export function playCardGif(root,id){
  if(cardGifMode()!=='once')return;
  for(const image of root.querySelectorAll('[data-card-gif-id]')){
    if(image.dataset.cardGifId!==id)continue;
    const record=artRecords.get(image);
    if(!record)continue;
    if(records.has(image)){
      inView?.unobserve(image);
      show(record,true);
    }else record.event=true;
  }
}

export function setCardGifMode(mode){
  if(!cardGifModes.some(([option])=>option===mode))return;
  preferredMode=mode;
  try{localStorage.setItem(preferenceKey,mode);}catch{}
  for(const record of records.values()){
    if(record.mode)show(record);
  }
}
