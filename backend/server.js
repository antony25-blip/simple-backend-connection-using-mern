console.log("Server file started...");
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());    
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/testdb")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

const User = mongoose.model("User", {
    name: String,
});

app.get("/users", async (req, res) => {
    const users = await User.find();
    res.json(users);
});

app.post("/users", async (req, res) => {
    const newUser = new User(req.body);
    await newUser.save();
    res.json(newUser);
});

app.listen(5000, () => console.log("Server running on port 5000"));