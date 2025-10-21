import { useEffect, useState } from 'react';
import axios from '../api/api';

export default function Articles() {
  const [articles, setArticles] = useState([]);
  const [form, setForm] = useState({ title: '', content: '', category: 'Other' });
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', content: '', category: 'Other' });
  const [error, setError] = useState('');

  // --- Завантаження статей ---
  const fetchArticles = async () => {
    try {
      const res = await axios.get('/articles');
      setArticles(res.data.data || []);
    } catch (err) {
      alert(err.response?.data?.error || 'Помилка завантаження статей');
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const handleChange = (setter) => (e) => {
    const { name, value } = e.target;
    setter(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  // --- Створення статті ---
  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/articles', form, { withCredentials: true });
      setArticles([res.data.data, ...articles]);
      setForm({ title: '', content: '', category: 'Other' });
    } catch (err) {
      setError(err.response?.data?.error || 'Помилка створення статті');
    }
  };

  // --- Почати редагування ---
  const startEdit = (article) => {
    setEditId(article._id);
    setEditForm({
      title: article.title || '',
      content: article.content || '',
      category: article.category || 'Other'
    });
  };

  // --- Оновлення статті ---
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`/articles/${editId}`, editForm, { withCredentials: true });
      setArticles(articles.map(a => a._id === editId ? res.data.data : a));
      setEditId(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Помилка оновлення статті');
    }
  };

  // --- Видалення статті ---
  const handleDelete = async (id) => {
    if (!window.confirm('Видалити статтю?')) return;
    try {
      await axios.delete(`/articles/${id}`, { withCredentials: true });
      setArticles(articles.filter(a => a._id !== id));
    } catch (err) {
      setError(err.response?.data?.error || 'Помилка видалення статті');
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2>Список статей</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
        <input
          type="text"
          name="title"
          placeholder="Назва статті"
          value={form.title}
          onChange={handleChange(setForm)}
          required
        />
        <input
          type="text"
          name="content"
          placeholder="Вміст"
          value={form.content}
          onChange={handleChange(setForm)}
          required
        />
        <select name="category" value={form.category} onChange={handleChange(setForm)}>
          <option value="Tech">Tech</option>
          <option value="News">News</option>
          <option value="Lifestyle">Lifestyle</option>
          <option value="Other">Other</option>
        </select>
        <button type="submit">Додати статтю</button>
      </form>

      <ul>
        {articles.map(a => (
          <li key={a._id} style={{ marginBottom: '10px' }}>
            {editId === a._id ? (
              <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginBottom: '5px' }}>
                <input
                  type="text"
                  name="title"
                  value={editForm.title}
                  onChange={handleChange(setEditForm)}
                  required
                />
                <input
                  type="text"
                  name="content"
                  value={editForm.content}
                  onChange={handleChange(setEditForm)}
                  required
                />
                <select name="category" value={editForm.category} onChange={handleChange(setEditForm)}>
                  <option value="Tech">Tech</option>
                  <option value="News">News</option>
                  <option value="Lifestyle">Lifestyle</option>
                  <option value="Other">Other</option>
                </select>
                <div>
                  <button type="submit">Зберегти</button>
                  <button type="button" onClick={() => setEditId(null)} style={{ marginLeft: '5px' }}>Скасувати</button>
                </div>
              </form>
            ) : (
              <>
                <strong>{a.title}</strong> — Автор: {a.author?.name || 'невідомо'}
                <button onClick={() => startEdit(a)} style={{ marginLeft: '5px' }}>Редагувати</button>
                <button onClick={() => handleDelete(a._id)} style={{ marginLeft: '5px' }}>Видалити</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
