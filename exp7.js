const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

// Connect to MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/studentDB")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log("MongoDB error:", err.message));

// Student Schema and Model
const Student = mongoose.model(
  "Student",
  new mongoose.Schema({
    name: {
      type: String,
      required: true
    },
    usn: {
      type: String,
      required: true,
      unique: true
    },
    branch: {
      type: String,
      required: true
    },
    semester: {
      type: Number,
      required: true
    }
  })
);

// CREATE: Add a new student
app.post("/students", async (req, res) => {
  try {
    const student = await Student.create(req.body);

    res.status(201).json({
      message: "Student created successfully",
      student
    });
  } catch (err) {
    res.status(500).json({
      message: "Error creating student",
      error: err.message
    });
  }
});

// READ: Retrieve all students
app.get("/students", async (req, res) => {
  const students = await Student.find();

  res.json({
    message: "Students retrieved successfully",
    students
  });
});

// UPDATE: Update student using USN
app.put("/students/:usn", async (req, res) => {
  try {
    const student = await Student.findOneAndUpdate(
      { usn: req.params.usn },
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.json({
      message: "Student updated successfully",
      student
    });
  } catch (err) {
    res.status(500).json({
      message: "Error updating student",
      error: err.message
    });
  }
});

// DELETE: Delete student using USN
app.delete("/students/:usn", async (req, res) => {
  try {
    const student = await Student.findOneAndDelete({
      usn: req.params.usn
    });

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.json({
      message: "Student deleted successfully",
      student
    });
  } catch (err) {
    res.status(500).json({
      message: "Error deleting student",
      error: err.message
    });
  }
});

// Start the server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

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
