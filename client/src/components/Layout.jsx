import { Link } from 'react-router-dom';

export default function Layout({ children }) {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      <header style={{ padding: '10px 20px', backgroundColor: '#eee', marginBottom: '20px' }}>
        <nav style={{ display: 'flex', gap: '15px' }}>
          <Link to="/users">Користувачі</Link>
          <Link to="/articles">Статті</Link>
        </nav>
      </header>
      <main style={{ padding: '0 20px' }}>
        {children}
      </main>
    </div>
  );
}
