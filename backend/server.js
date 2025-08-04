const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// 登录接口
app.post('/api/login', (req, res) => {
  const { school, student_id, name } = req.body;
  
  if (!school || !student_id || !name) {
    return res.status(400).json({ error: '所有字段都是必填项' });
  }

  // 检查学号格式
  if (!/^\d+$/.test(student_id)) {
    return res.status(400).json({ error: '学号必须是数字' });
  }

  const sql = `INSERT INTO students (school, student_id, name) VALUES (?, ?, ?)`;
  const params = [school, student_id, name];

  db.run(sql, params, function(err) {
    if (err) {
      if (err.message.includes('UNIQUE constraint failed')) {
        return res.status(409).json({ error: '该学号已存在' });
      }
      return res.status(500).json({ error: '数据库错误' });
    }
    
    res.json({ 
      success: true,
      studentId: this.lastID,
      message: '登录成功'
    });
  });
});

app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});