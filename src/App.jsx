import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { Hello, Hello1 } from './pages/Hello'

function App() {

  return (
    <Router>
      <Routes>
        <Route path='/' element={<Hello />} />
        <Route path='/hello1' element={<Hello1 />} />
      </Routes>
    </Router>
  )
}

export default App
