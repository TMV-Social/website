import Link from 'next/link';

export default function ResourceHeader() {
  return (
    <nav className='my-16 flex flex-col tracking-tight md:flex-row'>
      <ul>
        <li className='text-2xl font-bold leading-tight tracking-tight dark:text-white md:text-4xl md:tracking-tighter'>
          <Link href='/' className='hover:underline'>
            Home
          </Link>
          <span> | </span>
          <Link href='/resources' className='hover:underline'>
            Resources
          </Link>
        </li>
      </ul>
    </nav>
  );
}
