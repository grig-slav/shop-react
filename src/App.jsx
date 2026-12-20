import './App.css'
import { Route, Routes } from 'react-router-dom'
import HeaderPage from './pages/Header/HeaderPage'
import HomePage from './pages/HomePage/HomePage'
import TechCatalog from './pages/TechCatalog/TechCatalog'

function App() {
  return (
    <div>
      <HeaderPage />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/catalog" element={<TechCatalog />} />
      </Routes>
    </div>
  )
}

export default App
