"use client";

import { motion } from 'framer-motion';
import { 
  Heart, Shield, Brain, Calendar, 
  MapPin, Phone, Mail, ChevronRight, 
  Coffee, Sparkles, Star
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex-shrink-0 flex items-center">
              <span className="font-heading font-bold text-2xl text-primary flex items-center gap-2">
                <Sparkles className="text-secondary" />
                Kiddytopia
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#about" className="text-gray-600 hover:text-primary font-medium transition">About Us</Link>
              <Link href="#activities" className="text-gray-600 hover:text-primary font-medium transition">Activities</Link>
              <Link href="#parties" className="text-gray-600 hover:text-primary font-medium transition">Parties</Link>
              <Link href="#cafe" className="text-gray-600 hover:text-primary font-medium transition">Play Café</Link>
              <Link href="#contact" className="bg-accent text-white px-6 py-2.5 rounded-full font-medium hover:bg-accent/90 transition shadow-lg shadow-accent/30">
                Book Visit
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center md:text-left"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-primary font-semibold text-sm mb-6">
              Welcome to Kiddytopia 🎈
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight mb-6">
              A World of <span className="text-primary">Fun</span>,<br/>
              <span className="text-secondary">Learning</span> &amp; <span className="text-accent">Adventure</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto md:mx-0">
              Where every child's playtime is a safe, engaging journey into imagination, creativity, and adventure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary/90 transition shadow-xl shadow-primary/30 flex items-center justify-center gap-2">
                Book a Visit <ChevronRight size={20} />
              </button>
              <button className="bg-white text-slate-700 border-2 border-gray-200 px-8 py-4 rounded-full font-bold text-lg hover:border-primary hover:text-primary transition flex items-center justify-center gap-2">
                <Phone size={20} /> Contact Us
              </button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="w-full aspect-square md:aspect-[4/3] bg-blue-100 rounded-[3rem] shadow-2xl overflow-hidden relative border-8 border-white">
              <Image 
                src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=2070&auto=format&fit=crop"
                alt="Happy Kenyan children playing in a vibrant activity center"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent"></div>
            </div>
            
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute top-2 right-2 sm:-top-6 sm:-right-6 bg-white p-2.5 sm:p-4 rounded-xl sm:rounded-2xl shadow-xl flex items-center gap-2 sm:gap-3"
            >
              <div className="bg-secondary/20 p-1.5 sm:p-2 rounded-full"><Star className="text-secondary w-4 h-4 sm:w-5 sm:h-5" /></div>
              <span className="font-bold text-xs sm:text-sm whitespace-nowrap">Rated 5 Stars</span>
            </motion.div>
		
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-2 left-2 sm:-bottom-6 sm:-left-6 bg-white p-2.5 sm:p-4 rounded-xl sm:rounded-2xl shadow-xl flex items-center gap-2 sm:gap-3"
            >
              <div className="bg-accent/20 p-1.5 sm:p-2 rounded-full"><Shield className="text-accent w-4 h-4 sm:w-5 sm:h-5" /></div>
              <span className="font-bold text-xs sm:text-sm whitespace-nowrap">100% Safe Space</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Quick Highlights */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: <Shield className="w-8 h-8 text-accent" />, title: "Safe & Secure", desc: "Premium hygiene & safety protocols" },
              { icon: <Brain className="w-8 h-8 text-primary" />, title: "Expert Designed", desc: "Thoughtfully designed play areas" },
              { icon: <Coffee className="w-8 h-8 text-secondary" />, title: "Play Café", desc: "Relaxing zone for parents" },
              { icon: <Calendar className="w-8 h-8 text-green-500" />, title: "Events & Parties", desc: "Unforgettable birthday packages" }
            ].map((item, i) => (
              <div key={i} className="bg-neutral-light p-6 rounded-3xl hover:shadow-lg transition border border-gray-100 flex flex-col items-center text-center">
                <div className="bg-white p-4 rounded-2xl shadow-sm mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section id="about" className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-xl border border-blue-100 flex flex-col md:flex-row items-center gap-12">
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-blue-100 flex-shrink-0 overflow-hidden relative border-8 border-primary/10">
               <Image 
                 src="https://images.unsplash.com/photo-1594824432258-20d0f507b94d?q=80&w=2070&auto=format&fit=crop"
                 alt="Yvonne Nyakeri, Founder of Kiddytopia"
                 fill
                 className="object-cover"
               />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-2">Meet the Founder</h2>
              <h3 className="text-2xl text-primary font-heading font-semibold mb-4">Yvonne Nyakeri</h3>
              <p className="text-lg text-gray-600 mb-4 font-medium">
                Hello, I'm Yvonne, the founder of Kiddytopia.
              </p>
              <p className="text-lg text-gray-600 mb-4">
                Kiddytopia was born from a passion for creating safe, engaging, and enriching spaces where children can play, learn, and thrive. I believe that play is an essential part of childhood development, helping children build confidence, creativity, social skills, and independence.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our goal is to provide families with a welcoming environment where children can explore freely while parents enjoy peace of mind knowing their little ones are in a safe and stimulating space. Every aspect of Kiddytopia has been thoughtfully designed to support fun, learning, and meaningful family experiences.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center gap-2 text-gray-700">
                  <Heart className="text-accent w-5 h-5" /> Child Development Advocate
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Sparkles className="text-primary w-5 h-5" /> Passionate About Play
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Activities */}
      <section id="activities" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Featured Activities</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Discover our carefully curated play zones designed to stimulate physical, cognitive, and social development.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Soft Play Zone", desc: "Safe climbing and exploration for gross motor skills.", color: "bg-blue-100", img: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?q=80&w=2070&auto=format&fit=crop" },
              { title: "Creative Corner", desc: "Arts and crafts to unleash imagination.", color: "bg-pink-100", img: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?q=80&w=2070&auto=format&fit=crop" },
              { title: "STEM Discovery", desc: "Hands-on learning and fun experiments.", color: "bg-yellow-100", img: "https://plus.unsplash.com/premium_photo-1681997232231-15f5c7885b54?q=80&w=2070&auto=format&fit=crop" },
              { title: "Sensory Play", desc: "Interactive tactile experiences for sensory development.", color: "bg-purple-100", img: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=2038&auto=format&fit=crop" },
              { title: "Toddler Area", desc: "Dedicated, extra-safe zone for the littlest ones.", color: "bg-green-100", img: "https://plus.unsplash.com/premium_photo-1683141209355-6b5d929783f9?q=80&w=2070&auto=format&fit=crop" },
              { title: "Role Play Village", desc: "Miniature real-world setups for social skills.", color: "bg-orange-100", img: "https://plus.unsplash.com/premium_photo-1663040316499-1383792cb002?q=80&w=2070&auto=format&fit=crop" }
            ].map((activity, i) => (
              <motion.div 
                whileHover={{ y: -5 }}
                key={i} 
                className="rounded-3xl overflow-hidden border border-gray-100 shadow-lg group"
              >
                <div className={`h-48 ${activity.color} relative`}>
                  <Image 
                    src={activity.img} 
                    alt={activity.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
                <div className="p-6 bg-white">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition">{activity.title}</h3>
                  <p className="text-gray-600">{activity.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Birthday Parties & Events (New Section) */}
      <section id="parties" className="py-24 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1">
                 <h2 className="text-4xl font-bold mb-4">Unforgettable Birthday Parties 🎉</h2>
                 <p className="text-gray-600 mb-8 text-lg">
                    Make their special day magical without the stress. We handle the entertainment, food, and cleanup so you can enjoy the moment.
                 </p>
                 <ul className="space-y-4 mb-8">
                    {[
                      "Dedicated party host and decorated room",
                      "Unlimited access to all play zones",
                      "Kid-friendly catering options",
                      "Digital invitations included"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                         <div className="bg-accent/20 p-1 rounded-full">
                            <Star size={16} className="text-accent" />
                         </div>
                         <span className="font-medium">{item}</span>
                      </li>
                    ))}
                 </ul>
                 <button className="bg-secondary text-slate-900 px-8 py-4 rounded-full font-bold hover:bg-secondary/90 transition shadow-lg flex items-center gap-2">
                    <Calendar size={20} /> View Party Packages
                 </button>
              </div>
              <div className="flex-1 w-full relative">
                 <div className="aspect-square md:aspect-[4/3] rounded-[3rem] overflow-hidden shadow-xl border-8 border-white relative">
                    <Image 
                      src="https://images.unsplash.com/photo-1530103862676-de88921e24ac?q=80&w=2070&auto=format&fit=crop"
                      alt="Children celebrating a birthday party"
                      fill
                      className="object-cover"
                    />
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Play Cafe (New Section) */}
      <section id="cafe" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col-reverse lg:flex-row items-center gap-12">
              <div className="flex-1 w-full relative">
                 <div className="aspect-square md:aspect-[4/3] rounded-[3rem] overflow-hidden shadow-xl border-8 border-white relative">
                    <Image 
                      src="https://plus.unsplash.com/premium_photo-1661771746210-975aa9752b07?q=80&w=2070&auto=format&fit=crop"
                      alt="Modern cafe space for parents"
                      fill
                      className="object-cover"
                    />
                 </div>
              </div>
              <div className="flex-1">
                 <h2 className="text-4xl font-bold mb-4">The Play Café ☕</h2>
                 <p className="text-gray-600 mb-8 text-lg">
                    Relax, catch up on work, or socialize with other parents while maintaining a clear view of your little ones at play.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                    <div className="bg-neutral-light p-6 rounded-2xl">
                       <Coffee className="w-8 h-8 text-secondary mb-3" />
                       <h4 className="font-bold mb-2">Artisan Coffee</h4>
                       <p className="text-sm text-gray-500">Locally sourced, expertly brewed for your morning or afternoon boost.</p>
                    </div>
                    <div className="bg-neutral-light p-6 rounded-2xl">
                       <Heart className="w-8 h-8 text-accent mb-3" />
                       <h4 className="font-bold mb-2">Healthy Snacks</h4>
                       <p className="text-sm text-gray-500">Nutritious, kid-approved meals and snacks for the whole family.</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Contact / Footer */}
      <footer id="contact" className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <span className="font-heading font-bold text-2xl text-white flex items-center gap-2 mb-6">
                <Sparkles className="text-secondary" />
                Kiddytopia
              </span>
              <p className="text-gray-400 mb-6">Where Learning, Play, and Adventure Come Together in a safe, thoughtfully designed environment.</p>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6">Contact Us</h4>
              <div className="space-y-4 text-gray-300">
                <p className="flex items-center gap-3"><Phone size={18} className="text-primary" /> 0796 773 041</p>
                <p className="flex items-center gap-3"><Mail size={18} className="text-primary" /> info@kiddytopia.co.ke</p>
                <p className="flex items-center gap-3 items-start"><MapPin size={18} className="text-primary flex-shrink-0 mt-1" /> Nairobi, Kenya</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-3 text-gray-300">
                <li><Link href="#about" className="hover:text-white transition">About Us</Link></li>
                <li><Link href="#activities" className="hover:text-white transition">Activities &amp; Play Areas</Link></li>
                <li><Link href="#parties" className="hover:text-white transition">Birthday Parties</Link></li>
                <li><Link href="#cafe" className="hover:text-white transition">Play Café</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6">Ready to visit?</h4>
              <button className="w-full bg-accent text-white px-6 py-3 rounded-xl font-bold hover:bg-accent/90 transition mb-4">
                Book Now
              </button>
              <button className="w-full bg-green-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-600 transition flex items-center justify-center gap-2">
                WhatsApp Us
              </button>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Kiddytopia. All rights reserved.</p>
          </div>
        </div>
      </footer>
      
      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/254796773041" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-transform hover:scale-110 z-50 flex items-center justify-center"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
}
