import { MessageCircle, Users, Clock3, TrendingUp, Rocket } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#050816] text-white overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-pink-500/20 blur-[140px] rounded-full" />
      <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-blue-500/20 blur-[140px] rounded-full" />

      {/* Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative z-10">
        {/* Navbar */}
        <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
          {/* Logo */}
          <img src="/logo.png" alt="Enboxa" className="h-40 object-contain" />

          <button className="border border-white/10 bg-white/5 backdrop-blur-xl px-6 py-3 rounded-2xl text-sm font-medium hover:bg-white/10 transition">
            Coming Soon 🚀
          </button>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 pt-10 pb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* LEFT */}
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 border border-pink-500/20 bg-white/5 backdrop-blur-xl px-5 py-3 rounded-full mb-8">
                <div className="w-2 h-2 rounded-full bg-pink-400 animate-pulse" />

                <p className="text-sm text-gray-300">
                  AI Powered Instagram Automation
                </p>
              </div>

              {/* Heading */}
              <h1 className="text-6xl md:text-7xl font-black leading-[1.05]">
                Instagram Agent
                <span className="block bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
                  AI Replies
                </span>
                <span className="text-gray-300 text-5xl">
                  for Your Instagram
                </span>
              </h1>

              {/* Description */}
              <p className="mt-8 text-xl text-gray-400 leading-relaxed max-w-xl">
                Capture every DM, reply instantly, and engage with followers
                without lifting a finger.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-5 mt-10">
                <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-blue-500 font-semibold text-lg hover:scale-105 transition-all duration-300 shadow-2xl shadow-pink-500/20">
                  Join Waitlist →
                </button>

                <button className="px-8 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl text-lg font-semibold hover:bg-white/10 transition">
                  Get Early Access
                </button>
              </div>

              {/* Avatars */}
              <div className="flex items-center gap-5 mt-10">
                <div className="flex -space-x-3">
                  <img
                    src="https://i.pravatar.cc/100?img=1"
                    className="w-12 h-12 rounded-full border-2 border-[#050816]"
                  />

                  <img
                    src="https://i.pravatar.cc/100?img=2"
                    className="w-12 h-12 rounded-full border-2 border-[#050816]"
                  />

                  <img
                    src="https://i.pravatar.cc/100?img=3"
                    className="w-12 h-12 rounded-full border-2 border-[#050816]"
                  />

                  <img
                    src="https://i.pravatar.cc/100?img=4"
                    className="w-12 h-12 rounded-full border-2 border-[#050816]"
                  />
                </div>

                <p className="text-gray-400 text-lg">
                  Join 1,000+ creators & brands
                </p>
              </div>
            </div>

            {/* RIGHT */}
            <div className="relative flex justify-center">
              {/* Floating Card Left */}
              <div className="absolute left-[-80px] top-[180px] hidden lg:block">
                <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-6 w-[170px]">
                  <Users className="text-blue-400 mb-4" size={32} />

                  <h3 className="text-2xl font-bold">Engage</h3>

                  <p className="text-gray-400 mt-2">More Followers</p>
                </div>
              </div>

              {/* Floating Card Right */}
              <div className="absolute right-[-90px] top-[100px] hidden lg:flex flex-col gap-6">
                <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-6 w-[180px]">
                  <Rocket className="text-pink-400 mb-4" size={32} />

                  <h3 className="text-2xl font-bold">Instant Replies</h3>

                  <p className="text-gray-400 mt-2">24/7</p>
                </div>

                <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-6 w-[180px]">
                  <TrendingUp className="text-purple-400 mb-4" size={32} />

                  <h3 className="text-2xl font-bold">
                    Turn DMs Into Customers
                  </h3>
                </div>
              </div>

              {/* Phone */}
              <div className="relative border border-pink-500/20 bg-white/5 backdrop-blur-2xl rounded-[50px] p-4 shadow-[0_0_60px_rgba(236,72,153,0.25)]">
                <div className="w-[360px] h-[720px] bg-black rounded-[40px] p-6 overflow-hidden relative">
                  {/* Top */}
                  <div className="flex items-center gap-4 mb-10">
                    <img
                      src="https://i.pravatar.cc/100?img=5"
                      className="w-12 h-12 rounded-full"
                    />

                    <div>
                      <h3 className="font-semibold text-lg">
                        @thecreativegirl
                      </h3>

                      <p className="text-green-400 text-sm">Active now</p>
                    </div>
                  </div>

                  {/* Chats */}
                  <div className="space-y-6">
                    <div className="bg-white/10 rounded-3xl px-5 py-4 max-w-[80%] text-lg">
                      Hey! Do you offer collaborations?
                    </div>

                    <div className="bg-gradient-to-r from-pink-500 to-blue-500 rounded-3xl px-5 py-4 ml-auto max-w-[85%] text-lg">
                      Yes! We'd love to collaborate ✨
                      <br />
                      Let's create something amazing together.
                    </div>

                    <div className="bg-white/10 rounded-3xl px-5 py-4 max-w-[70%] text-lg">
                      That was quick! 😍
                    </div>
                  </div>

                  {/* Bottom Input */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/10 rounded-full px-6 py-4 text-gray-500">
                      Message...
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-4 gap-6 mt-28">
            <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-8">
              <MessageCircle className="text-pink-400 mb-5" size={40} />

              <h3 className="text-2xl font-bold mb-3">Smart AI Replies</h3>

              <p className="text-gray-400 leading-relaxed">
                Human-like responses that build real connections.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-8">
              <Users className="text-purple-400 mb-5" size={40} />

              <h3 className="text-2xl font-bold mb-3">Capture Every DM</h3>

              <p className="text-gray-400 leading-relaxed">
                Never miss a message or potential customer.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-8">
              <Clock3 className="text-blue-400 mb-5" size={40} />

              <h3 className="text-2xl font-bold mb-3">24/7 Engagement</h3>

              <p className="text-gray-400 leading-relaxed">
                Stay active all day, every single day.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-8">
              <TrendingUp className="text-pink-400 mb-5" size={40} />

              <h3 className="text-2xl font-bold mb-3">Grow on Autopilot</h3>

              <p className="text-gray-400 leading-relaxed">
                More engagement, more leads, more growth.
              </p>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-24 bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[40px] p-10 flex flex-col lg:flex-row items-center justify-between gap-10">
            <div>
              <p className="text-pink-400 font-semibold uppercase tracking-widest mb-4">
                WE'RE LAUNCHING SOON
              </p>

              <h2 className="text-5xl font-black leading-tight">
                Be the first to experience
                <span className="block bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
                  AI Replies
                </span>
                for Instagram.
              </h2>
            </div>

            <div className="flex flex-col gap-4 w-full max-w-[420px]">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-black/40 border border-white/10 rounded-2xl px-6 py-5 outline-none"
              />

              <button className="bg-gradient-to-r from-pink-500 to-blue-500 rounded-2xl py-5 text-lg font-semibold hover:scale-[1.02] transition">
                Join Waitlist →
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
