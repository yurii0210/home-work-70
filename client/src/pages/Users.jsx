import { useEffect, useState } from 'react';
import axios from '../api/api';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', age: '', position: '', bio: '' });

  // --- Завантаження користувачів ---
  const fetchUsers = async () => {
    try {
      const res = await axios.get('/users');
      setUsers(res.data.data || []);
    } catch (err) {
      alert(err.response?.data?.error || 'Помилка завантаження користувачів');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // --- Видалення користувача ---
  const handleDelete = async (id) => {
    if (!window.confirm('Видалити користувача?')) return;
    try {
      await axios.delete(`/users/${id}`, { withCredentials: true });
      setUsers(users.filter(u => u._id !== id));
    } catch (err) {
      alert(err.response?.data?.error || 'Помилка видалення користувача');
    }
  };

  // --- Почати редагування ---
  const startEdit = (user) => {
    setEditId(user._id);
    setEditForm({ 
      name: user.name || '', 
      age: user.age || '', 
      position: user.position || '', 
      bio: user.bio || '' 
    });
  };

  // --- Оновлення користувача ---
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...editForm, age: Number(editForm.age) || undefined };
      const res = await axios.put(`/users/${editId}`, payload, { withCredentials: true });
      setUsers(users.map(u => u._id === editId ? res.data.data : u));
      setEditId(null);
    } catch (err) {
      alert(err.response?.data?.error || 'Помилка оновлення користувача');
    }
  };

  // --- Універсальний обробник зміни інпутів ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <h2>Список користувачів</h2>

      <ul>
        {users.map(u => (
          <li key={u._id} style={{ marginBottom: '10px' }}>
            <strong>{u.name}</strong> — Вік: {u.age || 'не вказано'}, Посада: {u.position || 'не вказано'}
            <button onClick={() => startEdit(u)} style={{ marginLeft: '5px' }}>Редагувати</button>
            <button onClick={() => handleDelete(u._id)} style={{ marginLeft: '5px' }}>Видалити</button>

            {editId === u._id && (
              <form key={editId} onSubmit={handleUpdate} style={{ marginTop: '5px' }}>
                {['name', 'age', 'position', 'bio'].map(field => (
                  <input
                    key={field}
                    type={field === 'age' ? 'number' : 'text'}
                    name={field}
                    value={editForm[field]}
                    onChange={handleChange}
                    placeholder={field === 'name' ? "Ім'я" :
                                field === 'age' ? "Вік" :
                                field === 'position' ? "Посада" : "Біографія"}
                    required={field === 'name'}
                    style={{ marginRight: '5px', marginTop: '2px' }}
                  />
                ))}
                <button type="submit">Зберегти</button>
                <button type="button" onClick={() => setEditId(null)}>Скасувати</button>
              </form>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
