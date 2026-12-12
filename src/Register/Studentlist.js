import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Studentlist.css";

function Studentlist() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

 const API_URL =
  "https://student-form-project-backend1.onrender.com/studentlist";

  const loadStudents = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch students");
      }

      const data = await response.json();

      setStudents(Array.isArray(data) ? data : data.students || []);
    } catch (error) {
      console.error("Loading error:", error);
      alert("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // DELETE ONE STUDENT
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setStudents((previousStudents) =>
        previousStudents.filter((student) => student._id !== id)
      );

      alert("Student deleted successfully");
    } catch (error) {
      alert(error.message);
    }
  };


  const handleClearAll = async () => {
    if (students.length === 0) return;

    if (!window.confirm("Delete all students?")) {
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete all students");
      }

      setStudents([]);
      alert("All students deleted successfully");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="StudentList">
      <Navbar/>
      <h1>Student Details</h1>

      <Link to="/Studentform" className="add-student-btn">
        Add Student
      </Link>

      {students.length > 0 && (
        <button className="clear-btn" onClick={handleClearAll}>
          Clear All
        </button>
      )}
      
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>No.</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Gender</th>
              <th>Course</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="8">Loading students...</td>
              </tr>
            ) : students.length > 0 ? (
              students.map((student, index) => (
                <tr key={student._id}>
                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.phone}</td>
                  <td>{student.gender}</td>
                  <td>{student.course}</td>
                  <td>{student.address}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(student._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8">No students registered yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Studentlist;