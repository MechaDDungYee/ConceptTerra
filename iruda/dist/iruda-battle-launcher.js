let currentIrudaBattle;

function launchIrudaCardBattle(allies, tutorial) {
  if (currentIrudaBattle) return;
  const token = crypto.randomUUID();
  const key = 'iruda-card-battle:' + token;
  const storage = {
    tutorial,
    allies: allies.map(({id, name, image, maxHp, move, skills, guard, ego}) =>
      ({id, name, image, maxHp, move, skills, guard, ego})),
  };
  sessionStorage.setItem(key, JSON.stringify(storage));
  const frame = document.createElement('iframe');
  frame.title = '이루다 1팀 카드 전투';
  frame.className = 'iruda-card-battle-frame';
  frame.src = '/card-battle/public/game.html#' + token;
  const previousOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  const receive = event => {
    if (event.origin !== location.origin || event.source !== frame.contentWindow ||
        event.data?.type !== 'iruda-battle-finished' || event.data.token !== token) return;
    window.removeEventListener('message', receive);
    sessionStorage.removeItem(key);
    frame.remove();
    document.body.style.overflow = previousOverflow;
    currentIrudaBattle = null;
    if (tutorial && event.data.result === '패배') {
      const { backup, resumeIndex } = battleTutorial;
      Object.assign(battleDummy, backup);
      battleTutorial = null;
      prologueSceneIndex = resumeIndex - 1;
      startMindBattleTutorial();
    } else if (tutorial) {
      finishMindBattleTutorial(event.data.result === '승리');
    } else {
      showDokkaebiHub();
    }
  };
  currentIrudaBattle = frame;
  window.addEventListener('message', receive);
  document.body.append(frame);
}
