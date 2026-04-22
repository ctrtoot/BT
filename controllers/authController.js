const fs = require('fs');

// LOGIN
exports.login = (req, res) => {
    const { username, password } = req.body;

    if (username === "admin" && password === "123456") {
        req.session.user = username;
        return res.json({ message: "Login success" });
    }

    res.status(400).json({ message: "Sai tài khoản" });
};

// PROFILE
exports.profile = (req, res) => {
    if (!req.session.user) {
        return res.status(401).json({ message: "Chưa login" });
    }

    res.json({ user: req.session.user });
};

// LOGOUT
exports.logout = (req, res) => {
    req.session.destroy();
    res.json({ message: "Logged out" });
};

// SYNC
exports.sync = (req, res) => {
    const data = fs.readFileSync('data.txt', 'utf-8');
    console.log("SYNC DONE");
    res.send(data);
};

// ASYNC
exports.async = (req, res) => {
    fs.readFile('data.txt', 'utf-8', (err, data) => {
        console.log("ASYNC DONE");
        res.send(data);
    });
};