import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Star, ShieldCheck, PenTool as Tool, Truck, Clock } from "lucide-react";
import { cn } from "@/src/lib/utils";

const ServiceCard = ({ icon: Icon, title, desc, delay }: { icon: any, title: string, desc: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="bg-brand-off-white p-8 border-2 border-brand-charcoal/10 rounded-xl retro-shadow group hover:border-brand-blue transition-colors"
  >
    <div className="bg-brand-blue/10 p-4 rounded-lg w-fit mb-6 group-hover:bg-brand-blue transition-colors">
      <Icon className="text-brand-blue group-hover:text-white transition-colors" size={32} />
    </div>
    <h3 className="text-xl font-display font-bold uppercase mb-3 text-brand-charcoal">{title}</h3>
    <p className="text-zinc-600 text-sm leading-relaxed mb-6">{desc}</p>
    <Link to="/services" className="text-brand-blue text-xs font-bold uppercase flex items-center gap-1 hover:gap-2 transition-all">
      Learn More <ArrowRight size={14} />
    </Link>
  </motion.div>
);

const Testimonial = ({ name, text, stars }: { name: string, text: string, stars: number }) => (
  <div className="bg-white p-8 rounded-xl border border-brand-charcoal/5 shadow-sm italic relative">
    <div className="flex gap-1 mb-4">
      {[...Array(stars)].map((_, i) => (
        <Star key={i} size={16} className="fill-brand-blue text-brand-blue" />
      ))}
    </div>
    <p className="text-brand-charcoal text-lg mb-6 leading-relaxed">"{text}"</p>
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-brand-cream rounded-full border border-brand-charcoal/10 flex items-center justify-center font-bold text-brand-charcoal">
        {name[0]}
      </div>
      <span className="font-display font-bold uppercase text-sm tracking-widest">{name}</span>
    </div>
  </div>
);

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-blue/10 text-brand-blue text-xs font-bold uppercase tracking-widest border border-brand-blue/20 rounded-full mb-6">
              <ShieldCheck size={14} /> Certified Tire Specialists
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-[0.95] mb-8 text-brand-charcoal uppercase tracking-tighter italic">
              QUALITY TIRES <br />
              <span className="text-brand-blue">FOR THE ROAD</span> <br />
              AHEAD.
            </h1>
            <p className="text-lg md:text-xl text-zinc-600 mb-10 leading-relaxed max-w-lg">
              Castillo Tire Shop delivers premium new and used tires with that classic Commerce, Texas hospitality. Built on trust, driven by quality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/booking" className="bg-brand-blue text-white px-10 py-5 rounded-xl font-display uppercase tracking-widest text-lg md:text-xl retro-shadow hover:translate-y-[-4px] active:translate-y-[2px] transition-all text-center">
                Book Service
              </Link>
              <Link to="/services" className="bg-white border-2 border-brand-charcoal text-brand-charcoal hover:bg-brand-blue hover:text-white hover:border-brand-blue px-10 py-5 rounded-xl font-display uppercase tracking-widest text-lg md:text-xl transition-all text-center">
                View Tires
              </Link>
            </div>
            
            <div className="mt-12 flex items-center gap-8 grayscale opacity-50">
              <div className="flex flex-col italic">
                <span className="text-3xl font-display font-black">12+</span>
                <span className="text-[10px] uppercase font-bold tracking-widest">Years in TX</span>
              </div>
              <div className="flex flex-col italic">
                <span className="text-3xl font-display font-black">4.9</span>
                <span className="text-[10px] uppercase font-bold tracking-widest">Google Stars</span>
              </div>
              <div className="flex flex-col italic">
                <span className="text-3xl font-display font-black">50k+</span>
                <span className="text-[10px] uppercase font-bold tracking-widest">Tires Sold</span>
              </div>
            </div>
          </motion.div>

          {/* Visual Element: Retro Badge Stack */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="w-[450px] h-[550px] bg-brand-cream border-2 border-brand-charcoal/20 absolute -z-10 rounded-2xl rotate-3"></div>
            <div className="w-[450px] h-[550px] bg-white border-2 border-brand-charcoal/10 rounded-2xl p-8 relative overflow-hidden flex flex-col items-center justify-center">
               <div className="absolute top-0 left-0 w-full h-2 bg-brand-orange"></div>
               <div className="w-full h-full border-2 border-brand-charcoal/5 rounded-lg flex items-center justify-center flex-col text-center p-10">
                  <div className="w-32 h-32 bg-brand-blue rounded-full flex items-center justify-center text-white text-6xl font-black italic mb-8 border-8 border-white shadow-xl">C</div>
                  <h2 className="text-4xl font-display font-black uppercase italic mb-4">Castillo</h2>
                  <p className="text-brand-blue font-display font-bold uppercase tracking-[0.3em] mb-8">Used & New Tires</p>
                  <div className="w-full h-[2px] bg-brand-charcoal/10 mb-8"></div>
                  <div className="flex gap-4">
                     <span className="px-4 py-1 border-2 border-brand-charcoal font-display font-bold text-xs uppercase tracking-widest">Open Now</span>
                     <span className="px-4 py-1 bg-brand-charcoal text-white font-display font-bold text-xs uppercase tracking-widest">Est. 2012</span>
                  </div>
               </div>
               
               {/* Accent circles */}
               <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-blue/5 rounded-full"></div>
               <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-blue/5 rounded-full"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <div className="bg-brand-charcoal py-8 border-y-4 border-brand-blue">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-12 sm:gap-20 text-white px-4">
          <div className="flex items-center gap-3">
             <Tool className="text-brand-blue" />
             <span className="font-display font-bold uppercase tracking-wider text-sm italic">Master Mechanics</span>
          </div>
          <div className="flex items-center gap-3">
             <ShieldCheck className="text-brand-blue" />
             <span className="font-display font-bold uppercase tracking-wider text-sm italic">Certified Safety</span>
          </div>
          <div className="flex items-center gap-3">
             <Truck className="text-brand-blue" />
             <span className="font-display font-bold uppercase tracking-wider text-sm italic">Fast Installation</span>
          </div>
          <div className="flex items-center gap-3">
             <Clock className="text-brand-blue" />
             <span className="font-display font-bold uppercase tracking-wider text-sm italic">30-Min Service</span>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section className="py-24 px-4 bg-brand-cream relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-brand-blue font-display font-bold uppercase tracking-widest mb-4">Precision Services</h2>
            <h3 className="text-4xl md:text-5xl font-display font-black uppercase italic text-brand-charcoal">WHEELS IN MOTION</h3>
            <div className="w-24 h-1 bg-brand-blue mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard 
              delay={0.1}
              icon={Tool}
              title="Tire Installation"
              desc="Full suite installation for new or used tires. Precision mounting and high-tech balancing to ensure a smooth, safe ride."
            />
            <ServiceCard 
              delay={0.2}
              icon={ShieldCheck}
              title="Flat Repair"
              desc="Don't let a nail slow you down. Our plug-and-patch solutions meet all TIA safety standards to get you back on the road."
            />
            <ServiceCard 
              delay={0.3}
              icon={Truck}
              title="New/Used Sales"
              desc="Huge inventory of top brands. Budget-friendly used tires with life left or brand new sets for maximum performance."
            />
            <ServiceCard 
              delay={0.4}
              icon={Tool}
              title="Alignment Check"
              desc="Ensure your tires wear evenly and your vehicle tracks straight. Essential for maximizing the lifespan of your investment."
            />
            <ServiceCard 
              delay={0.5}
              icon={ShieldCheck}
              title="Wheel Balancing"
              desc="Using state-of-the-art diagnostic tools to eliminate vibrations. Essential step for every tire change at Castillo's."
            />
             <ServiceCard 
              delay={0.6}
              icon={Clock}
              title="Seasonal Storage"
              desc="Swap your summers for winters and store them with us. Temperature-controlled environment to preserve tire compounds."
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-4 bg-brand-charcoal text-brand-off-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
           <div className="relative">
              <div className="aspect-square bg-white border border-brand-charcoal/10 rounded-2xl flex items-center justify-center p-12 retro-shadow">
                 <div className="text-center">
                    <div className="text-8xl mb-4">🛠️</div>
                    <h3 className="text-4xl font-display font-black uppercase italic mb-4">LOCALLY<br /><span className="text-brand-blue">OWNED</span></h3>
                    <p className="text-zinc-600">Serving the Commerce community with pride and precision for over a decade.</p>
                 </div>
              </div>
              <div className="absolute -bottom-8 -right-8 bg-brand-blue p-8 rounded-xl shadow-2xl rotate-6 hidden md:block">
                 <span className="text-3xl font-display font-bold text-white italic">QUALITY GUARANTEE</span>
              </div>
           </div>

           <div>
              <h2 className="text-brand-blue font-display font-bold uppercase tracking-widest mb-6">The Castillo Difference</h2>
              <h3 className="text-4xl font-display font-bold uppercase mb-8 leading-tight">WHY DRIVERS IN COMMERCE TRUST OUR SHOP</h3>
              <ul className="space-y-6">
                {[
                  { title: "Honest Pricing", text: "No hidden fees, no unnecessary upsells. Just fair prices for quality work." },
                  { title: "Expert Staff", text: "Our technicians are TIA certified with decades of combined experience." },
                  { title: "Speedy Turnaround", text: "We understand your time is valuable. Most services completed in under 45 minutes." },
                  { title: "Free Inspections", text: "Not sure if you need new tires? We'll give you a straight answer, free of charge." }
                ].map((item, i) => (
                  <li key={i} className="flex gap-5">
                    <div className="w-8 h-8 bg-brand-blue rounded flex items-center justify-center font-bold text-sm text-white shrink-0">0{i+1}</div>
                    <div>
                      <h4 className="font-display font-bold uppercase mb-1">{item.title}</h4>
                      <p className="text-zinc-400 text-sm">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
           </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-brand-blue font-display font-bold uppercase tracking-widest mb-4">Driver Feed</h2>
            <h3 className="text-4xl font-display font-black uppercase italic text-brand-charcoal">TRUST VOICES</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Testimonial 
              stars={5}
              name="Marcus Johnson"
              text="Best tire shop in Hunt County. Honest advice, fair prices, and fast service. They saved me $400 on a set compared to big chains."
            />
            <Testimonial 
              stars={5}
              name="Elena Rodriguez"
              text="Quickest flat repair I've ever had. In and out in 15 minutes. The retro vibe makes waiting actually pleasant!"
            />
            <Testimonial 
              stars={5}
              name="Sarah Williams"
              text="I wouldn't go anywhere else. They explain everything clearly and don't push for things you don't need. Highly recommend!"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-brand-blue py-20 px-4 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-display font-black text-white uppercase italic mb-8 leading-none">READY FOR THE LONG HAUL?</h2>
          <p className="text-white/80 text-xl mb-12">Experience the best tire service in Commerce. Schedule your visit today.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <Link to="/booking" className="bg-brand-charcoal text-white px-10 py-5 rounded-xl font-display uppercase tracking-widest text-xl retro-shadow shadow-black/20 hover:scale-105 active:scale-95 transition-all">
                Schedule Appointment
             </Link>
             <Link to="/contact" className="bg-white text-brand-blue px-10 py-5 rounded-xl font-display uppercase tracking-widest text-xl hover:bg-brand-cream transition-all">
                Call Us Now
             </Link>
          </div>
        </div>
        {/* Background tire pattern element */}
        <div className="absolute top-0 right-0 w-64 h-64 border-t-[40px] border-r-[40px] border-white/5 rounded-tr-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 border-b-[40px] border-l-[40px] border-white/5 rounded-bl-[100px] pointer-events-none"></div>
      </section>
    </div>
  );
}
