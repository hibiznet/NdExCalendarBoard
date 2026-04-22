const db = require('../config/db');

const baseSelect = `
  SELECT
    event_id,
    title,
    description,
    DATE_FORMAT(start_at, '%Y-%m-%d %H:%i:%s') AS start_at,
    DATE_FORMAT(end_at, '%Y-%m-%d %H:%i:%s') AS end_at,
    color_code,
    is_all_day,
    DATE_FORMAT(created_at, '%Y-%m-%d %H:%i:%s') AS created_at,
    DATE_FORMAT(updated_at, '%Y-%m-%d %H:%i:%s') AS updated_at
  FROM calendar_event
`;

async function findAll() {
  return db.query(`${baseSelect} ORDER BY start_at ASC, event_id ASC`);
}

async function findById(eventId) {
  const rows = await db.query(`${baseSelect} WHERE event_id = ?`, [eventId]);
  return rows[0] || null;
}

async function create(event) {
  const result = await db.query(
    `INSERT INTO calendar_event (
      title,
      description,
      start_at,
      end_at,
      color_code,
      is_all_day
    ) VALUES (?, ?, ?, ?, ?, ?)`,
    [
      event.title,
      event.description,
      event.start_at,
      event.end_at,
      event.color_code,
      event.is_all_day
    ]
  );

  return findById(result.insertId);
}

async function update(eventId, event) {
  await db.query(
    `UPDATE calendar_event
       SET title = ?,
           description = ?,
           start_at = ?,
           end_at = ?,
           color_code = ?,
           is_all_day = ?,
           updated_at = CURRENT_TIMESTAMP
     WHERE event_id = ?`,
    [
      event.title,
      event.description,
      event.start_at,
      event.end_at,
      event.color_code,
      event.is_all_day,
      eventId
    ]
  );

  return findById(eventId);
}

async function remove(eventId) {
  return db.query('DELETE FROM calendar_event WHERE event_id = ?', [eventId]);
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove
};
