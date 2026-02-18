import React, { useState, useEffect } from 'react';
import axios from 'axios';
import "./Cours.css";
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

const Cours = () => {
  const [kurslar, setKurslar] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [ochiqModal, setOchiqModal] = useState(false);
  const [yangiKurs, setYangiKurs] = useState({
    category: '', price: '', duration: '', startDate: '', teacher: ''
  });

  const API_URL = "http://localhost:3001/courses";

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await axios.get(API_URL);
      setKurslar(res.data);
    } catch (err) {
      console.error("Xatolik yuz berdi:", err);
    }
  };

  const inputOzgarishi = (e) => {
    setYangiKurs({ ...yangiKurs, [e.target.name]: e.target.value });
  };

  const saqlash = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(API_URL, yangiKurs);
      setKurslar([...kurslar, res.data]);
      setOchiqModal(false);
      setYangiKurs({ category: '', price: '', duration: '', startDate: '', teacher: '' });
      alert("Muvofaqiyatli qoshildi")
    } catch (err) {
      alert("Saqlashda xatolik!");
    }
  };

  const ochirish = async (id) => {
    if (window.confirm("O'chirishni tasdiqlaysizmi?")) {
      await axios.delete(`${API_URL}/${id}`);
      setKurslar(kurslar.filter(k => k.id !== id));
    }
  };

  const saralanganKurslar = kurslar.filter(k =>
    k.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          <div className="ite111 active3"><Link to="/cours" className="st"><AiOutlineBook className="ico333" /> <span>Course</span></Link></div>
          <div className="ite111 active2"><Link to="/student" className="st"><AiOutlineUser className="ico333" /> <span>Students</span></Link></div>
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
                placeholder="Search courses..."
                className="fld112"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <AiOutlineSearch className="src223" />
            </div>
            <AiOutlineBell className="bel334" />
          </div>
        </header>

        <div className="ko600">
          <div className="sa700">
            <h2>Course List</h2>
            <div className="on800">
              <span className="sa900">⇅</span>
              <button className="qu111" onClick={() => setOchiqModal(true)}>
                ADD NEW COURSE
              </button>
            </div>
          </div>

          <div className="ja222">
            <div className="sa333">
              <div>Category</div>
              <div>Price per month</div>
              <div>Duration</div>
              <div>Start Date</div>
              <div>Teacher</div>
              <div></div>
            </div>

            {saralanganKurslar.map((k) => (
              <div key={k.id} className="ka444">
                <div className="tx555">{k.category}</div>
                <div className="tx555">{k.price}</div>
                <div className="tx555">{k.duration}</div>
                <div className="tx555">{k.startDate}</div>
                <div className="tx555">{k.teacher}</div>
                <div className="am666">
                  <FiEdit2 className="ed777" />
                  <FiTrash2 className="oc888" onClick={() => ochirish(k.id)} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {ochiqModal && (
          <div className="mo999">
            <div className="ic112">
              <h3>Add New Course</h3>
              <form onSubmit={saqlash}>
                <input name="category" placeholder="Category" value={yangiKurs.category} onChange={inputOzgarishi} required />
                <input name="price" placeholder="Price (ex: 750 000)" value={yangiKurs.price} onChange={inputOzgarishi} required />
                <input name="duration" placeholder="Duration (ex: 8 month)" value={yangiKurs.duration} onChange={inputOzgarishi} required />
                <input name="startDate" placeholder="Start Date (ex: 12.02.2025)" value={yangiKurs.startDate} onChange={inputOzgarishi} required />
                <input name="teacher" placeholder="Teacher Name" value={yangiKurs.teacher} onChange={inputOzgarishi} required />
                <div className="tu223">
                  <button type="button" onClick={() => setOchiqModal(false)}>Cancel</button>
                  <button type="submit" className="yo334">Save Course</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Cours;