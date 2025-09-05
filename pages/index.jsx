export default function Home() {
  return (
    <div
      className="flex justify-center items-center min-h-screen text-center"
      style={{
        backgroundImage:
          "url('https://static.vecteezy.com/system/resources/previews/055/004/516/non_2x/vasant-panchami-on-indian-god-saraswati-maa-religious-vector.jpg')",
        backgroundSize: "cover",        // ✅ fills screen
        backgroundPosition: "center",   // ✅ keeps image centered
        backgroundRepeat: "no-repeat",  // ✅ prevents tiling
        height: "100vh",                // ✅ full viewport height
        width: "100%",                  // ✅ full width
      }}
    >
      <div className="bg-white/80 shadow-lg rounded-xl p-10 max-w-2xl">
        <h1 className="text-4xl font-bold text-gray-800">🎓 School Management</h1>
        <p className="text-gray-700 mt-2 text-lg">
          Organize, track, and grow with our modern School Management System
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <a href="/addSchool">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold flex items-center gap-2">
              ➕ Add School
            </button>
          </a>
          <a href="/showSchools">
            <button className="bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-lg font-semibold flex items-center gap-2">
              📋 Show Schools
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}
