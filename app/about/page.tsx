export default function About() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500">
      
      <div className="bg-white shadow-2xl rounded-2xl p-10 max-w-xl text-center">
        
        <h1 className="text-4xl font-extrabold text-purple-700 mb-6 tracking-wide">
          Halaman About
        </h1>

        <p className="text-lg text-gray-700 mb-4">
          Website ini dibuat menggunakan <span className="font-semibold text-purple-600">Next.js</span>.
        </p>

        <p className="text-lg text-gray-700 mb-4">
          Dibuat untuk tugas mata kuliah 
          <span className="font-semibold text-pink-600"> Pemrograman Web II</span>.
        </p>

        <p className="text-lg text-gray-700 mb-6">
          Oleh: <span className="font-bold text-blue-600">Salma Adinda Aishella</span>
        </p>

        <a
          href="/"
          className="inline-block px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
        >
          Kembali ke Home
        </a>

      </div>

    </div>
  );
}