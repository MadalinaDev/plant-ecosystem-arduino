import Link from "next/link";
import { HydrateClient } from "@/trpc/server";

export default async function Home() {
  return (
    <HydrateClient>
      <main className="min-h-screen bg-gradient-to-b from-green-50 via-emerald-50 to-teal-50">
        {/* Navigation */}
        <nav className="fixed top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-green-100">
          <div className="container mx-auto flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🌱</span>
              <span className="text-2xl font-bold text-green-800">Plantera</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-green-700 hover:text-green-900 transition">Features</Link>
              <Link href="#how-it-works" className="text-green-700 hover:text-green-900 transition">How It Works</Link>
              <Link href="#tech" className="text-green-700 hover:text-green-900 transition">Technology</Link>
            </div>
            <button className="rounded-full bg-green-600 px-6 py-2 text-white font-semibold hover:bg-green-700 transition shadow-lg shadow-green-200">
              Get Started
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-6">
          <div className="container mx-auto text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-green-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
              </span>
              Powered by Arduino & AI
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-green-900 mb-6">
              Nurture Your Plants
              <br />
              <span className="bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
                With Intelligence
              </span>
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-green-700 mb-10">
              Track your plants&apos; health, monitor soil moisture, light levels, and get AI-powered care recommendations. Let technology help your garden thrive.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="rounded-full bg-green-600 px-8 py-4 text-lg font-semibold text-white hover:bg-green-700 transition shadow-xl shadow-green-200 flex items-center gap-2">
                <span>Start Growing</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button className="rounded-full border-2 border-green-300 px-8 py-4 text-lg font-semibold text-green-700 hover:bg-green-100 transition">
                Watch Demo
              </button>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-40 left-10 text-6xl opacity-20 animate-bounce">🌿</div>
          <div className="absolute top-60 right-20 text-5xl opacity-20 animate-pulse">🌸</div>
          <div className="absolute bottom-20 left-1/4 text-4xl opacity-20 animate-bounce delay-300">🍃</div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-6 bg-white/50">
          <div className="container mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="p-6">
                <div className="text-4xl font-bold text-green-600">500+</div>
                <div className="text-green-700 mt-2">Plant Species</div>
              </div>
              <div className="p-6">
                <div className="text-4xl font-bold text-green-600">Real-time</div>
                <div className="text-green-700 mt-2">Monitoring</div>
              </div>
              <div className="p-6">
                <div className="text-4xl font-bold text-green-600">AI</div>
                <div className="text-green-700 mt-2">Powered Insights</div>
              </div>
              <div className="p-6">
                <div className="text-4xl font-bold text-green-600">24/7</div>
                <div className="text-green-700 mt-2">Plant Care</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 px-6">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-4">
                Everything Your Plants Need
              </h2>
              <p className="text-xl text-green-700 max-w-2xl mx-auto">
                From soil sensors to smart recommendations, we&apos;ve got your garden covered.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="group bg-white rounded-3xl p-8 shadow-lg shadow-green-100 hover:shadow-xl hover:shadow-green-200 transition-all hover:-translate-y-2">
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-200 transition">
                  <span className="text-3xl">💧</span>
                </div>
                <h3 className="text-2xl font-bold text-green-900 mb-3">Moisture Tracking</h3>
                <p className="text-green-700">
                  Real-time soil moisture monitoring with Arduino sensors. Get alerts when your plants need water.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="group bg-white rounded-3xl p-8 shadow-lg shadow-green-100 hover:shadow-xl hover:shadow-green-200 transition-all hover:-translate-y-2">
                <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-200 transition">
                  <span className="text-3xl">☀️</span>
                </div>
                <h3 className="text-2xl font-bold text-green-900 mb-3">Light Monitoring</h3>
                <p className="text-green-700">
                  Track sunlight exposure throughout the day. Ensure your plants get optimal light conditions.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="group bg-white rounded-3xl p-8 shadow-lg shadow-green-100 hover:shadow-xl hover:shadow-green-200 transition-all hover:-translate-y-2">
                <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-200 transition">
                  <span className="text-3xl">🤖</span>
                </div>
                <h3 className="text-2xl font-bold text-green-900 mb-3">AI Recommendations</h3>
                <p className="text-green-700">
                  Smart suggestions powered by AI. Get personalized care tips based on your plant&apos;s data.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="group bg-white rounded-3xl p-8 shadow-lg shadow-green-100 hover:shadow-xl hover:shadow-green-200 transition-all hover:-translate-y-2">
                <div className="w-14 h-14 bg-rose-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-rose-200 transition">
                  <span className="text-3xl">🌡️</span>
                </div>
                <h3 className="text-2xl font-bold text-green-900 mb-3">Temperature & Humidity</h3>
                <p className="text-green-700">
                  Monitor environmental conditions. Keep your plants in their ideal climate zone.
                </p>
              </div>

              {/* Feature 5 */}
              <div className="group bg-white rounded-3xl p-8 shadow-lg shadow-green-100 hover:shadow-xl hover:shadow-green-200 transition-all hover:-translate-y-2">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition">
                  <span className="text-3xl">📊</span>
                </div>
                <h3 className="text-2xl font-bold text-green-900 mb-3">Growth Analytics</h3>
                <p className="text-green-700">
                  Track your plant&apos;s progress over time. Visualize growth patterns and health trends.
                </p>
              </div>

              {/* Feature 6 */}
              <div className="group bg-white rounded-3xl p-8 shadow-lg shadow-green-100 hover:shadow-xl hover:shadow-green-200 transition-all hover:-translate-y-2">
                <div className="w-14 h-14 bg-teal-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-teal-200 transition">
                  <span className="text-3xl">📱</span>
                </div>
                <h3 className="text-2xl font-bold text-green-900 mb-3">Mobile Alerts</h3>
                <p className="text-green-700">
                  Get instant notifications on your phone. Never miss a watering schedule again.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20 px-6 bg-gradient-to-r from-green-600 to-emerald-600">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                How Plantera Works
              </h2>
              <p className="text-xl text-green-100 max-w-2xl mx-auto">
                Simple setup, powerful results. Get started in minutes.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                  1️⃣
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Connect Arduino</h3>
                <p className="text-green-100">
                  Set up your Arduino sensors near your plants. Easy plug-and-play installation.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                  2️⃣
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Sync with App</h3>
                <p className="text-green-100">
                  Connect your sensors to Plantera. Start receiving real-time data instantly.
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                  3️⃣
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Get AI Insights</h3>
                <p className="text-green-100">
                  Let our AI analyze your data and provide personalized care recommendations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <section id="tech" className="py-20 px-6">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-6">
                  Powered by Smart Technology
                </h2>
                <p className="text-xl text-green-700 mb-8">
                  Plantera combines IoT sensors with artificial intelligence to give your plants the best care possible.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">⚡</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-green-900">Arduino Integration</h4>
                      <p className="text-green-700">ESP32 and Arduino-compatible sensors for accurate environmental monitoring.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">🧠</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-green-900">Machine Learning</h4>
                      <p className="text-green-700">AI models trained on thousands of plant care scenarios for accurate predictions.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">☁️</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-green-900">Cloud Sync</h4>
                      <p className="text-green-700">Access your plant data from anywhere. Seamless synchronization across devices.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl p-8 shadow-2xl">
                  <div className="bg-white rounded-2xl p-6 shadow-lg mb-4">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-semibold text-green-900">🌿 Monstera Deliciosa</span>
                      <span className="text-green-600 font-medium">Healthy</span>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-green-700">Soil Moisture</span>
                        <div className="w-32 bg-green-100 rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full" style={{width: "72%"}}></div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-green-700">Light Level</span>
                        <div className="w-32 bg-amber-100 rounded-full h-2">
                          <div className="bg-amber-500 h-2 rounded-full" style={{width: "85%"}}></div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-green-700">Temperature</span>
                        <span className="text-green-900 font-medium">24°C</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-green-600 text-white rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">💡</span>
                      <div>
                        <p className="font-semibold">AI Suggestion</p>
                        <p className="text-green-100 text-sm">Water in 2 days. Consider moving to brighter spot.</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-lg">
                  <span className="text-3xl">🌱</span>
                </div>
                <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-lg">
                  <span className="text-3xl">📡</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6 bg-green-900">
          <div className="container mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Garden?
            </h2>
            <p className="text-xl text-green-200 max-w-2xl mx-auto mb-10">
              Join thousands of plant lovers who are growing smarter with Plantera.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="rounded-full bg-white px-8 py-4 text-lg font-semibold text-green-900 hover:bg-green-100 transition shadow-xl flex items-center gap-2">
                <span>Get Started Free</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button className="rounded-full border-2 border-green-400 px-8 py-4 text-lg font-semibold text-white hover:bg-green-800 transition">
                View Arduino Guide
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 bg-green-950">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                <span className="text-3xl">🌱</span>
                <span className="text-2xl font-bold text-white">Plantera</span>
              </div>
              <div className="flex items-center gap-8 text-green-300">
                <Link href="#" className="hover:text-white transition">Privacy</Link>
                <Link href="#" className="hover:text-white transition">Terms</Link>
                <Link href="#" className="hover:text-white transition">Support</Link>
                <Link href="#" className="hover:text-white transition">GitHub</Link>
              </div>
              <p className="text-green-400">
                © 2026 Plantera. Made with 💚
              </p>
            </div>
          </div>
        </footer>
      </main>
    </HydrateClient>
  );
}
