require('dotenv').config();
const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const pageRoutes = require('./routes/pageRoutes');
const eventRoutes = require('./routes/eventRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', pageRoutes);
app.use('/api/events', eventRoutes);

app.use((req, res) => {
  res.status(404).render('error', {
    title: '페이지를 찾을 수 없습니다',
    message: '요청한 경로가 존재하지 않습니다.'
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  if (req.originalUrl.startsWith('/api/')) {
    return res.status(err.status || 500).json({
      success: false,
      message: err.message || '서버 오류가 발생했습니다.'
    });
  }

  res.status(err.status || 500).render('error', {
    title: '서버 오류',
    message: err.message || '서버 처리 중 오류가 발생했습니다.'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
