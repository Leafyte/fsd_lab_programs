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
  res.status(201).json(await Student.create(req.body));
});

app.get('/students', async (req, res) => {
  res.json(await Student.find());
});

app.put('/students/:usn', async (req, res) => {
  const student = await Student.findOneAndUpdate({ usn: req.params.usn },
    req.body,{ new: true, runValidators: true }
  );
  res.json(student || 'Student not found');
});

app.delete('/students/:usn', async (req, res) => {
  const student = await Student.findOneAndDelete({ usn: req.params.usn });
  res.json(student || 'Student not found');
});

mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
  .then(() => app.listen(3000, () => console.log('Server running at 3000')))
  .catch(err => console.log(err));


/*
node app.js
First create a student (if the USN does not already exist):

POST http://localhost:3000/students

{
 "name": "Rahul S",
 "usn": "4VV23CS007",
 "branch": "CSE",
 "semester": 5
}
Update the record:

PUT http://localhost:3000/students/4VV23CS007

Choose Body → raw → JSON:

{
 "name": "Rahul S",
 "usn": "4VV23CS007",
 "branch": "ISE",
 "semester": 6
}
Expected message: Student updated successfully.

Delete the record:

DELETE http://localhost:3000/students/4VV23CS007

No request body is needed. Expected message: Student deleted successfully.

Verify deletion using GET http://localhost:3000/students.
*/
