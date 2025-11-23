import React from 'react';
import { Route,Routes } from 'react-router-dom';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Student from "./pages/Student"
import About from "./pages/About"
import StudentDetails from './pages/StudentDetails';
import Profile from "./pages/Profile"
import Attendence from './pages/Attendence';
import Marks from "./pages/Marks"
import PageNotFound from './pages/PageNotFound';
import Contact from "./pages/Contact"
 

const App = () => {
  return (
     <>
     <NavBar/>
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/student" element={<Student />} />
      <Route path="/student/:sid" element={<StudentDetails />}/>
      <Route path='/student/:sid/profile' element={<Profile/>}/>
      <Route path='/student/:sid/attendance' element={<Attendence/>}/>
      <Route path='/student/:sid/marks' element={<Marks/>}/>
      <Route path="/about" element={<About />} />
      <Route path='/contact' element={<Contact/>}/>
      <Route path='*' element={<PageNotFound/>}/>
     </Routes>
     <Footer/>
     </>
  );
}

export default App;
