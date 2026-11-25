import { NavLink } from "react-router";

export default function PageNotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-primary px-5 py-6 sm:px-8">
      <section className="relative w-full max-w-xl overflow-hidden border-3 border-primary bg-secondary px-7 py-10 text-center text-primary shadow-primary sm:px-12 sm:py-12" aria-labelledby="not-found-title">
        <div className="absolute right-5 top-5 size-4.5 border-3 border-primary bg-tertiary" aria-hidden="true" />
        <div className="absolute bottom-5 left-5 size-4.5 border-3 border-primary bg-tertiary" aria-hidden="true" />

        <p className="mb-3 font-Oswald text-xs font-bold tracking-[0.2em]">LOST IN SPACE</p>
        <div className="mx-auto mb-5 flex size-18 rotate-3 items-center justify-center border-3 border-primary bg-tertiary font-Archivo-Black text-4xl shadow-primary" aria-hidden="true">
          ?
        </div>
        <h1 id="not-found-title" className="font-Archivo-Black text-7xl leading-none tracking-tighter sm:text-9xl">
          404
        </h1>
        <div className="my-6 flex items-center gap-3" aria-hidden="true">
          <div className="h-0.75 flex-1 bg-primary-inverted" />
          <span className="text-xl">✦</span>
          <div className="h-0.75 flex-1 bg-primary-inverted" />
        </div>
        <h2 className="font-Archivo-Black text-2xl uppercase sm:text-3xl">Page Not Found</h2>
        <p className="mx-auto mt-3 max-w-sm font-Oswald text-lg leading-relaxed text-secondary">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <NavLink
          to="/"
          className="mt-8 inline-block border-2 border-primary bg-tertiary px-6 py-3 font-Archivo-Black text-sm tracking-wide uppercase text-primary shadow-primary transition duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover-bg-primary focus-visible:translate-x-0.5 focus-visible:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ring-primary)]"
        >
          Back to Home
        </NavLink>
      </section>
    </main>
  );
}
