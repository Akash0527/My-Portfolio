import { Code2, Database, Globe, Server, Smartphone, Wrench, Brain, Sparkles, Zap, Cpu } from "lucide-react";
import { NeuralNetworkDoodle, DataDoodle, CloudDoodle } from "./Doodles";

const coreSkills = [
  { name: "React", level: 95, color: "#61dafb", icon: "⚛️" },
  { name: "TypeScript", level: 90, color: "#3178c6", icon: "📘" },
  { name: "Node.js", level: 93, color: "#68a063", icon: "🟢" },
  { name: "Python", level: 88, color: "#3776ab", icon: "🐍" },
  { name: "TensorFlow", level: 85, color: "#ff6f00", icon: "🧠" },
  { name: "Next.js", level: 90, color: "#ffffff", icon: "▲" },
];

const technologies = [
  { name: "AI/ML", icon: Brain, color: "emerald", items: ["TensorFlow", "PyTorch", "Scikit-learn", "OpenAI", "Hugging Face"] },
  { name: "Frontend", icon: Globe, color: "purple", items: ["React", "Vue", "Svelte", "Tailwind", "Three.js"] },
  { name: "Backend", icon: Server, color: "blue", items: ["Node.js", "FastAPI", "GraphQL", "WebSockets", "gRPC"] },
  { name: "Database", icon: Database, color: "pink", items: ["PostgreSQL", "MongoDB", "Redis", "Pinecone", "Supabase"] },
  { name: "DevOps", icon: Wrench, color: "cyan", items: ["Docker", "K8s", "AWS", "CI/CD", "Terraform"] },
  { name: "Mobile", icon: Smartphone, color: "yellow", items: ["React Native", "Expo", "Flutter", "PWA", "Capacitor"] },
];

const expertise = [
  { title: "Full Stack Development", percent: 95, color: "from-emerald-500 to-green-600" },
  { title: "AI & Machine Learning", percent: 88, color: "from-purple-500 to-pink-600" },
  { title: "Cloud Architecture", percent: 85, color: "from-blue-500 to-cyan-600" },
  { title: "Mobile Development", percent: 82, color: "from-yellow-500 to-orange-600" },
];

export function Skills() {
  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-black via-gray-950 to-black overflow-hidden">
      {/* Background doodles */}
      <div className="absolute top-10 right-10 w-48 h-48 opacity-10 animate-float">
        <NeuralNetworkDoodle />
      </div>
      <div className="absolute bottom-20 left-10 w-40 h-40 opacity-10 animate-float" style={{ animationDelay: '1s' }}>
        <DataDoodle />
      </div>
      <div className="absolute top-1/2 right-1/4 w-36 h-36 opacity-10 animate-float" style={{ animationDelay: '2s' }}>
        <CloudDoodle />
      </div>
      
      {/* Decorative grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      
      {/* Animated gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-gradient-to-r from-emerald-500/20 to-purple-500/20 border border-emerald-500/50 rounded-full text-emerald-400 text-sm animate-pulse">
              ⚡ Technical Arsenal
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-emerald-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            Skills & Technologies
          </h2>
          <p className="text-gray-400 text-lg">
            AI-powered full stack development with modern tools
          </p>
        </div>

        {/* Floating Skill Orbs - Creative Circle Layout */}
        <div className="mb-20">
          <h3 className="text-2xl text-center mb-12 text-white flex items-center justify-center gap-2">
            <Cpu className="w-6 h-6 text-emerald-400" />
            Core Technologies
            <Sparkles className="w-6 h-6 text-purple-400" />
          </h3>
          <div className="relative h-96 max-w-4xl mx-auto">
            {/* Central hub */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-purple-500 rounded-full blur-xl animate-pulse"></div>
                <div className="relative w-24 h-24 bg-gradient-to-br from-gray-900 to-black border-2 border-emerald-500 rounded-full flex items-center justify-center">
                  <Zap className="w-12 h-12 text-emerald-400 animate-pulse" />
                </div>
              </div>
            </div>

            {/* Orbiting skills */}
            {coreSkills.map((skill, idx) => {
              const angle = (idx / coreSkills.length) * 360;
              const radius = 180;
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius;
              
              return (
                <div
                  key={idx}
                  className="absolute top-1/2 left-1/2 group"
                  style={{
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                    animation: `orbit-${idx} 20s linear infinite`,
                  }}
                >
                  <div className="relative">
                    {/* Glow effect */}
                    <div 
                      className="absolute inset-0 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ backgroundColor: skill.color, transform: 'scale(1.5)' }}
                    ></div>
                    
                    {/* Skill orb */}
                    <div className="relative w-20 h-20 bg-gradient-to-br from-gray-900 to-gray-950 border-2 rounded-full flex flex-col items-center justify-center cursor-pointer hover:scale-110 transition-all duration-300 shadow-lg"
                      style={{ borderColor: skill.color }}
                    >
                      <span className="text-2xl mb-1">{skill.icon}</span>
                      <span className="text-xs text-gray-400 group-hover:text-white transition-colors">{skill.name}</span>
                    </div>
                    
                    {/* Progress ring */}
                    <svg className="absolute inset-0 -rotate-90 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity" viewBox="0 0 80 80">
                      <circle cx="40" cy="40" r="36" fill="none" stroke={skill.color} strokeWidth="2" opacity="0.2" />
                      <circle 
                        cx="40" 
                        cy="40" 
                        r="36" 
                        fill="none" 
                        stroke={skill.color} 
                        strokeWidth="2"
                        strokeDasharray={`${2 * Math.PI * 36 * skill.level / 100} ${2 * Math.PI * 36}`}
                        className="animate-draw-circle"
                      />
                    </svg>
                  </div>
                  
                  {/* Tooltip */}
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-1 text-sm whitespace-nowrap" style={{ color: skill.color }}>
                      {skill.level}% Proficiency
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Technology Tags Cloud - Animated Hexagon Grid */}
        <div className="mb-20">
          <h3 className="text-2xl text-center mb-12 text-white flex items-center justify-center gap-2">
            <Code2 className="w-6 h-6 text-purple-400" />
            Technology Stack
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((tech, idx) => {
              const colorMap: Record<string, any> = {
                emerald: { border: "border-emerald-500/50", text: "text-emerald-400", bg: "bg-emerald-500/10", gradient: "from-emerald-500/20 to-emerald-600/20" },
                purple: { border: "border-purple-500/50", text: "text-purple-400", bg: "bg-purple-500/10", gradient: "from-purple-500/20 to-purple-600/20" },
                blue: { border: "border-blue-500/50", text: "text-blue-400", bg: "bg-blue-500/10", gradient: "from-blue-500/20 to-blue-600/20" },
                pink: { border: "border-pink-500/50", text: "text-pink-400", bg: "bg-pink-500/10", gradient: "from-pink-500/20 to-pink-600/20" },
                cyan: { border: "border-cyan-500/50", text: "text-cyan-400", bg: "bg-cyan-500/10", gradient: "from-cyan-500/20 to-cyan-600/20" },
                yellow: { border: "border-yellow-500/50", text: "text-yellow-400", bg: "bg-yellow-500/10", gradient: "from-yellow-500/20 to-yellow-600/20" },
              };
              const colors = colorMap[tech.color];
              
              return (
                <div
                  key={idx}
                  className="group relative"
                  style={{ 
                    animation: `float 3s ease-in-out infinite`,
                    animationDelay: `${idx * 0.2}s`
                  }}
                >
                  <div className={`relative bg-gradient-to-br ${colors.gradient} backdrop-blur-sm border ${colors.border} rounded-2xl p-6 hover:scale-105 transition-all duration-500 overflow-hidden`}>
                    {/* Animated background */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient}`}></div>
                    </div>
                    
                    {/* Content */}
                    <div className="relative">
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-3 ${colors.bg} rounded-lg border ${colors.border} group-hover:rotate-12 transition-transform duration-500`}>
                          <tech.icon className={`h-6 w-6 ${colors.text}`} />
                        </div>
                        <h4 className={`text-xl ${colors.text}`}>{tech.name}</h4>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {tech.items.map((item, itemIdx) => (
                          <span
                            key={itemIdx}
                            className={`px-3 py-1 bg-gray-900/50 border ${colors.border} rounded-full text-sm ${colors.text} hover:${colors.bg} transition-all duration-300 cursor-default hover:scale-110`}
                            style={{
                              animation: `fadeInUp 0.5s ease-out forwards`,
                              animationDelay: `${itemIdx * 0.1}s`,
                              opacity: 0
                            }}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Expertise Levels - Animated Progress Bars */}
        <div className="mb-12">
          <h3 className="text-2xl text-center mb-12 text-white flex items-center justify-center gap-2">
            <Brain className="w-6 h-6 text-blue-400" />
            Expertise Overview
          </h3>
          <div className="max-w-4xl mx-auto space-y-8">
            {expertise.map((exp, idx) => (
              <div 
                key={idx}
                className="group"
                style={{
                  animation: `slideInLeft 0.8s ease-out forwards`,
                  animationDelay: `${idx * 0.2}s`,
                  opacity: 0
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-emerald-400 group-hover:to-purple-400 transition-all duration-300">
                    {exp.title}
                  </span>
                  <span className={`text-lg bg-gradient-to-r ${exp.color} bg-clip-text text-transparent font-semibold`}>
                    {exp.percent}%
                  </span>
                </div>
                
                <div className="relative h-4 bg-gray-900 rounded-full overflow-hidden border border-gray-800 shadow-inner">
                  {/* Animated background pattern */}
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_25%,rgba(255,255,255,0.05)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.05)_75%)] bg-[length:20px_20px] animate-slide"></div>
                  
                  {/* Progress fill */}
                  <div
                    className={`h-full bg-gradient-to-r ${exp.color} relative overflow-hidden group-hover:brightness-125 transition-all duration-500 shadow-lg`}
                    style={{
                      width: `${exp.percent}%`,
                      animation: `expandWidth 2s ease-out forwards`,
                      animationDelay: `${idx * 0.2 + 0.5}s`,
                    }}
                  >
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Decorative bottom section */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-gray-900/50 to-gray-950/50 border border-gray-800 rounded-full backdrop-blur-sm hover:scale-105 transition-transform duration-300">
            <Sparkles className="w-5 h-5 text-yellow-400 animate-spin-slow" />
            <span className="text-gray-400">Always learning and exploring new technologies</span>
            <Sparkles className="w-5 h-5 text-yellow-400 animate-spin-slow" />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes expandWidth {
          from { width: 0%; }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        
        @keyframes slide {
          0% { background-position: 0 0; }
          100% { background-position: 20px 20px; }
        }
        
        @keyframes draw-circle {
          from { stroke-dashoffset: 226; }
          to { stroke-dashoffset: 0; }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-shimmer {
          animation: shimmer 3s infinite;
        }
        
        .animate-slide {
          animation: slide 1s linear infinite;
        }
        
        .animate-draw-circle {
          animation: draw-circle 1s ease-out forwards;
        }
        
        .animate-spin-slow {
          animation: spin 10s linear infinite;
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        ${coreSkills.map((_, idx) => {
          const angle = (idx / coreSkills.length) * 360;
          return `
            @keyframes orbit-${idx} {
              from { transform: translate(-50%, -50%) rotate(0deg) translate(180px) rotate(0deg); }
              to { transform: translate(-50%, -50%) rotate(360deg) translate(180px) rotate(-360deg); }
            }
          `;
        }).join('\n')}
      `}</style>
    </section>
  );
}


