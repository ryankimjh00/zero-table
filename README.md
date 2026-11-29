# 제로테이블 (ZERO TABLE)

창업하려는 음식과 동네를 입력하면, 서울시 상권 공공데이터로 그 동네가 아이디어와 잘 맞는지 살펴보고
창업 전에 확인할 것을 보고서로 정리해 주는 웹 서비스입니다.

## 실행 환경

- Node.js 18, 20, 22 이상 (권장: 20 LTS 이상)
- npm (Node.js와 함께 설치되는 버전)
- Chrome, Edge 등 최신 브라우저

버전 확인:

```bash
node --version
npm --version
```

## 실행 방법

이 README가 있는 폴더(프로젝트 최상위)에서 아래 두 명령을 차례로 실행합니다.

```bash
npm install
npm start
```

- `npm install`: 최상위와 `frontend` 폴더의 라이브러리를 함께 설치합니다.
- `npm start`: 프론트엔드 개발 서버를 켭니다. 터미널에 나오는 주소(기본 http://localhost:5173)를 브라우저로 엽니다.
- 5173번 포트를 다른 프로그램이 쓰고 있으면 5174처럼 다음 번호로 자동으로 바뀝니다. 터미널에 나온 주소를 열면 됩니다.
- 끝낼 때는 터미널에서 `Ctrl + C`를 누릅니다.

## 서버 연결

프론트엔드는 이미 배포되어 있는 백엔드 서버(https://webframework.monithub.org)에 연결됩니다.
백엔드를 따로 실행하지 않아도 위 두 명령만으로 모든 기능을 사용할 수 있습니다.

## 사용 방법

1. 시작 화면에서 **상세 분석 시작하기**를 누릅니다.
2. 음식, 업종, 동네, 판매 방식을 입력합니다. 업종과 동네는 꼭 골라야 다음으로 넘어갑니다.
3. 추가 질문 1~3단계에 답합니다. 모르는 항목은 **미정**을 고르거나 비워 둘 수 있습니다.
4. **입력 완료하고 결과 열기** → **광고 보고 크레딧으로 이번 결과 열기**를 누르면 보고서가 나옵니다.

간단 분석은 시작 화면의 **간단 분석 시작하기**에서 음식·업종·동네만 입력해 볼 수 있습니다.
로그인, 아이디어 저장, 보고서 다운로드, 광고는 시연용 기능이라 실제로 동작하지 않습니다.

## 폴더 구성

- `frontend/`: React 웹 화면. 코드 구조는 [frontend/README.md](frontend/README.md) 3장
- `backend/`: Java 17 · Spring Boot · SQLite 백엔드 API. 자세한 내용은 [backend/README.md](backend/README.md)

## (선택) 백엔드를 직접 실행하는 경우

- JDK 17 이상, Python 3, curl이 필요합니다.
- `backend` 폴더에서 `./scripts/run-local.sh`를 실행하면 http://localhost:8080 에서 서버가 켜집니다.
- 처음에는 데이터가 비어 있어서, 공공데이터 제공기관에서 받은 API 키로 데이터를 수집해야 합니다. 방법은 [backend/README.md](backend/README.md)에 있습니다.
- 프론트엔드를 로컬 백엔드에 연결하려면 `frontend/.env` 파일에 `VITE_API_BASE_URL=http://localhost:8080/api/v1`을 적고 `npm start`를 다시 실행합니다.
