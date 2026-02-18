import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Cours from './components/cours/cours';
import Home from './components/home/home'
import Login from './components/login/login'
import Student from './components/student/student'

function App() {
  return (
  
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/student" element={<Student />} />
        <Route path="/cours" element={<Cours />} />
      </Routes>
    </Router>
  );
}

export default App;