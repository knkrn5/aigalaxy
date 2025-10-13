import { NavLink } from "react-router";
import { useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaKaggle } from 'react-icons/fa';
import { SiHuggingface } from 'react-icons/si';
import { FaXTwitter } from 'react-icons/fa6';
import "./aboutus.css";

type SocialLinkProps = {
  platform: keyof typeof iconMap;
  title: string;
  url: string;
  fgColor: string;
  bgColor: string;
  ariaLabel: string;
};

const iconMap = {
  x: <FaXTwitter size={24} />,
  linkedin: <FaLinkedin size={24} />,
  github: <FaGithub size={24} />,
  kaggle: <FaKaggle size={24} />,
  hf: <SiHuggingface size={24} />,
};

function AboutUs() {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  const socialUrls: SocialLinkProps[] = [
    {
      platform: 'x',
      title: 'X (Twitter)',
      url: 'https://x.com/ka_r_an5',
      fgColor: 'text-white',
      bgColor: 'bg-black',
      ariaLabel: 'Visit X (Twitter) profile',
    },
    {
      platform: 'linkedin',
      title: 'LinkedIn',
      url: 'https://linkedin.com/in/knkrn5',
      fgColor: 'text-white',
      bgColor: 'bg-blue-600',
      ariaLabel: 'Visit LinkedIn profile',
    },
    {
      platform: 'github',
      title: 'GitHub',
      url: 'https://github.com/knkrn5',
      fgColor: 'text-white',
      bgColor: 'bg-gray-800',
      ariaLabel: 'Visit GitHub profile',
    },
    {
      platform: 'kaggle',
      title: 'Kaggle',
      url: 'https://www.kaggle.com/knkrn5',
      fgColor: 'text-blue-600',
      bgColor: 'bg-neutral-200',
      ariaLabel: 'Visit Kaggle profile',
    },
    {
      platform: 'hf',
      title: 'Hugging Face',
      url: 'https://huggingface.co/knkrn5',
      fgColor: 'text-orange-900',
      bgColor: 'bg-yellow-500',
      ariaLabel: 'Visit Hugging Face profile',
    },
  ];

  const techStack = [
    {
      icon: "⚛️",
      title: "React & TypeScript",
      description: "Modern frontend with type-safe development",
    },
    {
      icon: "�",
      title: "Python & FastAPI",
      description: "High-performance backend infrastructure",
    },
    {
      icon: "🤖",
      title: "AI Integration",
      description: "Seamless integration with leading AI models",
    },
    {
      icon: "�",
      title: "Modern UI/UX",
      description: "Beautiful, responsive design with Tailwind CSS",
    },
  ];

  return (
    <div className="min-h-screen nebula-bg relative overflow-hidden">
      {/* Animated starfield background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(150)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <nav className="relative z-50 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <NavLink
            to="/"
            className="text-white hover:text-purple-300 transition-colors duration-300 flex items-center gap-2"
          >
            <span className="text-2xl">🌌</span>
            <span className="text-xl font-bold">AI Galaxy</span>
          </NavLink>
          <NavLink
            to="/"
            className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25"
          >
            ← Back to Home
          </NavLink>
        </div>
      </nav>

      {/* Main Content */}
      <div
        className={`relative z-10 transition-all duration-1000 ${
          fadeIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Hero Section */}
        <section className="text-center py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-8xl mb-6">👨‍💻</div>
            <h1 className="text-6xl font-bold text-white mb-6 cosmic-glow">
              Hi, I'm Karan
            </h1>
            <p className="text-2xl text-purple-300 font-semibold mb-4">
              Solo Developer & AI Enthusiast
            </p>
            <p className="text-xl text-gray-300 leading-relaxed">
              Building AI Galaxy from scratch – a personal project exploring the
              fascinating intersection of web development and artificial intelligence.
            </p>
          </div>
        </section>

        {/* About the Project */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-white mb-6">
                  About This Project
                </h2>
                <p className="text-lg text-gray-300 leading-relaxed">
                  AI Galaxy started as a personal experiment to create an intuitive,
                  beautiful interface for interacting with AI models. What began as
                  a learning project has evolved into a full-featured AI chat platform.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  Every line of code, every design decision, and every feature you see
                  here is crafted with care. This project represents my journey in
                  mastering modern web technologies and AI integration.
                </p>
              </div>
              <div className="relative">
                <div className="cosmic-orb w-80 h-80 mx-auto relative">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 animate-spin-slow opacity-20"></div>
                  <div className="absolute inset-4 rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 animate-pulse opacity-30"></div>
                  <div className="absolute inset-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 opacity-40"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-6xl">
                    🚀
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-white text-center mb-16">
              Tech Stack
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {techStack.map((tech, index) => (
                <div
                  key={index}
                  className="feature-card p-6 rounded-2xl bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-md border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                >
                  <div className="text-4xl mb-4 text-center">
                    {tech.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3 text-center">
                    {tech.title}
                  </h3>
                  <p className="text-gray-300 text-center leading-relaxed">
                    {tech.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Developer Profile */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-indigo-900/40 to-purple-900/40 backdrop-blur-md border border-indigo-500/30">
              <div className="text-center mb-8">
                <div className="text-7xl mb-4">🌟</div>
                <h2 className="text-3xl font-bold text-white mb-2">Karan</h2>
                <p className="text-purple-300 text-lg font-medium mb-6">
                  Full-Stack Developer | AI Enthusiast | Lifelong Learner
                </p>
                <p className="text-gray-300 leading-relaxed max-w-2xl mx-auto">
                  Passionate about creating elegant solutions to complex problems.
                  I love experimenting with new technologies and building projects
                  that push my skills to the next level. AI Galaxy is my playground
                  for exploring the latest in web development and AI.
                </p>
              </div>

              {/* Social Links */}
              <div className="flex flex-col items-center justify-center mt-8">
                <h3 className="text-white text-xl font-serif mb-4 font-extrabold">
                  Connect With Me
                </h3>
                <div className="flex space-x-4">
                  {socialUrls.map(({ platform, title, url, fgColor, bgColor, ariaLabel }) => (
                    <a
                      key={title}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={ariaLabel}
                      title={title}
                      className={`flex items-center justify-center w-12 h-12 rounded-full shadow-lg duration-300 transform hover:scale-110 ${bgColor} ${fgColor}`}
                    >
                      {iconMap[platform] ?? <span>{platform.toUpperCase()}</span>}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-8">
              The Journey Continues
            </h2>
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                AI Galaxy is constantly evolving. New features, improvements, and
                experiments are added regularly as I continue to learn and grow as
                a developer.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Thank you for checking out my project! If you have any feedback,
                suggestions, or just want to connect, feel free to reach out
                through any of my social channels.
              </p>
            </div>
            <div className="mt-12">
              <NavLink
                to="/"
                className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25 hover:transform hover:scale-105"
              >
                Try AI Galaxy 🚀
              </NavLink>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-6 border-t border-purple-500/20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-400 mb-4">
            © 2025 AI Galaxy. Built with ❤️ by Karan
          </p>
          <p className="text-sm text-gray-500">
            A solo developer project exploring AI and modern web technologies
          </p>
        </div>
      </footer>
    </div>
  );
}

export default AboutUs;
