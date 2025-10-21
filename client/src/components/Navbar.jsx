import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <nav style={{ marginBottom: '20px' }}>
      <Link to="/users" style={{ marginRight: '10px' }}>Users</Link>
      <Link to="/articles" style={{ marginRight: '10px' }}>Articles</Link>
      <button onClick={logout} style={{ cursor: 'pointer' }}>Logout</button>
    </nav>
  );
}
