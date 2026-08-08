function HeroSection() {
  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center justify-center px-6">
      <svg
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-256 w-full stroke-gray-200 mask-[radial-gradient(32rem_32rem_at_center,white,transparent)]"
      >
        <defs>
          <pattern
            x="50%"
            y={-1}
            id="1f932ae7-37de-4c0a-a8b0-a6e3b4d44b84"
            width={200}
            height={200}
            patternUnits="userSpaceOnUse"
          >
            <path d="M.5 200V.5H200" fill="none" />
          </pattern>
        </defs>
        <svg x="50%" y={-1} className="overflow-visible fill-gray-50">
          <path
            d="M-200 0h201v201h-201Z M600 0h201v201h-201Z M-400 600h201v201h-201Z M200 800h201v201h-201Z"
            strokeWidth={0}
          />
        </svg>
        <rect
          fill="url(#1f932ae7-37de-4c0a-a8b0-a6e3b4d44b84)"
          width="100%"
          height="100%"
          strokeWidth={0}
        />
      </svg>
      <div className="max-w-3xl text-center">
        <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
          Building things for the web.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
          I build modern web applications using React, Next.js, TypeScript and
          other modern technologies.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <a
            href="#projects"
            className="rounded-full bg-black px-6 py-3 text-white transition hover:bg-neutral-800"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="rounded-full border border-neutral-300 px-6 py-3 transition hover:bg-neutral-100"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </main>
  );
}

export default HeroSection;
