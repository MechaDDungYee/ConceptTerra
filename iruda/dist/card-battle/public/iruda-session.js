import {
  gameAdvanceRoundCleanup, gameAlive, gameBattleWalls, gameCanPlan,
  gameDiscardSelection, gameEmpty, gameFail, gameFoe, gameFollowPath, gameId, gameInputError,
  gameNext, gameObserve, gamePendingDiscards, gamePendingInstantMoves, gamePreset,
  gameResolve, gameSelectTurn, gameUnit, gameView, gameAwaiting, gameEffect,
} from '../worker/game.js';
import {gridIndex, gridPaths, gridTravelCost} from './grid.js';
import {deckCopyLimit, deckSize} from './rules.js';

const copies = [deckCopyLimit, deckCopyLimit, 2, deckSize - deckCopyLimit * 2 - 2];
const guardRoles = {회피:'evade', 방어:'defense', 반격:'counter'};
const portraitPath = path => /^assets\/[\p{L}\d_./-]+\.(?:png|jpe?g|webp)$/u.test(path || '') &&
  !path.split('/').includes('..') ? '/' + path : '';

function cardEffects(skill, index) {
  const strength = Math.min(6, index + 2);
  switch (skill.keyword) {
    case '상처': return [gameEffect('hit','stack',strength,'target','상처')];
    case '잠식': return [gameEffect('hit','mind',-strength,'target')];
    case '격려': return [gameEffect('use','mind',strength,'self')];
    case '보호': return [gameEffect('use','shield',strength,'self')];
    default: return [];
  }
}

function fixedCard(unit, skill, index, overload = false) {
  const support = !skill.hits;
  const range = support ? '0' : '1~' + (Number.isInteger(skill.range) ? Math.max(1, skill.range) : 5);
  // Use the TRPG dice and hit rules with each member's existing skill names and relative strengths.
  const power = support ? '0' : '2d+' + Math.max(0, Math.round((skill.power - 7) * 0.6));
  const splash = /십자|마름모|주변/.test(skill.scope || '');
  const target = support ? 'self' : splash ? 'splash' : 1;
  const effects = cardEffects(skill, index);
  const card = gamePreset(unit.id + ':' + (overload ? 'burst' : index), skill.name, power, range,
    overload ? 'overload' : 'normal', target, effects, overload ? skill.cost ?? 25 : 0, !support);
  if (target === 'splash') card.splash = {range:'0',rangeShape:{kind:'cross',radius:1}};
  if (!support && skill.hits > 1) card.hitPowers = [power, ...Array(Math.min(2, skill.hits - 1)).fill('1d+1')];
  card.notes = skill.type;
  return card;
}

export function fixedDeckFor(unit) {
  const skills = unit.skills.slice(0,4).map((skill,index) => fixedCard(unit,skill,index));
  const guard = gamePreset(unit.id + ':guard', unit.guard.name, '2d+3',
    unit.guard.type === '반격' ? '1~' + Math.max(1, Number(unit.guard.range) || 2) : '0',
    guardRoles[unit.guard.type] || 'defense', 'self', [], 0, false);
  // Place reaction and overload cards in the additional hand using the engine's card zones.
  guard.concept = true;
  const burst = fixedCard(unit,unit.ego,4,true);
  return {cards:[...skills.flatMap((card,index) => Array(copies[index]).fill(card)),guard,burst],
    listing:[...skills.map((card,index) => ({card,count:copies[index]})),{card:guard,count:0},{card:burst,count:0}]};
}

function startEncounter(data) {
  const members = data.allies.map(({id,name},index) => ({id,name,seat:index+1}));
  const positions = [[0,1],[0,2],[0,0],[0,3]];
  const state = gameEmpty(), decks = new Map();
  const units = Object.fromEntries(data.allies.map((entry,index) => {
    const {cards,listing} = fixedDeckFor(entry);
    decks.set(entry.id,listing);
    const unit = gameUnit(entry.id,entry.name,gridIndex(...positions[index]),cards);
    Object.assign(unit,{hp:entry.maxHp,maxHp:entry.maxHp,move:entry.move});
    state.profiles[entry.id] = {name:entry.name,art:{'normal.idle':portraitPath(entry.image)},artVersion:1};
    return [entry.id,unit];
  }));
  const enemyName = data.tutorial ? '상상 속 용병대장' : '불안정 개념물';
  const enemy = gameUnit('enemy',enemyName,gridIndex(5,2),[gameFoe],true,true);
  enemy.hp = enemy.maxHp = data.tutorial ? 72 : 96;
  units.enemy = enemy;
  state.profiles.enemy = {art:{'normal.idle':'/assets/story/standing/imagined_mercenary.png'},artVersion:1};
  const name = data.tutorial ? '심상 세계 · 상상 속 용병단' : '제4국 국제타워 · 개념물 접근';
  const battle = {id:gameId(),mode:'custom',round:1,recoveryFromRound:1,units,walls:[11,27],
    zones:[],encounter:{id:'iruda',name},foeDeck:{cards:[gameFoe.id],index:0},log:[name],result:null};
  state.battle = battle;
  gameObserve(battle,enemy,0);
  gameNext(battle);
  return {members,state,decks};
}

export function createIrudaSession(data, finished = () => {}) {
  const {members,state,decks}=startEncounter(data);
  let actor = members[0].id, revision = 0;
  const active = battle => battle?.phase === 'planning';
  const view = () => {
    const snapshot = gameView(state,revision,actor,false,members);
    return {...snapshot,manager:true,iruda:true,tutorial:!!data.tutorial,
      dialogue:state.dialogue??[], fixedDeck:decks.get(actor),
      irudaArt:Object.fromEntries(Object.entries(state.profiles).map(([id,profile])=>[id,profile.art]))};
  };
  return {
    view,
    art: (id,slot) => state.profiles[id]?.art?.[slot] || '',
    dispatch(input){
      const battle=state.battle, unit=battle.units[actor];
      if(input.revision!==revision)throw new gameInputError('전투 상황이 바뀌었어요. 현재 상태를 확인해 주세요.');
      switch(input.action){
        case 'switchActor':
          if(!members.some(member=>member.id===input.target))gameFail('출전 대원을 확인하세요.');
          actor=input.target;
          break;
        case 'plan':
          if(!active(battle)||battle.roundDiscard||battle.postAttackMovement||!gameCanPlan(unit)||
             gamePendingInstantMoves(battle,members).length)gameFail('지금은 행동을 예약할 수 없어요.');
          battle.plans[actor]=gameSelectTurn(battle,unit,input);
          break;
        case 'unplan':
          if(!active(battle)||battle.roundDiscard||battle.postAttackMovement||!gameCanPlan(unit))gameFail('지금은 행동을 수정할 수 없어요.');
          delete battle.plans[actor];
          break;
        case 'round':
          if(!active(battle))gameFail('진행 중인 전투가 없어요.');
          if(gamePendingInstantMoves(battle,members).length)gameFail('즉시 이동을 마쳐 주세요.');
          if(battle.roundDiscard||battle.postAttackMovement){
            if(gamePendingDiscards(battle,members).length)gameFail('대원들의 손패 버리기를 확정해 주세요.');
            gameAdvanceRoundCleanup(battle,members);
          }else{
            if(gameAwaiting(battle,members).length)gameFail('모든 대원의 카드 또는 대기를 확정해 주세요.');
            gameResolve(battle,members);
          }
          break;
        case 'confirmDiscard': {
          if(!active(battle)||input.round!==battle.round||input.battleId!==battle.id||
             !gamePendingDiscards(battle,members).includes(unit))gameFail('지금은 손패를 버릴 수 없어요.');
          const cards=gameDiscardSelection(unit.hand,input.cards);
          const minimum=view().battle.discardPhase.minimum;
          if(cards.length<minimum)gameFail('손패를 '+minimum+'장 이상 버려야 합니다.');
          battle.roundDiscard.confirmed[actor]=cards;
          gameAdvanceRoundCleanup(battle,members);
          break;
        }
        case 'instantMove': {
          if(!active(battle)||battle.roundDiscard&&!battle.roundDiscard.applied||
             !gamePendingInstantMoves(battle,members).includes(unit))gameFail('사용할 즉시 이동력이 없어요.');
          if(input.skip===true) delete unit.instantMove;
          else{
            if(unit.rooted||unit.blockedRounds)gameFail('현재 상태에서는 이동할 수 없어요.');
            const occupied=new Set([...gameBattleWalls(battle),...Object.values(battle.units)
              .filter(target=>target!==unit&&gameAlive(target)).map(target=>target.pos)]);
            const path=gridPaths(unit.pos,unit.instantMove,occupied).get(input.pos);
            if(!path?.length)gameFail('즉시 이동할 수 있는 칸을 선택하세요.');
            unit.instantMove-=gridTravelCost(path);
            if(!unit.instantMove) delete unit.instantMove;
            gameFollowPath(battle,unit,path);
            delete battle.plans[actor];
          }
          if(battle.postAttackMovement&&!gamePendingInstantMoves(battle,members).length)
            gameAdvanceRoundCleanup(battle,members);
          break;
        }
        case 'dialogue': {
          const message=String(input.message??'').trim().slice(0,500);
          if(!message)gameFail('대화를 입력해 주세요.');
          state.dialogue=[...(state.dialogue??[]),{id:gameId(),actor,name:unit.name,message}].slice(-30);
          break;
        }
        case 'reset':
          finished(battle.result);
          break;
        default:
          gameFail('이 전투에서는 대원별 고정 덱을 사용해요.');
      }
      revision++;
      return view();
    },
  };
}
