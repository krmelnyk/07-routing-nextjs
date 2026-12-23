'use client';
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <>
      <p>Could not fetch note details. {error.message}</p>
      <button onClick={reset}>Try again</button>
    </>
  );
}
