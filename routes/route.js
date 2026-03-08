const express = require("express");
const router = express.Router();
const {createStudent,getStudents,updateStudent,deleteStudent} = require("../controller/usercontroller");
router.post("/students", createStudent);
router.get("/students", getStudents);
router.put("/students/:id", updateStudent);
router.delete("/students/:id", deleteStudent);
module.exports = router;