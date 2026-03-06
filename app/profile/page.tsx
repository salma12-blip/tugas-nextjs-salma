export default function Profile() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500">
      
      <div className="bg-white shadow-2xl rounded-2xl p-10 max-w-xl text-center">
        
        <h1 className="text-4xl font-extrabold text-purple-700 mb-6 tracking-wide">
          Profil Mahasiswa
        </h1>

        <p className="text-lg text-gray-700 mb-3">
          Nama: <span className="font-semibold text-pink-600">Salma Adinda Aishella</span>
        </p>

        <p className="text-lg text-gray-700 mb-3">
          NIM: <span className="font-semibold text-blue-600">(3.34.24.0.21)</span>
        </p>

        <p className="text-lg text-gray-700 mb-6">
          Minat: <span className="font-semibold text-purple-600">Web Development dan UI Design</span>
        </p>

        <div className="flex justify-center gap-4 flex-wrap">

          <a
            href="/"
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
          >
            Kembali ke Home
          </a>

          <a
            href="/about"
            className="px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition"
          >
            Halaman About
          </a>

        </div>

      </div>

    </div>
  );
}