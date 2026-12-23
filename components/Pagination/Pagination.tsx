import paginateModule from 'react-paginate';
import css from './Pagination.module.css';

// The bundler may wrap the CommonJS export in a default object in production.
const ReactPaginate =
  'default' in paginateModule && typeof paginateModule.default === 'function'
    ? (paginateModule.default as typeof paginateModule)
    : paginateModule;

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export default function Pagination({
  page,
  totalPages,
  onChange,
}: PaginationProps) {
  return (
    <ReactPaginate
      containerClassName={css.pagination}
      activeClassName={css.active}
      previousLabel="←"
      nextLabel="→"
      pageCount={totalPages}
      forcePage={page - 1}
      pageRangeDisplayed={3}
      marginPagesDisplayed={1}
      onPageChange={({ selected }: { selected: number }) =>
        onChange(selected + 1)
      }
    />
  );
}
