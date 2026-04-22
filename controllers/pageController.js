exports.renderMain = async (req, res) => {
  res.render('index', { pageTitle: '달력 일정 관리 게시판' });
};
