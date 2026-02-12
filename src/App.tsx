import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom'
import { ParentStatePage } from './pages/ParentStatePage'
import { ChildStatePage } from './pages/ChildStatePage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div id="app">
        <h1>useState Re-render Demo</h1>
        <nav>
          <NavLink to="/parent-state">Parent State</NavLink>
          <NavLink to="/child-state">Child State</NavLink>
        </nav>
        <Routes>
          <Route path="/parent-state" element={<ParentStatePage />} />
          <Route path="/child-state" element={<ChildStatePage />} />
          <Route path="*" element={<Navigate to="/parent-state" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
