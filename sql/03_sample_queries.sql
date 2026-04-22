USE cal_board_db;

-- 월별 일정 조회
SELECT event_id, title, start_at, end_at, color_code
  FROM calendar_event
 WHERE start_at >= '2026-04-01 00:00:00'
   AND end_at < '2026-05-01 00:00:00'
 ORDER BY start_at;

-- 특정 일정 상세 조회
SELECT *
  FROM calendar_event
 WHERE event_id = 1;

-- 일정 수정 예시
UPDATE calendar_event
   SET title = '프로젝트 킥오프 회의',
       description = '요구사항 정리, 역할 분담, 상세 일정 확정',
       color_code = '#20c997'
 WHERE event_id = 1;

-- 일정 삭제 예시
DELETE FROM calendar_event
 WHERE event_id = 5;
