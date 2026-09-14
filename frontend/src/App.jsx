import { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/notes';

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => { fetchNotes(); }, []);

  async function fetchNotes() {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Failed to fetch notes');
      setNotes(await res.json());
      setError('');
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }

  async function handleCreate(e) {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content })
      });
      if (!res.ok) throw new Error('Failed to create note');
      setTitle(''); setContent(''); fetchNotes();
    } catch (err) { setError(err.message); }
  }

  async function handleDelete(id) {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      fetchNotes();
    } catch (err) { setError(err.message); }
  }

  return (
    <div style={s.container}>
      <h1 style={s.heading}>My Notes</h1>
      <form onSubmit={handleCreate} style={s.form}>
        <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} style={s.input} />
        <textarea placeholder="Content (optional)" value={content} onChange={e => setContent(e.target.value)} style={s.textarea} />
        <button type="submit" style={s.button}>Add note</button>
      </form>
      {error && <p style={s.error}>{error}</p>}
      {loading ? <p>Loading...</p> : notes.length === 0 ? <p style={s.empty}>No notes yet.</p> : (
        <ul style={s.list}>
          {notes.map(note => (
            <li key={note.id} style={s.note}>
              <div>
                <strong>{note.title}</strong>
                {note.content && <p style={s.noteContent}>{note.content}</p>}
              </div>
              <button onClick={() => handleDelete(note.id)} style={s.deleteBtn}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const s = {
  container: { maxWidth: 600, margin: '40px auto', fontFamily: 'sans-serif', padding: '0 16px' },
  heading: { fontSize: 28, marginBottom: 24 },
  form: { display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 },
  input: { padding: 8, fontSize: 14, border: '1px solid #ccc', borderRadius: 4 },
  textarea: { padding: 8, fontSize: 14, border: '1px solid #ccc', borderRadius: 4, minHeight: 60 },
  button: { padding: '8px 16px', fontSize: 14, background: '#222', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', width: 'fit-content' },
  error: { color: '#c0392b' },
  empty: { color: '#888' },
  list: { listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 12 },
  note: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: 12, border: '1px solid #eee', borderRadius: 6 },
  noteContent: { margin: '4px 0 0', color: '#555', fontSize: 14 },
  deleteBtn: { background: 'none', border: '1px solid #c0392b', color: '#c0392b', borderRadius: 4, padding: '4px 10px', cursor: 'pointer' }
};

export default App;
