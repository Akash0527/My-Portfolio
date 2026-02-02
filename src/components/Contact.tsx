import { Github, Linkedin, Mail, MapPin, Send, Twitter, Sparkles, Heart } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { RobotDoodle, CodeDoodle, AIBrainDoodle } from "./Doodles";

export function Contact() {
  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-black via-gray-950 to-black overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(16,185,129,0.08),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(139,92,246,0.08),transparent_50%)]"></div>
      
      {/* Floating doodles */}
      <div className="absolute top-20 left-10 w-32 h-32 opacity-20">
        <RobotDoodle />
      </div>
      <div className="absolute bottom-20 right-20 w-40 h-40 opacity-20">
        <CodeDoodle />
      </div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 opacity-15">
        <AIBrainDoodle />
      </div>
      
      {/* Animated particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></div>
        <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute bottom-1/4 left-1/2 w-1 h-1 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-gradient-to-r from-emerald-500/20 to-purple-500/20 border border-emerald-500/50 rounded-full text-emerald-400 text-sm">
              💬 Let's Connect
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-emerald-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-gray-400 text-lg">
            Ready to build something amazing with AI?
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="relative">
            <h3 className="text-2xl mb-6 text-white flex items-center gap-2">
              Contact Information
              <Sparkles className="w-5 h-5 text-emerald-400" />
            </h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              I'm always excited about new AI/ML projects and collaborations. 
              Whether you need a full-stack developer or want to discuss innovative ideas, let's connect!
            </p>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg group-hover:bg-emerald-500/20 transition-colors">
                  <Mail className="h-6 w-6 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-white mb-1">Email</h4>
                  <a href="mailto:alex@example.com" className="text-gray-400 hover:text-emerald-400 transition-colors">
                    alex.morgan@example.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg group-hover:bg-purple-500/20 transition-colors">
                  <MapPin className="h-6 w-6 text-purple-400" />
                </div>
                <div>
                  <h4 className="text-white mb-1">Location</h4>
                  <p className="text-gray-400">San Francisco, CA</p>
                  <p className="text-gray-500 text-sm">Available for remote work worldwide</p>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-white mb-4 flex items-center gap-2">
                Follow Me
                <Heart className="w-4 h-4 text-pink-400" />
              </h4>
              <div className="flex gap-4">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-900/50 backdrop-blur-sm hover:bg-emerald-500/20 border border-gray-700 hover:border-emerald-500 rounded-lg transition-all hover:shadow-lg hover:shadow-emerald-500/30"
                >
                  <Github className="h-6 w-6" />
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-900/50 backdrop-blur-sm hover:bg-blue-500/20 border border-gray-700 hover:border-blue-500 rounded-lg transition-all hover:shadow-lg hover:shadow-blue-500/30"
                >
                  <Linkedin className="h-6 w-6" />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-900/50 backdrop-blur-sm hover:bg-purple-500/20 border border-gray-700 hover:border-purple-500 rounded-lg transition-all hover:shadow-lg hover:shadow-purple-500/30"
                >
                  <Twitter className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="relative">
            <div className="bg-gradient-to-br from-gray-900/80 to-gray-950/80 backdrop-blur-sm border border-emerald-500/30 rounded-2xl p-8 shadow-xl shadow-emerald-500/10">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-purple-500/5 rounded-2xl"></div>
              
              <form className="space-y-6 relative">
                <div>
                  <label htmlFor="name" className="block text-white mb-2">
                    Name
                  </label>
                  <Input 
                    id="name"
                    placeholder="John Doe"
                    className="bg-gray-950/50 border-gray-700 focus:border-emerald-500 text-white placeholder:text-gray-600 backdrop-blur-sm"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-white mb-2">
                    Email
                  </label>
                  <Input 
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    className="bg-gray-950/50 border-gray-700 focus:border-emerald-500 text-white placeholder:text-gray-600 backdrop-blur-sm"
                  />
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-white mb-2">
                    Subject
                  </label>
                  <Input 
                    id="subject"
                    placeholder="AI Project Collaboration"
                    className="bg-gray-950/50 border-gray-700 focus:border-emerald-500 text-white placeholder:text-gray-600 backdrop-blur-sm"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-white mb-2">
                    Message
                  </label>
                  <Textarea 
                    id="message"
                    placeholder="Tell me about your AI/ML project ideas..."
                    rows={5}
                    className="bg-gray-950/50 border-gray-700 focus:border-emerald-500 text-white placeholder:text-gray-600 resize-none backdrop-blur-sm"
                  />
                </div>
                
                <Button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-emerald-600 to-purple-600 hover:from-emerald-700 hover:to-purple-700 text-white shadow-lg shadow-emerald-500/30"
                >
                  <Send className="mr-2 h-5 w-5" />
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 flex items-center gap-2">
              © 2026 Akash Goyal. Crafted with 
              <Heart className="w-4 h-4 text-pink-500 fill-pink-500 animate-pulse" />
              and <span className="text-emerald-400">AI</span>
            </p>
            <div className="flex gap-6 text-gray-500">
              <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-purple-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}