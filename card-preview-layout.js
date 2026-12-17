export function fitCardPreview(rect,viewport){
  const margin=Math.min(8,viewport.width/2,viewport.height/2);
  const width=Math.min(Math.max(0,rect.width),viewport.width-2*margin);
  const height=Math.min(Math.max(0,rect.height),viewport.height-2*margin);
  const left=Math.max(viewport.left+margin,Math.min(rect.left,viewport.left+viewport.width-width-margin));
  const top=Math.max(viewport.top+margin,Math.min(rect.top,viewport.top+viewport.height-height-margin));
  return {width,height,left,top};
}

export function positionKeywordHelp(anchor,size,viewport){
  const margin=Math.min(8,viewport.width/2,viewport.height/2);
  const above=anchor.top-viewport.top-margin;
  const below=viewport.top+viewport.height-margin-anchor.bottom;
  const top=below>=size.height+6||below>=above?anchor.bottom+6:anchor.top-size.height-6;
  return fitCardPreview({...size,left:anchor.left,top},viewport);
}

const previews=new WeakMap();
function viewportRect(){
  const viewport=window.visualViewport;
  return {left:viewport?.offsetLeft??0,top:viewport?.offsetTop??0,
    width:viewport?.width??document.documentElement.clientWidth,
    height:viewport?.height??document.documentElement.clientHeight};
}

function refitPreviews(){
  for(const panel of document.querySelectorAll('.card-preview-frame'))previews.get(panel)?.fit();
}

export function attachCardPreviewResize(panel,{mode='inline',onResizeStart=()=>{}}={}){
  panel.classList.add('card-preview-frame');
  const surface=document.createElement('div');
  surface.className='card-preview-surface';
  surface.append(...panel.childNodes);
  panel.append(surface);
  let anchor, preferredWidth=680,preferredHeight,dragging;
  const visible=()=>panel.isConnected&&panel.getClientRects().length>0;
  const isInline=mode==='inline';
  const fit=(origin)=>{
    if(!visible())return;
    const viewport=viewportRect();
    const availableWidth=isInline?Math.min(panel.parentElement.clientWidth,viewport.width):viewport.width;
    const fitted=fitCardPreview({width:preferredWidth,height:preferredHeight??viewport.height,left:0,top:0},
      {...viewport,width:availableWidth});
    panel.style.width=fitted.width+'px';
    panel.style.height=preferredHeight==null?'':fitted.height+'px';
    panel.style.maxHeight=(viewport.height-16)+'px';
    if(isInline)return;
    const box=anchor?.getBoundingClientRect();
    const {width,height}=panel.getBoundingClientRect();
    const middle=viewport.left+(viewport.width-width)/2;
    const centerTop=viewport.top+(viewport.height-height)/2;
    let left=middle,top=centerTop;
    if(box&&mode==='side'&&viewport.width>690){
      left=box.left>=viewport.left+width+16?box.left-width-6:box.right+6;
      top=box.top;
    }else if(box&&mode==='intent'){
      left=box.left+(box.width-width)/2;
      const below=viewport.top+viewport.height-box.bottom,above=box.top-viewport.top;
      top=below>=height+16||below>=above?box.bottom+8:box.top-height-8;
    }
    const position=fitCardPreview({width,height,left:origin?.left??left,top:origin?.top??top},viewport);
    panel.style.left=position.left+'px';
    panel.style.top=position.top+'px';
  };
  const resize=(rect,x,y,horizontal,vertical)=>{
    if(horizontal)preferredWidth=Math.max(260,rect.width+x);
    if(vertical)preferredHeight=Math.max(160,rect.height+y);
    fit(rect);
  };
  for(const [edge,label] of [
    ['right','카드 미리보기 너비 조절'],
    ['bottom','카드 미리보기 높이 조절'],
    ['corner','카드 미리보기 너비 및 높이 조절']
  ]){
    const grip=document.createElement('button');
    const horizontal=edge!=='bottom',vertical=edge!=='right';
    grip.type='button';
    grip.className='card-preview-grip card-preview-grip-'+edge;
    grip.setAttribute('aria-label',label);
    grip.title=label;
    grip.addEventListener('pointerdown',event=>{
      if(event.button!==0)return;
      event.preventDefault();
      event.stopPropagation();
      onResizeStart();
      dragging={id:event.pointerId,x:event.clientX,y:event.clientY,rect:panel.getBoundingClientRect()};
      grip.setPointerCapture(event.pointerId);
    });
    grip.addEventListener('pointermove',event=>{
      if(dragging?.id!==event.pointerId)return;
      resize(dragging.rect,event.clientX-dragging.x,event.clientY-dragging.y,horizontal,vertical);
    });
    grip.addEventListener('lostpointercapture',()=>{dragging=null;});
    grip.addEventListener('click',event=>event.stopPropagation());
    grip.addEventListener('keydown',event=>{
      const x=event.key==='ArrowLeft'?-24:event.key==='ArrowRight'?24:0;
      const y=event.key==='ArrowUp'?-24:event.key==='ArrowDown'?24:0;
      if(!x&&!y)return;
      event.preventDefault();
      onResizeStart();
      resize(panel.getBoundingClientRect(),x,y,horizontal&&!!x,vertical&&!!y);
    });
    panel.append(grip);
  }
  surface.addEventListener('cardpreviewchange',()=>{surface.scrollTop=0;fit();});
  surface.addEventListener('toggle',event=>{
    const details=event.target;
    if(details.tagName!=='DETAILS')return;
    requestAnimationFrame(()=>{
      if(!visible())return;
      fit();
      if(!details.open||!surface.contains(details))return;
      const summary=details.querySelector(':scope > summary');
      if(!summary)return;
      const viewport=surface.getBoundingClientRect();
      const heading=summary.getBoundingClientRect();
      const detailBottom=details.getBoundingClientRect().bottom;
      const revealBottom=Math.min(detailBottom,heading.bottom+96);
      if(revealBottom>viewport.bottom-8){
        surface.scrollTop+=revealBottom-viewport.bottom+8;
      }
    });
  },true);
  surface.addEventListener('load',event=>{
    if(event.target.tagName==='IMG'&&!dragging)fit();
  },true);
  const editor={surface,fit:()=>fit(),show(nextAnchor){anchor=nextAnchor;fit();},get resizing(){return !!dragging;}};
  previews.set(panel,editor);
  return editor;
}

if(typeof window!=='undefined'){
  window.addEventListener('resize',refitPreviews);
  window.visualViewport?.addEventListener('resize',refitPreviews);
  window.visualViewport?.addEventListener('scroll',refitPreviews);
}
