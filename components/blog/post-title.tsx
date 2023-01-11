export default function PostTitle({ children }) {
  return (
    <h1 className='mb-12 text-4xl font-bold leading-tight tracking-tighter dark:text-white md:text-6xl md:leading-none lg:text-7xl'>
      {children}
    </h1>
  );
}
