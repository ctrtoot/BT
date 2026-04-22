const { students, getNextId } = require('../data/students');

function validateStudent(data) {
    if (!data.name || data.name.length < 2) {
        return "Name >= 2 ký tự";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        return "Email không hợp lệ";
    }

    const exists = students.find(s => s.email === data.email);
    if (exists) return "Email đã tồn tại";

    return null;
}

// GET all + pagination
exports.getAll = (req, res) => {
    let { page = 1, limit = students.length } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    const start = (page - 1) * limit;
    res.json(students.slice(start, start + limit));
};

// GET by id
exports.getById = (req, res) => {
    const student = students.find(s => s.id == req.params.id);
    if (!student) return res.status(404).json({ message: "Not found" });
    res.json(student);
};

// SEARCH
exports.search = (req, res) => {
    const name = req.query.name || "";
    const result = students.filter(s =>
        s.name.toLowerCase().includes(name.toLowerCase())
    );
    res.json(result);
};

// CREATE
exports.create = (req, res) => {
    const error = validateStudent(req.body);
    if (error) return res.status(400).json({ message: error });

    const student = {
        id: getNextId(),
        ...req.body
    };

    students.push(student);
    res.status(201).json(student);
};

// UPDATE
exports.update = (req, res) => {
    const student = students.find(s => s.id == req.params.id);
    if (!student) return res.status(404).json({ message: "Not found" });

    student.name = req.body.name || student.name;
    student.email = req.body.email || student.email;

    res.json(student);
};

// DELETE
exports.remove = (req, res) => {
    const index = students.findIndex(s => s.id == req.params.id);
    if (index === -1) return res.status(404).json({ message: "Not found" });

    students.splice(index, 1);
    res.json({ message: "Deleted" });
};