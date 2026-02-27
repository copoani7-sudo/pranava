
import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import VideoModal from './components/VideoModal';
import { PROJECTS, SHORTS_PROJECTS } from './constants';
import { Project, ProjectType } from './types';

const App: React.FC = () => {
  const [filter, setFilter] = useState<ProjectType>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const mainShowreelRef = useRef<HTMLVideoElement>(null);
  
  // Contact Form States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'Commercial',
    message: ''
  });

  const cinematicThumbnail = 'https://video.gumlet.io/69897df4742559dc5a6d4235/698994c3873071aec5af43a0/thumbnail-1-0.png?v=1770624253709';
  const showreelUrl = 'https://video.gumlet.io/69897df4742559dc5a6d4235/698994c3873071aec5af43a0/main.m3u8';

  const showreelProject: Project = {
    id: '698994c3873071aec5af43a0',
    title: 'Pranav 2026 Showreel',
    category: 'All',
    thumbnail: cinematicThumbnail,
    videoUrl: showreelUrl,
    description: 'A masterpiece compilation of visual storytelling, color grading, and dynamic editing techniques.'
  };

  // Setup Autoplay Videos
  useEffect(() => {
    const Hls = (window as any).Hls;
    
    const setupVideo = (video: HTMLVideoElement | null) => {
      if (!video) return;
      if (Hls && Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource(showreelUrl);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          video.play().catch(e => console.warn("Autoplay blocked:", e));
        });
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = showreelUrl;
      }
    };

    setupVideo(heroVideoRef.current);
    setupVideo(mainShowreelRef.current);
  }, []);

  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  const filterOptions: ProjectType[] = ['All', 'Commercial', 'Narrative', 'Social', 'Music Video'];

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', type: 'Commercial', message: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <header id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-cinematicBlack">
        <div className="absolute inset-0 bg-cinematicBlack/60 z-10"></div>
        
        {/* Background Video Layer */}
        <div className="absolute inset-0 z-0">
          <video
            ref={heroVideoRef}
            className="w-full h-full object-cover grayscale opacity-30 scale-105"
            muted
            loop
            playsInline
            poster={cinematicThumbnail}
          />
        </div>

        <div className="container mx-auto px-6 text-center z-20">
          <span className="text-gold font-bold tracking-[0.4em] uppercase text-xs md:text-sm mb-8 block opacity-0 animate-[fadeIn_1s_ease-out_forwards]">
            Pranav • Visual Storyteller
          </span>
          <h1 className="font-display text-5xl md:text-8xl lg:text-9xl font-black mb-10 leading-none text-white tracking-tighter opacity-0 animate-[fadeInUp_1s_ease-out_0.3s_forwards]">
            RAW FOOTAGE<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-softPink via-gold to-softPink bg-[length:200%_auto] animate-[shimmer_5s_linear_infinite]">REAL STORIES</span>
          </h1>
          <p className="max-w-xl mx-auto text-softPink/60 text-sm md:text-lg mb-12 font-medium tracking-wide uppercase opacity-0 animate-[fadeIn_1s_ease-out_0.6s_forwards]">
            Commercial • Narrative • Social Content
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center opacity-0 animate-[fadeIn_1s_ease-out_0.9s_forwards]">
            <button 
              onClick={() => scrollToSection('services')}
              className="group relative bg-gold text-white font-black py-5 px-12 overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 shadow-2xl shadow-gold/20"
            >
              <span className="relative z-10 uppercase tracking-widest text-xs">Explore Work</span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="border border-white/20 text-white font-black py-5 px-12 uppercase tracking-widest text-xs hover:border-gold hover:text-white transition-all duration-300"
            >
              Hire The Duo
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40 cursor-pointer" onClick={() => scrollToSection('services')}>
           <i className="fa-solid fa-chevron-down text-white text-xl"></i>
        </div>
      </header>

      {/* Showreel Section (Portfolio Target) */}
      <section id="services" className="py-24 bg-charcoal border-b border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <h3 className="text-gold uppercase font-bold tracking-widest text-xs mb-4">Master Cuts</h3>
              <h2 className="font-display text-4xl font-black uppercase leading-none text-white">2026 Showreel</h2>
            </div>
            <p className="text-softPink/40 max-w-md text-sm leading-relaxed uppercase tracking-wider">
              A curated collection of our best work across different genres. Demonstrating technical proficiency in pacing, color, and VFX.
            </p>
          </div>
          
          <div className="relative w-full aspect-video bg-cinematicBlack rounded-lg overflow-hidden border border-white/10 shadow-3xl">
             <iframe
                loading="lazy"
                title="Gumlet video player"
                src="https://play.gumlet.io/embed/69a190db57ba87e03fcd024f"
                className="absolute top-0 left-0 w-full h-full"
                style={{ border: 'none' }}
                referrerPolicy="origin"
                allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
             />
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section id="portfolio" className="py-24 bg-cinematicBlack">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {filteredProjects.slice(0, 2).map((project, idx) => (
              <div 
                key={project.id} 
                className="group cursor-pointer opacity-0 animate-[fadeIn_0.5s_ease-out_forwards]"
                style={{ animationDelay: `${idx * 0.1}s` }}
                onClick={() => setSelectedProject(project)}
              >
                {idx === 0 ? (
                   <div className="relative aspect-video bg-panelGray border border-white/5 overflow-hidden group-hover:border-gold/50 transition-colors duration-500 rounded-sm">
                      <iframe
                        loading="lazy"
                        title="Gumlet video player"
                        src="https://play.gumlet.io/embed/69a1b021825d3351d535b937"
                        className="absolute top-0 left-0 w-full h-full"
                        style={{ border: 'none' }}
                        referrerPolicy="origin"
                        allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                      />
                   </div>
                ) : idx === 1 ? (
                   <div className="relative aspect-video bg-panelGray border border-white/5 overflow-hidden group-hover:border-gold/50 transition-colors duration-500 rounded-sm">
                      <iframe
                        loading="lazy"
                        title="Gumlet video player"
                        src="https://play.gumlet.io/embed/69a1b7d498dac995175d847b"
                        className="absolute top-0 left-0 w-full h-full"
                        style={{ border: 'none' }}
                        referrerPolicy="origin"
                        allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                      />
                   </div>
                ) : (
                <div className="relative aspect-video bg-panelGray border border-white/5 overflow-hidden group-hover:border-gold/50 transition-colors duration-500 rounded-sm">
                  <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                  <div className="absolute inset-0 bg-cinematicBlack/60 group-hover:bg-cinematicBlack/20 transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="w-16 h-16 rounded-full border border-white/50 flex items-center justify-center text-white backdrop-blur-sm">
                      <i className="fa-solid fa-play text-lg ml-1"></i>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4">
                     <span className="bg-gold text-white text-[9px] font-black uppercase px-2 py-1 tracking-tighter">{project.category}</span>
                  </div>
                </div>
                )}
                <div className="mt-6">
                  <h3 className="text-xl font-display font-black text-white group-hover:text-gold transition-colors">{project.title}</h3>
                  <p className="text-softPink/40 text-xs mt-2 font-medium tracking-widest uppercase">{project.description.slice(0, 60)}...</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shorts Showcase Section */}
      <section id="shorts" className="py-24 bg-charcoal border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <h3 className="text-gold uppercase font-bold tracking-[0.4em] text-xs mb-4">Vertical Impact</h3>
            <h2 className="font-display text-4xl font-black uppercase text-white">The Shorts Gallery</h2>
            <p className="text-softPink/40 mt-4 max-w-lg text-sm uppercase tracking-widest">High-retention mobile-first content engineered for modern social platforms.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {SHORTS_PROJECTS.slice(0, 2).map((short, idx) => (
              idx === 0 ? (
                <div key={short.id} className="relative aspect-[9/16] bg-panelGray rounded-sm overflow-hidden border border-white/5 shadow-xl">
                  <iframe
                    loading="lazy"
                    title="Gumlet video player"
                    src="https://play.gumlet.io/embed/69a190db57ba87e03fcd024d"
                    className="absolute top-0 left-0 w-full h-full"
                    style={{ border: 'none' }}
                    referrerPolicy="origin"
                    allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                </div>
              ) : idx === 1 ? (
                <div key={short.id} className="relative aspect-[9/16] bg-panelGray rounded-sm overflow-hidden border border-white/5 shadow-xl">
                  <iframe
                    loading="lazy"
                    title="Gumlet video player"
                    src="https://play.gumlet.io/embed/69a1d1fae9610ba04e90dbf3"
                    className="absolute top-0 left-0 w-full h-full"
                    style={{ border: 'none' }}
                    referrerPolicy="origin"
                    allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                </div>
              ) : (
              <div 
                key={short.id}
                className="group relative aspect-[9/16] bg-panelGray rounded-sm overflow-hidden border border-white/5 cursor-pointer shadow-xl"
                onClick={() => setSelectedProject(short)}
              >
                <img 
                  src={short.thumbnail} 
                  alt={short.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cinematicBlack/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h4 className="text-white font-bold text-lg">{short.title}</h4>
                  <p className="text-gold text-[10px] font-black uppercase tracking-widest mt-1">{short.category}</p>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                    <i className="fa-solid fa-play text-white text-xs ml-0.5"></i>
                  </div>
                </div>
              </div>
              )
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-cinematicBlack border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="space-y-8">
              <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs">The Visionary</span>
              <h2 className="font-display text-5xl md:text-6xl font-black leading-none uppercase text-white">Crafting the<br />unforgettable.</h2>
              <p className="text-softPink/60 text-lg leading-relaxed max-w-2xl mx-auto">
                I am Pranav Srivastav, a senior cinematic editor based in a digital-first world. My work is defined by a meticulous attention to rhythm, color psychology, and sound layers.
              </p>
              <div className="grid grid-cols-2 gap-8 max-w-lg mx-auto">
                <div>
                  <h4 className="text-white font-bold text-2xl mb-1">5+</h4>
                  <p className="text-softPink/40 text-xs uppercase tracking-widest">Years Experience</p>
                </div>
                <div>
                  <h4 className="text-white font-bold text-2xl mb-1">200+</h4>
                  <p className="text-softPink/40 text-xs uppercase tracking-widest">Projects Delivered</p>
                </div>
              </div>
              <p className="text-softPink/40 italic text-sm border-l-2 border-gold/30 pl-4 inline-block text-left max-w-lg mx-auto">
                "Video editing is where the movie is actually made. The rest is just gathering material."
              </p>
              <div className="flex items-center justify-center gap-8 mt-8 opacity-40">
                <span className="font-display italic text-lg tracking-widest text-white">Pranav S.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-charcoal border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/5 blur-[120px] -z-10"></div>
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-6xl font-black uppercase mb-6 text-white">Let's Create<br />The Next Big Thing</h2>
            <p className="text-softPink/40 uppercase tracking-widest text-xs">Available for selective projects worldwide</p>
          </div>

          <form className="space-y-6" onSubmit={handleFormSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleFormChange}
                placeholder="Full Name" 
                className="w-full bg-cinematicBlack border border-white/10 p-5 focus:border-gold outline-none transition-all text-sm uppercase tracking-widest placeholder:text-softPink/20 text-white rounded-sm"
                required
              />
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleFormChange}
                placeholder="Email Address" 
                className="w-full bg-cinematicBlack border border-white/10 p-5 focus:border-gold outline-none transition-all text-sm uppercase tracking-widest placeholder:text-softPink/20 text-white rounded-sm"
                required
              />
            </div>
            <div className="relative">
              <select 
                name="type"
                value={formData.type}
                onChange={handleFormChange}
                className="w-full bg-cinematicBlack border border-white/10 p-5 focus:border-gold outline-none transition-all text-sm uppercase tracking-widest appearance-none text-softPink/40 rounded-sm"
              >
                <option value="Commercial">Project Type: Commercial</option>
                <option value="Music Video">Project Type: Music Video</option>
                <option value="Narrative">Project Type: Narrative / Film</option>
                <option value="Social">Project Type: Social Campaign</option>
              </select>
              <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gold">
                <i className="fa-solid fa-chevron-down text-xs"></i>
              </div>
            </div>
            <textarea 
              name="message"
              value={formData.message}
              onChange={handleFormChange}
              placeholder="Tell us about your vision..." 
              className="w-full bg-cinematicBlack border border-white/10 p-5 focus:border-gold outline-none transition-all text-sm uppercase tracking-widest min-h-[200px] placeholder:text-softPink/20 text-white rounded-sm"
              required
            ></textarea>
            
            <button 
              type="submit"
              disabled={isSubmitting || isSubmitted}
              className={`w-full font-black uppercase tracking-[0.3em] py-6 transition-all shadow-xl flex items-center justify-center ${
                isSubmitted 
                  ? 'bg-green-700 text-white cursor-default' 
                  : 'bg-gold text-white hover:bg-goldHover hover:text-cinematicBlack shadow-gold/10'
              } disabled:opacity-70 rounded-sm`}
            >
              {isSubmitting ? (
                <><i className="fa-solid fa-circle-notch fa-spin mr-3"></i> Transmitting...</>
              ) : isSubmitted ? (
                <><i className="fa-solid fa-check mr-3"></i> Message Received</>
              ) : (
                'Initiate Project'
              )}
            </button>
            {isSubmitted && (
              <p className="text-center text-green-500 text-xs uppercase tracking-widest animate-pulse mt-4">
                Thank you. We will respond within 24 hours.
              </p>
            )}
          </form>

          <div className="mt-20 pt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="flex gap-8 text-2xl">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-softPink/40 hover:text-gold transition-colors"><i className="fa-brands fa-instagram"></i></a>
              <a href="https://vimeo.com" target="_blank" rel="noopener noreferrer" className="text-softPink/40 hover:text-gold transition-colors"><i className="fa-brands fa-vimeo-v"></i></a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-softPink/40 hover:text-gold transition-colors"><i className="fa-brands fa-youtube"></i></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-softPink/40 hover:text-gold transition-colors"><i className="fa-brands fa-linkedin-in"></i></a>
            </div>
            <p className="text-softPink/20 text-[10px] uppercase tracking-[0.4em]">© 2026 Pranav. Engineered for the Cinematic Eye.</p>
          </div>
        </div>
      </section>

      <VideoModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </div>
  );
};

export default App;
