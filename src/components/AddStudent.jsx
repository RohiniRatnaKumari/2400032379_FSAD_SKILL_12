import React, { useState, useEffect } from "react";
import axios from "axios";

const AddStudent = ({ selectedStudent, refresh }) => {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });

  useEffect(() => {
    if (selectedStudent) {
      setStudent(selectedStudent);
    }
  }, [selectedStudent]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (student.id) {
      // UPDATE
      await axios.put(
        `http://localhost:8080/students/${student.id}`,
        student
      );
    } else {
      // ADD
      await axios.post("http://localhost:8080/students", student);
    }

    setStudent({ name: "", email: "", course: "" });
    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={student.name}
        onChange={handleChange}
        placeholder="Name"
      />
      <input
        name="email"
        value={student.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <input
        name="course"
        value={student.course}
        onChange={handleChange}
        placeholder="Course"
      />
      <button type="submit">
        {student.id ? "Update" : "Add"} Student
      </button>
    </form>
  );
};

export default AddStudent;