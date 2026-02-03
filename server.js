import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

const todoItems = [
  { text: '学会使用 <%= %>', done: true },
  { text: '学会使用 <% %>', done: false },
  { text: '学会使用 <%- %>', done: false },
];

app.get('/', (req, res) => {
  const now = new Date();
  res.render('index', {
    title: 'EJS 语法练习',
    now,
    user: { name: '小明', role: '学生' },
    items: todoItems,
    tips: ['变量输出', '条件判断', '循环', '包含 partial', 'HTML 转义'],
  });
});

app.get('/profile', (req, res) => {
  res.render('profile', {
    title: '个人页',
    user: { name: '小红', role: '讲师' },
    skills: ['EJS', 'Express', 'Node.js'],
  });
});

app.get('/form', (req, res) => {
  res.render('form', { title: '表单练习' });
});

app.post('/form', (req, res) => {
  res.render('form-result', {
    title: '表单结果',
    data: req.body,
  });
});

app.get('/escape', (req, res) => {
  res.render('escape', {
    title: '转义与不转义',
    rawHtml: '<strong>这是一段粗体 HTML</strong>',
  });
});

app.get('/tags', (req, res) => {
  res.render('tags', {
    title: '未覆盖标签练习',
    note: '用于观察空白控制与字面量输出',
  });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`EJS practice server running at http://localhost:${port}`);
});
