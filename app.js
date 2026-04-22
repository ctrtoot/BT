const express = require('express');
const session = require('express-session');
const fs = require('fs');

const app = express();

app.use(express.json());
app.set('json spaces', 2);

// ================== SESSION ==================
app.use(session({
  secret: 'secret-key',
  resave: false,
  saveUninitialized: true
}));

// ================== DATA ==================
let students = [
  { id: 1, name: "Nam", email: "nam@gmail.com" },
  { id: 2, name: "Bao", email: "bao@gmail.com" },
  { id: 3, name: "An", email: "an@gmail.com" },
  { id: 4, name: "Binh", email: "binh@gmail.com" }
];

let idCounter = 5;


// ================== BÀI 1 + 5 ==================

// GET all + pagination
app.get('/students', (req, res) => {
  let { page = 1, limit = students.length } = req.query;

  page = parseInt(page);
  limit = parseInt(limit);

  const start = (page - 1) * limit;
  const end = start + limit;

  const result = students.slice(start, end);

  res.status(200).json({
    page,
    limit,
    total: students.length,
    data: result
  });
});

// GET by id
app.get('/students/:id', (req, res) => {
  const student = students.find(s => s.id == req.params.id);

  if (!student) {
    return res.status(404).json({ message: "Không tìm thấy" });
  }

  res.status(200).json(student);
});

// SEARCH
app.get('/students/search', (req, res) => {
  const name = req.query.name || "";

  const result = students.filter(s =>
    s.name.toLowerCase().includes(name.toLowerCase())
  );

  res.status(200).json(result);
});

// POST
app.post('/students', (req, res) => {
  const { name, email } = req.body;

  if (!name || name.length < 2) {
    return res.status(400).json({ message: "Tên không hợp lệ" });
  }

  const exists = students.find(s => s.email === email);
  if (exists) {
    return res.status(400).json({ message: "Email đã tồn tại" });
  }

  const student = {
    id: idCounter++,
    name,
    email
  };

  students.push(student);

  res.status(201).json(student);
});

// PUT
app.put('/students/:id', (req, res) => {
  const student = students.find(s => s.id == req.params.id);

  if (!student) {
    return res.status(404).json({ message: "Không tìm thấy" });
  }

  student.name = req.body.name || student.name;
  student.email = req.body.email || student.email;

  res.status(200).json(student);
});

// DELETE
app.delete('/students/:id', (req, res) => {
  const index = students.findIndex(s => s.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy" });
  }

  students.splice(index, 1);

  res.status(200).json({ message: "Đã xóa" });
});


// ================== TRANG CHÍNH ==================
app.get('/', (req, res) => {
  res.send(`
    <h1>Danh sách sinh viên</h1>

    <div id="table"></div>

    <br>
    <button onclick="prevPage()">Prev</button>
    <button onclick="nextPage()">Next</button>

    <p>Trang: <span id="page">1</span></p>

    <script>
      let page = 1;
      const limit = 2;

      function loadData() {
        fetch('/students?page=' + page + '&limit=' + limit)
          .then(res => res.json())
          .then(result => {
            const data = result.data;

            let html = '<table border="1">';
            html += '<tr><th>ID</th><th>Name</th><th>Email</th></tr>';

            data.forEach(s => {
              html += '<tr>';
              html += '<td>' + s.id + '</td>';
              html += '<td>' + s.name + '</td>';
              html += '<td>' + s.email + '</td>';
              html += '</tr>';
            });

            html += '</table>';

            document.getElementById('table').innerHTML = html;
            document.getElementById('page').innerText = page;
          });
      }

      function nextPage() {
        page++;
        loadData();
      }

      function prevPage() {
        if (page > 1) {
          page--;
          loadData();
        }
      }

      loadData();
    </script>
  `);
});


// ================== BÀI 2 ==================

// SYNC
app.get('/sync', (req, res) => {
  console.log("Start SYNC");
  const data = fs.readFileSync('data.txt', 'utf-8');
  console.log("End SYNC");
  res.status(200).send(data);
});

// ASYNC
app.get('/async', (req, res) => {
  console.log("Start ASYNC");
  fs.readFile('data.txt', 'utf-8', (err, data) => {
    console.log("End ASYNC");
    res.status(200).send(data);
  });
});


// ================== BÀI 3 ==================

// LOGIN
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "123456") {
    req.session.user = username;
    return res.status(200).json({ message: "Login thành công" });
  }

  res.status(400).json({ message: "Sai tài khoản" });
});

// LOGIN TEST (web)
app.get('/login-test', (req, res) => {
  req.session.user = "admin";
  res.send("Đã login (test)");
});

// PROFILE
app.get('/profile', (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ message: "Chưa đăng nhập" });
  }

  res.status(200).json({ user: req.session.user });
});

// LOGOUT
app.get('/logout', (req, res) => {
  req.session.destroy();
  res.status(200).json({ message: "Đã logout" });
});


// ================== RUN ==================
app.listen(3000, () => {
  console.log("Server chạy tại http://localhost:3000");
});