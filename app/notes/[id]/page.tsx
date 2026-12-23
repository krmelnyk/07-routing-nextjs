import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { fetchNoteById } from '@/lib/api/notes';
import NoteDetailsClient from '../NoteDetails.client';
import css from './NoteDetails.module.css';
export default async function NoteDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const client = new QueryClient();
  await client.prefetchQuery({
    queryKey: ['note', id],
    queryFn: () => fetchNoteById(id),
  });
  return (
    <main className={css.main}>
      <HydrationBoundary state={dehydrate(client)}>
        <NoteDetailsClient />
      </HydrationBoundary>
    </main>
  );
}
