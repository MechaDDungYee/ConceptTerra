export function bindFileDrop(target,input,onError){
  let depth=0;
  const isFileDrag=event=>Array.from(event.dataTransfer?.types||[]).includes('Files');
  const disabled=()=>input.matches(':disabled')||target.matches(':disabled');
  const clear=()=>{
    depth=0;
    delete target.dataset.fileDragActive;
  };
  target.addEventListener('dragenter',event=>{
    if(!isFileDrag(event))return;
    event.preventDefault();
    if(disabled())return;
    depth++;
    target.dataset.fileDragActive='';
  });
  target.addEventListener('dragover',event=>{
    if(!isFileDrag(event))return;
    event.preventDefault();
    event.dataTransfer.dropEffect=disabled()?'none':'copy';
  });
  target.addEventListener('dragleave',()=>{
    if(depth>0&&--depth===0)clear();
  });
  target.addEventListener('drop',event=>{
    clear();
    const files=event.dataTransfer?.files;
    if(!files?.length&&!isFileDrag(event))return;
    event.preventDefault();
    event.stopPropagation();
    if(disabled()||!files?.length)return;
    if(!input.multiple&&files.length>1){
      onError('파일을 한 번에 하나만 놓아 주세요.');
      return;
    }
    input.files=files;
    input.dispatchEvent(new Event('input',{bubbles:true,composed:true}));
    input.dispatchEvent(new Event('change',{bubbles:true}));
  });
}
