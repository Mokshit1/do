function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">

      {/* 🔹 Top Marquee Banner */}
      <div className="bg-[#fceeee] text-blue-900 text-sm py-1 text-center whitespace-nowrap overflow-hidden border-b border-[#c0c0c0]">
        <span className="inline-block animate-marquee">
          ✦ More Features Coming Soon ✦ More Features Coming Soon ✦ More Features Coming Soon ✦
          More Features Coming Soon ✦ More Features Coming Soon ✦
        </span>
      </div>

      {/* 🔹 Header */}
      <header className="w-full bg-white border-b border-gray-300 py-3 px-6 flex items-center justify-between">
        <h1 className="text-lg tracking-wide">
          <span className="italic text-red-700 font-medium">DOSHI</span>
          <span className="font-semibold text-gray-800">INC.</span>
        </h1>
      </header>

      {/* 🔹 Main Section */}
      <main className="flex-grow flex flex-col justify-center items-center text-center mt-10 px-4">
        <div className="border border-gray-400 w-full max-w-5xl py-10 px-6 md:px-12">
          <p className="text-blue-900 font-medium mb-3">
            Get Quote Requests within 24 Hours and much more…
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
            Launching Soon…
          </h2>
          <p className="text-gray-700 mb-6">
            We’re building something special for architecture & construction professionals.
          </p>
          <button className="bg-red-700 hover:bg-red-800 text-white px-6 py-1.5 rounded-full font-medium shadow-sm">
            Waiting to get Activated
          </button>
        </div>
      </main>

      {/* 🔹 Footer Spacer (Optional visual balance) */}
      <footer className="bg-[#263340] text-gray-100 text-sm text-center py-3 mt-10">
        © 2025 DOSHI INC. — All Rights Reserved
      </footer>
    </div>
  );
}

export default App;