import { Formik, Field, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { noteTags, type NewNote, type NoteTag } from '../../types/note';
import { createNote } from '@/lib/api/notes';
import css from './NoteForm.module.css';

interface NoteFormProps {
  onClose: () => void;
  onCreated: () => void;
}

const initialValues: NewNote = { title: '', content: '', tag: 'Todo' };
const schema = Yup.object({
  title: Yup.string()
    .trim()
    .min(3, 'Enter at least 3 characters')
    .max(50, 'Use at most 50 characters')
    .required('Title is required'),
  content: Yup.string().max(500, 'Use at most 500 characters'),
  tag: Yup.mixed<NoteTag>().oneOf(noteTags).required('Tag is required'),
});

export default function NoteForm({ onClose, onCreated }: NoteFormProps) {
  const client = useQueryClient();
  const creation = useMutation({
    mutationFn: createNote,
    onSuccess: () => client.invalidateQueries({ queryKey: ['notes'] }),
  });
  function handleSubmit(values: NewNote) {
    creation.mutate(
      { ...values, title: values.title.trim() },
      { onSuccess: onCreated },
    );
  }
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={schema}
      onSubmit={handleSubmit}
    >
      <Form className={css.form}>
        <div className={css.formGroup}>
          <label htmlFor="title">Title</label>
          <Field
            autoFocus
            id="title"
            type="text"
            name="title"
            className={css.input}
          />
          <ErrorMessage component="span" name="title" className={css.error} />
        </div>
        <div className={css.formGroup}>
          <label htmlFor="content">Content</label>
          <Field
            as="textarea"
            id="content"
            name="content"
            rows={8}
            className={css.textarea}
          />
          <ErrorMessage component="span" name="content" className={css.error} />
        </div>
        <div className={css.formGroup}>
          <label htmlFor="tag">Tag</label>
          <Field as="select" id="tag" name="tag" className={css.select}>
            {noteTags.map((tag) => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </Field>
          <ErrorMessage component="span" name="tag" className={css.error} />
        </div>
        {creation.isError && (
          <p role="alert" className={css.error}>
            Could not create the note. Please try again.
          </p>
        )}
        <div className={css.actions}>
          <button type="button" className={css.cancelButton} onClick={onClose}>
            Cancel
          </button>
          <button
            type="submit"
            className={css.submitButton}
            disabled={creation.isPending}
          >
            {creation.isPending ? 'Creating…' : 'Create note'}
          </button>
        </div>
      </Form>
    </Formik>
  );
}
