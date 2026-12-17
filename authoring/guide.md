# 콘셉트테라 TRPG 카드·패시브·중첩 제작 가이드

운영 버전 195에서 추가된 상시와 키워드 획득 조건까지 반영했습니다. 사이트에서 직접 블록을 조립하거나 JSON으로 가져올 때 모두 이 가이드를 사용할 수 있습니다. 캐릭터 한 명을 덱까지 묶어 옮기려면 [캐릭터 전체 파일 가이드](character-guide.md)를 참고하세요.

## 전투에서 일어날 일부터 적기

“내가 적에게 출혈을 부여하는 데 성공하면 나에게 보호막 3을 준다. 한 턴에 한 번만 발동한다”처럼 적으면, 언제 발동하고 누구에게 무엇을 하는지 바로 알 수 있습니다. 제작기에서는 **이벤트 → 조건 → 효과 → 발동 제한** 순서로 옮깁니다.

| 제작기에서 고를 항목 | 이 예시에서 일어나는 일 |
| --- | --- |
| 이벤트에서 **키워드 획득 시** 선택 | 중첩 부여가 처리된 직후에 확인합니다. |
| 조건에서 **키워드 획득 시 → 특정 키워드 → 출혈** 선택 | 출혈 위력이나 횟수가 실제로 늘었을 때 통과합니다. |
| 같은 조건의 받는 대상을 **적 대상**으로 설정 | 적에게 생긴 출혈만 셉니다. |
| 효과에서 **보호막 → 자신 → 3** 선택 | 조건을 감지한 패시브의 장착자가 보호막을 받습니다. |
| 효과의 발동 제한을 **턴당 1회**로 설정 | 같은 라운드에 적 여럿에게 출혈을 줘도 보호막은 한 번 얻습니다. |

카드 본문과 패시브 메모에는 플레이어에게 보여줄 요약을 씁니다. “적에게 출혈을 부여하면 보호막 3을 얻는다. 턴당 1회.” 정도면 충분합니다. 실제 판정은 연결한 블록이 실행하며, 상세 효과를 펼쳐 값과 조건을 확인할 수 있습니다.

## 프로젝트를 처음 보는 AI를 위한 작업 순서

1. 이 게임에서 **카드**는 플레이어가 행동에 사용하는 항목이고, **패시브**는 장착한 캐릭터가 사건에 반응해 실행하는 효과 묶음입니다. **개념 도구**는 별도로 장착하는 패시브형 항목입니다. **중첩**은 유닛이 보유하는 위력·횟수 값이며, 정의에 발동 효과를 넣을 수 있습니다. **활동지**는 관찰 정보 해금에 쓰는 지역 태그이고 출신국은 별도 필드입니다.
2. [규칙 목록](reference.json)과 만들려는 품목의 예제를 읽고 최상위 형식을 정합니다. 기존 캐릭터를 편집할 때는 내보낸 원본을 기준으로 요청받은 부분을 수정합니다. 덱까지 구성하는 캐릭터는 전체 예제를 기준으로 합니다.
3. 요청의 각 동작을 **효과 출처 → 발동 시점 → 대상 → 수치 → 조건·횟수 제한 → 참조** 순서로 명세합니다. 예를 들어 “피격으로 체력 피해를 받으면 자신에게 보호막 3, 턴당 한 번”은 패시브의 `{"kind":"shield","when":"hurt","to":"self","amount":3,"limit":{"period":"turn","count":1}}`입니다. 플레이버와 메모는 효과 실행에 관여하지 않습니다.
4. `ruleOptions.effects`, `timings`, `effectRecipients`의 **키**를 씁니다. 이벤트 키는 `ruleOptions.timings`에서 찾습니다. 카드라면 유형과 `hitIndex`까지 대조합니다. 각 효과에서 쓸 수 있는 옵션과 조건을 `effectSettings`와 `serverValidation`으로 확인하세요. 한국어 표시명을 `when`에 쓰거나 영문 키를 새로 만들면 해당 효과가 건너뛰어질 수 있습니다.
5. 카드 ID·중첩 이름·덱 길이·수치 범위를 확인한 후 들여쓰기 2칸을 적용해 출력합니다. 효과의 `kind`, `when`, `to`, `amount`를 각각 한 줄에 두면 로그에서 잘못된 필드를 바로 찾을 수 있습니다. 요청한 동작을 지원하는 조합을 확인할 수 없으면 사용자에게 먼저 부족한 정보나 필요한 타협을 묻습니다.

## 처음 만들기

1. 원하는 품목의 예제 JSON을 다운로드합니다.
2. 가이드와 규칙 목록 JSON을 AI에 제공하고, 예제 구조를 유지한 채 내용을 바꾸도록 요청합니다.
3. 결과를 UTF-8 `.json` 파일로 저장합니다. 주석, 코드 펜스, 끝 쉼표, 설명 문장 없이 JSON 객체 하나만 넣습니다.
4. 개인 제작실 또는 세션에서 아래 메뉴로 파일을 가져옵니다. 업로드 버튼에서 파일을 선택하거나 파일을 버튼 위에 끌어놓을 수 있습니다.
5. 가져온 내용을 편집기에서 확인하고, 테스트 전투에서 발동 시점·대상·수치를 검증합니다.

| 품목 | 최상위 `format` | 최상위 목록 | 업로드 위치 |
| --- | --- | --- | --- |
| 카드 | `conceptterra-card-library` | `cards` | 카드 · 덱 → 카드 보관함 · 전투 덱 |
| 패시브 | `conceptterra-passives` | `passives`, `cards` | 캐릭터 → 패시브 |
| 중첩 | `conceptterra-stacks` | `stacks`, `cards` | 카드 · 덱 → 중첩 관리 |
| 개념 도구 | `conceptterra-concept-tools` | `conceptTools`, `cards` | 캐릭터 → 개념 도구 |
| 캐릭터 전체 | `conceptterra-character` | `character`, `passives`, `conceptTools`, `cards`, `collectionCardIds`, `stacks`, `deck` | 캐릭터 → 캐릭터 파일 → 캐릭터 전체 업로드 |

모든 파일의 `version`은 정수 `1`입니다. 패시브·중첩·개념 도구에 참조 제작 카드가 없으면 `"cards": []`를 넣습니다. 업로드 파일 크기는 최대 1,200,000바이트입니다. 카드 보관함에는 장수 제한이 없으며 데이터 크기 제한이 적용됩니다. 중첩 보관함에는 개수와 데이터 크기 제한이 적용됩니다.

품목별 시작 파일은 [카드](example-cards.json), [패시브](example-passives.json), [개념 도구](example-concept-tools.json), [중첩](example-stacks.json), [캐릭터 전체](example-character.json)입니다. 파일 업로드 또는 각 메뉴의 **JSON 직접 입력 → JSON 저장**을 사용합니다.

## 발동 시점 선택과 가져오기 로그

| 의도 | 확인할 규칙 |
| --- | --- |
| 카드를 사용할 때 한 번 | `when:"use"`. 개별 타격 효과가 필요하면 `hitIndex`와 타격 이벤트를 함께 씁니다. |
| 피해를 입기 전·후, 피격 | `struck`는 피격, `hurt`는 체력 피해가 발생한 피격입니다. 패시브 계열의 `beforeDamage`·`afterDamage`는 피해 처리 전·후입니다. |
| 개별 타격에 붙는 효과 | `hitIndex`는 1부터 시작합니다. 타격 이벤트에서는 지정한 타격과 일치할 때 실행합니다. `hitResult`는 현재 처리하는 적중 결과가 있을 때 확인합니다. |
| 반격 또는 회피 | 반격이나 회피가 실제로 일어날 때 해당 이벤트의 블록이 실행됩니다. |
| 라운드 이벤트의 패시브 | `battleStart`, `turnStart`, `turnEnd`, `trainReturn`에는 `target`, `primary`, `secondary` 대신 `self`나 사용 가능한 자동 대상을 선택합니다. |
| 수치 변경 및 교체 | 타수 보정은 카드의 `battleStart`에 `self`로, 타수 파괴는 카드의 `lose`에 `self`로 설정합니다. `replaceCard`는 `replace`, `replaceGrantedCard`는 카드의 `handEntered`에 설정합니다. |
| 보유 중 지속 보정 | 중첩 효과에서 `when:"held"`, `to:"self"`와 `heldStackEffectKinds`의 효과를 사용합니다. |

등록된 이벤트에는 효과와 조건을 자유롭게 연결할 수 있습니다. 잘못 적힌 이벤트 키는 가져오기 로그에 남고 해당 효과는 건너뜁니다. 실제 전투에서는 필요한 정보가 있는지 확인합니다. 예를 들어 피해 하한은 피해가 적용되기 직전에 설정해야 그 피해를 줄입니다. 카드와 중첩은 효과가 모두 빠져도 기본 정의를 가져올 수 있습니다. 효과가 하나도 남지 않은 패시브나 개념 도구는 건너뜁니다. 별도 형식·참조·저장 오류가 있으면 가져오기 자체가 실패할 수 있습니다.

로그에는 원본 JSON의 1부터 시작하는 줄 번호, 이름, 경로, 효과 키, 발동 시점, 이유가 표시됩니다. 예를 들어 `cards[0].effects[1].when`은 첫 카드의 두 번째 효과입니다. 줄 번호를 눌러 원본을 열고 해당 줄을 선택할 수 있습니다. 효과가 일부라도 반영된 업로드를 다시 제출하면 보관함에 사본이 추가될 수 있으므로, 이미 반영된 항목은 편집기에서 누락된 효과를 보완하세요.

## 카드

기본 타격의 `baseDamageType`은 `hp`(기본값), `mind`, `both`, `fixedHp`, `fixedMind`, `piercingHp`, `piercingMind`, `piercingFixedHp`, `piercingFixedMind`입니다. `both`의 `hpDamagePercent`와 `mindDamagePercent`는 각각 0~100이며 기본값은 각각 100입니다. 판정 피해 30에 40%와 60%를 쓰면 체력 12와 정신력 18을 계산합니다. 두 피해를 함께 처리할 때 공용 방어막은 정신력 피해부터 흡수합니다. 관통 유형은 방어막을 건너뛰고, 고정 정신력 피해는 정신력 저항 보정을 건너뜁니다.

거리로 효과 대상을 찾는 옵션의 `recipientDistanceOrigin`은 `caster`(시전자), `target`(효과를 발동시킨 대상), `tile`(지정 타일)입니다. `to:"nearby"`는 `recipientDistance` 칸 이내에서 `recipientDistanceFaction`에 맞는 대상에게 적용합니다. 자동 발동의 거리 정렬은 `autoDistanceOrigin`, 거리 이상·이하 조건은 `distanceOrigin`을 사용합니다. 지정 타일이나 발동 대상이 필요한 설정은 해당 위치가 있을 때만 적용합니다.

**범위 내·범위 밖·범위 무시**는 아군과 적 각각 고를 수 있습니다. 효과의 `to`는 `alliesInside`, `alliesOutside`, `alliesIgnoreRange`, `enemiesInside`, `enemiesOutside`, `enemiesIgnoreRange`입니다. 범위 내와 밖은 `recipientRange`의 `distance`(지정 거리), `main`(카드 주 사거리), `splash`(카드 광역 범위)를 기준으로 대상을 가릅니다. 경계는 범위 안에 포함합니다. 범위 무시는 기준 위치와 사거리 없이 해당 진영의 살아 있는 대상 전체에 적용합니다. 아군 옵션은 시전자를 제외합니다.

**무작위**, **범위 내 무작위**, **범위 외 무작위**는 선택한 진영의 살아 있는 유닛 중 시전자를 제외하고 뽑습니다. **뽑을 인원수 (명)**에 숫자를 입력하거나 **연산 연결**을 눌러 계산식을 넣을 수 있습니다. 같은 효과가 한 번 발동할 때 같은 유닛을 중복해서 뽑지 않습니다. 인원수가 후보보다 크면 후보 전원에게 적용합니다. JSON에서는 `to`에 `random`, `randomInRange`, `randomOutOfRange` 중 하나를 넣고, `recipientCount` 또는 `numberExprs.recipientCount`로 인원수를 지정합니다.

**수비** 유형은 `role:"defense"`입니다. 행동 순서에 지정한 자신·아군·적 또는 광역을 대상으로 효과를 발동합니다. 위력 판정, 기본 타격, 적중 및 합을 사용하지 않습니다. 수비 카드의 효과는 **사용 시**(`use`)에 연결하세요. **일방행동 시**(`unopposed`), **처리 후**(`end`)도 사용할 수 있습니다. 고정 피해 등 블록 자체의 효과는 정상 처리되며, `power`를 생략하면 0으로 저장합니다.

- `id`는 파일 안에서 유일한 문자열입니다. 최대 70자이며 기본 카드 ID와 겹치면 안 됩니다. 예를 들어 `my-pack-signal-01`을 사용합니다. 업로드 시 서버가 새 ID를 만들고 파일 내부의 카드 참조도 함께 바꿉니다.
- `name`은 최대 36자입니다. `role`은 `normal`, `chain`, `assist`, `guard`, `defense`, `counter`, `evade`, `overload` 중 하나입니다. `overload`의 `cost`는 0~100 사이의 정수이며 생략 시 20입니다. 0을 입력하면 정신력을 소모하지 않습니다.
- `target`은 정수 `1`~`40` 또는 `"self"`, `"area"`, `"splash"`, `"tile"`입니다. 원호 방어·반격·회피는 `self`를 사용합니다. 회피의 사거리는 `"0"`으로 적습니다. `splash`와 `tile`에는 `splash` 객체가 필요합니다.
- 제작기에서 **인원 직접 입력**을 선택하면 최대 인원을 숫자로 정할 수 있습니다. **무작위 대상**은 `randomTarget:true`와 숫자 `target`을 사용합니다. 예를 들어 `target:3, randomTarget:true`이면 행동이 발동할 때 사거리와 진영 조건을 충족하는 대상 중 서로 다른 최대 3명을 뽑습니다. 무작위 카드로 직접 합을 걸 수 없습니다.
- 원호 방어(`role:"guard"`)에 `clash:true`를 설정하면 전투에서 자신을 향한 공격 예고에 합을 걸거나, 원호 범위의 아군을 향한 공격을 가로챌 수 있습니다. 직접 건 합에서 이기면 상대 공격이 취소되고 기본 반격 피해는 없습니다. 엄호를 준비하면 기존처럼 나중에 아군을 대신해 자동으로 합을 합니다.
- 단타는 `"power":"2d8+3"`, 다타는 `"hitPowers":["2d8+3","5"]`처럼 씁니다. 둘을 함께 쓰면 `hitPowers`가 우선합니다. 최대 8타이며, 각 식은 문자열입니다. 주사위는 1~12개, 면은 2~100이고 `2d+5`처럼 면을 생략하면 d6입니다. 고정 위력과 피해 블록에는 999를 넘는 정수도 입력할 수 있습니다. 숫자와 연산 결과는 안전하게 표현 가능한 정수 범위에서 처리합니다.
- 타격 위력을 블록으로 계산하려면 `hitPowerExpressions`에 타수와 같은 길이의 배열을 넣습니다. 계산식 없는 타격은 `null`입니다. `{"type":"powerBase"}`는 그 타격의 기존 주사위식 또는 고정값 결과입니다. `{"type":"powerCoefficient","stat":"strength","rate":50}`은 시전자의 근력 50%입니다. `stat`에는 `hp`(현재 체력), `mind`(현재 정신력), `strength`, `agility`, `constitution`(시작 능력치 체질), `intelligence`, `perception`, `will`을 씁니다.
- 예를 들어 기본 주사위 결과와 근력 50%를 더하려면 `{"type":"math","op":"add","terms":[{"type":"powerBase"},{"type":"powerCoefficient","stat":"strength","rate":50}]}`를 사용합니다. 계산한 타격 위력은 소수점 아래를 버린 뒤 일반 위력 보정을 적용합니다.
- 행동의 기본 속도는 민첩 ÷ 10을 내림한 값(최소 1)입니다. 속도가 높은 행동부터 판정하고, 합은 두 행동 중 높은 속도로 예약합니다. 보유 중첩의 `speedMod`는 고정값 또는 `amountMode:"percent"`로 기본 속도를 조정합니다.
- `stackCost:{"tag":"기력","count":75}`는 사용에 필요한 소모량, `stackRequirement`의 `count`와 선택 `max`는 보유 조건입니다. `cooldown`은 사용한 턴부터 다시 사용할 수 있을 때까지의 턴 수입니다. `cooldownGroup`이 같은 카드는 대기 시간을 공유합니다.
- `target:"area", autoNearest:true`는 사거리 안에서 가장 가까운 적 하나를 자동으로 지정합니다.
- 거리 `range`는 `"0"`, `"1, 3"`, `"1~4"`처럼 0~12를 사용한 문자열입니다. 쉼표로 최대 8개 구간을 연결할 수 있습니다. 기하 사거리는 `rangeShape`에 `{"kind":"rectangle","x":3,"y":1}`, `{"kind":"circle","radius":2}`, `{"kind":"cross","radius":2}`, `{"kind":"custom","cells":[[1,0],[2,0],[1,-1]]}`처럼 씁니다. `splash`에도 같은 `range` 또는 `rangeShape` 형식을 사용합니다. 양의 x는 동쪽, 양의 y는 남쪽입니다. 커스텀 좌표에서 중심 `[0,0]`은 제외합니다.
- `effects`는 배열입니다. 카드 전체 효과와 타격별 효과를 함께 넣을 수 있습니다. 카드 전체 효과는 `hitIndex`를 생략하고, 타격 효과는 1부터 시작하는 `hitIndex`를 지정합니다. `hitTargets`를 쓴다면 타수와 정확히 같은 길이여야 합니다. 값은 `all`·`primary`·`secondary`·`random`·`randomDistinct`입니다.
- 선택 필드로 `clash`, `unstoppable`, `unredirectable` 불리언, `requiredState` 값 `any`·`collapsed`·`awakened`, `notes`, `flavor`, 타격 순서대로 적는 `hitFlavors`가 있습니다. `image`는 최대 32,000자의 JPEG·PNG·WebP Base64 데이터 URL입니다.
- 편성한 혹사·개념물·붕괴·각성 전용 카드는 보조 패에서 시작하며 일반 덱 10장에 포함되지 않습니다. 전투 중 생성되는 파생 카드는 덱에 편성할 수 없습니다. 카드 사용과 보조 패 지급을 일반 손패 순환과 구분해 설계하세요.
- 가져오기는 보관함 추가입니다. 기존 파일의 ID를 다시 써도 기존 카드를 수정하지 않습니다. 같은 카드는 일반 덱과 보조 패 모두 종류당 최대 3장까지 편성할 수 있습니다.

### 손패 버리기

**손패 버리기**에서 왼쪽부터, 오른쪽부터, 무작위 중 하나를 고릅니다. 홀수·짝수 위치는 손패 왼쪽 첫 장을 1번째로 세고, 카드가 빠지기 전의 위치를 기준으로 합니다. 특정 카드, 정확한 이름, 유형, 태그, 효과에 포함된 키워드는 함께 지정할 수 있습니다. 조건에 맞는 카드를 모두 버리거나, 수치 파츠로 버릴 최대 장수를 정합니다.

예를 들어 상대 손패에서 짝수 위치에 있고 **출혈을 부여하는** 카드 중 오른쪽 한 장을 버리려면 다음 효과를 씁니다.

```json
{"kind":"discard","when":"hit","to":"target","amount":1,"discardOrder":"back","discardPosition":"even","discardKeyword":"출혈","discardKeywordMode":"grant"}
```

전부 버리려면 `discardCountMode:"all"`을 사용합니다. 특정 카드 ID는 `cardFilter:"specific"`과 `selectedCardId`, 이름은 `cardFilter:"named"`와 `selectedCardName`, 태그는 `selectedCardTag`를 사용합니다.

### 카드 소멸

**카드 소멸**은 블록의 대상이 가진 카드를 전투 제외로 옮깁니다. 손패, 보조 손패, 덱, 묘지, 발동 중인 카드, 사용 예정 카드 중에서 고를 수 있습니다. **사용 예정 카드**를 소멸시키면 해당 예약이 취소됩니다. 적의 예고 카드에도 적용할 수 있습니다.

예를 들어 적 전원 가운데 이름이 ‘윙드캣’인 대상의 예정 카드 중 특정 태그가 붙은 카드 전부를 소멸시키려면 `kind:"vanishCards", to:"allEnemies", vanishOwnerName:"윙드캣", cardZone:"planned", selectedCardTag:"태그 이름", vanishAll:true`를 사용합니다. 특정 카드 ID와 카드명, 유형, 효과의 키워드, 순서 및 시작 위치를 조합할 수 있습니다.

### 카드 가져오기·넘기기

`kind:"transferCards"`의 `to`는 원본을 찾을 유닛입니다. `cardZone`, `cardFilter`, `selectedCardId`, `selectedCardName`, `selectedCardTag`, `transferRole`로 검색 범위를 좁힙니다. `cardOrder`("front", "back", "random")와 `cardIndex`로 시작 순번을, `amount`로 가져올 카드 수를 정합니다. 시작 순번과 장수는 수식으로 계산할 수 있습니다.

`transferTo`는 받는 유닛, `transferZone`은 받는 카드 구역입니다. `transferPosition`의 `front`, `back`, `random`으로 넣을 위치를 정합니다. `transferTo:"named"`에는 `transferName`을 적습니다. `transferTags` 배열은 도착 카드에만 추가합니다. `transferMode:"move"`는 원본을 출발 구역에서 빼서 한 명에게 옮깁니다. `"copy"`는 독립 사본을 만들고, `transferAll:true`면 조건에 맞는 수신자 각각에게 사본을 줍니다. 받는 손패가 가득 찼으면 남은 카드는 출발 구역에 머뭅니다. 보관함 정의와 가상 카드에는 사본을 사용합니다. 순환형 적 덱의 맨 위는 다음 행동으로 뽑을 카드입니다. 순환 덱의 마지막 카드는 사본을 만들 수 있습니다.

```json
{"kind":"transferCards","when":"use","to":"target","amount":1,
 "cardZone":"deck","cardOrder":"front","cardIndex":1,"cardFilter":"any",
 "transferMode":"move","transferTo":"self","transferZone":"hand","transferPosition":"front"}
```

### 카드 자동 발동, 행동력, 태그

제작기에서 **카드 · 덱 → 카드 스크립트**로 들어갑니다. 원하는 이벤트 아래에 **효과 → 카드와 덱 → 지정 카드 즉시 발동** 또는 **카드 태그 변경**을 연결합니다. 순번이나 지정 행동력 대가를 계산하려면 해당 숫자 옆의 **연산 연결**을 누릅니다. **효과 → 행동력 → 행동력 소모**는 독립된 효과이고, **효과 자체 조건**에서도 행동력을 다룰 수 있습니다.

회피 카드를 반응으로 쓰려면 패시브에 **일방공격을 받기 직전**(`beforeUnopposedStrike`) 또는 **합 패배 후 타격을 받기 직전**(`beforeLostClashStrike`)을 놓고 **지정 카드 즉시 발동**(`autoPlayCard`)을 연결하세요. **손패 → 지정 카드 → 회피 카드**를 선택하면 해당 타격의 회피 판정에 사용할 수 있습니다. 두 상황에 공통으로 반응하려면 **적 타격을 받기 직전**(`beforeIncomingStrike`)을 사용합니다.


#### 어느 카드를 고를지 정하기

`autoPlayCard`와 `changeCardTags`의 `to`는 카드 구역을 검색할 유닛입니다. `self`는 효과 시전자의 카드를 검색합니다. 발동할 카드가 실제로 공격하거나 지원할 대상은 별도의 `autoTarget`으로 정합니다.

| 설정 | 값과 동작 |
| --- | --- |
| 카드 구역 `cardZone` | 손패 `hand`, 보조 손패 `auxHand`, 덱 `deck`, 묘지 `grave`, 제외 `exile`, 찢긴 카드 `paperExiled`, 발동 중인 카드 `field`, 보관함 `library`, 전투 내 모든 구역 `any` |
| 카드 조건 `cardFilter` | `any`는 전체, `specific`은 `selectedCardId`로 지정, `named`는 `selectedCardName`과 정확히 일치. `selectedCardTag`를 함께 지정하면 해당 태그까지 확인합니다. |
| 방향과 순번 | 조건에 맞는 카드만 모은 뒤 `cardOrder`에 따라 `cardIndex`로 한 장을 선택합니다. `front`의 1은 손패의 맨 앞, 덱의 다음 드로우, 묘지·제외·찢긴 구역의 가장 최근 카드입니다. `back`의 1은 그 반대입니다. `random`은 후보 중 무작위 한 장을 선택합니다. |
| 순번 연산 | `numberExprs.cardIndex`에 수식을 연결합니다. 예를 들어 `{"type":"math","op":"min","terms":[{"type":"number","value":2},{"type":"stat","stat":"selfDeck"}]}`는 덱에 두 장 이상이면 2, 한 장이면 1을 반환합니다. 0이거나 해당 순번이 비어 있으면 건너뜁니다. |
| 원본과 사본 | `autoSource:"move"`는 원본을 구역에서 꺼내 사용합니다. `"copy"`는 원본을 두고 임시 사본을 발동합니다. `"createCopy"`는 별도 사본을 만들어 발동합니다. 새 사본은 발동을 마치면 태그와 카드 효과에 따라 해당 구역으로 이동합니다. 발동 중인 카드, 보관함 카드, 보조 손패의 가상 슬롯은 사본으로 발동합니다. `any` 검색은 보관함을 제외합니다. |
| 자동 전투 대상 `autoTarget` | 이벤트 상대 우선 `event`, 이벤트 상대만 `eventOnly`, 원래 카드의 대상만 `same`, 행동 확정 시 직접 지정 `manual`, 조건에 충족되는 대상 `condition`, 유닛 이름 지정 `named`, 거리순, 무작위, 현재 체력·체력 비율·정신력순, 중첩순, 연산 결과순을 고를 수 있습니다. 전체 값은 규칙 목록 JSON의 `autoCardTargets`에서 확인하세요. |

`any`의 앞쪽 순서는 손패 → 보조 손패 → 덱 → 묘지 → 제외 → 찢긴 카드 → 발동 중인 카드입니다. 태그나 이름으로 필터를 걸면 순번은 필터를 통과한 카드만 셉니다. 예를 들어 **덱 맨 아래의 출혈 태그 카드**는 `cardZone:"deck", cardOrder:"back", cardIndex:1, selectedCardTag:"출혈"`입니다.

제작 화면에서는 **지정 카드**와 **정확한 카드명**을 카드 이름 일부로 검색할 수 있습니다. 정확한 카드명은 검색 결과에서 고르거나 직접 입력합니다. **카드 보관함** 구역을 고르면 후보 목록에서 바로 카드를 지정할 수 있습니다.

- 사거리와 카드의 대상 규칙을 통과한 후보 중에서 고릅니다. `autoTargetSide`로 피아 범위를 좁히고, `autoTargetFallback`으로 후보가 없을 때 사용할 방식을 정할 수 있습니다. 기본값은 발동 건너뜀입니다.
- `mostStacks`와 `fewestStacks`는 `autoTargetStack`의 중첩을 비교합니다. `autoTargetStackMetric`은 `count` 또는 `power`입니다. `autoTargetStackTest`로 중첩 보유 여부나 수치 구간을 필터로 쓸 수도 있습니다.
- `highestValue`와 `lowestValue`는 `numberExprs.autoTargetScore`의 수식을 후보마다 계산합니다. 이 수식의 **대상**은 현재 순위를 계산하는 후보입니다. `autoTargetCount`로 카드가 고를 최대 대상 수를 더 줄일 수 있습니다. 0은 카드 기본값입니다.
- `condition`은 `autoTargetCondition` 블록을 사거리 안의 각 후보에 적용한 뒤, 조건을 만족하는 후보를 가까운 순서로 고릅니다. 블록의 **대상**은 검사 중인 후보입니다. 예를 들어 현재 체력 30 이하를 고르려면 `{"type":"compare","op":"lte","left":{"type":"stat","stat":"targetHp"},"right":{"type":"number","value":30}}`을 연결합니다.
- `named`에는 `autoTargetNames`에 정확한 유닛 이름을 쉼표로 구분해 적습니다. `manual`은 전투에서 **자동 발동 대상 직접 지정**을 열어 유닛을 순서대로 고르거나 광역 중심 칸을 지정한 뒤 행동을 확정합니다. 광역 중심 칸은 칸 지정 카드에 쓰이며, 광역 카드의 부 대상은 카드의 범위 규칙으로 결정됩니다.

## 상시와 키워드 획득 결과

`when:"always"`는 효과의 출처가 활성 상태인 동안 전투 이벤트에서 조건을 확인합니다. 발동 횟수 제한을 함께 지정할 수 있습니다. 자신에게 적용하는 일부 전투 능력 보정은 지속적으로 반영됩니다. 예를 들어 조건과 제한 없이 자신에게 적용하는 상시 속도 +2는 기본 속도 5를 7로 유지합니다. 상시에 연결한 보호막 같은 즉시 효과는 이벤트마다 조건을 확인하므로 한 행동 안에서도 여러 번 발동할 수 있습니다.

`keywordGained`와 `keywordNotGained`는 이벤트와 효과 자체 조건 또는 조건 블록에서 쓸 수 있습니다. 횟수나 위력이 실제로 증가하면 획득입니다. 저항이나 상한으로 둘 다 증가하지 않으면 미획득입니다. 부여 시도가 있어야 결과가 생깁니다. 예를 들어 출혈이 없는 적에게 이번에 아무도 출혈을 부여하려 하지 않았다면 미획득 이벤트도 생기지 않습니다. 현재 보유량을 확인하려면 중첩 수치 파츠를 사용합니다.

- `keywordGainMode`는 `any`(아무 키워드), `specific`(특정 키워드), `main`(주 키워드) 중 하나입니다. `specific`은 `keywordGainTag`에 키워드 이름을 지정합니다.
- `keywordGainRecipient`는 `any`(모든 대상), `self`(자신), `target`(현재 상대), `named`(이름으로 지정), `ally`(자신을 제외한 아군), `enemy`(적) 중 하나입니다. `named`는 `keywordGainName`에 유닛 이름을 지정합니다.

같은 보호막 효과를 JSON으로 만들 때는 패시브의 `effects`에 다음 항목을 넣습니다. 조건 블록 안에서는 같은 필드를 `type:"condition"`과 함께 사용합니다.

```json
{
  "when": "keywordGained",
  "kind": "shield",
  "to": "self",
  "amount": 3,
  "condition": "keywordGained",
  "keywordGainMode": "specific",
  "keywordGainTag": "출혈",
  "keywordGainRecipient": "enemy",
  "limit": {"period": "turn", "count": 1}
}
```

## 전투 중 다른 유닛에게 일어나는 일

### 적과 아군의 전투 관찰 이벤트

패시브·개념 도구·키워드 효과의 `when`에 `enemyHit`(적 적중 시), `enemyStruck`(적 피격 시), `enemyDied`(적 사망 시)를 쓸 수 있습니다. 같은 진영의 다른 유닛은 `allyHit`, `allyStruck`, `allyDied`로 관찰합니다. **대상**은 적중한 공격자, 피격된 유닛, 사망한 유닛 순으로 각 이벤트의 당사자를 가리킵니다. 적중·피격은 타격마다 확인하고, 사망은 체력이 0이 되어 전투 불능이 됐을 때 발동합니다.

### 소환, 제외와 개체 능력치

- **분리의 성공과 실패**는 허수아비 무리의 체력을 기준으로 갈립니다. 예를 들어 허수아비 3기의 시작 체력이 각각 20이면 합계는 60입니다. 감소 기준이 50%일 때 남은 체력 합계를 30 이하로 만들면 성공합니다. 당시 시전자가 환락 3회를 보유하고 성공 계수가 10이라면 복귀한 원본에 관통 고정 피해 30을 줍니다. 시간 안에 기준을 달성하지 못하고 체력 피해를 25 입혔다면, 실패 나눗수가 5일 때 복귀한 적에게 고정 체력 피해 5와 정신력 피해 5를 각각 처리합니다.
- **회복 상한과 피해 한도**는 서로 다른 판정입니다. 최대 체력 100에서 20을 회복 불가로 지정하면 체력 60인 유닛이 50을 회복해도 80에서 멈춥니다. 반면 체력 피해 한도가 15이고 초과분을 보호막으로 바꾸도록 설정하면, 한도 단계에 도달한 피해 25 중 15를 체력 피해로 처리하고 초과분 10을 보호막으로 전환합니다.


- `summonUnit`의 `amount` 또는 `amountExpr`로 개체 수를 정합니다. 배치에는 빈 전장 칸이 필요합니다. `unitName`, `unitSide`, `unitHp`, `unitMind`, `unitMovement`, `unitActions`, `unitSpeed`와 여섯 능력치의 `unitStats`를 설정합니다. `unitCards`는 행동 카드 ID 배열입니다. `unitPattern`은 `idle`, `cycle`, `random`이며 `unitTarget`으로 공격 대상 우선순위를 고릅니다.
- `suspendUnit`은 대상을 전투에서 제외합니다. `unitRounds`가 0이면 명시적으로 복귀시키기까지 유지합니다. `unitClock:"freeze"`는 중첩과 효과 시간을 정지하며, `"flow"`는 제외된 개체의 자기 대상 턴 효과와 만료를 진행합니다. `returnUnit`은 같은 `unitTag`를 가진 제외 대상을 `amount`명 복귀시킵니다. 이름을 비우면 자신이 제외한 유닛을 찾습니다.
- `splitUnit`은 원본을 제외하고 대상을 설정한 수의 개체로 나눕니다. `splitHealth:"divide"`는 원본 최대 체력을 나누고 `"fixed"`는 개체마다 `unitHp`를 씁니다. `splitThreshold`만큼 전체 체력이 감소하면 복귀합니다. 현재 `splitStack` 횟수 × `splitReward`의 관통 고정 피해와 `splitDebt`%의 전투 종료까지 최대 체력 감소를 적용합니다. 제한 시간에는 실제 누적 체력 피해 ÷ `splitFailureDivisor`를 내림해 고정 체력 피해와 정신력 피해로 각각 적용합니다.
- **현재 체력·현재 정신력**은 능력치 증감 블록에서 `unitStat:"hp"` 또는 `unitStat:"mind"`를 골라 즉시 바꿉니다. 비율 증감은 `unitStatPercentBasis:"current"`이면 현재값, `maximum`이면 최댓값을 기준으로 계산합니다. 예를 들어 최대 체력 100에서 체력 30인 대상에게 최대 체력 기준 −20%를 적용하면 10이 남습니다.
- `modifyUnitStat`의 `unitStat`으로 최대 체력·최대 정신력·이동력·행동력·속도와 능력치 등을 고릅니다. `unitStatMode`는 `add`, `percent`, `set`입니다. `unitRounds`와 `unitUses`는 기간과 남은 라운드 적용 횟수입니다. 0은 각 조건을 무제한으로 둡니다. 장착한 개념 도구가 민첩을 25 올리게 하려면 **보유 시 → 자신 → 전투 능력치 증감 → 민첩 → 고정값 +25**를 고르고 두 기간 필드를 0으로 둡니다. 민첩에 따른 속도·이동력·행동력도 다시 계산합니다. 전투 중 장착 변경은 GM이 변경을 승인하면 반영됩니다.
- `healingCeiling`의 `unitHealCeiling:"maximum"`은 회복 가능한 현재 체력의 상한을, `"missing"`은 최대 체력에서 회복 불가로 남기는 양을 정합니다. 고정값이나 최대 체력 비율을 씁니다. 이미 보유한 체력은 이 블록으로 줄어들지 않습니다.
- `damageCeiling`은 받는·주는 방향, 체력·정신력 자원, 비례 피해·전체 피해를 고르고 적용 한도를 정합니다. 초과분은 제거하거나 체력·정신력 피해, 보호막, 중첩으로 처리할 수 있습니다. **피해 한도 초과 시**(`damageCapped`)에 별도 효과를 연결하고 `cappedDamage`로 초과량을 읽을 수 있습니다. 회복·피해 한도의 `unitUses`는 실제로 한도가 적용될 때만 차감됩니다.
- 효과의 **적용 시점**은 기본값이 **당장 적용**입니다. 지연하려면 `delayWhen`에 `turnStart`(턴 시작), `turnEnd`(턴 종료), `actionTurn`(행동 차례)을 넣고 `delayRounds`에 0~999를 넣습니다. 0은 같은 라운드부터 해당 시점을 기다리고, 2는 두 라운드 후부터 기다립니다. 행동 차례의 기준은 `delayAnchor:"actor"`(시전자) 또는 `"recipient"`(효과를 받는 대상)입니다. `numberExprs.delayRounds`로 예약할 턴 수를 계산할 수도 있습니다. 조건과 대상은 예약할 때 확인합니다. 이미 끝난 타격이나 피해 판정이 필요한 효과는 해당 판정에 되돌아가 적용되지 않습니다.
- **전투 BGM 재생·종료**(`battleMusicCue`)의 `musicTrack`은 GM이 현재 방에 올린 곡의 ID입니다. `musicMode`는 `replace`(기존 BGM 대신), `mix`(동시 재생), `stop`(지정한 카드 BGM 종료)입니다. `musicPriority`는 −999~999이며, 같은 우선순위에서는 나중에 시작한 카드 곡이 앞섭니다. 적 전용곡은 10, 수동으로 지정한 방 기본곡은 0입니다. `musicEnd`로 `turnStart`, `turnEnd`, `actionTurn`, `battleEnd`, `trackEnd`를 선택합니다. `musicRounds`가 1이면 턴 종료 설정은 발동한 턴 끝, 턴 시작·행동 차례 설정은 다음 턴에 종료합니다. `musicVolume`은 0~100입니다. 시작이 늦어지도록 하려면 다른 효과와 같은 적용 시점 설정을 사용합니다.
- 기존 효과를 다시 실행하려면 **지속 반복**의 `repeatWhen`을 `turnStart` 또는 `turnEnd`로 고릅니다. 최초 발동 뒤 다음 라운드부터 `repeatRounds` 라운드, 최대 `repeatUses`회 반복합니다. 두 설정은 0이면 각각 전투 종료까지 또는 횟수 무제한입니다. 지속 보정은 각 효과의 유지 필드로 직접 설정합니다.

## 위력·피해·카드 속성 바꾸기

### 위력 증감

다음 공격 두 번의 주사위 위력을 2씩 올리려면 **주사위 위력 증감 → 유닛에게 유지 → 적용 횟수 2**를 고릅니다. 다음 카드의 첫 타격이 민첩을 보게 하려면 위력 증감 대신 **카드 속성 변경**에서 계수 항을 바꿉니다.

| 효과 종류 | 계산 위치 |
| --- | --- |
| `fixDice` (대상 주사위 고정) | 다음 카드 위력 판정부터 모든 타격의 주사위 눈을 `amount`로 고정합니다. 지정값이 주사위 최대 눈을 넘으면 최대 눈을 사용합니다. `diceLockUses`는 적용할 판정 수(기본 1, 0은 무제한), `diceLockRounds`는 유지 턴(0은 전투 종료까지)입니다. 같은 합의 재판정은 횟수를 추가로 소모하지 않습니다. |
| `modifyDicePower` (주사위 위력 증감) | 각 타격의 주사위 눈 합을 조정합니다. 고정 위력으로만 구성된 타격에는 적용되지 않습니다. |
| `modifyBasePower` (기본 위력 증감) | 주사위와 고정값, 타격별 위력 수식을 합친 카드 기본값을 조정합니다. |
| `modifyPower` (위력 증감) | 정신력 등 일반 판정 보정과 같은 단계에서 위력을 조정합니다. |
| `modifyFinalPower` (최종 위력 증감) | 앞선 위력 보정을 거친 카드 전체 결과를 조정합니다. |

- `amount`에는 양수 또는 음수를 쓰고 `amountMode`는 `fixed`(고정값) 또는 `percent`(비율)를 씁니다. `amountExpr`에 능력치·중첩·전투 값 또는 연산 블록도 연결할 수 있습니다. 같은 단계에서는 고정값을 먼저 합산하고 비율을 적용합니다.
- `powerMode:"action"`은 판정 전 자신이 발동하는 현재 행동에만 씁니다. `powerMode:"status"`는 효과를 받은 유닛에게 유지합니다. `powerCheck`는 `any`, `clash`, `unopposed`입니다. `powerCardRole`은 `any` 또는 카드 유형 값입니다.
- 유지 효과의 `powerUses`는 적용할 행동 판정 횟수로, 0은 무제한입니다. 같은 합을 다시 굴리거나 여러 타격에 적용해도 한 행동에서 한 번 차감됩니다. `powerRounds`는 적용 시작 라운드를 포함한 유지 기간으로, 0은 전투 종료까지입니다. `powerDelay`는 시작을 늦출 라운드 수입니다. 세 수치는 `numberExprs`에도 연결할 수 있습니다.
- `powerStacking:"replace"`는 같은 시전자와 같은 블록이 부여한 기존 효과를 갱신합니다. `"stack"`은 발동별로 수치·만료·남은 횟수를 따로 관리합니다. `durationPolicy`와 `durationCap`으로 유지 기간의 갱신 방식과 상한을 지정할 수 있습니다.

- `modifyCoefficientPower`는 `powerStat`에 지정한 능력치 종류의 계수 항에만 적용합니다. `fixed`는 퍼센트포인트 증감, `percent`는 기존 계수에 대한 비율 증감입니다. 예를 들어 근력 계수 40%에 10퍼센트포인트를 더하면 50%, 비율 10%를 더하면 44%입니다.

### 카드 속성 변경

`kind:"modifyCardProperties"`와 `cardPatch`를 사용합니다. 기본값은 `powerMode:"status"`, `powerUses:1`로, 조건에 맞는 다음 카드 한 장이 변경됩니다. 지속 시간과 횟수는 위력 증감의 `powerRounds`, `powerDelay`, `powerUses`, `powerStacking`, `durationPolicy`를 같은 방식으로 사용합니다. `powerCardRole`, `selectedCardId`, `selectedCardTag` 및 `cardChangeScope`(`any`, `planned`, `automatic`)를 조합해 변경할 카드를 고릅니다.

- `cardPatch.range`는 시전자 기준 주 사거리, `cardPatch.splash`는 광역 중심 기준 범위입니다. `{"mode":"add"}`는 `cardRangeDelta` 또는 `cardSplashDelta`로 범위를 증감합니다. 값은 `numberExprs`로 계산할 수 있습니다. `{"mode":"set","range":"1~4"}`는 숫자 범위를 교체하고, `rangeShape`를 쓰면 사각형·원·십자·직접 지정 도형으로 교체합니다.
- `cardPatch.target`은 `self`, 숫자 1~4, `area`, `splash`, `tile`입니다. `faction`은 `enemy`, `ally`, `any`입니다. `hitMode`는 타격별 대상 배분을, `noAttackDamage`는 기본 타격이나 즉시 공격 피해를 제어합니다. `flags`의 불리언 값으로 합 가능, 저지불가, 방어 반응 억제, 벽 통과, 대상 변경 방지 등을 켜거나 끕니다.
- `cardPatch.coefficients` 배열의 각 행은 타격을 고른 뒤 기존 능력치 계수 항을 변경합니다. `hit`는 `all`, `first`, `second`, `last`, `number`입니다. `number`는 `hitIndex`로 지정합니다. `from:"strength", to:"agility"`는 근력 계수를 민첩 계수로 교체합니다. `occurrence:0`은 일치하는 모든 항, 양수는 수식을 앞에서부터 읽었을 때 일치하는 해당 순번만 변경합니다. `rateMode:"keep"`은 숫자를 유지하며 `set`, `add`, `percent`와 `rate` 또는 연산을 담은 `rateExpr`로 수치를 조정할 수 있습니다.
- **현재 행동**(`powerMode:"action"`)은 판정 전 해당 공격의 계수만 바꿀 때 씁니다. 사거리나 대상처럼 행동 예약에 필요한 속성은 **유닛에게 유지**로 부여해 다음 카드를 예약할 때 반영합니다.

### 받는 피해 증감과 카드 공격 설정

- 기존 **취약 부여**와 같은 효과는 `kind:"incomingDamage", amountMode:"fixed", incomingMode:"limited", incomingTrigger:"strike", incomingUses:1, incomingRounds:0`으로 작성합니다. 공격을 받기 전 라운드가 바뀌어도 남아 있습니다. 옛 `expose` 효과는 편집하거나 가져올 때 이 설정으로 변환됩니다.
- `incomingMode:"round"`는 기존처럼 이번 라운드 동안 적용합니다. `"limited"`는 `incomingTrigger`로 기본 타격(`strike`), 카드 피해(`card`), 체력 피해 전체(`any`), 중첩 피해(`stack`)를 고릅니다. `incomingUses:0`은 횟수 무제한, `incomingRounds:0`은 전투 종료까지입니다. 횟수와 기간에 연산 블록을 연결할 수 있습니다.
- `attackAllies`는 `attackOption:"any"`로 다른 아군과 적군, `"ally"`로 다른 아군만 선택합니다. `attackDefense`의 `"on"`은 자동 엄호·회피·반격·피격 반응 카드를 억제합니다. `attackDamage`의 `"strike"`는 기본 타격을, `"all"`은 이 카드 자체의 즉시 체력·정신 피해까지 끕니다. 적중 효과는 실행되며, 피해를 조건으로 하는 효과는 실제 피해가 필요합니다. `"off"`는 각 설정을 끕니다.
- 위 세 공격 설정은 카드 전체에 적용됩니다. `when:"use", to:"self", amount:1`로 사용 시 이벤트 바로 아래에 종류별 하나씩 놓습니다.
- 카드 제작의 **보조 사거리 → 대상 진영**에는 적군만(`targetFaction:"enemy"`), 아군만(`"ally"`), 적군과 아군 모두(`"any"`)가 있습니다. 직접 정한 진영은 주 대상과 광역 대상에 적용되고 `attackAllies`보다 우선합니다. 드롭다운에서 **효과 블록 설정 따르기**를 선택하거나 JSON에서 `targetFaction`을 생략하면 기존 블록 설정을 씁니다.

## 행동력과 카드 태그

### 행동력 쓰기

| 의도 | 편집기와 JSON |
| --- | --- |
| 자동 발동의 비용 정하기 | **행동력 대가**에서 무료 `autoCost:"free"`, 일반 비용 `"normal"`, 지정 비용 `"custom"`을 선택합니다. 일반 비용은 일반 카드 행동 1, 무료 행동 카드 0입니다. |
| 비용의 양과 지불자 정하기 | 지정 비용은 `autoActionCost` 또는 `numberExprs.autoActionCost`에 적습니다. `autoPayer:"owner"`는 발동할 카드의 주인, `"self"`는 효과 시전자입니다. |
| 이번 라운드 행동력 소모 | **행동력 소모** `spendActions`의 `amount` 또는 `amountExpr`에 수치를 넣습니다. 효과 대상의 남은 행동력이 충분할 때 지정량을 소모합니다. |
| 지불해야 발동하는 효과 | **효과 자체 조건**에 `condition:"payActions", threshold:2`를 적으면 효과 대상이 행동력 2를 지불합니다. 비용을 계산하려면 `numberExprs.threshold`를 연결합니다. |
| 상태만 확인 | `actionsAtLeast`는 남은 행동력, `actionsSpent`는 이번 라운드에 소모한 행동력의 하한입니다. 두 조건은 행동력을 차감하지 않으며 논리 블록에도 연결할 수 있습니다. |

자동 발동 비용과 `payActions`를 함께 지정하면 두 비용을 모두 확인합니다. 자동으로 쓸 카드나 유효한 전투 대상이 없으면 그 효과의 행동력 비용은 차감되지 않습니다. 연산에서 `selfActions`·`targetActions`는 남은 행동력, `selfActionsSpent`·`targetActionsSpent`는 이번 라운드에 소모한 행동력을 읽습니다.

### 태그 붙이기

- 카드 정의의 **카드 태그** 입력란에 쉼표로 구분해 입력합니다. JSON에서는 `"cardTags":["하루살이","연쇄"]`처럼 배열로 적습니다. 태그는 카드당 최대 12개, 이름은 태그당 최대 24자입니다.
- **소멸**은 사용을 마친 카드를 제외로, **하루살이**는 사용을 마쳤거나 라운드 종료까지 손패·보조 손패에 남은 카드를 묘지로 보냅니다. **휘발**은 사용을 마쳤거나 라운드 종료까지 손패·보조 패에 남은 카드를 전투에서 제외합니다. 사용 종료에는 소멸·휘발이 하루살이보다 우선하고, 손패에서 만료될 때는 휘발이 하루살이보다 우선합니다.
- `changeCardTags`의 `cardTagMode`를 `add` 또는 `remove`로 지정하고 `changedCardTags`에 태그 이름을 적습니다. 전투 구역에서 고르면 해당 사본에만 적용하고, 보관함에서 고르면 그 전투의 카드 정의에 적용합니다.
- `autoSource:"createCopy"`의 `autoCopyTags` 배열은 새 사본에만 추가할 태그입니다. 예를 들어 `"autoCopyTags":["휘발"]`을 적으면 사본을 발동한 뒤 전투에서 제외합니다.
- 카드의 `changeCardTags`에 `to:"self", cardOrder:"manual"`을 지정하면 행동 예약 화면에 카드 선택 칸이 나타납니다. `cardZone`으로 구역을 제한하고 `cardFilter`와 `selectedCardTag`를 함께 쓸 수 있습니다. **발동 중인 카드**는 지금 예약 중인 행동 카드를 가리킵니다. 선택한 사본이 효과 발동 시 지정한 구역을 벗어났거나 없으면 효과를 건너뜁니다.
- 사용자 태그는 `selectedCardTag`로 카드를 고르거나, **특정 키워드 카드를 보유한 대상**과 **특정 키워드 카드를 사용한 대상** 조건에서 처리 방식 `any`로 검사할 수 있습니다. 이름이 같은 태그는 정확히 일치시킵니다.

[자동 발동 예제 JSON](example-auto-play.json)에는 **연쇄 지령**과 **임시 방벽**이 들어 있습니다. 연쇄 지령은 덱 아래에서 계산한 순번에 소멸·연쇄 태그를 붙인 뒤, 그 조건에 맞는 임시 방벽을 행동력 1을 지불하고 발동합니다. 남은 행동력이 1 이상이면 독립된 마지막 효과로 1을 더 소모합니다. 카드 목록으로 가져온 후, 임시 방벽이 덱 아래에서 두 번째인 상황에서 사용하면 보호막과 제외 이동을 확인할 수 있습니다.

## 패시브, 개념 도구와 중첩

| 항목 | 패시브 항목 | 중첩 항목 |
| --- | --- | --- |
| 필수 필드 | `name`, `effects` | `name`, `effects` |
| 이름 | 최대 36자 | 최대 22자, 기본·개념물 중첩 및 기존 제작 중첩과 이름 중복 금지 |
| 효과 수 | 1~20개 | 0~21개 |
| 선택 설정 | `notes`, `flavor`, `enabled` | `flavor`, `stackAxesMode`, `holdPower`, `holdCount`, `gainLimits` |
| 가져오기 | 최대 8개, 가져온 패시브는 비활성 상태에서 시작 | 제작 중첩 최대 100개, 다음 전투부터 적용 |

- 개념 도구는 패시브와 같은 효과 블록을 사용하며 최대 10개입니다. 개념 도구 단독 업로드 후 직접 장착합니다. 패시브 단독 업로드 후 직접 활성화합니다. 전투에 참여 중인 캐릭터의 패시브 업로드는 전투 후에 가능합니다.
- 중첩의 `stackAxesMode`는 `both`·`power`·`count` 중 하나입니다. `holdPower`·`holdCount`는 현재 보유 상한입니다. `gainLimits`는 획득 이력을 기준으로 적용하는 별도 상한입니다. 1회·턴·전투 기준 키는 규칙 목록의 `stackGainLimits`에서 확인합니다. 제한이 필요 없으면 필드를 생략합니다.
- 보유 중에도 유지되는 중첩 효과에는 `when:"held"`, `to:"self"`를 사용합니다. 지원 효과는 `heldStackEffectKinds`에 있습니다. 피해나 회복처럼 반복해서 처리할 효과는 `turnStart`, `turnEnd`, `struck` 등 실제 사건을 선택합니다.
- 등록된 효과와 조건을 카드·패시브·중첩의 이벤트에 자유롭게 배치할 수 있습니다. 실행 시 그 이벤트에 필요한 대상이나 전투 상태가 있어야 합니다. 현재 피해를 줄이는 블록에는 적용 대기 중인 피해가, 적중 결과 조건에는 처리 중인 적중 결과가 필요합니다.
- 플레이버 텍스트는 카드·패시브·중첩 본문에서 최대 300자, 개별 타격·효과에서 최대 180자입니다. 대사·기록을 적고, 전투에서 적용될 동작은 효과로 정의합니다.

### 직접 사용하는 개념 도구

도구에서 **사용 가능**을 선택하고 **사용 시**에 원하는 효과를 연결합니다. 장착과 별도로 전투의 행동 선택 단계에 캐릭터의 개념 도구 목록에서 **사용**할 수 있습니다. 일회용이라면 회복 등 먼저 실행할 블록 뒤에 **개념 도구 소모 → 지금 사용하는 도구**를 놓습니다.

- JSON에서 도구에 `usable:true`를 적고, 직접 사용 효과는 `when:"use"`에 연결합니다.
- `kind:"consumeConceptTool"`은 대상이 보유한 도구를 제거합니다. `toolSelector`는 `current`, `named`, `any`, `usable`, `equipped` 중 하나입니다. 이름으로 고를 때는 `toolName`을 적습니다. 효과 대상, 조건과 장수에는 기존 블록을 사용합니다.
- 제거되는 도구의 `when:"conceptToolConsumed"` 블록은 사용해서 스스로 소모하든 다른 효과로 제거되든 발동합니다. 예를 들어 응급 붕대는 사용 시 체력을 회복하고, 소모 시 보호막을 남길 수 있습니다.

## 공통 효과 작성법

`{"kind":"shield","when":"turnStart","to":"self","amount":3}`은 턴 시작에 자신에게 보호막 3을 부여합니다. 효과 한 항목에는 `kind`(효과), `when`(발동), `to`(대상), `amount`(수치)를 기본으로 적습니다. 무수치 효과에는 `amount:1`을 적습니다. 등록된 키와 옵션은 **규칙 목록 JSON**에서 조회합니다. 보통 수치는 정수이며, 부호·범위·비율 지원 여부는 효과별로 다릅니다.

| 원하는 동작 | 필드 조합 |
| --- | --- |
| 라운드 시작·끝, 카드 사용, 합, 피격 | `turnStart`, `turnEnd`, `use`, `clash`, `struck`를 `when`에 사용합니다. `hurt`는 피격으로 체력 피해를 받을 때입니다. |
| 특정 타격에서만 적용 | `hitIndex:2`처럼 지정합니다. 타격 이벤트에서는 해당 타격의 번호를 검사합니다. |
| 정해진 카드가 손패에 들어올 때 | `when:"handEntered", zoneCard:"specific", zoneCardId:"my-card", zoneOwner:"self"`를 씁니다. 뽑기만 감지하려면 `cardDrawn`을 사용합니다. |
| 이름으로 이동 카드나 카드 주인 감지 | `zoneCard:"named", zoneCardName:"카드명"` / `zoneOwner:"named", zoneOwnerName:"캐릭터명"`를 사용합니다. 패시브·중첩에는 `zoneCard:"same"`과 `"other"`를 사용할 수 없습니다. |
| 턴마다 최대 한 번 | `"limit":{"period":"turn","count":1}`. 전투당은 `battle`입니다. 제한을 쓰지 않으면 `limit`을 생략합니다. |
| 중첩 위력 25, 횟수 2 부여 | `{"kind":"stack","when":"use","to":"self","amount":1,"tag":"집중","stackAxes":true,"axisPower":25,"axisCount":2}` |
| 중첩 위력만 5 소모 | `{"kind":"consume","when":"use","to":"self","amount":1,"tag":"집중","stackAxes":true,"axisPower":5}`. 변경할 축만 적습니다. 두 축을 쓰는 중첩은 처음 부여할 때 생략한 축에 기본값이 들어갈 수 있으므로 위력을 0으로 유지하려면 `axisPower:0`을 명시합니다. |
| 특정 중첩 횟수의 30%를 부여 | `stackAxes:true, axisCount:30, axisCountMode:"percent", axisCountBasis:"ownStackCurrent", axisCountTag:"집중"`처럼 적습니다. 위력 축은 `axisPower` 접두어를 씁니다. |
| 보호막에 입히는 피해 | `outgoingShieldDamage`로 이번 라운드 기본 타격의 보호막 피해를 고정값(`amountMode:"fixed"`) 또는 비율(`"percent"`)로 증감합니다. |
| 보호막 중첩 방식과 유지 | `shieldDuration`, `stackMode`, `shieldCap`, `shieldSource`, `refreshDuration`을 사용합니다. `shieldDuration:0`은 라운드 만료를 두지 않습니다. `durationPolicy`, `durationCap`은 지원 효과에서 사용합니다. |
| 흡혈·보호막 변환 | `lifeSteal` 또는 `shieldConversion` 및 `leechResource`, `leechBasis`, `leechShield`, `leechRecovery`, `leechFormula`를 사용합니다. 수치·유지 라운드·상한 필드는 `effectSettings`에서 확인합니다. |
| 팔방 이동 또는 칸 선택 | `kind:"move"`에 `moveMode:"direction",moveDirection:"ne"` 또는 `moveMode:"choose"`를 사용합니다. 직접 고를 이동력은 다음 행동을 확정하기 전에 사용합니다. |
| 조건에 맞는 적의 왼쪽으로 이동 | `moveMode:"relative",moveAnchor:"enemy",moveOrder:"lowestHp",moveOffset:"left",moveTest:"inside",moveTag:"집중",moveMetric:"count",moveMin:2,moveMax:5`를 사용합니다. |

`amountMode:"percent"`에서 `amount:30`은 30%입니다. `ratioBasis`는 해당 효과에 사용할 수 있는 기준을 골라 넣습니다. 비율을 적용할 중첩 이름은 `ratioStackTag`이며, 독립 축에서는 각각의 `axisPowerTag` 또는 `axisCountTag`입니다.

`condition` 및 `threshold`로 단순 조건을 붙일 수 있습니다. `condition:"stack"`에는 `conditionStackTag`를, `condition:"cardUsed"`에는 `conditionCardId`를 적습니다. 키워드 카드 보유자를 효과 대상으로 삼으려면 `to:"keywordHolders"`와 `recipientKeyword:{"tag":"집중","scope":"party","zone":"configured","mode":"any","minimum":1}`를 사용합니다.

### 정신력 비용 감소

제작기에서 **효과 → 체력과 정신력 대가 → 정신력 비용 감소**를 연결합니다. 예를 들어 다음 패시브 효과는 턴 시작에 자신의 다음 카드 기본 비용을 30% 줄입니다.

```json
{
  "kind": "mindCostDiscount",
  "when": "turnStart",
  "to": "self",
  "amount": 30,
  "mindDiscountMode": "percent",
  "mindDiscountScope": "card",
  "discountRounds": 1,
  "discountUses": 1
}
```

- `mindDiscountMode`는 `fixed` 또는 `percent`입니다. 비율은 할인 후 값을 내림하고, 최종 비용의 하한은 0입니다. 감소량은 `amountExpr`로 계산할 수 있습니다.
- `mindDiscountScope`는 카드에 적힌 기본 비용 `card`, 별도 **정신력 지불** 효과 `effect`, 양쪽 `both` 중 하나입니다. 정신력 피해와 전투 규칙이 따로 붙이는 추가 요금은 별도로 처리합니다.
- `discountRounds`는 부여한 라운드를 포함하며 0은 전투 종료까지입니다. `discountUses`는 실제로 비용을 줄인 결제 건마다 차감하며 0은 무제한입니다. 따라서 카드 한 장의 기본 비용과 별도 정신력 지불에 모두 적용하려면 두 건을 처리할 수 있는 횟수를 설정합니다.
- 여러 블록이 부여한 할인은 부여 순서대로 적용합니다. 같은 블록이 다시 발동하면 그 할인의 수치·기간·횟수를 갱신합니다. 유지 라운드와 횟수에도 `numberExprs.discountRounds`·`numberExprs.discountUses`로 연산을 연결할 수 있습니다.

## 자주 필요한 발동과 조합

- **턴 시작과 전투 시작**을 구분합니다. 이전 라운드가 끝나고 새 라운드가 열릴 때 이동력이나 보호막을 주려면 **턴 시작 시**입니다. 플레이어가 행동을 고르고 완료를 눌렀을 때 확정한 공격을 강화하려면 **전투 시작 시**입니다.
- **속도**가 7, 5, 3인 세 행동 가운데 7과 3이 합을 하면, 그 합을 속도 7로 처리하고 속도 5의 행동은 그 뒤에 처리합니다.
- **피해 후 최소 체력**을 5로 지정한 유닛이 체력 30에서 피해 60을 받으려 하면 피해가 25로 제한되어 체력 5가 남습니다. 출혈에만 적용하려면 **적용 직전 → 체력 피해 → 출혈**을 선택합니다. 정신력에는 **피해 후 최소 정신력**을 사용합니다.
- **휘발** 카드는 사용을 마치거나 라운드가 끝날 때 손패·보조 패에 남아 있으면 전투에서 제외됩니다. **소멸**은 사용을 마쳤을 때 제외하며, **하루살이**는 사용을 마치거나 라운드 종료까지 손패에 남으면 묘지로 이동합니다.

| 요청 | 구현 |
| --- | --- |
| 전투 시작과 턴 시작 | `battleStart`는 행동 확정 후 해결을 시작할 때, `turnStart`는 라운드가 열릴 때입니다. 최초 라운드에서만 필요하면 지원하는 소스에 `firstTurn`을 사용합니다. |
| 회피 | `role:"evade"`로 만들고 `ruleOptions.evadeTimings`에서 시도·성공·실패 이벤트를 선택합니다. 성공한 회피는 뒤따르는 행동에도 대응할 수 있습니다. |
| 특정 타수나 전체 저지불가 | `battleStart`에 `hitUnstoppable`을 쓰고 `selectedHit`에 0(전체) 또는 타수를 지정합니다. `flow`로 조건을 붙이고 `lose`의 `breakHit`으로 타수를 파괴할 수 있습니다. |
| 타수별 보정 | `battleStart`에 `hitDiceBonus`, `hitClashBonus`, `hitDamageBonus`를 사용합니다. `selectedHit`로 타수를 정합니다. 같은 조건이라면 같은 `flow`를 연결합니다. |
| 사망과 강제 사망 | `kind:"killUnit"`은 보호막을 소모하지 않고 사망을 시도합니다. 치명 피해 무효, 체력 하한, 사망 방지가 적용되면 살아남습니다. `kind:"forceKillUnit"`은 이 보호를 무시합니다. 실제 사망 시 처치·사망 이벤트가 발동하며 피해량으로 기록되지 않습니다. |
| 피해 적용 직전·후 | `beforeDamage`·`afterDamage`에 `pendingResource`, `pendingType`, `pendingKeyword`를 선택합니다. 출혈로 받은 체력 피해 예시는 `pendingResource:"hp", pendingKeyword:"출혈"`입니다. 하한은 `damageFloor` 또는 `mindDamageFloor`입니다. |
| 중첩 부여 직전 | `beforeStackGrant`에 `grantSource`(예: `card`, `passive`, `keyword`, `any`)와 `grantRecipient`를 지정합니다. `adjustStackGrant`의 `powerDelta`와 `countDelta`는 따로 설정합니다. |
| 출혈 강제 발동 | `triggerKeyword`의 `tag:"출혈", keywordTriggerWhen:"hitUsed", keywordTriggerTarget:"none"` 조합을 사용합니다. `amount` 또는 `amountExpr`는 발동 횟수, `keywordTriggerSpend`는 발동 1회당 차감 횟수입니다. |
| 출혈 발동을 감지하는 중첩 | 중첩 효과에 `when:"keywordActivated", pendingKeyword:"출혈"`을 씁니다. 여기서 `to:"self"`와 `selfMaxHp`는 중첩을 받은 유닛을 뜻합니다. |
| 부여자가 보유자에게 중첩 이전 | 중첩에서 `kind:"transferApplierStack", to:"self", amount:1, stackAxes:true, tag:"출혈"`에 `axisPower`·`axisCount` 중 필요한 값을 연결합니다. 각 축은 고정값, 비율 또는 `numberExprs`로 설정합니다. 비율 기준의 자신은 부여자, 대상은 보유자입니다. |
| 손패 순환과 실제 순환 장수 | `cycle`로 손패 앞에서 최대 지정 장수를 묘지에 보내고 같은 수만큼 뽑습니다. 뒤 효과는 `{"type":"stat","stat":"cycled"}`로 실제 묘지에 보낸 장수를 읽습니다. |

## 연산 파츠와 조건 블록

JSON은 블록의 화면 배치와 달리 각 효과에 자신의 조건·반복 경로를 기록합니다.

**확률 판정** 조건은 평가할 때마다 0.01~100% 사이에서 0.01% 단위로 무작위 눈금을 뽑아 기준값과 비교합니다. `type:"chance"`에 `op`(`lte` 이하, `lt` 미만, `gte` 이상, `gt` 초과, `eq` 같음, `ne` 다름)와 수식인 `threshold`를 적습니다. 기준값은 소수점 둘째 자리까지 반올림합니다. 결과가 30인 수식을 이하와 함께 쓰면 30% 확률로 발동합니다. 기준에 비율값 하나를 직접 연결할 수 있고, 연산 안의 비율값은 다른 연산 블록과 마찬가지로 100으로 나눈 값입니다.

예를 들어 자신에게 있는 출혈 횟수의 두 배를 발동 확률로 사용하려면 아래 조건을 `if` 또는 자동 대상 조건에 연결합니다.

```json
{
  "type": "chance",
  "op": "lte",
  "threshold": {
    "type": "math",
    "op": "mul",
    "terms": [
      {"type": "stackValue", "subject": "self", "metric": "count", "tag": "출혈"},
      {"type": "number", "value": 2}
    ]
  }
}
```


```json
{
  "kind": "shield",
  "when": "turnStart",
  "to": "self",
  "amount": 1,
  "amountExpr": {
    "type": "math",
    "op": "add",
    "terms": [{"type": "number", "value": 2}, {"type": "number", "value": 3}]
  },
  "flow": [{
    "kind": "if",
    "id": 1,
    "branch": "then",
    "test": {
      "type": "condition",
      "condition": "keywordOwnedCount",
      "tag": "집중",
      "scope": "party",
      "zone": "configured",
      "minimum": 1,
      "op": "gte",
      "threshold": 2
    }
  }]
}
```

- `amountExpr`는 효과의 기본 수치에, `numberExprs`는 지원되는 개별 수치 필드에 연결합니다. 예를 들어 `"numberExprs":{"axisCount":{"type":"number","value":2}}`입니다. `amount` 등 기본 입력값도 유효하게 적어 두세요.
- 능력치값 `{"type":"abilityValue","stat":"strength"}`은 시전자의 근력 원값을 읽습니다. 현재 체력·정신력과 시작 능력치 여섯 가지를 효과 수치, 조건의 비교값, 타격 위력에 연결할 수 있습니다. 능력치 이름은 위력 계산식과 같은 키를 씁니다.
- 수식에는 `number`, `percent`, `stat`, `math`, `stackValue`, `damageRecord` 등을 쓸 수 있습니다. `{"type":"stackValue","subject":"self","metric":"power","tag":"출혈","stackOnly":true}`는 자신의 주 키워드 출혈 위력을 읽습니다. 횟수는 `metric:"count"`로 지정합니다. 정수 리터럴 범위는 −10000~10000입니다. `stat`은 `stat` 키에 규칙 목록의 식별자를 씁니다. `math`는 `op`와 `terms` 또는 `left`·`right`를 씁니다.
- 조건 노드는 `condition`, `compare`, `gate`, `and`, `or`, `not`, `hitResult`입니다. `compare`에는 `op`, `left`, `right`를, `gate`에는 `gate`, `inputs`를 사용합니다. `hitResult`는 현재 적중 결과가 있을 때 그 결과를 검사합니다. 키워드·중첩 감지의 `minimum`은 유닛 한 명당 필요한 수, `threshold`는 조건에 맞는 유닛 수입니다.
- 반복은 `{"kind":"repeat","id":2,"count":3}`입니다. 조건 단계는 `branch:"then"` 또는 `"else"`를 사용합니다. 단계 ID는 1~10000 정수이며 한 효과 경로 안에서 유일해야 합니다. 여러 효과가 같은 분기나 반복을 공유하면 동일한 단계 ID와 동일한 설정을 쓰세요.
- 효과당 제어 경로 최대 4단계, 반복 1~5회, 수식과 조건 깊이 최대 4, 수식 항 2~12개입니다. 카드의 효과 하나는 반복을 포함해 최대 64회 실행할 수 있습니다. 패시브와 중첩은 효과를 합해 최대 64회 실행할 수 있습니다. 카드 교체와 대가 효과에는 반복을 연결할 수 없습니다.

## 중첩 분류와 피해 기록

- 제작 중첩의 `classification`은 `positive`(긍정), `negative`(부정), `neutral`(일반)입니다. 생략된 제작 중첩은 일반으로 처리합니다.
- 효과 자체 조건에는 `conditionScan`을 사용합니다. 조건 블록에서는 여기에 해당하는 객체에 `type:"condition"`을 추가합니다. `condition:"stackClassScan"`은 `classification`과 `metric:"types"`, `"count"` 또는 `"power"`를 사용합니다.
- 공통 필드는 `scope`, `minimum`, `maximum`, `result`, `op`, `threshold`입니다. `result:"units"`는 유닛 수, `"total"`은 범위에 맞는 유닛의 수치 합계입니다. 대상 지정에는 `to:"stackClassHolders"` 또는 `"damageRecordHolders"`와 `recipientScan`을 사용합니다.
- `condition:"damageScan"`에서는 `damage`에 `{"direction":"taken","resource":"hp","period":"round"}` 같은 조회 설정을 넣습니다. 방향은 `taken` 또는 `dealt`, 자원은 `hp`·`mind`·`shield`·`all`, 기간은 `last`·`round`·`previous`·`battle`입니다. 저장한 값을 읽으려면 `{"period":"memory","name":"반격 기록"}`을 사용합니다.
- 효과 `saveDamageRecord`는 `damageRead`로 조회한 값을 `damageName`이라는 이름으로 효과 대상에게 저장합니다. `damageFrom`은 `self`·`target`·`recipient`, `damageMode`는 `replace`·`add`·`max`입니다. 저장한 값과 실제 피해는 전투가 바뀌면 새로 집계합니다.
- 연산 블록의 `{"type":"damageRecord","subject":"self","damage":{"period":"memory","name":"반격 기록"}}`은 그 기록의 수치를 읽습니다. 대상의 기록을 읽으려면 `subject:"target"`을 사용합니다.

## 카드·중첩 참조를 함께 전달하기

- 카드 참조 필드의 값은 **카드 이름이 아니라 ID**입니다. 예를 들어 `copyId`, `zoneCardId`, `conditionCardId`, `givenCardId`, `replacementId`, `fromCardId`가 해당합니다. 이름을 받는 `zoneCardName`과 구분하세요.
- 참조하는 제작 카드와 그 카드가 참조하는 다른 제작 카드까지 같은 파일의 `cards`에 포함하세요. 두 카드를 따로 업로드하면 가져올 때 발급된 ID가 달라질 수 있습니다. 규칙 목록의 `builtInCards`는 그대로 참조할 수 있습니다.
- 중첩 참조는 **이름**으로 연결합니다. 같은 이름을 카드·패시브·중첩 파일에서 일관되게 사용하고, 필요한 사용자 제작 중첩은 중첩 파일로 먼저 가져오세요. 다른 중첩의 정의가 필요하다면 그 중첩도 파일의 `stacks`에 넣습니다.
- 중첩 파일에 중복 이름이 있으면 파일 전체가 거절됩니다. 카드·패시브·중첩의 참조를 수정할 때는 연결된 파일들도 함께 갱신하세요.
- 공개용 파일에는 GM 전용 정보나 공개하면 안 되는 플레이버·메모를 넣지 마세요. `gmOnly`, `publicName`, `publicHint`는 공개 표시를 제어하는 필드이므로 파일을 공유하기 전에 실제 JSON 내용을 확인하세요.

## AI에 전달할 요청 예시

> 첨부한 콘셉트테라 제작 가이드, 규칙 목록 JSON, 품목별 예제를 기준으로 작성해 줘. 원하는 동작은 [여기에 요청]이야. 실제 업로드 형식 버전 1의 JSON을 파일별로 출력해 줘. 사람이 읽는 명칭 대신 규칙 목록의 키를 사용하고, 효과마다 발동 시점·대상·수치·참조가 맞는지 확인해 줘. 카드 참조는 같은 파일에 정의된 ID나 기본 카드 ID로 연결하고, 캐릭터 전체 파일이면 필요한 제작 중첩을 같은 파일의 `stacks`에 포함해 줘. 효과 설명은 전투 블록과 일치시키고, 효과를 설명문으로만 남기지 마. 각 파일은 JSON 객체 하나만 포함해야 해.

오류나 건너뜀 로그가 있으면 원본 JSON과 함께 AI에 전달하세요. 경로로 정확한 효과를 찾아 잘못된 조합을 수정하고 연결된 카드 ID·중첩 이름을 확인합니다. 원하는 효과의 조합이 불명확하면 사이트 편집기에서 만든 뒤 내보낸 JSON을 예제로 사용하세요.

중첩 편집기의 **키워드 아이콘**에는 기호나 이모지를 지정할 수 있습니다. 캐릭터·중첩 JSON의 중첩 정의에는 `icon`을 넣습니다. 전투 중 키워드 배지와 중첩 변동 표시에 사용합니다.
