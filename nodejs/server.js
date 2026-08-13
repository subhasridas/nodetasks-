const express = require("express");
const app = express();

app.use(express.json());

let users = [{ id: 1, name: "Subhasri" }];

// GET
app.get("/users", (req, res) => {
    res.json(users);
});

// POST
app.post("/users", (req, res) => {
    users.push(req.body);
    res.json(req.body);
});

// PUT
app.put("/users/:id", (req, res) => {
    users[req.params.id - 1] = req.body;
    res.json(req.body);
});

// PATCH
app.patch("/users/:id", (req, res) => {
    users[req.params.id - 1] = {
        ...users[req.params.id - 1],
        ...req.body
    };
    res.json(users[req.params.id - 1]);
});

// DELETE
app.delete("/users/:id", (req, res) => {
    users.splice(req.params.id - 1, 1);
    res.json({ message: "Deleted" });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});