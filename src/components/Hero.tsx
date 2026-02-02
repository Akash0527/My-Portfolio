import { ArrowRight, Github, Linkedin, Mail, Sparkles, Brain, Zap } from "lucide-react";
import { Button } from "./ui/button";
import { AIBrainDoodle, CodeDoodle, RobotDoodle } from "./Doodles";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      {/* Hades-inspired animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-black to-emerald-900/30"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(139,92,246,0.15),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(16,185,129,0.15),transparent_50%)]"></div>

      {/* Floating particles effect */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-emerald-500 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-purple-500 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-blue-500 rounded-full animate-ping" style={{ animationDuration: '5s', animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-pink-500 rounded-full animate-ping" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}></div>
      </div>

      {/* Decorative doodles */}
      <div className="absolute top-20 left-10 w-32 h-32 opacity-30">
        <AIBrainDoodle />
      </div>
      <div className="absolute top-40 right-20 w-28 h-28 opacity-30">
        <CodeDoodle />
      </div>
      <div className="absolute bottom-32 right-10 w-36 h-36 opacity-30">
        <RobotDoodle />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Glowing badge */}
        <div className="mb-6 inline-block relative">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-purple-500 blur-xl opacity-50 animate-pulse"></div>
          <span className="relative px-6 py-3 bg-gradient-to-r from-emerald-500/20 to-purple-500/20 border border-emerald-500/50 rounded-full text-emerald-400 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            AI/ML Full Stack Developer
            <Zap className="w-4 h-4" />
          </span>
        </div>

        {/* Main heading with glow effect */}
        <div className="relative mb-6">
          <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-emerald-500/30 via-purple-500/30 to-blue-500/30"></div>
          <h1 className="relative text-5xl md:text-7xl bg-gradient-to-r from-emerald-400 via-purple-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
            Crafting Intelligence
            <br />
            <span className="text-4xl md:text-6xl">Into Code</span>
          </h1>
        </div>

        <p className="text-xl md:text-2xl text-gray-300 mb-6 max-w-3xl mx-auto">
          Hi, I'm <span className="text-transparent bg-gradient-to-r from-emerald-400 to-purple-400 bg-clip-text">Akash Goyal</span>
        </p>

        <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Building next-generation AI-powered applications with React, Node.js, Python, and cutting-edge
          machine learning frameworks. Transforming complex data into intelligent solutions.
        </p>

        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <Button
            size="lg"
            className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white shadow-lg shadow-emerald-500/50 hover:shadow-emerald-500/70 transition-all"
          >
            <Brain className="mr-2 h-5 w-5" />
            View AI Projects
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-purple-500/50 hover:bg-purple-500/10 hover:border-purple-400 text-white shadow-lg shadow-purple-500/20"
          >
            Download CV
          </Button>
        </div>

        {/* Social links with glow */}
        <div className="flex gap-6 justify-center">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-gray-900/50 backdrop-blur-sm hover:bg-emerald-500/20 border border-gray-700 hover:border-emerald-500 rounded-lg transition-all hover:shadow-lg hover:shadow-emerald-500/50"
          >
            <Github className="h-6 w-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/aakash0527"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-gray-900/50 backdrop-blur-sm hover:bg-blue-500/20 border border-gray-700 hover:border-blue-500 rounded-lg transition-all hover:shadow-lg hover:shadow-blue-500/50"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=akashgoel8265@gmail.com&su=Hiring%20Inquiry"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-gray-900/50 backdrop-blur-sm hover:bg-purple-500/20 border border-gray-700 hover:border-purple-500 rounded-lg transition-all hover:shadow-lg hover:shadow-purple-500/50"
          >
            <Mail className="h-6 w-6" />
          </a>
        </div>
      </div>

      {/* Animated scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-emerald-500/50 rounded-full flex justify-center p-2">
          <div className="w-1 h-3 bg-gradient-to-b from-emerald-500 to-purple-500 rounded-full animate-pulse"></div>
        </div>
      </div>

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 5s ease infinite;
        }
        .animate-spin-slow {
          animation: spin 20s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}