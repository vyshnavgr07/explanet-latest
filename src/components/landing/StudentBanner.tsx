export default function StudentBanner() {
  return (
    <section className="flex flex-col-reverse lg:flex-row items-center justify-between bg-gradient-to-r from-blue-900 to-indigo-700 text-white px-6 py-12 lg:px-24 lg:py-20 rounded-3xl shadow-2xl overflow-hidden relative">
      {/* Left Side */}
      <div className="w-full lg:w-1/2 text-center lg:text-left space-y-6 z-10">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Welcome to the <span className="text-blue-300">Student Portal</span>
        </h1>
        <p className="text-base md:text-lg text-white/85 max-w-md mx-auto lg:mx-0">
          Your one-stop destination to manage courses, track learning progress, and achieve your educational goals.
        </p>
        <div className="flex justify-center lg:justify-start gap-4 mt-4">
          <button className="bg-white text-blue-700 font-bold px-6 py-2.5 rounded-full shadow-lg hover:scale-105 transition-all duration-300">
            Get Started
          </button>
          <div className="flex items-center gap-2 animate-bounce-slow">
            <span className="w-9 h-9 bg-white text-blue-600 rounded-full flex items-center justify-center text-sm font-bold shadow-md">
              F
            </span>
            <span className="w-9 h-9 bg-white text-blue-600 rounded-full flex items-center justify-center text-sm font-bold shadow-md">
              T
            </span>
          </div>
        </div>
      </div>

      {/* Right Side - Device Mockup */}
      <div className="w-full lg:w-1/2 flex justify-center mb-10 lg:mb-0 relative z-10">
        <div className="bg-white p-5 rounded-3xl w-60 shadow-2xl flex flex-col justify-between min-h-[340px] relative">
          {/* Top Bars */}
          <div className="space-y-2">
            <div className="w-full h-4 bg-blue-200 rounded-full" />
            <div className="w-full h-4 bg-blue-200 rounded-full" />
            <div className="w-2/3 h-4 bg-blue-200 rounded-full" />
          </div>

          {/* Video Area */}
          <div className="mt-4 w-full h-28 bg-blue-100 rounded-xl flex items-center justify-center text-blue-700 font-semibold text-sm tracking-wide">
            COURSE VIDEO
          </div>

          {/* Bottom Text Lines */}
          <div className="mt-4 space-y-2">
            <div className="w-full h-3 bg-blue-100 rounded" />
            <div className="w-3/4 h-3 bg-blue-100 rounded" />
          </div>

          {/* Floating Icons with subtle animations */}
          <div className="absolute -top-5 -left-5 w-12 h-12 bg-blue-300 rounded-xl shadow-lg flex items-center justify-center text-xl animate-float">
            🔊
          </div>
          <div className="absolute top-1/2 -left-8 w-12 h-12 bg-blue-400 rounded-xl shadow-lg flex items-center justify-center text-xl animate-float delay-100">
            ▶️
          </div>
          <div className="absolute bottom-8 -left-5 w-12 h-12 bg-blue-500 rounded-xl shadow-lg flex items-center justify-center text-xl animate-float delay-200">
            🏠
          </div>
          <div className="absolute top-5 -right-5 w-12 h-12 bg-blue-600 rounded-xl shadow-lg flex items-center justify-center text-xl animate-float delay-300">
            📚
          </div>
        </div>
      </div>

      {/* Background glow effect */}
      <div className="absolute w-[500px] h-[500px] bg-blue-400 rounded-full opacity-20 blur-3xl top-10 right-10 z-0" />
    </section>
  );
}
