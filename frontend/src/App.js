
import { useState, useEffect } from 'react';
import './App.css';
import axios from 'axios';

import Header from './Header';
import Sidebar from './Sidebar';
import Dashboard from './Dashboard';
import StudentForm from './StudentForm';
import StudentList from './StudentList';
import Login from './Login';
import Signup from './SignUp';

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  const [page, setPage] = useState(
    localStorage.getItem("token") ? "dashboard" : "login"
  );

  // Fetch Students
  const fetchStudents = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/students"
      );

      setStudents(response.data);

    } catch (error) {
      console.log("Fetch Error:", error);
    }
  };

  useEffect(() => {
    if (page === "dashboard") {
      fetchStudents();
    }
  }, [page]);

  // Add Student
  const addStudent = async (student) => {
    try {
      await axios.post(
        "http://localhost:5000/students",
        student
      );

      await fetchStudents();
      alert("Student added successfully!");

    } catch (error) {
      console.log("Add Error:", error);

      alert(
        error.response?.data?.message ||
        "Something went wrong!"
      );
    }
  };

  // Delete Student
  const deleteStudent = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/students/${id}`
      );

      await fetchStudents();
      alert("Student deleted successfully!");

    } catch (error) {
      console.log("Delete Error:", error);
    }
  };

  // Edit Student
  const editStudent = (student) => {
    setEditingStudent(student);
  };

  // Update Student
  const updateStudent = async (updatedStudent) => {
    try {
      await axios.put(
        `http://localhost:5000/students/${editingStudent._id}`,
        updatedStudent
      );

      setEditingStudent(null);
      await fetchStudents();

      alert("Student updated successfully!");

    } catch (error) {
      console.log("Update Error:", error);

      alert(
        error.response?.data?.message ||
        "Student update failed!"
      );
    }
  };

  // Login Page
  if (page === "login") {
    return (
      <>
        <Login
          onLogin={() => setPage("dashboard")}
        />

        <p className="auth-switch">
          Don't have an account?
          <button onClick={() => setPage("signup")}>
            Sign Up
          </button>
        </p>
      </>
    );
  }

  // Signup Page
  if (page === "signup") {
    return (
      <>
        <Signup />

        <p className="auth-switch">
          Already have an account?
          <button onClick={() => setPage("login")}>
            Login
          </button>
        </p>
      </>
    );
  }

  // Dashboard Page
  return (
    <>
      <Header
  onLogout={() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setPage("login");
  }}
/>

      <div className="main-container">

        <Sidebar />

        <div className="content-area">

          <Dashboard students={students} />

          <StudentForm
            addStudent={addStudent}
            updateStudent={updateStudent}
            editingStudent={editingStudent}
          />

          <StudentList
            students={students}
            deleteStudent={deleteStudent}
            editStudent={editStudent}
          />

        </div>

      </div>
    </>
  );
}

export default App;
