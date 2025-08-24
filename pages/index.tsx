import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function Home() {
  const [books, setBooks] = useState<any[]>([]);

  useEffect(() => {
    supabase
      .from('books')
      .select('*')
      .then(({ data }) => setBooks(data || []));
    const subscription = supabase
      .channel('public:books')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'books' }, () => {
        supabase
          .from('books')
          .select('*')
          .then(({ data }) => setBooks(data || []));
      })
      .subscribe();
    return () => { supabase.removeChannel(subscription); };
  }, []);

  return (
    <div>
      <h1>Zoe's Books</h1>
      <ul>
        {books.map(book => (
          <li key={book.id} style={{ border: "1px solid #ccc", margin: "8px", padding: "8px" }}>
            <img src={book.image_url} width={100} alt={book.name} />
            <h2>{book.name}</h2>
            <p>{book.description}</p>
            <p>Autor: {book.author}</p>
            <p>Precio: ₡{book.price}</p>
            <button
              onClick={() => window.open(`https://wa.me/506XXXXXXXX?text=Estoy interesado en ${book.name}`, '_blank')}
            >Contactar por WhatsApp</button>
          </li>
        ))}
      </ul>
    </div>
  );
}