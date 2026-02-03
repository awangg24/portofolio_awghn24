const Footer = () => {
  return (
    <div
      id="kontak"
      className="mt-32 pt-8 pb-10 border-t border-white/10"
    >
      <h3 className="mb-8 text-sm uppercase tracking-widest text-white/60 text-center">
        Kontak
      </h3>

      <div className="flex justify-center gap-6">
        {/* Instagram */}
        <a
          href="https://www.instagram.com/kinz_dsgn24/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full border border-white/20 
                     flex items-center justify-center
                     transition hover:border-white hover:bg-white/5"
        >
          <i className="ri-instagram-fill ri-lg"></i>
        </a>

        {/* TikTok */}
        <a
          href="https://www.tiktok.com/@kinzdsgn"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full border border-white/20 
                     flex items-center justify-center
                     transition hover:border-white hover:bg-white/5"
        >
          <i className="ri-tiktok-fill ri-lg"></i>
        </a>
      </div>
    </div>
  )
}



export default Footer