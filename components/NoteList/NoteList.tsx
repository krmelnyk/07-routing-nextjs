import Link from 'next/link';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Note } from '../../types/note';
import { deleteNote } from '@/lib/api/notes';
import css from './NoteList.module.css';

interface NoteListProps {
  notes: Note[];
  onLastDelete: () => void;
}

export default function NoteList({ notes, onLastDelete }: NoteListProps) {
  const client = useQueryClient();
  const deletion = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      void client.invalidateQueries({ queryKey: ['notes'] });
    },
  });
  function handleDelete(id: string) {
    deletion.mutate(id, {
      onSuccess: () => {
        if (notes.length === 1) onLastDelete();
      },
    });
  }
  return (
    <>
      {deletion.isError && (
        <p role="alert">Could not delete the note. Please try again.</p>
      )}
      <ul className={css.list}>
        {notes.map((note) => (
          <li className={css.listItem} key={note.id}>
            <h2 className={css.title}>{note.title}</h2>
            <p className={css.content}>{note.content}</p>
            <div className={css.footer}>
              <span className={css.tag}>{note.tag}</span>
              <Link
                scroll={false}
                className={css.link}
                href={`/notes/${note.id}`}
              >
                View details
              </Link>
              <button
                type="button"
                disabled={deletion.isPending}
                className={css.button}
                onClick={() => handleDelete(note.id)}
              >
                {deletion.isPending && deletion.variables === note.id
                  ? 'Deleting…'
                  : 'Delete'}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
