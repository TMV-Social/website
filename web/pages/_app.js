import '../styles/index.css';

function MyApp({Component, pageProps}) {
  return (
    <div className="dark:bg-zinc-900">
      <Component {...pageProps} />
    </div>
  );
}

export default MyApp;
