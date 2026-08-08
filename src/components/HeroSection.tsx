function HeroSection() {
  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center justify-center px-6">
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
