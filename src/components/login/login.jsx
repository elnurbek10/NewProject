import React, { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import "./Login.css";

const Login = () => {
  const [count, setCount] = useState(0);

  const [email, setEmail] = useState("");
  const [parol, setParol] = useState("");

  const navigate = useNavigate();

  const teksh = (e) => {
    e.preventDefault();

    if (email === "admin@gmail.com" && parol === "Admin321") {
      navigate("/home");
      alert("Muvofaqiyatli login🤩")
    } else {
      alert("Xatolik: Email yoki parol noto'g'ri!✕");
    }
  };
  return (
    <>
      <div className="tashqi">
        <div className="ichki">
          <div className="sarlv">
            <span className="chizi"></span>
            <h1 className="matni">CRUD OPERATIONS</h1>
          </div>

          <h2 className="title">SIGN IN</h2>
          <p className="izohi">Enter your credentials to access your account</p>

          <form className="shakl" onSubmit={teksh}>
            <div className="guruh">
              <label className="label">Email</label>
              <input
                type="email"
                className="kirish"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="guruh">
              <label className="label">Password</label>
              <input
                type="password"
                className="kirish"
                placeholder="Enter your password"
                value={parol}
                onChange={(e) => setParol(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="tugma">SIGN IN</button>
          </form>

          <div className="pastki">
            <span>Forgot your password? </span>
            <a href="#" className="havola">Reset Password</a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;