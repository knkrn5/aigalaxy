import { FaGithub, FaLinkedin, FaKaggle } from "react-icons/fa";
import { SiHuggingface } from "react-icons/si";
import { FaXTwitter } from "react-icons/fa6";

const socialLinks = [
  { title: "X (Twitter)", url: "https://x.com/ka_r_an5", label: "Visit X (Twitter) profile", icon: <FaXTwitter aria-hidden="true" /> },
  { title: "LinkedIn", url: "https://linkedin.com/in/knkrn5", label: "Visit LinkedIn profile", icon: <FaLinkedin aria-hidden="true" /> },
  { title: "GitHub", url: "https://github.com/knkrn5", label: "Visit GitHub profile", icon: <FaGithub aria-hidden="true" /> },
  { title: "Kaggle", url: "https://www.kaggle.com/knkrn5", label: "Visit Kaggle profile", icon: <FaKaggle aria-hidden="true" /> },
  { title: "Hugging Face", url: "https://huggingface.co/knkrn5", label: "Visit Hugging Face profile", icon: <SiHuggingface aria-hidden="true" /> },
];

function AboutUs() {
  return (
    <main className="flex h-full min-h-0 items-center justify-center bg-primary px-5 py-3 sm:px-8 sm:py-4 lg:px-16 lg:py-5">
      <section
        className="relative w-full max-w-4xl overflow-hidden border-3 border-primary bg-secondary px-8 py-6 text-center text-primary shadow-primary sm:px-14 sm:py-8 lg:px-19 lg:py-8"
        aria-labelledby="about-title"
      >
        <div className="absolute right-5 top-5 size-4.5 border-3 border-primary bg-tertiary" aria-hidden="true" />
        <div className="absolute bottom-5 left-5 size-4.5 border-3 border-primary bg-tertiary" aria-hidden="true" />

        <header>
          <h1 id="about-title" className="m-0 font-Archivo-Black text-6xl leading-none tracking-tighter uppercase sm:text-8xl lg:text-9xl">Karan</h1>
          <p className="mx-auto mt-4 max-w-2xl font-Bitcount-Grid-Double text-sm font-bold leading-relaxed text-secondary sm:text-lg">
            Full-Stack Developer <span className="px-1 text-primary">•</span> AI Enthusiast <span className="px-1 text-primary">•</span> Lifelong Learner
          </p>
        </header>

        <div className="my-6 flex items-center gap-3 sm:my-8" aria-hidden="true">
          <div className="h-0.75 flex-1 bg-primary-inverted" />
          <span className="text-xl">✦</span>
          <div className="h-0.75 flex-1 bg-primary-inverted" />
        </div>

        <p className="mx-auto max-w-2xl font-Oswald text-lg leading-relaxed text-secondary sm:text-xl">
          Passionate about creating elegant solutions to complex problems.        </p>

        <footer className="mt-8 sm:mt-8">
          <h2 className="mb-4 font-Archivo-Black text-2xl tracking-wide uppercase sm:text-3xl">Connect With Me</h2>
          <div className="flex flex-wrap justify-center gap-3.5">
            {socialLinks.map(({ title, url, label, icon }) => (
              <a
                key={title}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={title}
                className="flex size-12 items-center justify-center border-2 border-primary bg-tertiary text-2xl text-primary shadow-primary transition duration-150 ring-0 ring-primary hover:translate-x-0.75 hover:translate-y-0.75 hover-bg-secondary hover-text-primary focus-visible:translate-x-0.75 focus-visible:translate-y-0.75 focus-visible:ring-2 focus-visible:outline-none"
              >
                {icon}
              </a>
            ))}
          </div>
        </footer>
      </section>
    </main>
  );
}

export default AboutUs;
