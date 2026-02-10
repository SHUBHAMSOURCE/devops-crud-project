const express = require('express');
const app = express();

app.use(express.json());

let items = [];

// CREATE
app.post('/items', (req, res) => {
  items.push(req.body);
  res.json(items);
});

// READ
app.get('/items', (req, res) => {
  res.json(items);
});

// UPDATE
app.put('/items/:index', (req, res) => {
  items[req.params.index] = req.body;
  res.json(items);
});

// DELETE
app.delete('/items/:index', (req, res) => {
  items.splice(req.params.index, 1);
  res.json(items);
});

app.listen(3000, () => {
  console.log('Backend running on port 3000');
});
