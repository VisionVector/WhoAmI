export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-4xl mx-auto text-center">
        {/* Terminal-style intro */}
        <div className="inline-block mb-6 px-4 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg font-mono text-sm text-[#a1a1aa]">
          <span className="text-green-400">$</span> whoami
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
          Hi, I&apos;m{" "}
          <span className="gradient-text">Marko Fejzo</span>
        </h1>
        
        <h2 className="text-xl md:text-2xl lg:text-3xl text-[#a1a1aa] mb-8">
          Backend & AI Engineer
        </h2>
        
        <p className="text-lg md:text-xl text-[#a1a1aa] max-w-2xl mx-auto mb-12 leading-relaxed">
          I build scalable backend systems and intelligent AI solutions. 
          Passionate about distributed systems, machine learning, and turning 
          complex problems into elegant, efficient code.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a
            href="#projects"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-medium transition-all hover:scale-105 glow"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="border border-[#2a2a2a] hover:border-blue-600 text-white px-8 py-4 rounded-lg font-medium transition-all hover:bg-[#1a1a1a]"
          >
            Get In Touch
          </a>
        </div>

        {/* Tech Stack Preview */}
        <div className="flex flex-wrap justify-center gap-4">
          {["Python", "Go", "PostgreSQL", "Docker", "Kubernetes", "TensorFlow", "AWS"].map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full text-sm text-[#a1a1aa] hover:border-blue-600 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
          <svg className="w-6 h-6 text-[#a1a1aa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}

