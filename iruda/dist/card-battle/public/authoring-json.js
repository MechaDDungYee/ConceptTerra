export function jsonSourceLine(text,offset){
  return (text.slice(0,offset).match(/\r\n|[\r\n]/g)?.length??0)+1;
}

export function jsonSyntaxMessage(text,error){
  const position=error.message.match(/\bposition (\d+)/i);
  const line=error.message.match(/\bline (\d+)/i);
  const number=line?.[1]??(position?jsonSourceLine(text,Number(position[1])):
    /unexpected end/i.test(error.message)?jsonSourceLine(text,text.length):null);
  return (number?number+'줄 · ':'')+'JSON 문법을 확인하세요. 따옴표, 쉼표, 괄호를 점검하세요.';
}

// Paths are relative to the original document, before the server filters any rows.
export function jsonDiagnosticLines(text,diagnostics){
  if(!diagnostics.length)return [];
  const key=path=>JSON.stringify(path);
  const wanted=new Set(diagnostics.flatMap(({path})=>[key(path),key(path.slice(0,-1))]));
  const offsets=new Map();
  const stack=[];
  const tokens=/"(?:[^"\\]+|\\[\s\S])*"|[{}\[\]:,]|[^{}\[\]:,\s]+/g;
  for(const token of text.matchAll(tokens)){
    const value=token[0], parent=stack.at(-1);
    if(value==='}'||value===']'){stack.pop();continue;}
    if(value===':'||value===',')continue;
    if(parent?.object&&parent.property===undefined){
      parent.property=JSON.parse(value);
      parent.offset=token.index;
      continue;
    }
    const path=parent?[...parent.path,parent.object?parent.property:parent.index++]:[];
    const id=key(path);
    if(wanted.has(id))offsets.set(id,parent?.object?parent.offset:token.index);
    if(parent?.object)parent.property=undefined;
    if(value==='{'||value==='[')stack.push({path,object:value==='{',index:0});
  }
  // Calculate all line numbers in one pass, even when a file has many errors.
  const starts=[0];
  for(const newline of text.matchAll(/\r\n|[\r\n]/g))starts.push(newline.index+newline[0].length);
  const byOffset=new Map();
  let line=1;
  for(const offset of [...new Set(offsets.values())].sort((a,b)=>a-b)){
    while(line<starts.length&&starts[line]<=offset)line++;
    byOffset.set(offset,line);
  }
  return diagnostics.map(item=>{
    const offset=offsets.get(key(item.path))??offsets.get(key(item.path.slice(0,-1)));
    return {...item,line:byOffset.get(offset)};
  });
}
