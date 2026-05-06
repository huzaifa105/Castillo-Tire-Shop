import { motion } from "motion/react";
import { PenTool as Tool, ShieldCheck, Truck, Clock, CheckCircle2, ChevronRight, TrendingDown, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";

const ServiceDetail = ({ title, desc, price, icon: Icon, features }: { title: string, desc: string, price?: string, icon: any, features: string[] }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="bg-white p-8 md:p-12 rounded-2xl border-2 border-brand-charcoal/5 shadow-sm group hover:border-brand-blue transition-colors"
  >
    <div className="flex flex-col md:flex-row gap-8">
      <div className="bg-brand-charcoal p-6 rounded-xl w-fit h-fit shrink-0 group-hover:bg-brand-blue transition-colors">
        <Icon className="text-brand-off-white" size={40} />
      </div>
      <div className="flex-grow">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h3 className="text-3xl font-display font-black uppercase italic text-brand-charcoal tracking-tight">{title}</h3>
          {price && <span className="bg-brand-cream text-brand-blue px-4 py-1.5 rounded-full font-bold text-sm border border-brand-blue/20 uppercase tracking-widest">{price}</span>}
        </div>
        <p className="text-zinc-600 text-lg leading-relaxed mb-8">{desc}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((f, i) => (
            <div key={i} className="flex items-center gap-3 text-sm font-medium text-brand-charcoal">
              <CheckCircle2 size={18} className="text-brand-blue shrink-0" />
              <span>{f}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </motion.div>
);

export default function Services() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-brand-charcoal py-24 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-8xl font-display font-black text-white uppercase italic tracking-tighter mb-8"
          >
            PRECISION <br />
            <span className="text-brand-blue underline decoration-white">SERVICES</span>
          </motion.h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto italic">
            Commerce's most trusted shop for all things tires. From performance rubber to budget-friendly used sets.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none grid grid-cols-12 gap-0">
           {[...Array(12)].map((_, i) => (
             <div key={i} className="border-r border-white h-full"></div>
           ))}
        </div>
      </section>

      {/* Main Services */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto space-y-12">
          <ServiceDetail 
            icon={Tool}
            title="Tire Installation"
            desc="Our flagship service. We don't just mount tires; we ensure they are perfectly seated, balanced, and ready for Texas roads. We handle everything from low-profile performance tires to heavy-duty truck rubber."
            price="From $25/tire"
            features={[
              "Precision Mounting",
              "Laser Wheel Balancing",
              "Standard Valve Stems",
              "Safety Inspection included",
              "Old Tire Disposal options",
              "TPMS Reset & Diagnostics"
            ]}
          />
          
          <ServiceDetail 
            icon={ShieldCheck}
            title="Flat Repair"
            desc="A nail doesn't have to mean a new tire. We provide secure, long-lasting repairs using the plug-and-patch method, which seals the puncture and supports the internal struttura of the tire."
            price="$15 - $25"
            features={[
              "TIA Approved Repair Method",
              "Full Interior Inspection",
              "Speed-rated Patching",
              "Leak testing",
              "Re-balancing included"
            ]}
          />

          <ServiceDetail 
            icon={Truck}
            title="New & Used Sales"
            desc="Browse our massive inventory. Whether you're looking for the latest Michelin performance tires or a high-quality used set to get through the season, we have the right fit for your vehicle and budget."
            features={[
               "All Major Brands in Stock",
               "Inspection Guaranteed Used",
               "Life-span Estimates",
               "Package Discounts",
               "All-Season, All-Terrain",
               "Fleet Discounts"
            ]}
          />

          <ServiceDetail 
            icon={TrendingDown}
            title="Rotation & Alignment"
            desc="Regular maintenance is the key to longevity. We recommend rotation every 5,000 miles to ensure even wear patterns across all four tires, significantly extending the life of your investment."
            price="Check for $49"
            features={[
               "4-Wheel Alignment Check",
               "Cross-Rotation Pattern",
               "Suspension Health Check",
               "Tread Depth Measurement",
               "Air Pressure Optimization"
            ]}
          />
        </div>
      </section>

      {/* Pricing Notice */}
      <section className="py-12 px-4 bg-brand-cream border-t-2 border-brand-charcoal/5">
         <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl border border-brand-charcoal/10 flex flex-col md:flex-row items-center gap-8">
            <div className="bg-brand-blue/10 p-4 rounded-full">
               <HelpCircle className="text-brand-blue" size={32} />
            </div>
            <div>
               <h4 className="font-display font-bold uppercase mb-2">Need a Custom Quote?</h4>
               <p className="text-zinc-600 text-sm">Pricing varies by wheel size, vehicle type, and tire compound. Contact us for a specific quote for your ride.</p>
            </div>
            <Link to="/contact" className="shrink-0 bg-brand-charcoal text-white px-8 py-3 rounded-lg font-display uppercase tracking-widest text-sm hover:bg-brand-blue transition-colors">
               Get Quote
            </Link>
         </div>
      </section>

      {/* Trust Quote */}
      <section className="py-24 px-4 bg-brand-blue text-white text-center">
         <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-display font-black uppercase italic mb-8">"BUILT BY TRUST, DRIVEN BY QUALITY."</h2>
            <div className="w-16 h-1 bg-white mx-auto mb-8"></div>
            <Link to="/booking" className="inline-flex items-center gap-3 font-display font-bold uppercase tracking-[.3em] text-xl hover:gap-6 transition-all">
               Book your visit <ChevronRight />
            </Link>
         </div>
      </section>
    </div>
  );
}
