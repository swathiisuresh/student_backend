const Student = require("../model/usermodel");
// add
exports.createStudent = async (req, res) => {
  try {
    const student = new Student(req.body);
    const savedStudent = await student.save();
    res.status(200).json(savedStudent);
  } catch (err) {
    res.status(500).json(err);
  }
};

// get
exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json(err);
  }
};

// update
exports.updateStudent = async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedStudent);
  } catch (err) {
    res.status(500).json(err);
  }
};

// delete
exports.deleteStudent = async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.status(200).json("Student Deleted");
  } catch (err) {
    res.status(500).json(err);
  }
};