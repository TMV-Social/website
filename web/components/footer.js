import Container from './container';

export default function Footer() {
  return (
    <footer className="dark:bg-black dark:border-gray-900 bg-accent-1 border-t border-accent-2">
      <Container>
        <div className="py-28 flex flex-col lg:flex-row items-center">
          <h3 className="dark:bg-clip-text dark:text-transparent dark:bg-gradient-to-r from-pink-500 to-violet-500 text-4xl lg:text-5xl font-bold tracking-tighter leading-tight text-center lg:text-left mb-10 lg:mb-0 lg:pr-4 lg:w-1/2">
            TMV Social is getting better every day — don’t miss out on all the action.
          </h3>
          <div className="flex flex-col lg:flex-row justify-center items-center lg:pl-4 lg:w-1/2">
            <a
              href="https://twitter.com/cody_tmv"
              className="dark:hover:bg-white dark:hover:text-black rounded-sm dark:bg-black dark:text-white dark:border-white mx-3 bg-black hover:bg-white hover:text-black border border-black text-white font-bold py-3 px-12 lg:px-8 duration-200 transition-colors mb-6 lg:mb-0"
            >
              Follow on Twitter
            </a>
            <a
              href={`https://twitter.com/cody_tmv`}
              className="dark:text-white mx-3 font-bold hover:underline"
            >
              Read our Rebranding Story
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
