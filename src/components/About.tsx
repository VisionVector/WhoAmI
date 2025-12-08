export function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image/Avatar placeholder */}
          <div className="relative">
            <div className="w-64 h-64 md:w-80 md:h-80 mx-auto bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-1">
              <div className="w-full h-full bg-[#1a1a1a] rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <img src="/Passport.png" alt="Marko Fejzo" className="w-full h-full object-cover rounded-2xl" />
                  {/* <div className="text-6xl mb-2">👨‍💻</div>
                  <p className="text-[#a1a1aa] text-sm font-mono">Your Photo</p> */}
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-600/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-600/20 rounded-full blur-xl"></div>
          </div>

          {/* Content */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Building the Future with <span className="gradient-text">Code & AI</span>
            </h3>
            <p className="text-[#a1a1aa] mb-6 leading-relaxed">
              I&apos;m a passionate Backend and AI Engineer with expertise in designing 
              and implementing scalable, high-performance systems. My journey in tech 
              has led me to work on everything from microservices architectures to 
              cutting-edge machine learning models.
            </p>
            <p className="text-[#a1a1aa] mb-8 leading-relaxed">
              I specialize in building robust APIs, optimizing database performance, 
              deploying ML models at scale, and architecting cloud-native solutions. 
              I&apos;m always eager to tackle complex challenges and learn new technologies.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center p-4 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg">
                <div className="text-3xl font-bold text-blue-500">7+</div>
                <div className="text-sm text-[#a1a1aa]">Years Exp.</div>
              </div>
              <div className="text-center p-4 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg">
                <div className="text-3xl font-bold text-purple-500">60+</div>
                <div className="text-sm text-[#a1a1aa]">Projects</div>
              </div>
              <div className="text-center p-4 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg">
                <div className="text-3xl font-bold text-pink-500">20+</div>
                <div className="text-sm text-[#a1a1aa]">Clients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

