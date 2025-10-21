import { useState } from 'react';
import axios from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/users/login', { email, password }, { withCredentials: true });
      localStorage.setItem('token', res.data.token);
      navigate('/users');
    } catch (err) {
      setError(err.response?.data?.error || 'Помилка входу');
    }
  };

  const handleChange = (setter) => (e) => {
    setter(e.target.value);
    if (error) setError('');
  };

  return (
    <div style={{ maxWidth: '300px', margin: '0 auto' }}>
      <h2>Login</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={handleChange(setEmail)}
          required
          autoComplete="username"
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={handleChange(setPassword)}
          required
          autoComplete="current-password"
        />
        <button type="submit">Вхід</button>
      </form>
    </div>
  );
}
