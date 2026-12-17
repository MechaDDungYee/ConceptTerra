import { assets } from './assets.js';

const pagesOrigin = 'https://mechaddungyee.github.io';
const pagesBackend = 'https://conceptterra-last-passengers.vcorea-kr.chatgpt.site';
const fromPages = (request, url) => url.origin === pagesBackend && request.headers.get('Origin') === pagesOrigin;
// CSS background images are fetched without an Origin header.
const pagesBackground = (request, url) => url.origin === pagesBackend && request.method === 'GET'
  && request.headers.get('Sec-Fetch-Dest') === 'image'
  && request.headers.get('Referer') === pagesOrigin + '/'
  && url.pathname.startsWith('/api/') && url.searchParams.has('art');
const pagesCookiePrefix = '__Secure-pages_';
const encoder = new TextEncoder();
const random = () => crypto.randomUUID().replaceAll('-', '');
const hex = bytes => Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('');
const hash = async token => hex(await crypto.subtle.digest('SHA-256', encoder.encode(token)));
const baseHeaders = {
  'Cache-Control': 'no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'Content-Security-Policy': "default-src 'self'; img-src 'self' data: blob:; media-src 'self' https://raw.githubusercontent.com; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'self' https://chatgpt.com"
};
const json = (body, status = 200, headers) => {
  const response = Response.json(body, {status, headers:baseHeaders});
  if (headers) for (const [name,value] of new Headers(headers)) response.headers.append(name,value);
  return response;
};
const error = (message, status = 400) => json({error: message}, status);
const query = (db, sql, ...values) => db.prepare(sql).bind(...values);
const cookieName = code => 'ct_' + code;
const cookieValue = (request, name) => {
  const url = new URL(request.url);
  const cookie = (fromPages(request, url) || pagesBackground(request, url) ? pagesCookiePrefix : '') + name + '=';
  return request.headers.get('Cookie')?.split(';').map(part => part.trim()).find(part => part.startsWith(cookie))?.slice(cookie.length);
};
const credential = (request, code) => cookieValue(request, cookieName(code));
const collectionCookie = 'ct_collection';
function collectionToken(request) {
  const token = cookieValue(request, collectionCookie);
  return token && /^[a-f0-9]{64}$/.test(token) ? token : null;
}
function setCollectionCookie(headers, url, token) {
  headers.append('Set-Cookie', collectionCookie + '=' + token + '; Path=/api/rooms; HttpOnly; SameSite=Lax; Max-Age=31536000' + (url.protocol === 'https:' ? '; Secure' : ''));
}
async function memberCookies(request, url, code, token) {
  const headers = new Headers({'Set-Cookie': sessionCookie(url, code, token)});
  const existing = collectionToken(request);
  const playerToken = existing || random() + random();
  if (!existing) setCollectionCookie(headers, url, playerToken);
  return {headers, collectionId:await hash(playerToken)};
}
const sessionCookie = (url, code, token) => cookieName(code) + '=' + token + '; Path=/api/rooms/' + code + '; HttpOnly; SameSite=Lax; Max-Age=2592000' + (url.protocol === 'https:' ? '; Secure' : '');

async function memberFor(request, db, code) {
  const token = credential(request, code);
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
  return query(db, 'SELECT id, collection_id, account_collection_id FROM members WHERE room_code = ? AND token_hash = ?', code, await hash(token)).first();
}

async function roomState(db, room, memberId, headers) {
  const {results} = await query(db, 'SELECT id, name, seat FROM members WHERE room_code = ? ORDER BY joined_at, id', room.code).all();
  return json({code: room.code, title: room.title, ownerId: room.owner_id, me: memberId, members: results}, 200, headers);
}

async function readInput(request,large=false) {
  const body = await request.text();
  if (body.length > (large ? Math.max(maxCardFileBytes+500,1250000) : 48000)) throw new Error('too large');
  const value = JSON.parse(body);
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('invalid body');
  if(body.length>48000&&!['art','dialogueEnemyArt','cardImport','stackImport','passiveImport','conceptToolImport','characterImport','importSave'].includes(value.action)&&
    !(value.action==='start'&&value.mode==='custom'&&value.visuals))throw new Error('too large');
  if(['art','dialogueEnemyArt'].includes(value.action)&&body.length>maxPortraitDataLength+500)throw new Error('too large');
  if(value.action!=='importSave'&&body.length>maxCardFileBytes+500)throw new Error('too large');
  return value;
}

const clean = (value, limit) => typeof value === 'string' && value.trim().length <= limit && !/[\x00-\x1f\x7f]/.test(value) ? value.trim() : '';
const maxAccountCharacters=30;
const accountCookie='ct_account';
const accountDuration=30*24*60*60;
const accountCollection=account=>'account:'+account.id;
function accountToken(request){
  const token=cookieValue(request,accountCookie);
  return token&&/^[a-f0-9]{64}$/.test(token)?token:null;
}
function accountSessionCookie(url,token,maxAge=accountDuration){
  return accountCookie+'='+token+'; Path=/; HttpOnly; SameSite=Lax; Max-Age='+maxAge+(url.protocol==='https:'?'; Secure':'');
}
async function signedAccount(request,db){
  const token=accountToken(request);
  return token?query(db,`SELECT a.id,a.username,a.studio_code FROM local_account_sessions s
    JOIN local_accounts a ON a.id = s.account_id WHERE s.token_hash = ? AND s.expires_at > ?`,await hash(token),Date.now()).first():null;
}
async function passwordHash(password,salt){
  const key=await crypto.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveBits']);
  return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:encoder.encode(salt),iterations:100000,hash:'SHA-256'},key,256));
}
function equalHash(a,b){
  let difference=0;
  for(let i=0;i<64;i++)difference|=a.charCodeAt(i)^b.charCodeAt(i);
  return difference===0;
}
async function localAccountAction(request,db,url,action,input){
  const currentToken=accountToken(request);
  if(action==='logout'){
    if(currentToken)await query(db,'DELETE FROM local_account_sessions WHERE token_hash = ?',await hash(currentToken)).run();
    return json({ok:true},200,{'Set-Cookie':accountSessionCookie(url,'',0)});
  }
  const username=typeof input.username==='string'?input.username.trim().toLowerCase():'';
  const password=typeof input.password==='string'?input.password:'';
  if(!/^[a-z0-9_]{3,24}$/.test(username)||password.length<10||password.length>128)
    return error('아이디는 영문·숫자·밑줄 3~24자, 비밀번호는 10~128자로 입력하세요.');
  const now=Date.now(), token=random()+random(), tokenHash=await hash(token);
  if(action==='register'){
    const id=random(), code=random().slice(0,16), studioMember=random(), salt=random();
    const secret=await passwordHash(password,salt);
    try{
      await db.batch([
        query(db,'INSERT INTO rooms(code,title,owner_id) VALUES (?,?,?)',code,'개인 제작실',studioMember),
        query(db,'INSERT INTO local_accounts (id,username,salt,password_hash,studio_code) VALUES (?,?,?,?,?)',id,username,salt,secret,code),
        query(db,`INSERT INTO members (id,room_code,token_hash,name,seat,joined_at,collection_id)
          VALUES (?,?,?,?,0,?,?)`,studioMember,code,await hash(random()+random()),username,now,accountCollection({id})),
        query(db,'INSERT INTO local_account_sessions (token_hash,account_id,expires_at) VALUES (?,?,?)',tokenHash,id,now+accountDuration*1000)
      ]);
    }catch(e){if(/UNIQUE constraint/i.test(String(e)))return error('사용할 수 없는 아이디입니다.',409);throw e;}
  }else{
    const attempt=await query(db,'SELECT attempts FROM local_login_attempts WHERE username = ? AND through > ?',username,now).first();
    if(attempt?.attempts>=8)return error('로그인 시도가 너무 많아요. 잠시 후 다시 시도해 주세요.',429);
    const account=await query(db,'SELECT id,salt,password_hash FROM local_accounts WHERE username = ?',username).first();
    const candidate=await passwordHash(password,account?.salt||'conceptterra-unknown-account');
    if(!equalHash(candidate,account?.password_hash||'0'.repeat(64))||!account){
      await query(db,`INSERT INTO local_login_attempts(username,attempts,through) VALUES (?,1,?)
        ON CONFLICT(username) DO UPDATE SET attempts = CASE WHEN through > ? THEN attempts+1 ELSE 1 END,
        through = CASE WHEN through > ? THEN through ELSE excluded.through END`,username,now+15*60*1000,now,now).run();
      return error('아이디 또는 비밀번호를 확인하세요.',401);
    }
    await db.batch([
      query(db,'DELETE FROM local_login_attempts WHERE username = ?',username),
      query(db,'INSERT INTO local_account_sessions (token_hash,account_id,expires_at) VALUES (?,?,?)',tokenHash,account.id,now+accountDuration*1000)
    ]);
  }
  if(currentToken)await query(db,'DELETE FROM local_account_sessions WHERE token_hash = ?',await hash(currentToken)).run();
  return json({ok:true},200,{'Set-Cookie':accountSessionCookie(url,token)});
}

async function uploadCardGif(request,bucket,url){
  if(!bucket)return error('GIF 저장소에 연결할 수 없어요.',503);
  const size=Number(url.searchParams.get('size'));
  const length=request.headers.get('Content-Length');
  if(!request.body||!Number.isSafeInteger(size)||size<14||size>maxCardGifBytes||
    length!==null&&Number(length)!==size)return error(`GIF 파일은 ${maxCardGifMB}MB 이하로 올려 주세요.`);
  const reader=request.body.getReader();
  const initial=[];
  const header=new Uint8Array(13);
  let received=0;
  let headerSize=0;
  while(headerSize<header.length){
    const {done,value}=await reader.read();
    if(done)return error('GIF 파일을 끝까지 읽지 못했어요.');
    const prefix=value.subarray(0,header.length-headerSize);
    header.set(prefix,headerSize);
    headerSize+=prefix.length;
    received+=value.length;
    initial.push(value);
  }
  const signature=String.fromCharCode(...header.subarray(0,6));
  if(received>size||!['GIF87a','GIF89a'].includes(signature)||!(header[6]||header[7])||!(header[8]||header[9])){
    await reader.cancel();
    return error('올바른 GIF 이미지를 선택하세요.');
  }
  const source=new ReadableStream({
    async pull(controller){
      if(initial.length){controller.enqueue(initial.shift());return;}
      const {done,value}=await reader.read();
      if(done){
        if(received===size)controller.close();
        else controller.error(new Error('Incomplete GIF upload'));
        return;
      }
      received+=value.length;
      if(received>size){
        await reader.cancel();
        controller.error(new Error('GIF exceeds declared length'));
        return;
      }
      controller.enqueue(value);
    },
    cancel:reason=>reader.cancel(reason)
  });
  const key='card-gif/'+random()+'.gif';
  const options={httpMetadata:{contentType:'image/gif'}};
  if(typeof FixedLengthStream==='function'){
    const stream=new FixedLengthStream(size);
    await Promise.all([source.pipeTo(stream.writable),bucket.put(key,stream.readable,options)]);
  }else await bucket.put(key,source,options);
  if((await bucket.head(key))?.size!==size)return error('GIF 원본 저장을 확인할 수 없어요.',500);
  return json({image:'/'+key});
}

async function cardGifResponse(request,bucket,path){
  const key=path.slice(1);
  const head=request.method==='HEAD';
  const file=await (head?bucket?.head(key):bucket?.get(key));
  if(!file)return error('카드 GIF를 찾을 수 없어요.',404);
  return new Response(head?null:file.body,{headers:{...baseHeaders,'Content-Type':'image/gif',
    'Content-Length':String(file.size),'Cache-Control':'private, max-age=31536000, immutable'}});
}

async function api(request, env, url) {
  const db = env.DB;
  if (!db) return error('방 서버에 연결할 수 없습니다.', 503);
  if(url.pathname==='/api/account/characters'&&request.method==='GET'){
    const account=await signedAccount(request,db);
    if(!account)return json({signedIn:false,characters:[]});
    const {results}=await query(db,'SELECT id,name,country,revision FROM account_characters WHERE owner_id = ? ORDER BY updated_at DESC,id LIMIT ?',account.id,maxAccountCharacters).all();
    return json({signedIn:true,username:account.username,characters:results});
  }
  let input = {};
  const gifUpload=request.method==='POST'&&url.searchParams.get('cardGif')==='1'&&
    (url.pathname==='/api/studio'||/^\/api\/rooms\/[a-f0-9]{16}\/game$/.test(url.pathname));
  const portraitUpload=request.method==='POST'&&url.searchParams.get('portrait')==='1'&&
    (url.pathname==='/api/studio'||/^\/api\/rooms\/[a-f0-9]{16}\/game$/.test(url.pathname));
  const musicUpload=request.method==='POST'&&url.searchParams.get('musicUpload')==='1'&&
    /^\/api\/rooms\/[a-f0-9]{16}\/game$/.test(url.pathname);
  if (request.method === 'POST') {
    const origin = request.headers.get('Origin');
    if (origin && origin !== url.origin && !fromPages(request, url)) return error('이 요청을 허용할 수 없습니다.', 403);
    if(musicUpload){
      input={action:'battleMusicUpload',revision:Number(url.searchParams.get('revision')),
        title:url.searchParams.get('title'),size:Number(url.searchParams.get('size')),musicRequest:request};
    }else if(portraitUpload){
      const action=url.searchParams.get('action');
      if(!['art','dialogueEnemyArt'].includes(action))return error('업로드할 스탠딩을 확인하세요.');
      input={action,slot:url.searchParams.get('slot'),speaker:url.searchParams.get('speaker'),
        revision:Number(url.searchParams.get('revision')),portraitRequest:request,
        portraitSize:url.searchParams.has('size')?Number(url.searchParams.get('size')):undefined};
    }else if(!gifUpload)try { input = await readInput(request,(url.pathname==='/api/studio'||/^\/api\/rooms\/[a-f0-9]{16}\/game$/.test(url.pathname))&&url.searchParams.get('import')==='1'); } catch { return error('입력 형식을 확인해 주세요.'); }
  }
  const accountAction=url.pathname.match(/^\/api\/account\/(register|login|logout)$/)?.[1];
  if(accountAction&&request.method==='POST')return localAccountAction(request,db,url,accountAction,input);
  if(url.pathname==='/api/studio'&&['GET','POST'].includes(request.method)){
    const account=await signedAccount(request,db);
    if(!account)return error('제작실을 열려면 로그인하세요.',401);
    if(gifUpload)return uploadCardGif(request,env.BUCKET,url);
    const room=await query(db,'SELECT code,title,owner_id FROM rooms WHERE code = ?',account.studio_code).first();
    if(request.method==='POST'&&['start','round','reset','intent','adjust','adjustActions','plan','unplan','reviewEdit','requestEdit'].includes(input.action))
      return error('전투 기능은 게임방에서 사용할 수 있어요.',400);
    const art=request.method==='GET'&&url.searchParams.has('art')?url.searchParams:null;
    return gameApi(db,room,room.owner_id,request.method==='GET'?null:input,art,account.id,accountCollection(account),true,env.BUCKET);
  }

  if (url.pathname === '/api/rooms' && request.method === 'POST') {
    const title = clean(input.title, 48), name = clean(input.name, 24);
    if (!title || !name) return error('세션 이름과 닉네임을 확인해 주세요.');
    const code = random().slice(0, 16), id = random(), token = random() + random();
    const {headers, collectionId} = await memberCookies(request, url, code, token);
    const account=await signedAccount(request,db);
    await db.batch([
      query(db, 'INSERT INTO rooms(code, title, owner_id) VALUES (?, ?, ?)', code, title, id),
      query(db, 'INSERT INTO members(id, room_code, token_hash, name, seat, joined_at, collection_id, account_collection_id) VALUES (?, ?, ?, ?, 0, ?, ?, ?)', id, code, await hash(token), name, Date.now(), collectionId, account?accountCollection(account):null)
    ]);
    return roomState(db, {code, title, owner_id: id}, id, headers);
  }

  const match = url.pathname.match(/^\/api\/rooms\/([a-f0-9]{16})(?:\/(join|seat|leave|remove|game))?$/);
  if (!match) return error('방을 찾을 수 없습니다.', 404);
  const [, code, action] = match;
  const room = await query(db, 'SELECT code, title, owner_id FROM rooms WHERE code = ? AND NOT EXISTS (SELECT 1 FROM local_accounts WHERE studio_code = rooms.code)', code).first();
  if (!room) return error('방을 찾을 수 없습니다. 초대 링크를 확인해 주세요.', 404);
  const member = await memberFor(request, db, code);

  if (request.method === 'GET' && !action) {
    if (!member) return json({code, title: room.title, invitation: true});
    return roomState(db, room, member.id);
  }
  if (action === 'game' && ['GET','POST'].includes(request.method)) {
    if (!member) return error('먼저 방에 참가해 주세요.', 401);
    if(gifUpload)return uploadCardGif(request,env.BUCKET,url);
    if(request.method==='GET'&&url.searchParams.has('music'))
      return gameRoomMusicResponse(db,room.code,env.BUCKET,url.searchParams.get('music'),request.headers.get('Range'));
    const art = request.method === 'GET' && url.searchParams.has('art') ? url.searchParams : null;
    let issuedToken;
    if (!art && !member.collection_id) {
      const existing = collectionToken(request);
      const token = existing || random() + random();
      const id = await hash(token);
      const linked = await query(db, 'UPDATE members SET collection_id = ? WHERE id = ? AND collection_id IS NULL', id, member.id).run();
      if (linked.meta.changes && !existing) issuedToken = token;
    }
    const account=await signedAccount(request,db);
    const collection=account?accountCollection(account):null;
    if(!art&&member.account_collection_id!==collection)
      await query(db,'UPDATE members SET account_collection_id = ? WHERE id = ?',collection,member.id).run();
    const response = await gameApi(db, room, member.id, request.method === 'GET' ? null : input, art, account?.id,collection,false,env.BUCKET);
    if (issuedToken) setCollectionCookie(response.headers, url, issuedToken);
    return response;
  }
  if (request.method !== 'POST') return error('요청을 확인해 주세요.', 405);
  if (action === 'join') {
    if (member) return roomState(db, room, member.id);
    const name = clean(input.name, 24);
    if (!name) return error('닉네임을 확인해 주세요.');
    const id = random(), token = random() + random();
    const {headers, collectionId} = await memberCookies(request, url, code, token);
    const account=await signedAccount(request,db);
    const added = await query(db, `INSERT INTO members(id, room_code, token_hash, name, seat, joined_at, collection_id, account_collection_id)
      SELECT ?, ?, ?, ?, NULL, ?, ?, ? WHERE (SELECT COUNT(*) FROM members WHERE room_code = ?) < 24`,
      id, code, await hash(token), name, Date.now(), collectionId, account?accountCollection(account):null, code).run();
    if (!added.meta.changes) return error('대기 인원이 가득 찼습니다.', 409);
    return roomState(db, room, id, headers);
  }
  if (!member) return error('먼저 방에 참가해 주세요.', 401);
  if (action === 'leave') {
    if (member.id === room.owner_id) return error('방장은 로비로 돌아가도 방장 권한이 유지됩니다.', 409);
    await query(db, 'DELETE FROM members WHERE id = ? AND room_code = ?', member.id, code).run();
    return json({ok: true}, 200, {'Set-Cookie': sessionCookie(url, code, '').replace('Max-Age=2592000','Max-Age=0')});
  }
  if (member.id !== room.owner_id) return error('방장만 참가자 역할을 배정할 수 있습니다.', 403);
  if (typeof input.id !== 'string') return error('참가자를 선택해 주세요.');
  if (action === 'remove') {
    if (input.id === room.owner_id) return error('방장은 내보낼 수 없습니다.', 409);
    await query(db, 'DELETE FROM members WHERE id = ? AND room_code = ?', input.id, code).run();
    return roomState(db, room, member.id);
  }
  if (action !== 'seat' || (input.seat !== null && !(Number.isInteger(input.seat) && input.seat >= 0 && input.seat <= 4))) return error('유효한 자리를 선택해 주세요.');
  try {
    const changed = await query(db, 'UPDATE members SET seat = ? WHERE id = ? AND room_code = ?', input.seat, input.id, code).run();
    if (!changed.meta.changes) return error('참가자가 방에 없습니다.', 404);
  } catch (e) {
    if (/UNIQUE constraint/i.test(String(e))) return error('이미 사용 중인 자리입니다.', 409);
    throw e;
  }
  return roomState(db, room, member.id);
}

function pagesResponse(response) {
  const headers = new Headers(response.headers);
  headers.set('Access-Control-Allow-Origin', pagesOrigin);
  headers.set('Access-Control-Allow-Credentials', 'true');
  headers.append('Vary', 'Origin');
  headers.delete('Set-Cookie');
  for (const cookie of response.headers.getSetCookie()) {
    headers.append('Set-Cookie', pagesCookiePrefix + cookie.replace('; SameSite=Lax', '; SameSite=None; Partitioned'));
  }
  return new Response(response.body, {status:response.status, headers});
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isApi = url.pathname.startsWith('/api/');
    const isGif = cardGifPath(url.pathname);
    const pages = (isApi || isGif) && fromPages(request, url);
    if (request.method === 'OPTIONS' && (isApi || isGif)) {
      const method = request.headers.get('Access-Control-Request-Method');
      const requestedHeaders = (request.headers.get('Access-Control-Request-Headers') || '').toLowerCase().split(',');
      const supported = requestedHeaders.every(name => ['', 'content-type', 'range'].includes(name.trim()));
      if (!pages || !supported || !(isApi ? ['GET','POST'] : ['GET','HEAD']).includes(method)) {
        return error('이 요청을 허용할 수 없습니다.', 403);
      }
      return pagesResponse(new Response(null, {status:204, headers:{
        'Access-Control-Allow-Methods': isApi ? 'GET, POST' : 'GET, HEAD',
        'Access-Control-Allow-Headers':'Content-Type, Range',
        'Access-Control-Max-Age':'600'
      }}));
    }
    try {
      if (isApi || (isGif && ['GET','HEAD'].includes(request.method))) {
        const response = isApi ? await api(request, env, url) : await cardGifResponse(request, env.BUCKET, url.pathname);
        if (isApi && url.searchParams.has('art')) response.headers.append('Vary', 'Origin, Referer, Sec-Fetch-Dest');
        return pages ? pagesResponse(response) : response;
      }
      const route = url.pathname==='/studio'||/^\/room\/[a-f0-9]{16}\/game\/?$/.test(url.pathname) ? '/game.html' : url.pathname === '/' || /^\/room\/[a-f0-9]{16}\/?$/.test(url.pathname) ? '/index.html' : url.pathname;
      if (env.ASSETS) {
        url.pathname = route;
        const asset = await env.ASSETS.fetch(new Request(url,request));
        if (!asset.headers.get('Content-Type')?.includes('text/html')) return asset;
        const headers = new Headers(asset.headers);
        for (const [name,value] of Object.entries(baseHeaders)) headers.set(name,value);
        return new Response(asset.body,{status:asset.status,headers});
      }
      const asset = Object.hasOwn(assets, route) ? assets[route] : null;
      if (!asset) return new Response('페이지를 찾을 수 없습니다.', {status: 404, headers: baseHeaders});
      const body=asset.base64?Uint8Array.from(atob(asset.base64),byte=>byte.charCodeAt(0)):asset.body;
      const headers={...baseHeaders,'Content-Type':asset.type};
      if(asset.type.startsWith('audio/')){
        const size=body.byteLength;
        headers['Accept-Ranges']='bytes';
        headers['Content-Length']=String(size);
        const requested=request.headers.get('Range');
        if(request.method==='GET'&&requested){
          const range=/^bytes=(\d*)-(\d*)$/.exec(requested);
          const start=range?.[1]?Number(range[1]):range?.[2]?Math.max(0,size-Number(range[2])):size;
          const end=range?.[1]&&range[2]?Math.min(size-1,Number(range[2])):size-1;
          if(!range||!Number.isSafeInteger(start)||start>end)
            return new Response(null,{status:416,headers:{...baseHeaders,'Content-Range':'bytes */'+size}});
          return new Response(body.subarray(start,end+1),{status:206,headers:{...headers,
            'Content-Length':String(end-start+1),'Content-Range':`bytes ${start}-${end}/${size}`}});
        }
      }
      return new Response(request.method==='HEAD'?null:body,{headers});
    } catch (e) {
      console.error('Room operation failed', e);
      const response = error('방 서버에서 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.', 500);
      return pages ? pagesResponse(response) : response;
    }
  }
};
