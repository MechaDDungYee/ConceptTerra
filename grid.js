// Board geometry adapted from ConceptTerra, 이루다 소설/게임 UI 프로토타입/app.js
// Reference: ba5fba3c050428f68d9c2b95e4d25563f300b70b (movement, targeting and displacement).
export const gridWidth = 8;
export const gridHeight = 5;
export const gridSize = gridWidth * gridHeight;
export const gridValid = p => Number.isInteger(p) && p >= 0 && p < gridSize;
export const gridPoint = p => ({x: p % gridWidth, y: Math.floor(p / gridWidth)});
export const gridIndex = (x,y) => x >= 0 && x < gridWidth && y >= 0 && y < gridHeight ? y * gridWidth + x : -1;
export function gridLineOfSight(from,to,walls=[]){
  if(!gridValid(from)||!gridValid(to)||from===to)return true;
  const start=gridPoint(from),end=gridPoint(to);
  const dx=end.x-start.x,dy=end.y-start.y;
  const steps=Math.max(Math.abs(dx),Math.abs(dy));
  for(let i=1;i<steps;i++){
    const x=Math.round(start.x+dx*i/steps),y=Math.round(start.y+dy*i/steps);
    if(walls.includes(gridIndex(x,y)))return false;
  }
  return true;
}
export function gridCardHasReach(card,from,to,walls=[]){
  if(card?.boardReach)return from!==to||card.targetSide==='any';
  return gridCardInRange(card,from,to)&&(card.ignoreWalls||card.target==='tile'||gridLineOfSight(from,to,walls));
}
export function gridDistance(a,b) {
  const one=gridPoint(a), two=gridPoint(b);
  return Math.abs(one.x-two.x)+Math.abs(one.y-two.y);
}
export function gridNeighbors(p) {
  const {x,y}=gridPoint(p);
  return [gridIndex(x+1,y),gridIndex(x-1,y),gridIndex(x,y+1),gridIndex(x,y-1)].filter(gridValid);
}
export const gridTravelCost = (path,slowTiles=[]) => path.reduce((cost,pos)=>cost+(slowTiles.includes(pos)?2:1),0);
export function gridPaths(origin,limit,blocked,slowTiles=[]) {
  const paths=new Map([[origin,[]]]);
  const distances=new Map([[origin,0]]);
  const queue=[origin];
  for(const pos of queue){
    const path=paths.get(pos);
    const distance=distances.get(pos);
    for(const next of gridNeighbors(pos)){
      const cost=distance+(slowTiles.includes(next)?2:1);
      if(cost>limit||blocked.has(next)||cost>=(distances.get(next)??Infinity))continue;
      paths.set(next,[...path,next]);
      distances.set(next,cost);
      queue.push(next);
    }
  }
  return paths;
}
export function gridDisplacement(source,target,pull=false){
  const a=gridPoint(source), b=gridPoint(target);
  const dx=b.x-a.x,dy=b.y-a.y;
  const sx=Math.abs(dx)>=Math.abs(dy)?Math.sign(dx)||1:0;
  const sy=sx?0:Math.sign(dy)||1;
  const sign=pull?-1:1;
  return gridIndex(b.x+sx*sign,b.y+sy*sign);
}
export function gridInRange(range, from, to) {
  return gridRangeAt(range,gridDistance(from,to));
}
export function gridRangeAt(range,distance) {
  if(!range.trim())return false;
  return range.split(',').some(part=>{
    const [min,max=min]=part.trim().split(/[~–-]/).map(Number);
    return distance>=min&&distance<=max;
  });
}

export const rangeShapes = {distance:'숫자 사거리',rectangle:'사각형',circle:'원',cross:'십자',custom:'직접 지정'};
export const maxRangeX=gridWidth-1, maxRangeY=gridHeight-1;
export const customRangeRadius=7;
export const maxRangeRadius=Math.ceil(Math.hypot(maxRangeX,maxRangeY));
export function gridShapeAt(shape,dx,dy){
  if(dx===0&&dy===0)return true;
  if(shape.kind==='rectangle')return Math.abs(dx)<=shape.x&&Math.abs(dy)<=shape.y;
  if(shape.kind==='circle')return dx*dx+dy*dy<=shape.radius*shape.radius;
  if(shape.kind==='cross')return (!dx||!dy)&&Math.abs(dx)+Math.abs(dy)<=shape.radius;
  return shape.kind==='custom'&&shape.cells.some(([x,y])=>x===dx&&y===dy);
}
export function gridCardInRange(card,from,to){
  if(!card)return false;
  if(card.straightLine){
    const a=gridPoint(from),b=gridPoint(to);
    if(a.x!==b.x&&a.y!==b.y)return false;
  }
  if(!card.rangeShape)return gridNumericRangeAt(card,gridDistance(from,to));
  const a=gridPoint(from),b=gridPoint(to);
  const dx=b.x-a.x,dy=b.y-a.y,offset=card.rangeOffset||0;
  const shape=card.rangeShape;
  if(!offset)return gridShapeAt(shape,dx,dy);
  for(let x=-Math.abs(offset);x<=Math.abs(offset);x++){
    const span=Math.abs(offset)-Math.abs(x);
    for(let y=-span;y<=span;y++){
      const inside=gridShapeAt(shape,dx+x,dy+y);
      if(offset>0&&inside||offset<0&&!inside)return offset>0;
    }
  }
  return offset<0;
}
function gridNumericRangeAt(card,distance){
  if(!card.rangeOffset)return gridRangeAt(card.range,distance);
  return card.range.split(',').some(part=>{
    const [min,max=min]=part.trim().split(/[~–-]/).map(Number);
    return distance>=min&&distance<=Math.max(min,Math.min(12,max+card.rangeOffset));
  });
}

// Use the farthest reachable separation on the line of approach.
export function gridActionSeparation(from,to,card,opposing){
  const distance=gridDistance(from,to);
  if(distance<=1||card?.boardReach||opposing?.boardReach)return distance;
  const start=gridPoint(from),end=gridPoint(to);
  const dx=end.x-start.x,dy=end.y-start.y;
  const candidates=[card,opposing].filter(item=>item&&(!item.straightLine||!dx||!dy));
  let separation=1;
  for(const item of candidates.filter(item=>!item.rangeShape&&typeof item.range==='string')){
    for(let gap=distance;gap>separation;gap--){
      if(!gridNumericRangeAt(item,gap))continue;
      separation=gap;
      break;
    }
  }
  const steps=Math.max(Math.abs(dx),Math.abs(dy));
  for(let i=steps;i>=1;i--){
    const offsetX=Math.round(Math.abs(dx)*i/steps)*Math.sign(dx);
    const offsetY=Math.round(Math.abs(dy)*i/steps)*Math.sign(dy);
    const gap=Math.abs(offsetX)+Math.abs(offsetY);
    if(gap<=separation)break;
    if((card?.rangeShape&&gridCardInRange(card,from,gridIndex(start.x+offsetX,start.y+offsetY)))||
      (opposing?.rangeShape&&gridCardInRange(opposing,to,gridIndex(end.x-offsetX,end.y-offsetY))))return gap;
  }
  return separation;
}
export function gridCardRangeLabel(card){
  const shape=card.rangeShape;
  const adjustment=card.rangeOffset;
  if(adjustment)return gridCardRangeLabel({...card,rangeOffset:0})+' '+(adjustment>0?'+':'')+adjustment;
  if(!shape)return card.range+'칸';
  if(shape.kind==='rectangle')return '사각형 '+(shape.x*2+1)+'×'+(shape.y*2+1)+'칸';
  if(shape.kind==='circle')return '원 · 반경 '+shape.radius+'칸';
  if(shape.kind==='cross')return '십자 · 중심에서 '+shape.radius+'칸';
  return '직접 지정 · 주변 '+shape.cells.length+'칸';
}

function changePowerCoefficients(card,rules){
  const expressions=card.hitPowerExpressions;
  if(!expressions?.length)return expressions;
  return expressions.map((expression,index)=>{
    for(const {hit,hitIndex,from,to,occurrence,rateMode,rate} of rules){
      const selected={first:0,second:1,last:expressions.length-1,number:hitIndex-1}[hit];
      if(hit!=='all'&&selected!==index)continue;
      let seen=0;
      function visit(node){
        if(node?.type==='math'){
          if(node.terms)return {...node,terms:node.terms.map(visit)};
          return {...node,left:visit(node.left),right:visit(node.right)};
        }
        if(node?.type!=='powerCoefficient'||from!=='any'&&node.stat!==from)return node;
        seen++;
        if(occurrence&&seen!==occurrence)return node;
        const nextRate=rateMode==='set'?rate:rateMode==='add'?node.rate+rate:
          rateMode==='percent'?node.rate*(100+rate)/100:node.rate;
        return {...node,stat:to||node.stat,rate:nextRate};
      }
      expression=visit(expression);
    }
    return expression;
  });
}
export function projectBattleCard(original,rules=[],round,scope='planned'){
  if(!original)return {card:original,used:[]};
  let card=original;
  const used=[];
  for(const [index,rule] of rules.entries()){
    if(rule.start>round||rule.through!==null&&rule.through<round||rule.scope!=='any'&&rule.scope!==scope||
      rule.role!=='any'&&rule.role!==original.role||
      rule.cardId&&![original.id,original.tagOrigin,original.shareOrigin].includes(rule.cardId)||
      rule.cardTag&&!original.cardTags?.includes(rule.cardTag))continue;
    const {range,splash,target,faction,hitMode,noAttackDamage,flags,coefficients}=rule.patch;
    const fixedTarget=['guard','counter','evade'].includes(card.role);
    const changeRange=(base,change)=>change.mode==='set'?
      {...base,range:change.range,rangeShape:change.rangeShape,rangeOffset:0}:
      {...base,rangeOffset:Math.max(-12,Math.min(12,(base.rangeOffset||0)+change.delta))};
    card={...card,...flags};
    if(range)card={...changeRange(card,range),boardReach:false};
    if(target!=null&&!fixedTarget)card.target=target;
    if(faction&&!fixedTarget){
      card.targetFaction=faction;
      card.targetSide=faction==='enemy'?undefined:faction;
      card.allyAttack=faction==='enemy'?undefined:faction;
    }
    if(['splash','tile'].includes(card.target))card.splash=splash?changeRange(card.splash||{range:'1'},splash):card.splash||{range:'1'};
    else if(target!=null&&!fixedTarget)delete card.splash;
    else if(splash&&card.splash)card.splash=changeRange(card.splash,splash);
    if(coefficients?.length)card.hitPowerExpressions=changePowerCoefficients(card,coefficients);
    if(hitMode)card.hitTargets=Array.from({length:card.hitPowers?.length||1},()=>hitMode);
    if(noAttackDamage)card.noAttackDamage=noAttackDamage==='off'?undefined:noAttackDamage;
    if(gridRandomTarget(card)||card.target==='tile'||['counter','evade','assist','defense'].includes(card.role))card.clash=false;
    if(card.target==='self'||['guard','counter','evade','assist','defense'].includes(card.role))card.unstoppable=false;
    used.push(index);
  }
  return {card,used};
}
export function spendBattleCardChanges(rules,used){
  if(!rules||!used.length)return rules;
  const active=new Set(used);
  return rules.flatMap((rule,index)=>!active.has(index)||rule.uses===null?[rule]:
    rule.uses>1?[{...rule,uses:rule.uses-1}]:[]);
}

export const gridCanAimTile=card=>!!card&&(card.target==='tile'||!card.boardReach&&(card.allyAttack||card.targetSide!=='ally'&&card.targetSide!=='any')&&
  !['guard','counter'].includes(card.role)&&(card.target==='splash'||typeof card.target==='number'));
export const gridRandomTarget=card=>card?.randomTarget===true&&typeof card.target==='number';
export const gridTargetLimit=card=>card?.target==='splash'?1:typeof card?.target==='number'?card.target:0;
export function gridSplashTargets(card,actor,primary,units){
  if(!card?.splash||!primary)return [];
  return units.filter(unit=>unit.hp>0&&(unit.id!==actor.id||card.includeSelf)&&unit.id!==primary.id&&
    (actor.collapsed||gridAttackSide(card,actor,unit))&&gridCardInRange(card.splash,primary.pos,unit.pos));
}
const gridAttackSide=(card,actor,unit)=>card.allyAttack==='any'||(card.allyAttack==='ally'?unit.enemy===actor.enemy:unit.enemy!==actor.enemy);
export function gridTileGroups(card,actor,tile,units,walls=[]){
  if(!gridValid(tile)||walls.includes(tile)||!gridCardInRange(card,actor.pos,tile))return {primary:null,secondary:[]};
  const primary=units.find(unit=>unit.pos===tile&&(unit.id!==actor.id||card.includeSelf)&&unit.hp>0&&
    (actor.collapsed||gridAttackSide(card,actor,unit)))||null;
  return {primary,secondary:gridSplashTargets(card,actor,{pos:tile,id:primary?.id},units).filter(unit=>unit.pos!==tile)};
}
export function collapseTargets(card,actor,units,walls=[]){
  if(card.target==='self')return [actor];
  const inRange=units.filter(unit=>unit.id!==actor.id&&unit.hp>0&&gridCardHasReach(card,actor.pos,unit.pos,walls));
  inRange.sort((a,b)=>gridDistance(actor.pos,a.pos)-gridDistance(actor.pos,b.pos)||a.pos-b.pos);
  return card.target==='area'?inRange:inRange.slice(0,gridTargetLimit(card));
}
