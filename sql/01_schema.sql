DROP DATABASE IF EXISTS cal_board_db;

CREATE DATABASE cal_board_db CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;

GRANT ALL PRIVILEGES ON cal_board_db.* TO dbuser2@localhost identified by 'dbuser9123' WITH GRANT OPTION;

USE calendar_board;

DROP TABLE IF EXISTS calendar_event;

CREATE TABLE calendar_event (
  event_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '일정 ID',
  title VARCHAR(100) NOT NULL COMMENT '일정 제목',
  description TEXT NULL COMMENT '일정 상세 내용',
  start_at DATETIME NOT NULL COMMENT '시작 일시',
  end_at DATETIME NOT NULL COMMENT '종료 일시',
  color_code CHAR(7) NOT NULL DEFAULT '#3788d8' COMMENT '일정 표시 색상',
  is_all_day TINYINT(1) NOT NULL DEFAULT 0 COMMENT '종일 일정 여부',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '등록일시',
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '수정일시',
  PRIMARY KEY (event_id),
  KEY idx_calendar_event_start_at (start_at),
  KEY idx_calendar_event_end_at (end_at),
  CONSTRAINT ck_calendar_event_time CHECK (start_at <= end_at),
  CONSTRAINT ck_calendar_event_color CHECK (color_code REGEXP '^#[0-9A-Fa-f]{6}$')
) ENGINE=InnoDB COMMENT='달력 일정 관리 테이블';
