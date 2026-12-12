import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Studentform.css";

function Studentform() {
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    course: "",
    address: ""
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("https://student-form-project-backend1.onrender.com/studentlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Registration failed");
        return;
      }

      alert("Student registered successfully!");
      setStudent({
        name: "",
        email: "",
        phone: "",
        gender: "",
        course: "",
        address: ""
      });

      navigate("/Studentlist");
    } catch (error) {
      console.error("Registration error:", error);
      alert("Server connection failed. Check your backend.");
    }
  };

  return (

    <div className="student-register-container">
        <Navbar />
      <h1>Student Details</h1>
      <div className="student-register-card">
        <h2>Student Registration</h2>
        <form onSubmit={handleSubmit}>
          <div className="register-group">
            <label>Name</label>

      <input type="text" name="name" value={student.name} onChange={handleChange} placeholder="Enter student name" required/>
          </div>
          <div className="register-group">
            <label>Email</label>
          <input type="email"name="email"value={student.email}onChange={handleChange} placeholder="Enter email address"required/>
          </div>

          <div className="register-group">
            <label>Phone Number</label>

            <input type="tel" name="phone" value={student.phone} onChange={handleChange} placeholder="Enter phone number" required/>
          </div>
          
          <div className="register-group">
            <label>Gender</label>
            <select name="gender" value={student.gender} onChange={handleChange} required>
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="register-group">

            <label>Course</label>
            <select name="course" value={student.course} onChange={handleChange} required >
              <option value="">Select Course</option>
              <option value="BCA">BCA</option>
              <option value="BSc Computer Science"> 
                BSc Computer Science </option> 
              <option value="B.com CA">B.com CA</option>
              <option value="BCom">BCom</option>
              <option value="BA">BA</option>
              <option value="MCA">MCA</option>
              <option value="MBA">MBA</option>
            </select>
          </div>

          <div className="register-group">
            <label>Address</label>
            <textarea name="address" value={student.address} onChange={handleChange} placeholder="Enter address" rows="3" required/>
          </div>

          <button type="submit">Register</button>

        </form>

      </div>
    </div>
  );
}

export default Studentform;