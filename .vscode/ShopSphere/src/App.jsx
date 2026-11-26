import React from 'react'
import Navbar from './component/Navbar'
import About from "./pages/About"
import Service from './pages/Service'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Child from './component/Child'
import Parent from './component/Parent'
import Counter from './component/Counter'
import Login from './Auth/Login'
const App = () => {
  //const message = "<script>alert('Hacked....!!')</script>"
  //const message = "<img src=x onError = {alert('xss')} />"
   //  <div dangerouslySetInnerHTML={{
   // __html : message
   //}}>
  return (
  <Navbar/>
  )
}

export default App