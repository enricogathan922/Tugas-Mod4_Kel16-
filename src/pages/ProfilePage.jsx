export default function ProfilePage() {
  const anggotaKelompok = [
    { nama: "ROY PUTRA RIONA NADHIIER", nim: "21120120140151" },
    { nama: "RIYARAKHMA FEBRIANA", nim: "21120123140168" },
    { nama: "ENRICO GATHAN AGUNG", nim: "21120123140127" },
    { nama: "JOSH FREDERICH IRAWADY", nim: "21120123140130" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-100 pb-20 md:pb-8">
      {/* Hero Section */}
      <section className="text-center py-16 px-4 md:px-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
          Tentang Kami
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Kami adalah{" "}
          <span className="font-semibold text-blue-700">
            Kelompok 16 Modul 4
          </span>{" "}
          Kami berkolaborasi untuk mengembangkan aplikasi web yang interaktif,
          efisien, dan modern.
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-8 mb-12">
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-lg border border-blue-100 p-8 md:p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-2">
            Kelompok 16
          </h2>
          <p className="text-gray-500 italic">
            “Kolaborasi adalah kunci dari setiap kode yang hebat.” 💻
          </p>
        </div>
      </section>

      {/* Daftar Anggota */}
      <section className="max-w-5xl mx-auto px-4 md:px-8">
        <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-10">
          Anggota Kelompok
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {anggotaKelompok.map((mhs, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 text-center border border-gray-100"
            >
              <div className="flex flex-col items-center justify-center space-y-2">
                <div className="text-blue-600 text-lg font-semibold">
                  {mhs.nama}
                </div>
                <div className="text-gray-500 text-sm">NIM: {mhs.nim}</div>
                <div className="w-12 h-1 bg-blue-200 rounded-full mt-2"></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-center text-gray-500 text-sm">
        <p>
          © 2025 Kelompok 16 — Praktikum PBB <br />
          Dibuat dengan{" "}
          <span className="text-blue-600 font-semibold">React</span> &{" "}
          <span className="text-indigo-600 font-semibold">Tailwind CSS</span>
        </p>
      </footer>
    </div>
  );
}
