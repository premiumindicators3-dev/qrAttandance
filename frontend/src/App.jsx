import { Route, Router, Routes } from "react-router-dom"
import Login from "./pages/Login"
import Register from "./pages/register"

import Student from "./pages/Student"

import Teacher from "./pages/Teacher"
function App() {
  
  return (
    <Routes>
      <Route path="/" element={<h1>Manohar</h1>}/>
      <Route path="/login" element={<Login/>}/>
     <Route path="/register" element={<Register/>}/>
     <Route path="/teacher" element={<Teacher/>}/>
     <Route path="/student" element={<Student/>}/>
    </Routes>
  )
}

export default App
