import { useState } from 'react';
import axios from '../api/api';

export default function UserForm({ user, onSuccess, onCancel }) {
  const [form, setForm] = useState({
    name: user?.name || '',
    age: user?.age || '',
    position: user?.position || '',
    bio: user?.bio || ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, age: Number(form.age) || undefined };
      await axios.put(`/users/${user._id}`, payload);
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.error || 'Помилка при оновленні користувача');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h3>Редагувати користувача</h3>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input
          type="text"
          name="name"
          placeholder="Ім'я"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="age"
          placeholder="Вік"
          value={form.age}
          onChange={handleChange}
        />
        <input
          type="text"
          name="position"
          placeholder="Посада"
          value={form.position}
          onChange={handleChange}
        />
        <textarea
          name="bio"
          placeholder="Біо"
          value={form.bio}
          onChange={handleChange}
        />
        <div>
          <button type="submit">Оновити</button>
          {onCancel && <button type="button" onClick={onCancel} style={{ marginLeft: '5px' }}>Скасувати</button>}
        </div>
      </form>
    </div>
  );
}
