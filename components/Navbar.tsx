export default function Navbar() {
  return (
    <nav className="w-full bg-zinc-950 border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
      {/* Left Side: Logo/Title */}
      <div className="flex items-center gap-2">
        <div className="w-3 h-8 bg-red-600 rounded-sm"></div>
        <h1 className="text-xl font-bold text-white tracking-widest uppercase">
          Entity<span className="text-red-600">Web</span>
        </h1>
      </div>

      {/* Right Side: Bloodpoints Wallet */}
      <div className="bg-zinc-900 border border-zinc-800 px-4 py-1.5 rounded-full flex items-center gap-2 shadow-inner">
        <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
        <span className="text-sm font-semibold text-zinc-300">
          1,250,000 BP
        </span>
      </div>
    </nav>
  );
}