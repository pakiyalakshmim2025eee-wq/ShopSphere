{/*
import SystemBanner from "./SystemBanner";
import ShopNavbar from "./components/ShopNavbar";
import Sidebar from "./components/Sidebar";
import TaskCard from "./components/TaskCard";

function App() {
  return (
    <div className="app-container">

     
      <ShopNavbar />

     
      <SystemBanner />

     
      <div className="dashboard-layout">

       
        <Sidebar />

        
        <main className="dashboard-content">

          <h1>Welcome to ShopSphere</h1>

          <p>
            Smart Online Shopping & Order Management System
          </p>

          <div className="dashboard-overview">

            <TaskCard
              title="Manage Products"
              description="Add and update shopping products"
              status="Active"
              icon="🛍️"
            />

            <TaskCard
              title="Manage Orders"
              description="Track and process customer orders"
              status="Pending"
              icon="📦"
            />

            <TaskCard
              title="Manage Customers"
              description="View customer information"
              status="Active"
              icon="👥"
            />

          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
import React from 'react'
import Navbar from './component/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Service from './pages/Service'
import Contact from './pages/Contact'
import Parent from './component/Parent'
import Counter from './component/Counter'
import Login from './Auth/Login'
import Effect from './Hooks/Effect'
import FetchApi from './Hooks/FetchApi'
import Reducer from './Hooks/Reducer'
import Dashboard from './component/Dashboard'
import {Routes,Route} from "react-router-dom"
import Course from './components/Course'
import CourseDetails from './components/CourseDetails'
import './App.css';
import Student from './components/Student'
import StudentDetails from './components/StudentDetails'
import User from './components/User'
const App = () => {
   return (

   <>
      {/* <Navbar/> */}
     {/* <Routes>
        <Route path="/dashboard" element={<Dashboard/>}>
          <Route path="home" element={<Home name = "Pakiyalakshmi"/>}/>
          <Route path="about" element={<About/>}/>
          <Route path="contact" element={<Contact/>}/>
          <Route path="service" element={<Service/>}/>
          <Route path="state" element={<Counter/>}/>

          <Route path="effect" element={<Effect/>}/>
          <Route path="userdata" element={<FetchApi/>}></Route>
          <Route path="props" element={<Parent/>}/>
          <Route path="reducer" element={<Reducer/>}/>
          <Route path="user" element={<User/>}/>
          <Route path="course" element={<Course/>}>
             <Route path="course/:id" element={<CourseDetails/>}/>
          </Route>
          <Route path="student" element={<Student/>}>
             <Route path="student/:id" element={<StudentDetails/>}/>
          </Route>
        </Route>
          <Route path="/" element={<Login/>}/>
        
      </Routes>
      <br></br>*/}
      {/* <Reducer/> */}
       {/* <Effects/> */}
      {/* <FetchApi/>  */}
      {/* <Counter/> */}
      {/* <About/> */}
     {/*} <Login />
      {/* <Services/> */}
      {/* <Contact/> 
    </>
    
   )
  }
 export default App;
  */}







import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar from './component/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Cart from './pages/Cart'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
