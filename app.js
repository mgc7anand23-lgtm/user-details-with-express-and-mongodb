const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/user');
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));
app.set('view engine', 'ejs');
mongoose.connect('mongodb://127.0.0.1:27017/userdemo')
 .then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));
app.get('/', (req, res) => {
res.render('index');
});
app.get('/create', (req, res) => {
 res.render('create');
});

app.post('/create', async (req, res) => {
 await User.create(req.body);
res.redirect('/users');
});
app.get('/users', async (req, res) => {
     const users = await User.find();
res.render('users', { users });
});
app.get('/update/:id', async (req, res) => {
const user = await User.findById(req.params.id);
 res.render('update', { user });
});

app.post('/update/:id', async (req, res) => {
 await User.findByIdAndUpdate(req.params.id, req.body);
 res.redirect('/users');
});

app.listen(7000, () => {
  console.log("Server running on http://localhost:7000");
});
