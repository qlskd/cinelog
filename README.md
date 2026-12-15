# CINELOG

개인 영화 기록 웹 애플리케이션입니다. 사용자는 회원가입 및 로그인을 통해 자신의 영화 기록을 등록하고 관리할 수 있습니다.

## 1. 개발 환경

| 항목 | 사용 기술 |
|---|---|
| 구현 언어 | JavaScript |
| 프런트엔드 | React |
| 빌드 도구 | Vite |
| 인증 | Firebase Authentication |
| 데이터베이스 | Cloud Firestore |
| 배포 환경 | JCloud (Ubuntu, Nginx) |

## 2. 설치 및 실행

### 사전 요구사항

- Node.js 22.12 이상
- npm
- Firebase 프로젝트

### 프로젝트 내려받기

```bash
git clone https://github.com/qlskd/cinelog.git
cd cinelog
```

### 패키지 설치

```bash
npm ci
```

### 로컬 개발 서버 실행

```bash
npm run dev
```

브라우저에서 다음 주소로 접속합니다.

```text
http://localhost:5173
```

## 3. 빌드 및 배포용 미리보기

### 프로덕션 빌드

```bash
npm run build
```

빌드 결과물은 `dist` 디렉터리에 생성됩니다.

### 빌드 결과 미리보기

```bash
npm run preview
```

## 4. 테스트 및 코드 검사

### 코드 검사

```bash
npm run lint
```

### 기능 테스트

현재 별도의 `npm test` 자동화 테스트 스크립트는 구성되어 있지 않습니다. 주요 기능은 브라우저에서 직접 확인합니다.

- 회원가입 및 로그인
- 로그아웃
- 영화 기록 추가
- 영화 기록 조회
- 영화 기록 수정
- 영화 기록 삭제
- 페이지 새로고침 후 데이터 유지
- 로그인 사용자별 데이터 접근 확인

## 5. Firebase 설정

Firebase 프로젝트를 생성한 뒤 다음 서비스를 활성화해야 합니다.

1. **Firebase Authentication**
   - 이메일 및 비밀번호 로그인 방식 활성화
2. **Cloud Firestore**
   - Firestore 데이터베이스 생성
   - 영화 기록을 저장할 `movies` 컬렉션 사용
3. **Firebase 설정**
   - 프로젝트의 Firebase 웹 앱 설정을 확인합니다.
   - 프로젝트의 `firebase.js`에 Firebase 설정을 적용합니다.

Firebase 설정이 완료되어야 인증 및 데이터베이스 기능을 사용할 수 있습니다.

## 6. 데이터 및 접근 권한 설정

- Firebase Authentication을 통해 사용자를 인증합니다.
- Firestore에 영화 기록을 저장합니다.
- 로그인한 사용자의 UID를 기준으로 데이터 접근 권한을 구분합니다.
- Firestore Security Rules를 통해 인증되지 않은 사용자와 다른 사용자의 데이터 접근을 제한합니다.

Firebase Console의 Firestore Database 메뉴에서 Security Rules를 설정하고 적용해야 합니다.

## 7. 배포 주소

- JCloud 배포 주소: http://s.jedutools.io:21008/
- GitHub 저장소: https://github.com/qlskd/cinelog

