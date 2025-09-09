import "./homeContent.css";

function HomeContent() {
  return (
    <div className="home-content">
      {/* Welcome Section */}
      <section className="welcome-section mb-12">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-white mb-6 cosmic-glow">
            Welcome to AI Galaxy 🌌
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed mb-8">
            Embark on an extraordinary journey through the infinite cosmos of artificial intelligence.
            Discover, learn, and create with the most advanced AI models in the universe.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25">
              Start AI Chat 🚀
            </button>
            <button className="px-8 py-3 border border-purple-500 text-purple-300 hover:bg-purple-600/20 font-semibold rounded-full transition-all duration-300 hover:scale-105">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features-grid mb-12">
        <h2 className="text-3xl font-bold text-white text-center mb-8">Explore the Universe</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: "🤖",
              title: "AI Chat",
              description: "Engage in intelligent conversations with advanced AI models",
              gradient: "from-blue-500 to-purple-600"
            },
            {
              icon: "🖼️",
              title: "AI Gallery",
              description: "Browse stunning AI-generated artwork and content",
              gradient: "from-purple-500 to-pink-600"
            },
            {
              icon: "⚙️",
              title: "Customization",
              description: "Personalize your AI experience to match your needs",
              gradient: "from-green-500 to-blue-600"
            },
            {
              icon: "🌟",
              title: "Premium Models",
              description: "Access to the latest and most powerful AI models",
              gradient: "from-yellow-500 to-orange-600"
            },
            {
              icon: "🔒",
              title: "Secure & Private",
              description: "Your data is protected with enterprise-grade security",
              gradient: "from-red-500 to-purple-600"
            },
            {
              icon: "📊",
              title: "Analytics",
              description: "Track your AI interactions and optimize your workflow",
              gradient: "from-cyan-500 to-blue-600"
            }
          ].map((feature, index) => (
            <div
              key={index}
              className="feature-card p-6 rounded-2xl bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-md border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              <div className={`mt-4 h-1 bg-gradient-to-r ${feature.gradient} rounded-full opacity-60`}></div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section mb-12">
        <div className="grid md:grid-cols-4 gap-6 text-center">
          {[
            { number: "10M+", label: "AI Interactions" },
            { number: "50K+", label: "Active Users" },
            { number: "99.9%", label: "Uptime" },
            { number: "24/7", label: "Support" }
          ].map((stat, index) => (
            <div
              key={index}
              className="stat-card p-6 rounded-xl bg-gradient-to-br from-indigo-900/30 to-purple-900/30 backdrop-blur-md border border-indigo-500/20"
            >
              <div className="text-3xl font-bold text-white cosmic-glow mb-2">{stat.number}</div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Activity */}
      <section className="recent-activity">
        <h2 className="text-3xl font-bold text-white mb-6">Recent Activity</h2>
        <div className="space-y-4">
          {[
            { action: "Started AI Chat Session", time: "2 minutes ago", type: "chat" },
            { action: "Generated AI Image", time: "1 hour ago", type: "image" },
            { action: "Updated Profile Settings", time: "3 hours ago", type: "settings" },
            { action: "Explored AI Gallery", time: "1 day ago", type: "gallery" }
          ].map((activity, index) => (
            <div
              key={index}
              className="activity-item flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-purple-900/20 to-blue-900/20 backdrop-blur-md border border-purple-500/10 hover:border-purple-400/30 transition-all duration-300"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white">
                {activity.type === 'chat' && '💬'}
                {activity.type === 'image' && '🖼️'}
                {activity.type === 'settings' && '⚙️'}
                {activity.type === 'gallery' && '🌟'}
              </div>
              <div className="flex-1">
                <div className="text-white font-medium">{activity.action}</div>
                <div className="text-gray-400 text-sm">{activity.time}</div>
              </div>
              <div className="text-gray-500">→</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomeContent;
