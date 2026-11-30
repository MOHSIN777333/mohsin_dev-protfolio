export const NotFound = () => {
  return (
    <main className="grid min-h-svh place-items-center px-5 text-center">
      <div>
        <p className="eyebrow mb-6">404</p>
        <h1 className="font-display text-7xl leading-none md:text-9xl">
          Lost <span className="italic text-accent">here?</span>
        </h1>
        <a href="/" className="btn-primary mt-12">
          Back home
        </a>
      </div>
    </main>
  );
};
