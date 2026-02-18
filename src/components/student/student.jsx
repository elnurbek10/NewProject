import React, { useState, useEffect } from 'react';
import axios from 'axios';
import "./Student.css";
import { Link } from "react-router-dom";
import {
  AiOutlineHome,
  AiOutlineBook,
  AiOutlineUser,
  AiOutlineDollar,
  AiOutlineBarChart,
  AiOutlineSetting,
  AiOutlineLogout,
  AiOutlineSearch,
  AiOutlineBell,
} from 'react-icons/ai';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';

import admin from "../../assets/admin.svg";
import profile from "../../assets/profile.svg";

const Student = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newStudent, setNewStudent] = useState({
    name: '', email: '', phone: '', enrollNumber: '', dateOfAdmission: ''
  });

  const API_URL = "http://localhost:3001/students";

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get(API_URL);
      setStudents(res.data);
    } catch (err) {
      console.error("Xatolik:", err);
    }
  };

  const handleInputChange = (e) => {
    setNewStudent({ ...newStudent, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(API_URL, newStudent);
      setStudents([...students, res.data]);
      setShowModal(false);
      setNewStudent({ name: '', email: '', phone: '', enrollNumber: '', dateOfAdmission: '' }); 
      alert("Muvofaqiyatli qoshildi")
    } catch (err) {
      alert("Xatolik yuz berdi!");
    }
  };

  const deleteStudent = async (id) => {
    if (window.confirm("O'chirishni xohlaysizmi?")) {
      await axios.delete(`${API_URL}/${id}`);
      setStudents(students.filter(s => s.id !== id));
    }
  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewStudent({ ...newStudent, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="mai100">
      <aside className="sid200">
        <div className="log300">
          <div className="bar400"></div>
          CRUD OPERATIONS
        </div>
        <div className="pro500">
          <img src={admin} alt="Admin" className="img600" />
          <h3 className="nam700">Karthi Madesh</h3>
          <p className="rol800">Admin</p>
        </div>
        <nav className="nav900">
          <div className="ite111"><Link to="/home" className="st"><AiOutlineHome className="ico333" /> <span>Home</span></Link></div>
          <div className="ite111"><Link to="/cours" className="st"><AiOutlineBook className="ico333" /> <span>Course</span></Link></div>
          <div className="ite111 active"><Link to="/student" className="st"><AiOutlineUser className="ico333" /> <span>Students</span></Link></div>
          <div className="ite111"><AiOutlineDollar className="ico333" /> <span>Payment</span></div>
          <div className="ite111"><AiOutlineBarChart className="ico333" /> <span>Report</span></div>
          <div className="ite111"><AiOutlineSetting className="ico333" /> <span>Settings</span></div>
        </nav>
        <div className="log444">
          <Link to="/" className="span2">Logout <AiOutlineLogout /></Link>
        </div>
      </aside>

      <main className="con555">
        <header className="hea666">
          <div className="arr777"></div>
          <div className="rig888">
            <div className="inp999">
              <input
                type="text"
                placeholder="Search by name..."
                className="fld112"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <AiOutlineSearch className="src223" />
            </div>
            <AiOutlineBell className="bel334" />
          </div>
        </header>

        <div className="container">
          <div className="header">
            <h2>Students List</h2>
            <button className="add-btn" onClick={() => setShowModal(true)}>ADD NEW STUDENT</button>
          </div>

          <div className="table-header">
            <div></div>
            <div>Name</div>
            <div>Email</div>
            <div>Phone</div>
            <div>Enroll Number</div>
            <div>Date of admission</div>
            <div></div>
          </div>

          <div className="student-list-wrapper">
            {filteredStudents.map((student) => (
              <div key={student.id} className="student-card">
                <img src={profile} />
                <span>{student.name}</span>
                <span>{student.email}</span>
                <span>{student.phone}</span>
                <span>{student.enrollNumber}</span>
                <span>{student.dateOfAdmission}</span>
                <div className="actions">
                  <span className="edit-icon"> <FiEdit2 className="ed777" /></span>
                  <span className="delete-icon" onClick={() => deleteStudent(student.id)}> <FiTrash2 className="oc888" /></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content animate-pop">
            <div className="modal-header">
              <h3>Add New Student</h3>
              <button className="close-x" onClick={() => setShowModal(false)}>&times;</button>
            </div>

            <form onSubmit={handleSubmit} className="student-form">
              <div className="image-upload-container">
                <label htmlFor="file-input">
                  <div className="preview-box">
                    {newStudent.image ? (
                      <img src={newStudent.image} alt="Preview" />
                    ) : (
                      <div className="upload-placeholder">
                        <span>+</span>
                        <p>Upload Photo</p>
                      </div>
                    )}
                  </div>
                </label>
                <input
                  id="file-input"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  hidden
                />
              </div>

              <div className="input-group">
                <label>Full Name</label>
                <input type="text" name="name" placeholder="Enter name" onChange={handleInputChange} required />
              </div>

              <div className="input-group">
                <label>Email Address</label>
                <input type="email" name="email" placeholder="Enter email" onChange={handleInputChange} required />
              </div>

              <div className="form-row">
                <div className="input-group">
                  <label>Phone</label>
                  <input type="text" name="phone" placeholder="Phone number" onChange={handleInputChange} required />
                </div>
                <div className="input-group">
                  <label>Enroll Number</label>
                  <input type="text" name="enrollNumber" placeholder="Enroll number" onChange={handleInputChange} required />
                </div>
              </div>

              <div className="input-group">
                <label>Date of Admission</label>
                <input type="text" name="dateOfAdmission" placeholder="08-Dec, 2021" onChange={handleInputChange} required />
              </div>

              <div className="modal-actions">
                <button type="submit" className="save-btn">ADD STUDENT</button>
              </div>
            </form>
          </div>
        </div>)}
    </div>
  );
};

export default Student;