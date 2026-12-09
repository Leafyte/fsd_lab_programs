const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const Student = mongoose.model('Student', new mongoose.Schema({
  name: { type: String, required: true },
  usn: { type: String, required: true, unique: true },
  branch: { type: String, required: true },
  semester: { type: Number, required: true }
}));

app.get('/', (req, res) => res.send('Welcome'));

app.post('/students', async (req, res) => {
  res.status(201).json({
    student: await Student.create(req.body)
  });
});

app.get('/students', async (req, res) => {
  res.json(await Student.find());
});

mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
  .then(() => {
    app.listen(3000, () => console.log('Server running at 3000'));
  })
  .catch(err => console.log(err));

/*
node app.js
Wait for “Connected to MongoDB” in the terminal.

1) Postman – POST http://localhost:3000/students

{
 "name": "Rahul S",
 "usn": "4VV23CS007",
 "branch": "CSE",
 "semester": 5
}
Expected message: Student created successfully. The returned JSON also contains the saved student.

2) Postman – GET http://localhost:3000/students

Expected message: Students retrieved successfully, followed by the students array.

Check MongoDB Compass → studentDB → students to see the saved record.
*/
