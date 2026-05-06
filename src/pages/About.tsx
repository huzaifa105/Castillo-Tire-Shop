import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Calendar, Users, MapPin, Award } from "lucide-react";

export default function About() {
  return (
    <div className="bg-brand-cream min-h-screen">
      {/* Hero */}
      <section className="bg-brand-charcoal py-32 px-4 relative">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
          >
            <h1 className="text-5xl md:text-8xl font-display font-black text-white uppercase italic tracking-tighter mb-4">EST. 2012</h1>
            <p className="text-brand-blue font-display font-bold uppercase tracking-[0.4em] text-xl">The Castillo Legacy</p>
          </motion.div>
        </div>
        {/* Retro lines */}
        <div className="absolute bottom-0 left-0 w-full h-4 bg-gradient-to-r from-brand-blue via-brand-charcoal to-brand-blue opacity-50"></div>
      </section>

      {/* Story */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
           <div className="relative">
              <div className="aspect-[4/5] bg-white border-2 border-brand-charcoal/10 rounded-2xl overflow-hidden retro-shadow flex items-center justify-center p-12">
                 <div className="text-center">
                    <div className="text-9xl mb-8">🏠</div>
                    <h2 className="text-4xl font-display font-black uppercase italic mb-4">COMMERCE<br /><span className="text-brand-blue">BORN & BRED</span></h2>
                    <p className="text-zinc-500 italic max-w-xs mx-auto">Providing quality service to our neighbors for over 12 years.</p>
                 </div>
              </div>
              <div className="absolute -top-6 -left-6 bg-brand-blue w-32 h-32 rounded-full border-8 border-brand-cream flex items-center justify-center text-white font-display font-bold italic rotate-12">
                 Since '12
              </div>
           </div>

           <div>
              <h2 className="text-brand-blue font-display font-bold uppercase tracking-widest mb-6">Our Journey</h2>
              <h3 className="text-4xl font-display font-bold text-brand-charcoal uppercase mb-8">FROM A ONE-BAY SHOP TO COMMERCE'S TIRE HUB</h3>
              <div className="space-y-6 text-zinc-600 leading-relaxed text-lg italic">
                 <p>
                    Castillo Tire Shop started with a simple vision: provide the hard-working people of Commerce, Texas with tires they can trust at prices they can afford. What began as a small family operation has grown into a cornerstone of the local automotive scene.
                 </p>
                 <p>
                    We built our reputation on honesty. In an industry where "upselling" is the norm, we chose the path of integrity. If your tires have another 5,000 miles in them, we'll tell you. If they're unsafe, we'll show you why.
                 </p>
                 <p>
                    Today, we combine that old-school roadside shop feel with modern diagnostic equipment and a certified team of tire experts who treat every vehicle like their own family's.
                 </p>
              </div>
              
              <div className="grid grid-cols-2 gap-8 mt-12">
                 <div className="flex flex-col">
                    <Calendar className="text-brand-blue mb-3" />
                    <span className="font-display font-bold uppercase text-brand-charcoal">Founded</span>
                    <span className="text-zinc-500 text-sm italic">July 12, 2012</span>
                 </div>
                 <div className="flex flex-col">
                    <Users className="text-brand-blue mb-3" />
                    <span className="font-display font-bold uppercase text-brand-charcoal">Community</span>
                    <span className="text-zinc-500 text-sm italic">10k+ Families Served</span>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-4 bg-brand-charcoal text-brand-off-white">
         <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
               <h2 className="text-brand-blue font-display font-bold uppercase tracking-widest mb-4">Our Core</h2>
               <h3 className="text-4xl font-display font-black uppercase italic">SHOP RULES</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               {[
                 { title: "Honesty Above All", desc: "We never recommend a service you don't need. Our reputation is more important than a quick sale.", icon: Award },
                 { title: "Quality Rubber", desc: "Every tire—new or used—undergoes a rigorous multi-point safety inspection before it leaves our shop.", icon: MapPin },
                 { title: "Local Pride", desc: "We are members of this community. We support local schools, events, and neighbors.", icon: Users }
               ].map((val, i) => (
                 <div key={i} className="text-center group">
                    <div className="w-20 h-20 bg-brand-blue/10 border-2 border-brand-blue rounded-full mx-auto flex items-center justify-center mb-8 group-hover:bg-brand-blue transition-colors">
                       <val.icon className="text-brand-blue group-hover:text-white transition-colors" size={32} />
                    </div>
                    <h4 className="text-xl font-display font-bold uppercase mb-4">{val.title}</h4>
                    <p className="text-zinc-400 leading-relaxed text-sm italic">{val.desc}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Team/Location CTA */}
      <section className="py-24 px-4">
         <div className="max-w-4xl mx-auto text-center border-t-2 border-brand-charcoal/5 pt-12">
            <h2 className="text-3xl font-display font-bold text-brand-charcoal uppercase mb-8 italic">READY TO JOIN THE CASTILLO FAMILY?</h2>
            <Link to="/contact" className="bg-brand-blue text-white px-10 py-4 rounded-xl font-display font-bold uppercase tracking-widest retro-shadow hover:scale-105 active:scale-95 transition-all inline-block">
               Visit Our Shop
            </Link>
         </div>
      </section>
    </div>
  );
}
