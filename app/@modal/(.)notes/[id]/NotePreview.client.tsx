'use client';
import { useRouter } from 'next/navigation';
import Modal from '@/components/Modal/Modal';
import NoteDetailsClient from '@/app/notes/[id]/NoteDetails.client';
import css from './NotePreview.module.css';
export default function NotePreview() {
  const router = useRouter();
  function close() {
    router.back();
  }
  return (
    <Modal onClose={close}>
      <button type="button" className={css.backBtn} onClick={close}>
        Close
      </button>
      <NoteDetailsClient css={css} />
    </Modal>
  );
}
