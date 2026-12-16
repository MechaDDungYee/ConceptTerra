const graphemes = typeof Intl.Segmenter==='function' ? new Intl.Segmenter('ko') : null;
const sentences = typeof Intl.Segmenter==='function' ? new Intl.Segmenter('ko',{granularity:'sentence'}) : null;

export function dialoguePages(message){
  const pages=[];
  const limit=64;
  const characters=text=>graphemes ? [...graphemes.segment(text)].map(({segment})=>segment) : Array.from(text);
  for(const paragraph of message.trim().split(/\n+/u)){
    if(!paragraph.trim())continue;
    const chunks=sentences ? [...sentences.segment(paragraph)].map(({segment})=>segment) :
      paragraph.match(/[^.!?。！？]+[.!?。！？]*|[.!?。！？]+/gu)||[];
    for(const chunk of chunks){
      const piece=chunk.trim();
      if(!piece)continue;
      let remaining=characters(piece);
      while(remaining.length>limit){
        let breakAt=limit;
        for(let index=limit;index>=limit/2;index--){
          if(/\s/u.test(remaining[index])){breakAt=index;break;}
        }
        pages.push(remaining.slice(0,breakAt).join('').trim());
        remaining=remaining.slice(breakAt);
        while(remaining.length&&/\s/u.test(remaining[0]))remaining.shift();
      }
      if(remaining.length)pages.push(remaining.join(''));
    }
  }
  return pages.length ? pages : [''];
}
