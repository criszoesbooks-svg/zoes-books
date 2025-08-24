import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function Admin() {
  const [books, setBooks] = useState<any[]>([]);
  const [form, setForm] = useState({ name: '', description: '', price: '', author: '', stock: '', image_url: '' });
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    supabase.from('books').select('*').then(({ data }) => setBooks(data || []));
  }, []);

  const addBook = async () => {
    await supabase.from('books').insert([form]);
    supabase.from('books').select('*').then(({ data }) => setBooks(data || []));
  };

  if (!user) {
    return (
      <div>
        <h2>Admin Login</h2>
        <button onClick={() => supabase.auth.signInWithOAuth({ provider: 'google' })}>Login with Google</button>
      </div>
    );
  }

  return (
    <div>
      <h1>Admin Panel</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Author</th><th>Stock</th><th>Price</th>
          </tr>
        </thead>
        <tbody>
          {books.map(b => (
            <tr key={b.id}><td>{b.id}</td><td>{b.name}</td><td>{b.author}</td><td>{b.stock}</td><td>{b.price}</td></tr>
          ))}
        </tbody>
      </table>
      <h2>Add Book</h2>
      <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Author" onChange={e => setForm({ ...form, author: e.target.value })} />
      <input placeholder="Description" onChange={e => setForm({ ...form, description: e.target.value })} />
      <input placeholder="Price" type="number" onChange={e => setForm({ ...form, price: e.target.value })} />
      <input placeholder="Stock" type="number" onChange={e => setForm({ ...form, stock: e.target.value })} />
      <input placeholder="Image URL" onChange={e => setForm({ ...form, image_url: e.target.value })} />
      <button onClick={addBook}>Add</button>
    </div>
  );
}