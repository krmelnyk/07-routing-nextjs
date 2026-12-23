import Link from 'next/link';
import { noteTags } from '@/types/note';
import css from './SidebarNotes.module.css';
export default function SidebarNotes() {
  return (
    <ul className={css.menuList}>
      {['all', ...noteTags].map((tag) => (
        <li key={tag} className={css.menuItem}>
          <Link className={css.menuLink} href={`/notes/filter/${tag}`}>
            {tag === 'all' ? 'All notes' : tag}
          </Link>
        </li>
      ))}
    </ul>
  );
}
