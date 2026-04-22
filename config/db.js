const mariadb = require('mariadb');

const pool = mariadb.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'dbuser2',
  password: process.env.DB_PASSWORD || 'dbuser9123',
  database: process.env.DB_NAME || 'cal_board_db',
  connectionLimit: Number(process.env.DB_CONNECTION_LIMIT || 5),
  insertIdAsNumber: true,
  bigIntAsNumber: true
});

async function query(sql, params = []) {
  let conn;
  try {
    conn = await pool.getConnection();
    return await conn.query(sql, params);
  } finally {
    if (conn) conn.release();
  }
}

module.exports = {
  pool,
  query
};
