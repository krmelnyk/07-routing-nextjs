'use client';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import { fetchNoteById } from '@/lib/api/notes';
import detailsCss from './[id]/NoteDetails.module.css';
export default function NoteDetailsClient({
  css = detailsCss,
}: {
  css?: Record<string, string>;
}) {
  const { id } = useParams<{ id: string }>();
  const {
    data: note,
    isLoading,
    error,
  } = useQuery({ queryKey: ['note', id], queryFn: () => fetchNoteById(id) });
  if (isLoading) return <p>Loading, please wait...</p>;
  if (error || !note) return <p>Something went wrong.</p>;
  return (
    <div className={css.container}>
      <div className={css.item}>
        <div className={css.header}>
          <h2>{note.title}</h2>
        </div>
        <p className={css.tag}>{note.tag}</p>
        <p className={css.content}>{note.content}</p>
        <p className={css.date}>Created: {note.createdAt.slice(0, 10)}</p>
      </div>
    </div>
  );
}
