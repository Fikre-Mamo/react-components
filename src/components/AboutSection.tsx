import photo from "../assets/myPhoto.png";
import resume from "../assets/Fikremichael CV.pdf"

const skills = [
  { skill: "React" },
  { skill: "Next.js" },
  { skill: "TypeScript" },
  { skill: "Prisma" },
  { skill: "FastAPI" },
  { skill: "Express.js" },
  { skill: "CI/CD" },
];

function AboutSection() {
  return (
    <section className="max-w-max relative px-6 about-section">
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
      <div className="grid grid-cols-1 gap-12 justify-items-start md:grid-cols-2 md:gap-12 items-start">
        <div
          className='relative w-70 h-70 mx-auto rounded-full overflow-hidden border-2 border-black/10 bg-white shadow-xl md:w-full md:h-125 md:max-w-112.5 md:rounded-[20px] md:mx-auto reveal visible'>
          <img
            src={photo}
            alt="Fikremichael Mamo"
            className="w-full h-full object-cover hover:scale-105 transition-all duration-500 ease-out"
          />
        </div>
        <div className="flex flex-col gap-6 items-start pl-8">
          <h1 className="text-neutral-900 text-5xl font-bold tracking-tight md:text-7xl mt-5">
            About Me
          </h1>
          <p className="pr-5">
            I'm a full-stack developer working across React, Next.js,
            TypeScript, Express.js, and Python/FastAPI, building applications that are fast,
            responsive, and genuinely easy to use. I care about the details that
            don't show up in a demo: clean data flows, sensible error handling,
            systems that hold up once real users touch them. I'm currently
            deepening my data and BI skills alongside web development, with the
            long-term goal of applying both to problems that matter, education
            access, and social impact.
          </p>
          <ul className="flex gap-6">
            {skills.map((sk, index) => (
              <li 
              className="rounded-md px-2 py-1 bg-neutral-200 hover:bg-indigo-600 hover:text-white transition duration-300 ease-in-out"
              key={index}>{sk.skill}</li>
            ))}
          </ul>
          <div className="flex gap-6">
            <a 
            className="rounded-full px-6 py-3 text-white bg-indigo-600 hover:bg-neutral-100 hover:text-black
            border border-neutral-300 peer"
            href={resume} 
            download={'Fikremicheal_CV'}
            >Resume</a>
            <a 
            className="bg-neutral-50 rounded-full border border-neutral-300 px-6 py-3 transition peer-hover:bg-indigo-600 peer-hover:text-white"
            href="">
            Twitter</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
