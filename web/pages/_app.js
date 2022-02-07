import '../styles/index.css';

function MyApp({Component, pageProps}) {
  return (
    <div className="dark:bg-gradient-to-r from-zinc-900 via-slate-800 to-slate-900">
      <Component {...pageProps} />
    </div>
  );
}

export default MyApp;
