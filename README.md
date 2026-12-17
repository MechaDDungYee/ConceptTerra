# 콘셉트테라 TRPG · Last Passengers

ChatGPT Sites의 **245버전** 소스를 바탕으로 개인 컴퓨터에서 실행하는 판입니다. 전투, 대화, 개인 제작실, 기본 일러스트와 전투 BGM이 들어 있습니다.

## 내 컴퓨터에서 시작하기

1. Node.js 24 LTS를 설치합니다.
2. GitHub에서 이 브랜치의 **Code → Download ZIP**을 눌러 압축을 풉니다. Git을 쓰는 경우 아래 명령으로 받을 수 있습니다.

   ```sh
   git clone --single-branch --branch last-passengers-local https://github.com/MechaDDungYee/ConceptTerra.git
   ```

3. 압축을 푼 폴더 중 `package.json`이 있는 곳에서 터미널을 열고 실행합니다.

   ```sh
   node --version
   npm start
   ```

4. 브라우저에서 <http://127.0.0.1:3000>을 엽니다. 개인 제작실 주소는 <http://127.0.0.1:3000/studio>입니다. 종료하려면 터미널에서 Ctrl+C를 누릅니다.

기본 카드, 규칙, 일러스트, BGM은 저장소에 들어 있습니다. Node.js 설치와 저장소 다운로드를 마치면 게임 실행 중에는 인터넷과 별도 패키지 설치가 필요 없습니다.

방, 계정, 저장 데이터는 처음 실행할 때 생성됩니다. 진행 데이터를 백업할 때는 서버를 종료하고 `.local-data` 폴더 전체를 복사하세요. 여기에는 SQLite 파일과 업로드한 일러스트·음악이 함께 저장됩니다. 기존 온라인 방은 사이트에서 별도로 접속할 수 있습니다.

포트가 사용 중이면 `npm start -- --port 3010`으로 실행해 <http://127.0.0.1:3010>을 엽니다. 자동 테스트는 `npm run build` 후 `npm test`로 실행합니다.

## GitHub Pages

[콘셉트테라 TRPG 공개 로비](https://mechaddungyee.github.io/ConceptTerra/)는 `gh-pages` 브랜치에서 배포합니다. 정적 빌드는 `npm run build -- --pages`로 만들며 게시할 파일은 `dist/pages`에 생성됩니다. 공개 로비의 개인 제작실과 멀티플레이는 ChatGPT 사이트의 게임 서버를 사용합니다. 처음 접속하면 같은 게임 계정으로 다시 로그인할 수 있습니다.

개인 컴퓨터에서는 위의 로컬 실행 절차를 사용하면 로컬 저장소와 내장 음원을 그대로 이용할 수 있습니다.

## 독립 Cloudflare Workers 서버

Node.js 24와 Cloudflare 계정이 필요합니다. Workers에 올리는 앱은 같은 주소에서 화면과 API를 제공하며, 새 D1 데이터베이스에 방·계정을 저장합니다. 카드 GIF(최대 25MB)와 커스텀 BGM, 스탠딩 이미지는 R2 버킷에 저장합니다. 대상 계정에서 R2 구독을 활성화해야 합니다.

1. Cloudflare에 로그인한 뒤 `npx wrangler deploy`를 실행합니다. `wrangler.jsonc`가 빌드 단계와 D1·R2 바인딩을 설정합니다. 이미 생성한 D1을 연결하려면 해당 데이터베이스의 `database_id`를 설정에 추가합니다.
2. 최초 배포 후 `npx wrangler d1 migrations apply conceptterra-last-passengers --remote`를 실행합니다. 신규 배포 URL에서 제작실 로그인, 새 방과 카드 업로드를 확인할 수 있습니다.

운영 중인 ChatGPT 사이트의 계정·방·카드는 새 데이터베이스에 자동 이전되지 않습니다. 기존 데이터를 사용하려면 별도로 이관한 뒤 새 서버로 연결해야 합니다.
