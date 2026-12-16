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
