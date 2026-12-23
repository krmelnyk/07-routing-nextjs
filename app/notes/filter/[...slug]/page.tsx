import { notFound } from 'next/navigation';
import { noteTags } from '@/types/note';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api/notes';
import NotesClient from './Notes.client';
export const dynamic = 'force-dynamic';
export default async function Notes({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const tag = noteTags.find((value) => value === slug[0]);
  if (slug.length !== 1 || (!tag && slug[0] !== 'all')) notFound();

  const client = new QueryClient();
  await client.prefetchQuery({
    queryKey: ['notes', 1, '', tag],
    queryFn: () => fetchNotes({ page: 1, search: '', tag }),
  });
  return (
    <HydrationBoundary state={dehydrate(client)}>
      <NotesClient key={slug[0]} tag={tag} />
    </HydrationBoundary>
  );
}
