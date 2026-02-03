import { useState } from "react";
import { listProyek, listProyeksosmed } from "./data";

function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      {/* HERO */}
      <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grid-cols-1">
        <div className="animate__animated animate__fadeInUp animate__delay-1s">
          <h1 className="text-5xl/tight font-bold mb-6 relative">
            Hi, Saya Awang herjunie{" "}
            <span className="relative inline-block">
              {/* GLOW */}
              <span
                className="absolute inset-0 text-violet-600 blur-md opacity-80"
                aria-hidden="true"
              >
                nurdy
              </span>

              {/* TEXT */}
              <span className="relative bg-gradient-to-r from-violet-500 to-violet-700 bg-clip-text text-transparent">
                nurdy
              </span>
            </span>
          </h1>
          <p className="text-base/loose mb-6 opacity-50">
            Mengubah ide menjadi visual yang bermakna.
          </p>
          <div>
            <a
              href="#proyek"
              className="bg-violet-700 p-4 rounded-2xl hover:bg-violet-500 transition"
            >
              Lihat project <i className="ri-arrow-down-line ri-lg"></i>
            </a>
          </div>
        </div>
      </div>

      {/* PROJECT THUMBNAIL */}
      <div className="proyek mt-16 py-10" id="proyek">
        <div className="flex justify-center">
          <h1 className="relative text-4xl font-bold mb-6 text-center">
            Project Thumbnail
            <span
              className="absolute left-1/2 -bottom-3 -translate-x-1/2
              w-28 h-1 rounded-full
              bg-gradient-to-r from-violet-500 to-violet-700
              shadow-[0_0_12px_rgba(139,92,246,0.8)]"
            />
          </h1>
        </div>

        <div className="proyek-box mt-14 grid grid-cols-3 gap-4">
          {listProyek.map((proyek) => (
            <div
              key={proyek.id}
              className="group relative overflow-hidden rounded-lg cursor-pointer"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-once="true"
              data-aos-delay={proyek.dad}
              onClick={() => setSelectedProject(proyek)}
            >
              <img
                src={proyek.gambar}
                alt={proyek.nama}
                className="w-full transition-transform duration-300 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-end">
                <h3 className="text-white p-4 text-lg font-semibold">
                  {proyek.nama}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-white/10" />

      {/* PROJECT SOSMED */}
      <div className="proyek mt-20 py-10">
        <div className="flex justify-center">
          <h1 className="relative text-4xl font-bold mb-6 text-center">
            Project Sosmed
            <span
              className="absolute left-1/2 -bottom-3 -translate-x-1/2
              w-28 h-1 rounded-full
              bg-gradient-to-r from-violet-500 to-violet-700
              shadow-[0_0_12px_rgba(139,92,246,0.8)]"
            />
          </h1>
        </div>

        <div className="proyek-box mt-14 grid grid-cols-3 gap-4">
          {listProyeksosmed.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-lg cursor-pointer"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-once="true"
              data-aos-delay={item.dad}
              onClick={() => setSelectedProject(item)}
            >
              <img
                src={item.gambar}
                alt={item.nama}
                className="w-full transition-transform duration-300 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-end">
                <h3 className="text-white p-4 text-lg font-semibold">
                  {item.nama}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PREVIEW MODAL */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
          onClick={() => setSelectedProject(null)}
        >
          <button
            className="absolute top-6 right-6 text-white text-3xl font-bold"
            onClick={() => setSelectedProject(null)}
          >
            ×
          </button>

          <div
            className="max-w-[90%] max-h-[90%]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedProject.gambar}
              alt={selectedProject.nama}
              className="w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />

            <h2 className="text-white text-xl font-semibold text-center mt-4">
              {selectedProject.nama}
            </h2>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
