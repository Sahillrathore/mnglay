import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import StudentId from './pages/StudentId'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentId />} />
        <Route path="/studentzone/student-icard.download" element={<StudentId />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App