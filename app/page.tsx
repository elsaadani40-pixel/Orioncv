export default function Home() {
  return (
    <main className="min-h-screen bg-[#050816] text-white">

      {/* HERO */}
      <section className="relative px-6 pt-32 pb-24">

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-600/20 blur-[140px]" />

        <div className="max-w-6xl mx-auto text-center relative z-10">

          <div className="inline-flex px-4 py-2 rounded-full border border-white/10 bg-white/5 text-purple-300 text-sm mb-6 backdrop-blur-md">
            Intelligent Design
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight max-w-5xl mx-auto">
            Revolutionize Your Resume with Orion AI
          </h1>

          <p className="text-white/60 mt-6 text-lg max-w-2xl mx-auto">
            Build, optimize, and manage your entire career using AI-powered intelligence.
          </p>

          <div className="mt-10 flex items-center justify-center gap-4">

            <button className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 transition-all">
              Get Started
            </button>

            <button className="px-6 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all">
              Live Demo
            </button>

          </div>

        </div>
      </section>

      {/* FEATURE CARD */}
      <section className="px-6 pb-20">

        <div className="max-w-6xl mx-auto">

          <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.03] p-8 backdrop-blur-xl">

            <div className="flex flex-col md:flex-row justify-between gap-8">

              <div>
                <p className="text-sm text-purple-300 mb-3">
                  Advanced AI Optimization Engine
                </p>

                <h2 className="text-3xl font-semibold mb-4">
                  Maximize impact with intelligent rewriting
                </h2>

                <p className="text-white/60 max-w-xl">
                  Transform weak resume content into quantified,
                  ATS-optimized professional achievements.
                </p>
              </div>

              <div className="flex items-center justify-center">
                <div className="w-28 h-28 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-4xl">
                  ✦
                </div>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FEATURES */}
      <section className="px-6 pb-28">

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">

          {[
            "STAR Method Rewriting",
            "ATS Keyword Optimization",
            "Version History Tracking",
            "Precision Job Matching",
          ].map((item) => (
            <div
              key={item}
              className="p-8 rounded-3xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.05] transition-all"
            >
              <h3 className="text-2xl font-semibold mb-3">
                {item}
              </h3>

              <p className="text-white/60">
                AI-powered tools built for modern career growth.
              </p>
            </div>
          ))}

        </div>

      </section>

    </main>
  );
}
