import Link from 'next/link';

export default function Intro() {
  return (
    <nav className='my-16 flex flex-col justify-between tracking-tight md:flex-row'>
      <ul>
        <li className='text-2xl font-bold leading-tight tracking-tight dark:text-white md:text-4xl md:tracking-tighter'>
          <Link href='/' className='hover:underline'>
            Home
          </Link>
        </li>
        <h1 className='text-lg dark:text-slate-200 md:text-left'>
          Future of marketing blog by{' '}
          <Link
            href='/'
            className='hover:text-success underline transition-colors duration-200'
          >
            TMV Social
          </Link>{' '}
          and{' '}
          <a
            href='https://codywtucker.com/'
            className='hover:text-success underline transition-colors duration-200'
          >
            Cody Tucker
          </a>
          .
        </h1>
      </ul>
    </nav>
  );
}
