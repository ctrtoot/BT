let students = [
    { id: 1, name: "Nam", email: "nam@gmail.com" },
    { id: 2, name: "Bao", email: "bao@gmail.com" }
];
let idCounter = 3;

module.exports = {
    students,
    getNextId: () => idCounter++
};
