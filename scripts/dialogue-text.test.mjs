import assert from 'node:assert/strict';
import test from 'node:test';
import {dialoguePages} from '../public/dialogue-text.js';

test('dialogue pages keep paragraph and sentence breaks, within a short reading length',()=>{
  const first='지나간 승객의 목소리가 빈 객차에 낮게 울린다.';
  const second='한 쌍의 안내등이 천천히 차례로 켜지고 짙은 어둠 속에서 오랫동안 닫혀 있던 문이 모습을 드러낸다.';
  const last='창문 너머로 신호가 들어왔다.';
  assert.deepEqual(dialoguePages(first+' '+second+'\n\n'+last),[first,second,last]);
  const long='바퀴가 어둠 속에서 작게 떨리며 열차가 멈추지 않고 끝없이 나아간다 '.repeat(7).trim()+'.';
  const pages=dialoguePages(long);
  assert.ok(pages.length>1&&pages.every(page=>page.length<=64));
  assert.equal(pages.join(' '),long);
});

test('dialogue pages split unbroken text without cutting joined emoji',()=>{
  const emoji='👨‍👩‍👧‍👦';
  assert.deepEqual(dialoguePages(emoji.repeat(70)),[emoji.repeat(64),emoji.repeat(6)]);
  assert.deepEqual(dialoguePages('짧은 대사.'),['짧은 대사.']);
  assert.deepEqual(dialoguePages('문이 열렸다. 누가 있나요? 여기예요!'),['문이 열렸다.','누가 있나요?','여기예요!']);
});
