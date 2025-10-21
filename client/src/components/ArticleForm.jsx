import { useState, useEffect } from 'react';
import axios from '../api/api';

export default function ArticleForm({ article, onSuccess, onCancel }) {
  const [form, setForm] = useState({
    title: article?.title || '',
    content: article?.content || '',
    category: article?.category || 'Other'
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
      if (article?._id) {
        // Оновлення
        await axios.put(`/articles/${article._id}`, form, { withCredentials: true });
      } else {
        // Створення
        await axios.post('/articles', form, { withCredentials: true });
      }
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.error || 'Помилка при збереженні статті');
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h3>{article?._id ? 'Редагувати статтю' : 'Нова стаття'}</h3>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input
          type="text"
          name="title"
          placeholder="Назва"
          value={form.title}
          onChange={handleChange}
          required
        />
        <textarea
          name="content"
          placeholder="Вміст"
          value={form.content}
          onChange={handleChange}
          required
        />
        <select name="category" value={form.category} onChange={handleChange}>
          <option value="Tech">Tech</option>
          <option value="News">News</option>
          <option value="Lifestyle">Lifestyle</option>
          <option value="Other">Other</option>
        </select>
        <div>
          <button type="submit">{article?._id ? 'Оновити' : 'Створити'}</button>
          {onCancel && <button type="button" onClick={onCancel} style={{ marginLeft: '5px' }}>Скасувати</button>}
        </div>
      </form>
    </div>
  );
}
