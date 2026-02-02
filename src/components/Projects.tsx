import { ExternalLink, Github, Sparkles, Brain, Eye, MessageSquare, BarChart3, Zap, ArrowUpRight } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const projects = [
  {
    title: "AI Neural Network Platform",
    description: "Deep learning platform for training and deploying custom neural networks. Features include model visualization, hyperparameter tuning, and real-time performance monitoring with TensorFlow integration.",
    image: "https://images.unsplash.com/photo-1717501218729-a4e5ba000712?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGFydGlmaWNpYWwlMjBpbnRlbGxpZ2VuY2UlMjBuZXVyYWwlMjBuZXR3b3JrfGVufDF8fHx8MTc2OTk3MzI0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["TensorFlow", "Python", "FastAPI", "React", "WebGL"],
    icon: Brain,
    color: "emerald",
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "Intelligent Chatbot Assistant",
    description: "AI-powered conversational assistant with natural language processing, context awareness, and multi-language support. Integrates OpenAI GPT-4 with custom fine-tuning for domain-specific knowledge.",
    image: "https://images.unsplash.com/photo-1762330465857-07e4c81c0dfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGF0Ym90JTIwY29udmVyc2F0aW9uJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc3MDAyMDU1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["OpenAI", "Next.js", "Node.js", "LangChain", "Vector DB"],
    icon: MessageSquare,
    color: "purple",
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "Computer Vision Analytics",
    description: "Real-time computer vision system for object detection, facial recognition, and scene analysis. Built with PyTorch and deployed with edge computing capabilities for high-performance processing.",
    image: "https://images.unsplash.com/photo-1695902173528-0b15104c4554?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMHZpc2lvbiUyMG1hY2hpbmUlMjBsZWFybmluZ3xlbnwxfHx8fDE3NzAwNTc5ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["PyTorch", "OpenCV", "Python", "CUDA", "Docker"],
    icon: Eye,
    color: "blue",
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "Predictive Analytics Dashboard",
    description: "ML-powered analytics platform with predictive modeling, anomaly detection, and interactive data visualization. Features automated insights and customizable reporting for business intelligence.",
    image: "https://images.unsplash.com/photo-1759661966728-4a02e3c6ed91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkJTIwdmlzdWFsaXphdGlvbnxlbnwxfHx8fDE3NzAwMjA1MTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["Scikit-learn", "React", "D3.js", "PostgreSQL", "Pandas"],
    icon: BarChart3,
    color: "pink",
    github: "https://github.com",
    live: "https://example.com",
  },
];

const colorMap = {
  emerald: {
    primary: "#10b981",
    secondary: "#34d399",
    glow: "0 0 40px rgba(16, 185, 129, 0.4)",
  },
  purple: {
    primary: "#8b5cf6",
    secondary: "#a78bfa",
    glow: "0 0 40px rgba(139, 92, 246, 0.4)",
  },
  blue: {
    primary: "#3b82f6",
    secondary: "#60a5fa",
    glow: "0 0 40px rgba(59, 130, 246, 0.4)",
  },
  pink: {
    primary: "#ec4899",
    secondary: "#f472b6",
    glow: "0 0 40px rgba(236, 72, 153, 0.4)",
  },
};

export function Projects() {
  return (
    <section className="relative py-20 px-6 bg-black overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>
      
      {/* Animated lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10" style={{ zIndex: 0 }}>
        <line x1="0%" y1="20%" x2="100%" y2="20%" stroke="url(#gradient1)" strokeWidth="1" className="animate-dash" />
        <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="url(#gradient2)" strokeWidth="1" className="animate-dash" style={{ animationDelay: '1s' }} />
        <line x1="0%" y1="80%" x2="100%" y2="80%" stroke="url(#gradient3)" strokeWidth="1" className="animate-dash" style={{ animationDelay: '2s' }} />
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
            <stop offset="50%" stopColor="#10b981" stopOpacity="1" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="1" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="1" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-block mb-4 animate-float">
            <span className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/50 rounded-full text-purple-400 text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 animate-spin-slow" />
              AI-Powered Projects
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl mb-4 bg-gradient-to-r from-emerald-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            Featured Work
          </h2>
          <p className="text-gray-400 text-lg">
            Innovative AI and machine learning solutions
          </p>
        </div>

        {/* Projects - Creative Layout */}
        <div className="space-y-32">
          {/* Project 1 - Large Left Aligned with Floating Elements */}
          <div className="relative" style={{ animation: 'fadeInScale 1s ease-out forwards', opacity: 0 }}>
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              {/* Image with morphing frame */}
              <div className="lg:w-3/5 relative group">
                <div 
                  className="absolute -inset-4 rounded-[3rem] opacity-0 group-hover:opacity-100 transition-all duration-700 blur-xl"
                  style={{ 
                    background: `linear-gradient(135deg, ${colorMap.emerald.primary}, ${colorMap.emerald.secondary})`,
                  }}
                ></div>
                <div className="relative overflow-hidden rounded-[2rem] border-2 border-emerald-500/30 group-hover:border-emerald-500/60 transition-all duration-500">
                  {/* Animated corner brackets */}
                  <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-emerald-500 animate-expand-corner"></div>
                  <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-emerald-500 animate-expand-corner" style={{ animationDelay: '0.2s' }}></div>
                  <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-emerald-500 animate-expand-corner" style={{ animationDelay: '0.4s' }}></div>
                  <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-emerald-500 animate-expand-corner" style={{ animationDelay: '0.6s' }}></div>
                  
                  <ImageWithFallback 
                    src={projects[0].image}
                    alt={projects[0].title}
                    className="w-full h-80 lg:h-96 object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Holographic overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 via-transparent to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay animate-hologram"></div>
                </div>
                
                {/* Floating icon */}
                <div 
                  className="absolute -right-6 top-8 w-20 h-20 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg transform rotate-12 group-hover:rotate-0 group-hover:scale-110 transition-all duration-500 animate-float"
                  style={{ boxShadow: colorMap.emerald.glow }}
                >
                  <Brain className="w-10 h-10 text-white" />
                </div>
              </div>
              
              {/* Content */}
              <div className="lg:w-2/5 space-y-6">
                <div>
                  <div className="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400 text-sm mb-4 animate-pulse">
                    Featured
                  </div>
                  <h3 className="text-3xl lg:text-4xl mb-4 text-white group hover:text-transparent hover:bg-gradient-to-r hover:bg-clip-text hover:from-emerald-400 hover:to-green-400 transition-all cursor-default">
                    {projects[0].title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-6">
                    {projects[0].description}
                  </p>
                </div>
                
                {/* Tags with stagger animation */}
                <div className="flex flex-wrap gap-2">
                  {projects[0].tags.map((tag, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400 text-sm hover:bg-emerald-500/20 hover:scale-110 transition-all cursor-default"
                      style={{
                        animation: 'slideInBottom 0.5s ease-out forwards',
                        animationDelay: `${idx * 0.1}s`,
                        opacity: 0,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                {/* Action buttons */}
                <div className="flex gap-4">
                  <a 
                    href={projects[0].github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group/btn flex items-center gap-2 px-6 py-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl hover:bg-emerald-500/20 transition-all hover:scale-105"
                  >
                    <Github className="w-5 h-5 text-emerald-400 group-hover/btn:rotate-12 transition-transform" />
                    <span className="text-emerald-400">Code</span>
                  </a>
                  <a 
                    href={projects[0].live} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group/btn flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl hover:shadow-lg transition-all hover:scale-105"
                    style={{ boxShadow: `0 0 20px rgba(16, 185, 129, 0.3)` }}
                  >
                    <span className="text-white">Live Demo</span>
                    <ArrowUpRight className="w-5 h-5 text-white group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Project 2 - Right Aligned with Diagonal Layout */}
          <div className="relative" style={{ animation: 'fadeInScale 1s ease-out forwards 0.3s', opacity: 0 }}>
            <div className="flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-12">
              <div className="lg:w-3/5 relative group">
                <div 
                  className="absolute -inset-4 rounded-[3rem] opacity-0 group-hover:opacity-100 transition-all duration-700 blur-xl"
                  style={{ 
                    background: `linear-gradient(135deg, ${colorMap.purple.primary}, ${colorMap.purple.secondary})`,
                  }}
                ></div>
                <div className="relative overflow-hidden rounded-[2rem] border-2 border-purple-500/30 group-hover:border-purple-500/60 transition-all duration-500 transform group-hover:rotate-1">
                  <ImageWithFallback 
                    src={projects[1].image}
                    alt={projects[1].title}
                    className="w-full h-80 lg:h-96 object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Scan lines */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(139,92,246,0.05)_50%)] bg-[length:100%_4px] animate-scan-lines"></div>
                  </div>
                  
                  {/* Glitch effect overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 mix-blend-screen pointer-events-none">
                    <div className="absolute inset-0 bg-purple-500/10 animate-glitch-1"></div>
                    <div className="absolute inset-0 bg-purple-500/10 animate-glitch-2"></div>
                  </div>
                </div>
                
                <div 
                  className="absolute -left-6 bottom-8 w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg transform -rotate-12 group-hover:rotate-0 group-hover:scale-110 transition-all duration-500 animate-float"
                  style={{ boxShadow: colorMap.purple.glow, animationDelay: '1s' }}
                >
                  <MessageSquare className="w-10 h-10 text-white" />
                </div>
              </div>
              
              <div className="lg:w-2/5 space-y-6">
                <div>
                  <h3 className="text-3xl lg:text-4xl mb-4 text-white group hover:text-transparent hover:bg-gradient-to-r hover:bg-clip-text hover:from-purple-400 hover:to-pink-400 transition-all cursor-default">
                    {projects[1].title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-6">
                    {projects[1].description}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {projects[1].tags.map((tag, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1 bg-purple-500/10 border border-purple-500/30 rounded-full text-purple-400 text-sm hover:bg-purple-500/20 hover:scale-110 transition-all cursor-default"
                      style={{
                        animation: 'slideInBottom 0.5s ease-out forwards',
                        animationDelay: `${0.3 + idx * 0.1}s`,
                        opacity: 0,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <a 
                    href={projects[1].github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group/btn flex items-center gap-2 px-6 py-3 bg-purple-500/10 border border-purple-500/30 rounded-xl hover:bg-purple-500/20 transition-all hover:scale-105"
                  >
                    <Github className="w-5 h-5 text-purple-400 group-hover/btn:rotate-12 transition-transform" />
                    <span className="text-purple-400">Code</span>
                  </a>
                  <a 
                    href={projects[1].live} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group/btn flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl hover:shadow-lg transition-all hover:scale-105"
                    style={{ boxShadow: `0 0 20px rgba(139, 92, 246, 0.3)` }}
                  >
                    <span className="text-white">Live Demo</span>
                    <ArrowUpRight className="w-5 h-5 text-white group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Project 3 - Full Width Split Screen */}
          <div className="relative" style={{ animation: 'fadeInScale 1s ease-out forwards 0.6s', opacity: 0 }}>
            <div className="relative overflow-hidden rounded-[2rem] border-2 border-blue-500/30 hover:border-blue-500/60 transition-all group">
              <div 
                className="absolute -inset-4 rounded-[3rem] opacity-0 group-hover:opacity-100 transition-all duration-700 blur-2xl"
                style={{ 
                  background: `linear-gradient(135deg, ${colorMap.blue.primary}, ${colorMap.blue.secondary})`,
                }}
              ></div>
              
              <div className="relative flex flex-col lg:flex-row">
                {/* Image Half */}
                <div className="lg:w-1/2 relative overflow-hidden h-80 lg:h-[500px]">
                  <ImageWithFallback 
                    src={projects[2].image}
                    alt={projects[2].title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                  />
                  
                  {/* Animated mesh overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_48%,rgba(59,130,246,0.1)_48%,rgba(59,130,246,0.1)_52%,transparent_52%)] bg-[length:20px_100%] animate-slide-right"></div>
                    <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_48%,rgba(59,130,246,0.1)_48%,rgba(59,130,246,0.1)_52%,transparent_52%)] bg-[length:100%_20px] animate-slide-down"></div>
                  </div>
                  
                  <div 
                    className="absolute top-8 right-8 w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg animate-pulse-scale"
                    style={{ boxShadow: colorMap.blue.glow }}
                  >
                    <Eye className="w-8 h-8 text-white" />
                  </div>
                </div>
                
                {/* Content Half */}
                <div className="lg:w-1/2 p-8 lg:p-12 bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm flex flex-col justify-center">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-3xl lg:text-4xl mb-4 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-400 group-hover:to-cyan-400 transition-all">
                        {projects[2].title}
                      </h3>
                      <p className="text-gray-400 leading-relaxed">
                        {projects[2].description}
                      </p>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {projects[2].tags.map((tag, idx) => (
                        <span 
                          key={idx}
                          className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm hover:bg-blue-500/20 hover:scale-110 transition-all cursor-default"
                          style={{
                            animation: 'slideInBottom 0.5s ease-out forwards',
                            animationDelay: `${0.6 + idx * 0.1}s`,
                            opacity: 0,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex gap-4">
                      <a 
                        href={projects[2].github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="group/btn flex items-center gap-2 px-6 py-3 bg-blue-500/10 border border-blue-500/30 rounded-xl hover:bg-blue-500/20 transition-all hover:scale-105"
                      >
                        <Github className="w-5 h-5 text-blue-400 group-hover/btn:rotate-12 transition-transform" />
                        <span className="text-blue-400">Code</span>
                      </a>
                      <a 
                        href={projects[2].live} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="group/btn flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-xl hover:shadow-lg transition-all hover:scale-105"
                        style={{ boxShadow: `0 0 20px rgba(59, 130, 246, 0.3)` }}
                      >
                        <span className="text-white">Live Demo</span>
                        <ArrowUpRight className="w-5 h-5 text-white group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Project 4 - Overlapping Diagonal Design */}
          <div className="relative" style={{ animation: 'fadeInScale 1s ease-out forwards 0.9s', opacity: 0 }}>
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              <div className="lg:w-3/5 relative group">
                {/* Background shape */}
                <div 
                  className="absolute -inset-8 rounded-[3rem] opacity-30 group-hover:opacity-50 transition-all duration-700 blur-2xl transform -rotate-6 group-hover:rotate-6"
                  style={{ 
                    background: `linear-gradient(135deg, ${colorMap.pink.primary}, ${colorMap.pink.secondary})`,
                  }}
                ></div>
                
                <div className="relative overflow-hidden rounded-[2rem] border-2 border-pink-500/30 group-hover:border-pink-500/60 transition-all duration-500 transform group-hover:-rotate-1">
                  <ImageWithFallback 
                    src={projects[3].image}
                    alt={projects[3].title}
                    className="w-full h-80 lg:h-96 object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Animated data visualization overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute bottom-0 bg-gradient-to-t from-pink-500/40 to-transparent animate-pulse"
                        style={{
                          left: `${i * 12.5}%`,
                          width: '8%',
                          height: `${Math.random() * 60 + 20}%`,
                          animationDelay: `${i * 0.2}s`,
                          animationDuration: '2s',
                        }}
                      ></div>
                    ))}
                  </div>
                  
                  {/* Particles */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    {[...Array(20)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-1 bg-pink-400 rounded-full animate-float-up"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                          animationDelay: `${Math.random() * 3}s`,
                        }}
                      ></div>
                    ))}
                  </div>
                </div>
                
                <div 
                  className="absolute -right-6 top-8 w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-lg transform rotate-12 group-hover:rotate-0 group-hover:scale-110 transition-all duration-500 animate-float"
                  style={{ boxShadow: colorMap.pink.glow, animationDelay: '2s' }}
                >
                  <BarChart3 className="w-10 h-10 text-white" />
                </div>
              </div>
              
              <div className="lg:w-2/5 space-y-6">
                <div>
                  <h3 className="text-3xl lg:text-4xl mb-4 text-white group hover:text-transparent hover:bg-gradient-to-r hover:bg-clip-text hover:from-pink-400 hover:to-rose-400 transition-all cursor-default">
                    {projects[3].title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-6">
                    {projects[3].description}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {projects[3].tags.map((tag, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1 bg-pink-500/10 border border-pink-500/30 rounded-full text-pink-400 text-sm hover:bg-pink-500/20 hover:scale-110 transition-all cursor-default"
                      style={{
                        animation: 'slideInBottom 0.5s ease-out forwards',
                        animationDelay: `${0.9 + idx * 0.1}s`,
                        opacity: 0,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <a 
                    href={projects[3].github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group/btn flex items-center gap-2 px-6 py-3 bg-pink-500/10 border border-pink-500/30 rounded-xl hover:bg-pink-500/20 transition-all hover:scale-105"
                  >
                    <Github className="w-5 h-5 text-pink-400 group-hover/btn:rotate-12 transition-transform" />
                    <span className="text-pink-400">Code</span>
                  </a>
                  <a 
                    href={projects[3].live} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group/btn flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-600 rounded-xl hover:shadow-lg transition-all hover:scale-105"
                    style={{ boxShadow: `0 0 20px rgba(236, 72, 153, 0.3)` }}
                  >
                    <span className="text-white">Live Demo</span>
                    <ArrowUpRight className="w-5 h-5 text-white group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom CTA */}
        <div className="mt-32 text-center">
          <div className="inline-block space-y-6 animate-fade-in" style={{ animationDelay: '1.2s' }}>
            <p className="text-xl text-gray-400">Interested in collaborating on AI projects?</p>
            <Button 
              size="lg"
              className="bg-gradient-to-r from-emerald-500 via-purple-500 to-pink-500 hover:from-emerald-600 hover:via-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <MessageSquare className="mr-2 h-5 w-5 relative z-10 group-hover:rotate-12 transition-transform" />
              <span className="relative z-10">Let's Build Something Amazing</span>
              <Zap className="ml-2 h-5 w-5 relative z-10 group-hover:animate-pulse" />
            </Button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(30px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        
        @keyframes slideInBottom {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes expand-corner {
          0% {
            width: 0;
            height: 0;
          }
          100% {
            width: 4rem;
            height: 4rem;
          }
        }
        
        @keyframes hologram {
          0%, 100% { transform: translateX(-2px); }
          50% { transform: translateX(2px); }
        }
        
        @keyframes scan-lines {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        
        @keyframes glitch-1 {
          0%, 100% { transform: translateX(0); }
          33% { transform: translateX(-5px); }
          66% { transform: translateX(5px); }
        }
        
        @keyframes glitch-2 {
          0%, 100% { transform: translateY(0); }
          33% { transform: translateY(5px); }
          66% { transform: translateY(-5px); }
        }
        
        @keyframes slide-right {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes slide-down {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        
        @keyframes pulse-scale {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        
        @keyframes float-up {
          0% {
            opacity: 0;
            transform: translateY(0);
          }
          50% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translateY(-100px);
          }
        }
        
        @keyframes dash {
          0% { stroke-dashoffset: 1000; }
          100% { stroke-dashoffset: 0; }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-expand-corner {
          animation: expand-corner 0.8s ease-out forwards;
        }
        
        .animate-hologram {
          animation: hologram 2s ease-in-out infinite;
        }
        
        .animate-scan-lines {
          animation: scan-lines 3s linear infinite;
        }
        
        .animate-glitch-1 {
          animation: glitch-1 0.3s infinite;
        }
        
        .animate-glitch-2 {
          animation: glitch-2 0.4s infinite;
        }
        
        .animate-slide-right {
          animation: slide-right 2s linear infinite;
        }
        
        .animate-slide-down {
          animation: slide-down 2s linear infinite;
        }
        
        .animate-pulse-scale {
          animation: pulse-scale 2s ease-in-out infinite;
        }
        
        .animate-float-up {
          animation: float-up 3s ease-in-out infinite;
        }
        
        .animate-dash {
          stroke-dasharray: 1000;
          animation: dash 4s linear infinite;
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
          opacity: 0;
        }
        
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </section>
  );
}
