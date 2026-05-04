const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

router.get('/dashboard', protect('teacher'), (req, res) => {
  res.render('teacher/dashboard', {
    user: req.user,
    title: 'Teacher Dashboard'
  });
});
router.get('/questions', protect('teacher'), (req, res) => {
  // Lưu ý: Đường dẫn view phải khớp với folder bạn đang có
  res.render('teacher/questions/index', { // Nếu file là views/teacher/questions/index.hbs
    user: req.user,
    title: 'Danh sách câu hỏi'
  });
});

module.exports = router;
