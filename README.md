# Calendar Board App

Node + Express + MariaDB 기반 달력 일정 관리 게시판 예제입니다.

## 포함 내용
- 달력 메인 화면
- 날짜 클릭 후 일정 등록
- 등록 후 달력 복귀 및 일정 간략 표시
- 일정 클릭 후 상세 조회
- 수정/삭제 기능
- 색상 선택 기능
- MariaDB 스키마 / DDL / DML / 샘플 쿼리

## 실행 방법

### 1) 패키지 설치
```bash
npm install
```

### 2) 환경변수 설정
```bash
cp .env.example .env
```

`.env` 값을 실제 DB 환경에 맞게 수정합니다.

### 3) DB 생성
MariaDB에서 아래 순서로 실행합니다.
```sql
SOURCE sql/01_schema.sql;
SOURCE sql/02_dml_seed.sql;
```

### 4) 서버 실행
```bash
npm run dev
```
또는
```bash
npm start
```

브라우저에서 `http://localhost:3000` 접속

## 디렉터리 구조
```text
calendar-board-app
├─ app.js
├─ config/
├─ controllers/
├─ docs/
├─ models/
├─ public/
├─ routes/
├─ sql/
├─ views/
└─ README.md
```

## 참고
- 프런트 캘린더는 FullCalendar CDN 사용
- 화면은 EJS + Bootstrap 사용
- DB 연결은 MariaDB Pool 사용

## 화면
<img width="1886" height="922" alt="image" src="https://github.com/user-attachments/assets/6793d112-31fc-4d39-9aa5-16beeec6a2ab" />

