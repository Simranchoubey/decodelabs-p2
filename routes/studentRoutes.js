const express = require("express");
const router = express.Router();
const students = require("../data/students");

/**
 * Helper function to validate student input data
 * Returns an array of error messages (empty array if valid)
 */
const validateStudent = (data) => {
  const errors = [];

  if (!data.name || data.name.toString().trim() === "") {
    errors.push("Name cannot be empty");
  }

  if (!data.email || data.email.toString().trim() === "") {
    errors.push("Email cannot be empty");
  }

  if (!data.course || data.course.toString().trim() === "") {
    errors.push("Course cannot be empty");
  }

  return errors;
};

/**
 * @route   GET /students
 * @desc    Get all students
 * @access  Public
 */
router.get("/", (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (err) {
    next(err);
  }
});

/**
 * @route   GET /students/:id
 * @desc    Get a single student by ID
 * @access  Public
 */
router.get("/:id", (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID. ID must be a number."
      });
    }

    const student = students.find((s) => s.id === id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student with ID ${id} not found`
      });
    }

    res.status(200).json({
      success: true,
      data: student
    });
  } catch (err) {
    next(err);
  }
});

/**
 * @route   POST /students
 * @desc    Add a new student
 * @access  Public
 */
router.post("/", (req, res, next) => {
  try {
    const { name, email, course } = req.body;

    const errors = validateStudent({ name, email, course });
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: errors.join(", ")
      });
    }

    // Generate new ID (max existing ID + 1, or 1 if no students exist)
    const newId =
      students.length > 0 ? Math.max(...students.map((s) => s.id)) + 1 : 1;

    const newStudent = {
      id: newId,
      name: name.toString().trim(),
      email: email.toString().trim(),
      course: course.toString().trim()
    };

    students.push(newStudent);

    res.status(201).json({
      success: true,
      message: "Student added successfully",
      data: newStudent
    });
  } catch (err) {
    next(err);
  }
});

/**
 * @route   PUT /students/:id
 * @desc    Update an existing student's details
 * @access  Public
 */
router.put("/:id", (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID. ID must be a number."
      });
    }

    const student = students.find((s) => s.id === id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student with ID ${id} not found`
      });
    }

    const { name, email, course } = req.body;

    const errors = validateStudent({ name, email, course });
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: errors.join(", ")
      });
    }

    student.name = name.toString().trim();
    student.email = email.toString().trim();
    student.course = course.toString().trim();

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: student
    });
  } catch (err) {
    next(err);
  }
});

/**
 * @route   DELETE /students/:id
 * @desc    Delete a student by ID
 * @access  Public
 */
router.delete("/:id", (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID. ID must be a number."
      });
    }

    const index = students.findIndex((s) => s.id === id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: `Student with ID ${id} not found`
      });
    }

    const deletedStudent = students.splice(index, 1)[0];

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
      data: deletedStudent
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
