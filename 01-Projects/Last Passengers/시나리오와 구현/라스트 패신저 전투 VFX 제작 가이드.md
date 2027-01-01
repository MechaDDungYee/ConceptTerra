# 라스트 패신저 전투 VFX 제작 가이드

2027-01-01 KST

## VFX 만들기 — 이동, 카드, 행동 효과

VFX는 전투판 위에서 재생되는 투명 이미지 연출입니다. 캐릭터 자세나 카드 일러스트 위에 겹쳐 보이고 전투 판정, 피해, 이동 칸 수에는 관여하지 않습니다. 각 플레이어는 개인 제작실에서 파일을 만든 뒤, 세션에서 쓸 캐릭터나 카드에 연결할 수 있습니다.

### 1. 연출을 넣을 위치 선택

| 위치 | 열어야 할 메뉴 | 재생되는 순간과 위치 |
| --- | --- | --- |
| 이동 출발 | 캐릭터 → 캐릭터 이동 · 기본 전투 VFX | 실제 이동이 처리될 때 출발 칸. 발밑 먼지, 가속 불꽃에 어울립니다. |
| 이동 도착 | 캐릭터 → 캐릭터 이동 · 기본 전투 VFX | 실제 이동이 끝난 칸. 착지 충격, 사라졌다 나타나는 잔상에 어울립니다. |
| 행동 발동 | 카드 편집 → 카드 전투 VFX | 카드의 행동을 재생할 때 시전자 칸. 마법진, 총구의 섬광, 준비 동작에 어울립니다. |
| 합 충돌 | 카드 편집 → 카드 전투 VFX | 합 판정의 첫 충돌 때 두 유닛 사이. 불꽃과 짧은 충격파에 어울립니다. |
| 적중 | 카드 편집 → 카드 전투 VFX | 타격이 적중한 유닛의 칸. 빗나감, 회피, 취소에서는 생략합니다. |
| 이 타격의 적중 | 카드 편집 → 해당 타격 → 이 타격의 적중 VFX | 지정한 타격의 적중. 이 설정이 카드 공통 적중 VFX보다 먼저 적용됩니다. |
| 조건에 맞춘 행동 연출 | 카드·패시브·중첩·개념 도구의 효과 블록 → 전투 연출 → VFX 재생 | 지정한 이벤트와 조건이 성립하면 효과 대상이 있던 칸에 표시됩니다. |

카드 항목이 비어 있으면 캐릭터의 기본 전투 VFX를 사용합니다. 다타격 카드라면 공통 적중은 타격마다 표시되므로, 마지막 타격만 크게 보이게 하고 싶을 때는 공통 적중을 비우고 마지막 타격에만 파일을 넣으세요. 다른 기본 적중 VFX가 있으면 그 효과는 먼저 재생될 수 있습니다. VFX 재생 블록은 공통 연출에 추가로 재생되므로 같은 타이밍에 같은 파일을 두 번 넣지 않아도 됩니다.

### 2. 이미지와 스프라이트 시트 규격

- 지원 파일은 **PNG 또는 정적 WebP**입니다. 투명 배경이 필요한 경우 알파 채널을 포함해 내보내세요. 파일당 **8MB**, 이미지 가로·세로 **각 2048px**까지 등록할 수 있습니다. MP4나 GIF로 받은 원본은 프레임을 뽑아 투명 PNG나 WebP 시트로 조립합니다.
- 한 장만 표시하려면 **가로 1칸 · 세로 1칸 · 1프레임**으로 설정하세요. 정지 이미지는 약 0.55초 동안 표시됩니다.
- 여러 프레임은 동일한 크기의 투명 칸에 나눕니다. 재생 순서는 **왼쪽 위부터 오른쪽으로, 다음 줄에서도 왼쪽부터**입니다. 칸 사이에 별도 여백이나 격자선을 넣지 마세요. 안전 여백은 각 칸 내부에 둡니다.
- 가로·세로 각각 **1–8칸**, 총 **1–48프레임**, **4–30fps**, 길이 **3초 이내**를 지원합니다. 프레임 수는 가로 칸 × 세로 칸 이하로 적습니다. 예를 들어 4×3 시트에 10프레임만 넣었다면 마지막 두 칸은 투명하게 두고 10프레임으로 설정합니다.
- 시작하기 좋은 구성은 **256×256px 프레임 12장**, **4×3 시트 1024×768px**, **12fps**입니다. 약 1초 재생됩니다. 화면 크기는 타일 대비 **50–300%**로 조절합니다. 발밑 효과는 90–120%, 일반 적중은 125–155%, 마지막 적중은 160–190% 정도로 시작하세요.
- 각 프레임의 중심을 고정하고, 바깥쪽 12–16%는 끝이 잘리지 않도록 비워 두세요. 테스트할 때는 어두운 배경과 밝은 배경 모두에서 검은 테두리, 흰색 사각형, 배경 빨려 들어가는 현상을 확인합니다.

### 3. AI용 복사 프롬프트

아래 프롬프트에서 색상과 소재만 캐릭터에 맞게 바꿔도 됩니다. 이미지 AI가 한 번에 격자를 정확히 만들기 어려우면 **한 칸씩 12장**을 생성하고, 아래의 조립 방법을 이용하세요. 빠른 전체 화면 섬광이나 흰색 점멸을 계속 반복하지 않도록 요청합니다.

#### 이동 출발 · 얇은 종이 가속 잔상

> Create an original 2D game VFX sprite sheet for a tactical RPG. The effect is a low, horizontal gust of white paper fragments and a thin pale-blue ink streak, as if a character just stepped off a train platform. No character or body silhouette. Fixed orthographic camera and fixed effect origin at the center of every frame. Transparent RGBA background. Each frame is 256 × 256 px. Arrange 12 distinct frames in an exact 4-column by 3-row grid, left-to-right and then top-to-bottom, with no gaps, borders, grid lines, or labels. Frames 1–3 show a small puff at the origin. Frames 4–7 form a sharp low streak and three broad paper strips. Frames 8–12 break into smaller fragments and fade into transparency. Keep the brightest core inside the central 70% of each frame. Maintain a clear silhouette on dark and light battle maps. No text, characters, floor texture, frame numbers, watermarks, background color, or full-screen flash.

등록 예시 · 캐릭터 **이동 출발**, 4×3, 12프레임, 15fps, 110%. 도착용을 따로 만들 때는 같은 프롬프트의 가운데 구간을 바깥쪽으로 퍼지는 낮은 고리로 바꿉니다.

#### 카드 발동 · 검표 인장

> Create a transparent 2D VFX sprite sheet for a tactical card game. A cold teal stamp impression forms in the center, with geometric ring segments and restrained amber sparks. The ring should read at a small tile size and have an empty center so the character remains visible. Use 12 frames, each exactly 256 × 256 px, in a 4×3 grid with no gutters, labels or outlines around cells. Top-left is frame 1. Fixed camera, consistent center and scale. Frames 1–3 draw the broken ring from left and right. Frames 4–6 close it into a short impact. Frames 7–9 leave two soft ripples. Frames 10–12 fade back to transparent. Render clean alpha edges. No letters, logos, character, props, shadows on the ground, background, camera movement, or flickering white fill.

등록 예시 · 카드 **행동 발동**, 4×3, 12프레임, 12fps, 135%. 시전자 위에 나타나므로 중심을 비워 두면 캐릭터가 잘 보입니다.

#### 다타격 마무리 · 종이 절취선 파열

> Generate 12 transparent RGBA frames of an original hit VFX for a dark fantasy tactical RPG. A jagged white diagonal paper tear opens on impact, revealing a narrow violet core, then breaks into small ink flecks and vanishes. Position the main impact at the center of every 256 × 256 px cell. Render in one exact 1024 × 768 px sheet, 4 columns and 3 rows, in reading order, with no gutters or decoration. Frames 1–2 form a thin line. Frames 3–5 show the widest rupture. Frames 6–9 scatter restrained shards outwards. Frames 10–12 dissolve the remaining edges. Keep the effect inside the frame; leave transparent safety padding at all sides. No body, wound, scene, ground, type, watermark, uniform backdrop, camera shake, or persistent full-frame flash.

등록 예시 · 다타격 카드의 **마지막 타격 → 이 타격의 적중 VFX**, 4×3, 12프레임, 18fps, 175%. 일반 타격에도 쓰고 싶다면 크기를 135%로 줄인 별도 설정을 사용합니다.

#### 행동 블록 · 회복 성공 표시

> Make a compact 2D RPG support VFX for a healed ally, with an open ring of soft mint light and a few faint motes rising from the center. Use eight 256 × 256 px transparent frames in a 4×2 atlas, left-to-right then top-to-bottom, no gutters. The center anchor stays fixed. Frames 1–2 form the ring, 3–5 lift the motes gently, 6–8 fade. Keep the upper half loose and transparent so the unit's nameplate remains readable. No icon text, plus sign, character, background, borders, strobe, or bright fill.

등록 예시 · 카드 **적중 시 → VFX 재생 → 대상**, 4×2, 8프레임, 12fps, 125%. 이 블록은 VFX만 표시합니다. 회복 카드를 만들 때는 같은 대상에 회복 블록도 넣으세요. 연출을 매 턴 한 번만 보고 싶다면 VFX 블록에 **턴당 1회** 제한을 추가합니다.

### 4. 생성한 파일 검수 및 조립

1. 한 장씩 받았다면 프레임을 `00.png`부터 번호순으로 저장합니다. 편집기에서 모든 프레임을 256×256 캔버스로 맞추고, 밑단이나 충돌 지점을 같은 좌표에 놓습니다. 프레임을 일괄 압축하기 전에 중심이 흔들리지 않는지 확인합니다.
2. 4×3의 경우 1024×768 투명 캔버스를 만듭니다. 첫 줄의 프레임은 x=0, 256, 512, 768과 y=0에 둡니다. 다음 줄은 y=256, 마지막 줄은 y=512입니다. 칸 안의 이펙트가 클 경우 **모든 프레임을 같은 비율로** 줄입니다.
3. 이미지가 이미 한 시트라면 편집기에서 등분 안내선을 켜고 잘린 칸, 중복 칸, 잘못 정렬된 프레임을 수정합니다. 배경이 하얗게 구워졌다면 알파 내보내기 옵션을 다시 확인합니다. 미리보기 체크무늬가 PNG 파일 안에 포함되어 있으면 지우고 다시 내보냅니다.
4. 배경이 투명한 PNG 또는 알파가 있는 정적 WebP로 내보냅니다. 예시 파일명 `paper_dash_start_4x3_12f.png`처럼 용도와 격자를 기록하면 설정하기 쉽습니다.

### 5. 사이트에 넣고 확인

1. 개인 제작실 또는 방의 캐릭터/카드 편집 화면에서 위 표에 해당하는 메뉴를 엽니다. 원하는 항목에서 **PNG · WebP 등록**을 누르고 파일을 고릅니다.
2. 등록이 끝나면 가로 칸, 세로 칸, 프레임 수, fps, 크기를 입력합니다. **미리보기**를 눌러 순서와 알파를 확인합니다. 필요하면 같은 파일을 다른 fps나 크기로 조정해 비교합니다.
3. **캐릭터 저장** 또는 **카드 저장**을 눌러 연결을 저장합니다. 효과 블록에 넣을 때도 블록을 추가한 카드·패시브·중첩·개념 도구를 마지막에 저장합니다.
4. 실제 테스트 전투에서 이동 VFX는 한 칸 이상 이동을 확정해 확인합니다. 카드가 발동하는 장면, 합 충돌, 첫 타격과 마지막 타격, 빗나간 경우를 각각 검증하세요. 조건부 블록은 조건을 만족하는 경우와 만족하지 않는 경우를 한 번씩 검사합니다.
5. 다른 사용자가 가져올 때는 카드/캐릭터 JSON과 원본 투명 이미지를 같이 전달하세요. 내보낸 JSON은 사이트가 등록해 준 주소를 참조하므로 파일 자체를 담지 않습니다. 원본 주소에 접근할 수 없으면 받은 사용자가 자기 제작실에서 이미지를 다시 등록하고 연결하면 됩니다.
6. 흰 사각형이 보이면 PNG의 알파를 확인합니다. 프레임이 어긋나면 이미지 전체 가로·세로가 칸 수로 나누어떨어지는지 확인합니다. 적중 VFX가 안 보이면 회피·취소 여부와 캐릭터 기본/카드 공통/개별 타격의 우선순위를 확인하세요. 브라우저의 동작 줄이기 설정에서는 전투 중 대표 프레임이 짧게 보입니다.

#### AI에게 JSON 연결까지 맡기는 프롬프트

> 내가 제공하는 기존 카드 또는 캐릭터 JSON만 수정해 줘. [규칙 목록]의 combatVfx 규격을 따라 이미지 주소는 내가 사이트에서 파일 등록 후 복사한 /battle-vfx/ 경로를 그대로 사용해. 외부 URL, 로컬 파일명, 임의의 업로드 주소를 만들지 마. 캐릭터 기본은 character.vfx의 moveStart, moveEnd, use, clash, hit이고 카드 기본은 카드 vfx의 use, clash, hit야. 각 설정은 image, columns, rows, frames, fps, scale을 써. 개별 적중은 카드 hitVfx 배열의 0번이 첫 타격이고 빈 타격은 null이야. 이벤트로 재생하려면 effects에 kind가 playVfx인 블록을 추가하고 when, to, visual을 써. 기존 전투 수치, 대상, 이름, 타수, 발동 횟수는 그대로 둬. 업로드 주소가 제공되지 않았다면 JSON에 임의 값을 넣지 말고 해당 칸을 비운 뒤 어떤 파일을 등록해야 하는지 알려 줘.

다음은 필드의 형태입니다. `image`의 예제 값은 파일을 등록한 뒤 발급받은 실제 주소로 교체합니다.

```json
{
  "kind": "playVfx",
  "when": "hit",
  "to": "target",
  "visual": {
    "image": "/battle-vfx/00000000000000000000000000000000",
    "columns": 4,
    "rows": 2,
    "frames": 8,
    "fps": 12,
    "scale": 125
  },
  "limit": { "period": "turn", "count": 1 }
}
```

## 사이트 적용과 검증

- [공개 게임](https://conceptterra-last-passengers.vcorea-kr.chatgpt.site/)
- [사이트 통합 AI 가이드](https://conceptterra-last-passengers.vcorea-kr.chatgpt.site/authoring/guide.md)
- [사이트 연동 패치](%EC%9A%B4%EC%98%81%ED%8C%90_v331_%EC%A0%84%ED%88%AC_VFX.patch)
- 적용 기준 `7bee1e592f8006f550f9d91fef570d03790b2ca1` · 운영 소스 `ee3985e35eb35ff2675e084ff1671979a6421178`

빌드와 자동 테스트 448개를 통과했다. 서버 업로드, 저장, 이동 위치, 카드 발동과 개별 타격의 VFX 데이터, 스프라이트 시트 순서를 확인했다. 캔버스 프레임 자르기와 재생 종료를 모의 DOM으로 검증했다.
