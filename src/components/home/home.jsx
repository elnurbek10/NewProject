import React, { useEffect, useState } from "react";
import "./Home.css";
import axios from "axios";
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
  AiOutlineTag
} from 'react-icons/ai';
import admin from "../../assets/admin.svg"

const Home = () => {
  const [courseCount, setCourseCount] = useState(0);
  const [studentCount, setStudentCount] = useState(0);
  const[jamiCount,setJamiCount] = useState(0);
 
  useEffect(() =>{
axios.get("http://localhost:3001/courses")
.then((response) =>setCourseCount(response.data.length))
  } , [])

  useEffect(() =>{
    axios.get("http://localhost:3001/students")
    .then((response) =>setStudentCount(response.data.length))
      } , [])

      useEffect(() => {
        const fetchData = async () => {
          try {
            const studentsRes = await axios.get("http://localhost:3001/students");
            const coursesRes = await axios.get("http://localhost:3001/courses");
      
            setStudentCount(studentsRes.data.length);
            setCourseCount(coursesRes.data.length);
            setJamiCount(
              studentsRes.data.length + coursesRes.data.length
            );
          } catch (error) {
            console.error(error);
          }
        };
      
        fetchData();
      }, []);
      


  return (
    <>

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
            <div className="ite111 act222">
              <AiOutlineHome className="ico333" /> <span>Home</span>
            </div>
            <div className="ite111">
            <Link to="/cours" className="st" ><AiOutlineBook className="ico333" /> <span className="stt">Course</span></Link>
            </div>
            <div className="ite111">
            <Link to="/student" className="st" ><AiOutlineUser className="ico333" /> <span className="stt">Students</span></Link>
            </div>
            <div className="ite111">
              <AiOutlineDollar className="ico333" /> <span>Payment</span>
            </div>
            <div className="ite111">
              <AiOutlineBarChart className="ico333" /> <span>Report</span>
            </div>
            <div className="ite111">
              <AiOutlineSetting className="ico333" /> <span>Settings</span>
            </div>
          </nav>

          <div className="log444">
            <span ><Link to="/" className="span2">Logout</Link>
            </span> <AiOutlineLogout className="ico333" />
          </div>
        </aside>
        <main className="con555">
          <header className="hea666">
            <div className="arr777"></div>
            <div className="rig888">
              <div className="inp999">
                <input type="text" placeholder="Search..." className="fld112" />
                <AiOutlineSearch className="src223" />
              </div>
              <AiOutlineBell className="bel334" />
            </div>
          </header>

          <div className="gri445">
          <Link to="/student" className="st" >
            <div className="crd556 blu667">
              <AiOutlineUser className="icn778" />
              <p className="tit889">Students</p>
              <span className="num990">{studentCount}</span>
            </div>
            </Link>
            <Link to="/cours" className="st" >
            <div className="crd556 pin113">
              <AiOutlineTag className="icn778" />
              <p className="tit889">Course</p>
              <span className="num990">{courseCount}</span>
            </div>
            </Link>
            <div className="crd556 yel224">
              <AiOutlineDollar className="icn778" />
              <p className="tit889">Payments</p>
              <div className="val335">
                <small>INR</small> 556,000
              </div>
            </div>

            <div className="crd556 gld446">
              <AiOutlineUser className="icn778" />
              <p className="tit889">Users</p>
              <span className="num990">{jamiCount}</span>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Home;