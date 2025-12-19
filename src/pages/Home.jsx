import { Link } from "react-router-dom";
import profileImg from "../assets/profile.jpeg";

function Home() {
  return (
    <div className="bg-[#F9F2ED]">
      {/* Hero Section with Profile */}
      <section className="min-h-screen flex items-center py-20 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content */}
            <div className="space-y-6">
              <div className="inline-block">
                <span className="bg-[#C67C4E] text-white px-4 py-2 rounded-full text-sm font-medium">
                  Welcome to my portfolio
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-[#313131] leading-tight">
                Hi, I'm
                <span className="block text-[#C67C4E] mt-2">
                  Suci Sulistyowati
                </span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed">
                Full Stack Developer | UI/UX Enthusiast
              </p>

              <p className="text-lg text-gray-500 max-w-lg">
                Passionate about creating beautiful, functional, and
                user-friendly web applications with modern technologies.
              </p>

              {/* PERBAIKAN: Ganti <a> jadi <Link> */}
              <div className="flex gap-4 pt-4">
                <Link
                  to="/projects"
                  className="bg-[#C67C4E] text-white px-8 py-4 rounded-full font-semibold 
                           hover:bg-[#313131] transition-all transform hover:scale-105 shadow-lg"
                >
                  View My Work
                </Link>
                <Link
                  to="/contact"
                  className="bg-white text-[#313131] px-8 py-4 rounded-full font-semibold 
                           border-2 border-[#313131] hover:bg-[#313131] hover:text-white 
                           transition-all transform hover:scale-105 shadow-lg"
                >
                  Contact Me
                </Link>
              </div>

              {/* Social Media Links - Tetap pakai <a> karena external link */}
              <div className="flex gap-4 pt-6">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center 
                           hover:bg-[#C67C4E] hover:text-white transition-all shadow-md"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.91 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.59-2.805 5.61-5.475 5.91.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center 
                           hover:bg-[#C67C4E] hover:text-white transition-all shadow-md"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center 
                           hover:bg-[#C67C4E] hover:text-white transition-all shadow-md"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Right Side - Profile Image */}
            <div className="flex justify-center md:justify-end">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-[#C67C4E] to-[#EDD6C8] 
                              rounded-full blur-2xl opacity-30 animate-pulse"></div>
                <div className="relative w-80 h-80 md:w-96 md:h-96">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#C67C4E] to-[#EDD6C8] 
                                rounded-full transform rotate-6"></div>
                  <div className="absolute inset-2 bg-white rounded-full overflow-hidden shadow-2xl">
                    <img
                      src={profileImg}
                      alt="Suci Sulistyowati"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 
                              border-2 border-[#EDD6C8]">
                  <div className="text-3xl font-bold text-[#C67C4E]">5+</div>
                  <div className="text-sm text-gray-600">Projects Done</div>
                </div>
                <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4 
                              border-2 border-[#EDD6C8]">
                  <div className="text-3xl font-bold text-[#C67C4E]">100%</div>
                  <div className="text-sm text-gray-600">Client Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#313131] mb-4">
              About Me
            </h2>
            <div className="w-24 h-1 bg-[#C67C4E] mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="text-xl text-gray-600 leading-relaxed">
              Saya adalah seorang web developer yang passionate dalam
              menciptakan aplikasi web modern dan responsif. Dengan pengalaman
              dalam berbagai teknologi web terkini, saya siap membantu
              mewujudkan ide Anda menjadi kenyataan digital yang menakjubkan.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-[#F9F2ED] p-8 rounded-2xl hover:shadow-xl transition-all 
                          transform hover:-translate-y-2 border-2 border-[#EDD6C8]">
              <div className="w-16 h-16 bg-[#C67C4E] rounded-2xl flex items-center justify-center mb-6 
                            transform -rotate-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="font-bold text-2xl mb-3 text-[#313131]">Frontend</h3>
              <p className="text-gray-600 mb-4">Building beautiful user interfaces</p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700">React</span>
                <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700">Tailwind</span>
                <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700">JavaScript</span>
              </div>
            </div>

            <div className="bg-[#F9F2ED] p-8 rounded-2xl hover:shadow-xl transition-all 
                          transform hover:-translate-y-2 border-2 border-[#EDD6C8]">
              <div className="w-16 h-16 bg-[#313131] rounded-2xl flex items-center justify-center mb-6 
                            transform -rotate-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                </svg>
              </div>
              <h3 className="font-bold text-2xl mb-3 text-[#313131]">Backend</h3>
              <p className="text-gray-600 mb-4">Creating robust server solutions</p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700">Node.js</span>
                <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700">Express</span>
                <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700">API</span>
              </div>
            </div>

            <div className="bg-[#F9F2ED] p-8 rounded-2xl hover:shadow-xl transition-all 
                          transform hover:-translate-y-2 border-2 border-[#EDD6C8]">
              <div className="w-16 h-16 bg-[#C67C4E] rounded-2xl flex items-center justify-center mb-6 
                            transform -rotate-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                </svg>
              </div>
              <h3 className="font-bold text-2xl mb-3 text-[#313131]">Database</h3>
              <p className="text-gray-600 mb-4">Managing and structuring data</p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700">MongoDB</span>
                <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700">MySQL</span>
                <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-700">Firebase</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#313131] text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let's Work Together!
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Have a project in mind? Let's create something amazing together.
          </p>
          {/* PERBAIKAN: Ganti <a> jadi <Link> */}
          <Link
            to="/contact"
            className="inline-block bg-[#C67C4E] text-white px-10 py-4 rounded-full font-semibold 
                     hover:bg-[#F9F2ED] hover:text-[#313131] transition-all transform hover:scale-105 
                     shadow-xl text-lg"
          >
            Get In Touch
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;