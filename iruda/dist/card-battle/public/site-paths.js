import {createIrudaSession} from './iruda-session.js';

export const isStudio = false;
export const homePath = '/';
export const roomCode = 'iruda';
export const roomPath = () => homePath;
export const assetPath = path => '/card-battle/public' + path;
export const isRemoteMedia = () => false;
export const studioPath = homePath;
export const parseRoomInput = () => undefined;

const battleToken = globalThis.location?.hash.slice(1) || '';
let session;
try {
  const data = JSON.parse(sessionStorage.getItem('iruda-card-battle:' + battleToken));
  if (data?.allies?.length === 4) {
    session = createIrudaSession(data, result => {
      parent.postMessage({type:'iruda-battle-finished',token:battleToken,result},location.origin);
    });
  }
} catch (error) {
  console.error('Could not start Iruda battle',error);
}

export function serverPath(path) {
  if (!path.startsWith('/api/rooms/iruda/game?')) return path;
  const params = new URLSearchParams(path.split('?')[1]);
  return session?.art(params.get('unit'),params.get('art')) || '';
}

export async function serverFetch(path,options) {
  if (!path.startsWith('/api/rooms/iruda/game'))
    return Response.json({error:'이 메뉴는 이루다 1팀 전투에서 사용할 수 없어요.'},{status:404});
  if (!session)
    return Response.json({error:'도깨비에서 출전 대원을 편성한 뒤 전투에 입장하세요.'},{status:400});
  if (!options?.body) return Response.json(session.view());
  try { return Response.json(session.dispatch(JSON.parse(options.body))); }
  catch(error) { return Response.json({error:error.message},{status:400}); }
}
