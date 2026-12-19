# 콘셉트테라 ChatGPT Sites 배포용 소스

기준 원본은 [paper 커밋 `6cd45e5`](https://github.com/MechaDDungYee/ConceptTerra/tree/6cd45e5e9f3b86593381ca0c1538f5b9352e0b7e)이다.

| 게임 | 배포 폴더 | 실행 범위 |
| --- | --- | --- |
| 이루다 1팀 | `iruda/dist/` | 기존 브라우저 프로토타입. 작품 원고 폴더에 있던 삽화는 `assets/novel/`로 함께 담았다. |
| 펜타 R 컴퍼니 | `penta/dist/` | 기존 브라우저 싱글플레이. 이미지 아틀라스는 HTML에 내장되어 있다. |

각 폴더를 독립 ChatGPT Site의 작업 디렉터리로 사용한다. Site가 등록되면 그 프로젝트의 ID와 정적 디렉터리 `dist`를 `.openai/hosting.json`에 기록하고, 소스를 동기화한 뒤 공개 배포한다.

펜타 R의 멀티플레이는 원본 Node.js 서버에서 방 상태와 게임 진행을 관리한다. 멀티플레이를 ChatGPT Sites에서 제공하려면 해당 서버 기능을 호스팅 환경에 맞게 옮기고 방 생성, 참가, 준비, 출격을 검증해야 한다.

이 브랜치는 배포용 파일을 준비한 상태다. 공개가 확인된 주소를 포트폴리오와 기본 브랜치 README에 연결한다.
