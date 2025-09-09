import { NavLink } from "react-router";
import { useState, useEffect } from "react";
import "./aboutus.css";

function AboutUs() {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  const teamMembers = [
    {
      name: "Dr. Alex Nova",
      role: "AI Research Director",
      bio: "Leading expert in conversational AI and machine learning with 15+ years of experience.",
      avatar: "🚀"
    },
    {
      name: "Sarah Cosmos",
      role: "UI/UX Designer",
      bio: "Creates intuitive interfaces that bridge the gap between human imagination and AI capability.",
      avatar: "🌟"
    },
    {
      name: "Marcus Galaxy",
      role: "Full Stack Developer",
      bio: "Architect of scalable systems that power seamless AI interactions across the universe.",
      avatar: "🌌"
    },
    {
      name: "Luna Eclipse",
      role: "Product Manager",
      bio: "Visionary leader guiding AI Galaxy's mission to democratize artificial intelligence.",
      avatar: "🌙"
    }
  ];

  const features = [
    {
      icon: "🤖",
      title: "Advanced AI Models",
      description: "Powered by NVIDIA's cutting-edge AI technology for superior performance"
    },
    {
      icon: "⚡",
      title: "Lightning Fast",
      description: "Optimized for speed with real-time streaming responses"
    },
    {
      icon: "🔒",
      title: "Secure & Private",
      description: "Your conversations are protected with enterprise-grade security"
    },
    {
      icon: "🌐",
      title: "Always Available",
      description: "24/7 access to AI assistance whenever you need it"
    }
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
      <div className={`relative z-10 transition-all duration-1000 ${fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        {/* Hero Section */}
        <section className="text-center py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-6xl font-bold text-white mb-6 cosmic-glow">
              About AI Galaxy
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Exploring the infinite possibilities of artificial intelligence, one conversation at a time.
              We're building the future where AI becomes your most trusted companion in the digital cosmos.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-white mb-6">Our Mission</h2>
                <p className="text-lg text-gray-300 leading-relaxed">
                  At AI Galaxy, we believe that artificial intelligence should be accessible, 
                  intuitive, and transformative. Our mission is to democratize AI technology 
                  and make it available to everyone, regardless of their technical background.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  We're not just building another AI platform – we're crafting a universe 
                  where human creativity meets artificial intelligence to unlock unprecedented 
                  possibilities.
                </p>
              </div>
              <div className="relative">
                <div className="cosmic-orb w-80 h-80 mx-auto relative">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 animate-spin-slow opacity-20"></div>
                  <div className="absolute inset-4 rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 animate-pulse opacity-30"></div>
                  <div className="absolute inset-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 opacity-40"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-6xl">🌌</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-white text-center mb-16">What Makes Us Special</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="feature-card p-6 rounded-2xl bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-md border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="text-4xl mb-4 text-center">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-white mb-3 text-center">{feature.title}</h3>
                  <p className="text-gray-300 text-center leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-white text-center mb-16">Meet Our Cosmic Team</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="team-card p-6 rounded-2xl bg-gradient-to-br from-indigo-900/30 to-purple-900/30 backdrop-blur-md border border-indigo-500/20 hover:border-indigo-400/40 transition-all duration-500 hover:transform hover:scale-105"
                  style={{ animationDelay: `${index * 0.3}s` }}
                >
                  <div className="text-center">
                    <div className="text-6xl mb-4">{member.avatar}</div>
                    <h3 className="text-xl font-semibold text-white mb-1">{member.name}</h3>
                    <p className="text-purple-300 font-medium mb-4">{member.role}</p>
                    <p className="text-gray-300 text-sm leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-8">Our Vision for the Future</h2>
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                We envision a future where AI doesn't replace human intelligence but amplifies it. 
                A universe where creativity, innovation, and problem-solving know no bounds.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Join us on this cosmic journey as we push the boundaries of what's possible 
                with artificial intelligence. Together, we'll explore new galaxies of knowledge 
                and discovery.
              </p>
            </div>
            <div className="mt-12">
              <NavLink
                to="/ai-debate"
                className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25 hover:transform hover:scale-105"
              >
                Start Your AI Journey 🚀
              </NavLink>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-6 border-t border-purple-500/20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-400 mb-4">
            © 2025 AI Galaxy. Exploring the infinite cosmos of artificial intelligence.
          </p>
          <div className="flex justify-center space-x-6 text-sm text-gray-500">
            <span>Made with ❤️ for the future</span>
            <span>•</span>
            <span>Powered by NVIDIA AI</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default AboutUs;
