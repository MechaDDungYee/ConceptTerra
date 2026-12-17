const pagesOrigin = 'https://mechaddungyee.github.io';
const backend = 'https://conceptterra-last-passengers.vcorea-kr.chatgpt.site';
const pagesBase = globalThis.location?.origin === pagesOrigin ? '/ConceptTerra' : '';
const queryRoom = new URLSearchParams(globalThis.location?.search).get('room') || '';

export const homePath = pagesBase + '/';
export const studioPath = pagesBase ? pagesBase + '/studio/' : '/studio';
export const isStudio = globalThis.location?.pathname.replace(/\/$/, '') === studioPath.replace(/\/$/, '');
export const roomCode = pagesBase
  ? (/^[a-f0-9]{16}$/.test(queryRoom) ? queryRoom : undefined)
  : globalThis.location?.pathname.match(/^\/room\/([a-f0-9]{16})(?:\/game)?\/?$/)?.[1];
export const roomPath = (code, game = false) => pagesBase
  ? pagesBase + (game ? '/game.html' : '/') + '?room=' + code
  : '/room/' + code + (game ? '/game' : '');
export const assetPath = path => pagesBase + path;
export const serverPath = path => pagesBase && path.startsWith('/') ? backend + path : path;
export const serverFetch = (path, options) => fetch(serverPath(path),
  pagesBase ? {...options, credentials: 'include'} : options);
export const isRemoteMedia = path => !!pagesBase && path?.startsWith(backend + '/api/');

export function parseRoomInput(value) {
  const input = value.trim();
  if (/^[a-f0-9]{16}$/i.test(input)) return input.toLowerCase();
  try {
    const url = new URL(input);
    if (!['http:', 'https:'].includes(url.protocol)) return;
    const code = url.pathname.match(/^\/room\/([a-f0-9]{16})(?:\/game)?\/?$/i)?.[1]
      || (url.origin === pagesOrigin && /^\/ConceptTerra\/(?:game\.html)?$/.test(url.pathname)
        ? url.searchParams.get('room') : '');
    if (/^[a-f0-9]{16}$/i.test(code || '')) return code.toLowerCase();
  } catch {
    return;
  }
}
