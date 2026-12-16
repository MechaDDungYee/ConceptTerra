import {gridDistance,gridValid} from './grid.js';

const resting={x:0,y:0};
const translate=({x,y})=>'translate('+x+'px, '+y+'px)';
const delta=(from,to)=>({x:to.x-from.x,y:to.y-from.y});
const mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
const boundsOf=(rects)=>({
  left:Math.min(...rects.map(rect=>rect.left)),right:Math.max(...rects.map(rect=>rect.right)),
  top:Math.min(...rects.map(rect=>rect.top)),bottom:Math.max(...rects.map(rect=>rect.bottom))
});
const shift=(box,p)=>({left:box.left+p.x,right:box.right+p.x,top:box.top+p.y,bottom:box.bottom+p.y});

export function actionApproach(from,to,separation,mutual){
  if(!gridValid(from)||!gridValid(to))return 0;
  const distance=gridDistance(from,to);
  if(!distance||!Number.isFinite(separation))return 0;
  const fraction=Math.max(0,1-Math.max(1,separation)/distance);
  return mutual?fraction/2:fraction;
}

export function actionFacing(from,target,defaultFacing){
  if(!target)return defaultFacing;
  const dx=target.x-from.x;
  return Math.abs(dx)>1?Math.sign(dx):defaultFacing;
}

export function actionFraming(rects,width,height){
  const {left,right,top,bottom}=boundsOf(rects);
  const usableWidth=width*.89,usableHeight=height*.59;
  const scale=Math.min(2.65,usableWidth/Math.max(1,right-left),usableHeight/Math.max(1,bottom-top));
  return {scale,x:width/2-(left+right)*scale/2,y:height*.54-(top+bottom)*scale/2};
}

export function battleCinematic({board,world,tiles,actors,reproject},art){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const moves=new Map(),actorsInScene=new Map();
  let width,height,origin,positions,focus,resize;
  const playing=()=>world.isConnected;
  const slide=(node,from,to,time)=>{
    const previous=moves.get(node);
    const first=previous?getComputedStyle(node).transform:from;
    previous?.cancel();
    node.style.transform=to;
    moves.delete(node);
    if(!time||reduced.matches)return Promise.resolve();
    const motion=node.animate([{transform:first},{transform:to}],{duration:time,easing:'cubic-bezier(.22,.7,.26,1)'});
    moves.set(node,motion);
    return motion.finished.catch(()=>{}).finally(()=>{if(moves.get(node)===motion)moves.delete(node);});
  };
  const point=pos=>positions[pos];
  const place=(node,rect)=>Object.assign(node.style,{
    left:rect.left-origin.left+'px',top:rect.top-origin.top+'px',width:rect.width+'px',height:rect.height+'px'
  });
  function collect(entry){
    if(actorsInScene.has(entry.id))return actorsInScene.get(entry.id);
    const actor=actors.get(entry.id);
    if(!actor||!actor.token.isConnected)return null;
    const {token,sprite,box}=actor;
    const tokenRect=token.getBoundingClientRect();
    const artRect=box?.getBoundingClientRect();
    const rects=[tokenRect,...(sprite?.isConnected&&artRect?.width?[artRect]:[])];
    const limits=boundsOf(rects);
    const holder=document.createElement('div');
    holder.className='battle-cinematic-actor';
    const nodes=[token,...(sprite?.isConnected&&artRect?.width?[sprite]:[])];
    const originals=nodes.map(node=>({node,parent:node.parentNode,next:node.nextSibling,style:node.getAttribute('style')}));
    const src=sprite?.getAttribute('src');
    holder.append(...nodes);
    world.append(holder);
    token.classList.add('battle-cinematic-token');
    place(token,tokenRect);
    if(nodes.length>1)place(sprite,artRect);
    const start=gridValid(entry.pos)?entry.pos:actor.pos;
    const offset=delta(point(actor.pos),point(start));
    const record={holder,actor,originals,src,offset,start,entry,
      box:{left:limits.left-origin.left,right:limits.right-origin.left,top:limits.top-origin.top,bottom:limits.bottom-origin.top},
      pose(next){
        if(next==='attack'||next==='ready'||next==='clash')delete holder.dataset.impact;
        holder.dataset.pose=next;
        if(nodes.length<2)return;
        const image=art(entry,next)||src;
        if(image&&sprite.getAttribute('src')!==image)sprite.src=image;
      }};
    holder.style.transform=translate(offset);
    actorsInScene.set(entry.id,record);
    return record;
  }
  function focusOn(rects,duration){
    if(!rects.length)return Promise.resolve();
    const {x,y,scale}=actionFraming(rects,width,height);
    return slide(world,getComputedStyle(world).transform,'translate('+x+'px, '+y+'px) scale('+scale+')',duration);
  }
  function reset(keepStage=false){
    resize?.disconnect();resize=null;
    for(const motion of moves.values())motion.cancel();
    moves.clear();
    for(const {actor,originals,src,holder} of actorsInScene.values()){
      actor.token.classList.remove('battle-cinematic-token');
      if(src&&actor.sprite.getAttribute('src')!==src)actor.sprite.src=src;
      for(const {node,parent,next,style} of originals){
        parent.insertBefore(node,next?.parentNode===parent?next:null);
        if(style===null)node.removeAttribute('style');
        else node.setAttribute('style',style);
      }
      holder.remove();
    }
    actorsInScene.clear();
    world.style.removeProperty('transform');
    focus=null;
    if(!keepStage){
      board.removeAttribute('data-cinematic');
      reproject();
    }
  }
  function start(entry){
    if(!playing())return Promise.resolve();
    reset(true);
    board.dataset.cinematic='';
    origin=world.getBoundingClientRect();
    ({width,height}=origin);
    positions=tiles.map(tile=>{
      const rect=tile.getBoundingClientRect();
      return {x:rect.left+rect.width/2-origin.left,y:rect.top+rect.height/2-origin.top};
    });
    const left=collect(entry.left);
    const opponents=entry.right.map(collect).filter(Boolean);
    const right=opponents[0];
    // Include splash or redirected victims in the camera frame before any hit resolves.
    for(const step of [...(entry.leftSteps||[]),...(entry.rightSteps||[])])
      for(const impact of step.impacts||[])collect(impact.unit);
    const tile=gridValid(entry.focusTile)?entry.focusTile:null;
    const target=tile??right?.start;
    const mutual=entry.kind==='clash'&&!!right;
    const travel=left?actionApproach(left.start,target,entry.separation,mutual):0;
    if(left&&travel){
      left.arrival=mix(left.offset,delta(point(left.actor.pos),point(target)),travel);
      if(mutual)right.arrival=mix(right.offset,delta(point(right.actor.pos),point(left.start)),travel);
    }
    aim(entry.left,entry.right,tile);
    if(left){left.pose('ready');left.holder.dataset.side='left';}
    for(const enemy of opponents){enemy.pose('idle');enemy.holder.dataset.side='right';}
    const visible=[...actorsInScene.values()];
    focus=visible.map(actor=>shift(actor.box,actor.arrival||actor.offset));
    if(tile!==null){
      const {x,y}=point(tile);
      focus.push({left:x-12,right:x+12,top:y-12,bottom:y+12});
    }
    const duration=470;
    resize=new ResizeObserver(()=>{
      const w=world.clientWidth,h=world.clientHeight;
      if(w===width&&h===height)return;
      width=w;height=h;
      void focusOn(focus||[],0);
    });
    // client dimensions exclude device-pixel rounding from transformed bounding boxes.
    width=world.clientWidth;height=world.clientHeight;
    resize.observe(world);
    return Promise.all([focusOn(focus,duration),...visible.filter(actor=>actor.arrival).map(actor=>
      slide(actor.holder,translate(actor.offset),translate(actor.arrival),duration))]);
  }
  function aim(source,targets,tile){
    const striker=actorsInScene.get(source?.id);
    if(!striker)return;
    const opponents=targets.map(entry=>actorsInScene.get(entry.id)).filter(record=>record&&record!==striker);
    const position=({actor,offset,arrival})=>({x:point(actor.pos).x+(arrival||offset).x});
    const from=position(striker);
    const target=gridValid(tile)?point(tile):opponents[0]&&position(opponents[0]);
    const face=(record,direction)=>record.holder.style.setProperty('--sprite-facing',String(direction*record.actor.nativeFacing));
    const friendlyFacing=striker.actor.enemy?-1:1;
    const direction=actionFacing(from,target,friendlyFacing);
    face(striker,direction);
    for(const opponent of opponents)face(opponent,actionFacing(position(opponent),from,-direction));
  }
  function actor(entry){
    const record=actorsInScene.get(entry.id);
    return {pose:next=>record?.pose(next)};
  }
  function pulse(entries,kind){
    const holders=entries.map(entry=>actorsInScene.get(entry.id)?.holder).filter(Boolean);
    for(const holder of holders){
      holder.removeAttribute('data-impact');
      void holder.offsetWidth;
      holder.dataset.impact=kind;
    }
  }
  async function finish(){
    if(!playing()){reset();return;}
    const current=getComputedStyle(world).transform;
    await Promise.all([slide(world,current,'none',350),...[...actorsInScene.values()].map(actor=>
      slide(actor.holder,getComputedStyle(actor.holder).transform,translate(resting),350))]);
  }
  return {board,playing,start,actor,aim,pulse,finish,reset};
}
