import Link from 'next/link';

export default function Intro() {
  return (
    <section className="flex-col md:flex-row flex items-center md:justify-between mt-16 mb-16 md:mb-12">
      <h1 className="dark:text-white text-6xl md:text-8xl font-bold tracking-tighter leading-tight md:pr-8">
        <Link href="/">
          <a className="hover:underline">Home</a>
        </Link>
      </h1>
      <h2 className="dark:text-slate-200 text-center md:text-left text-lg mt-5 md:pl-8">
        Future of marketing blog by{' '}
        <a
          href="https://www.themastermindvision.com/"
          className="underline hover:text-success duration-200 transition-colors"
        >
          TMV Social
        </a>{' '}
        and{' '}
        <a
          href="https://codywtucker.com/"
          className="underline hover:text-success duration-200 transition-colors"
        >
          Cody W Tucker
        </a>
        .
      </h2>
    </section>
  );
}
