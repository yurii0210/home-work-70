import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Articles from './pages/Articles';
import Users from './pages/Users';
import Login from './pages/Login';
import Navbar from './components/Navbar';
import './App.css';

export default function App() {
  const token = localStorage.getItem('token');

  return (
    <Router>
      {token && <Navbar />}
      <Routes>
        {!token && <Route path="/*" element={<Login />} />}
        {token && (
          <>
            <Route path="/users" element={<Users />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="*" element={<Navigate to="/users" />} />
          </>
        )}
      </Routes>
    </Router>
  );
}
