
import { useState, useEffect } from 'react';

function StudentForm({ addStudent, updateStudent, editingStudent }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name);
      setEmail(editingStudent.email);
      setCourse(editingStudent.course);
    } else {
      setName("");
      setEmail("");
      setCourse("");
    }
  }, [editingStudent]);

  const handleSubmit = async (e) => {
    e.preventDefault();

if (name.trim().length < 3) {
  alert("Name must contain at least 3 characters!");
  return;
}

if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  alert("Please enter a valid email address!");
  return;
}

if (course.trim().length < 2) {
  alert("Please enter a valid course name!");
  return;
}


    const student = {
      name,
      email,
      course
    };

    if (editingStudent) {
      await updateStudent(student);
    } else {
      await addStudent(student);
    }

    setName("");
    setEmail("");
    setCourse("");
  };

  return (
    <div className="student-form">
      <h2>{editingStudent ? "Edit Student" : "Add New Student"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Student Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        />
        <button type="submit">
          {editingStudent ? "Update Student" : "Add Student"}
        </button>
      </form>
    </div>
  );
}

export default StudentForm;
