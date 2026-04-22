# 달력 일정 관리 게시판 설계서

## 1. 목표
- 전체 화면에 월/주/일 단위 달력을 제공한다.
- 날짜 클릭 시 일정 등록 폼을 띄운다.
- 등록 후 달력으로 복귀하며 일정 제목이 간략 표시된다.
- 등록된 일정 클릭 시 상세 조회 및 수정/삭제가 가능하다.
- 색상 선택 기능으로 일정 유형을 시각적으로 구분한다.

## 2. 기술 스택
- Backend: Node.js, Express
- DB: MariaDB
- View: EJS, Bootstrap 5
- Calendar UI: FullCalendar

## 3. 기능 흐름
1. 사용자가 메인 화면 접속
2. 서버는 EJS 화면 렌더링
3. 프런트엔드는 `/api/events` 호출로 일정 목록 조회
4. 날짜 클릭 시 일정 등록 모달 표시
5. 저장 시 `POST /api/events` 호출
6. 저장 성공 후 모달 종료, 달력 이벤트 재조회
7. 일정 클릭 시 `GET /api/events/:id`로 상세 조회
8. 수정 시 `PUT /api/events/:id`
9. 삭제 시 `DELETE /api/events/:id`

## 4. 화면 구성
- 메인 화면
  - 상단 제목/등록 버튼
  - FullCalendar 영역
  - 알림 메시지 박스
- 공통 모달
  - 등록 모드
  - 상세 모드
  - 수정 모드

## 5. 데이터 모델
### calendar_event
- event_id: PK
- title: 일정 제목
- description: 일정 상세 내용
- start_at: 시작 일시
- end_at: 종료 일시
- color_code: 표시 색상
- is_all_day: 종일 여부
- created_at: 생성일시
- updated_at: 수정일시

## 6. API 설계
- GET `/api/events`: 일정 목록 조회
- GET `/api/events/:id`: 일정 상세 조회
- POST `/api/events`: 일정 등록
- PUT `/api/events/:id`: 일정 수정
- DELETE `/api/events/:id`: 일정 삭제

## 7. 유효성 검증
- 제목 필수
- 시작/종료 일시 필수
- 시작 <= 종료
- 색상 값은 `#RRGGBB`

## 8. 확장 포인트
- 사용자/권한 테이블 추가
- 일정 반복 기능
- 첨부파일 기능
- 알림/푸시 기능
- 카테고리별 필터
