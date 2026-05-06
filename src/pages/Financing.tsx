import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { CreditCard, Zap, ShieldCheck, CheckCircle2, ChevronRight, Calculator } from "lucide-react";

const PlanCard = ({ title, highlight, features, primary }: { title: string, highlight: string, features: string[], primary?: boolean }) => (
  <div className={cn(
    "p-8 md:p-12 rounded-2xl border-2 flex flex-col h-full retro-shadow transition-transform hover:scale-[1.02]",
    primary ? "bg-brand-blue border-brand-blue text-white shadow-brand-blue/30" : "bg-white border-brand-charcoal/5 text-brand-charcoal"
  )}>
     <h3 className="font-display font-bold uppercase tracking-widest mb-2 text-sm mb-4">{title}</h3>
     <div className="text-4xl font-display font-black uppercase italic mb-8 leading-tight">{highlight}</div>
     <ul className="space-y-4 mb-12 flex-grow">
        {features.map((f, i) => (
           <li key={i} className="flex items-center gap-3 text-sm font-medium italic">
              <CheckCircle2 size={18} className={primary ? "text-white/40" : "text-brand-blue"} />
              <span className={primary ? "text-white/80" : "text-zinc-600"}>{f}</span>
           </li>
        ))}
     </ul>
     <Link 
       to="/contact" 
       className={cn(
         "w-full py-4 rounded-xl font-display font-bold uppercase tracking-widest text-center transition-all",
         primary ? "bg-brand-charcoal text-white hover:bg-white hover:text-brand-charcoal" : "bg-brand-charcoal text-white hover:bg-brand-blue"
       )}
     >
        Apply Now
     </Link>
  </div>
);

import { cn } from "@/src/lib/utils";

export default function Financing() {
  return (
    <div className="bg-brand-cream min-h-screen">
      {/* Header */}
      <section className="bg-brand-blue py-24 px-4 text-center relative overflow-hidden">
         <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="relative z-10"
         >
           <h1 className="text-5xl md:text-8xl font-display font-black text-white uppercase italic tracking-tighter mb-4">DRIVE NOW</h1>
           <h2 className="text-brand-charcoal font-display font-bold uppercase tracking-[.4em] text-xl">Pay Later</h2>
         </motion.div>
         <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-[50px] border-white rounded-full"></div>
         </div>
      </section>

      {/* Info */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
            <div>
               <h2 className="text-brand-blue font-display font-bold uppercase tracking-widest mb-6">Flex Payments</h2>
               <h3 className="text-4xl font-display font-black uppercase italic mb-8 text-brand-charcoal">NO MORE UPFRONT ROADBLOCKS</h3>
               <p className="text-zinc-600 text-lg leading-relaxed mb-8 italic">
                  Safe tires are an essential, not a luxury. We believe everyone in Commerce deserves a safe ride home. That's why we offer flexible payment plans that fit your budget, not the other way around.
               </p>
               <div className="space-y-6">
                  {[
                    { title: "Instant Decisions", desc: "No long waiting periods. Get pre-approved in seconds at our shop.", icon: Zap },
                    { title: "No Credit Options", desc: "We focus on your stability, not just your credit score.", icon: CreditCard },
                    { title: "Secure Processing", desc: "Your data is encrypted and handled with the highest safety standards.", icon: ShieldCheck }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                       <div className="bg-brand-blue/10 w-12 h-12 rounded-lg flex items-center justify-center shrink-0">
                          <item.icon className="text-brand-blue" />
                       </div>
                       <div>
                          <h4 className="font-display font-bold uppercase text-sm mb-1">{item.title}</h4>
                          <p className="text-zinc-500 text-sm italic">{item.desc}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            <div className="bg-white p-12 rounded-3xl border-2 border-brand-charcoal/5 shadow-2xl relative">
               <Calculator className="text-brand-blue mb-6" size={48} />
               <h4 className="text-2xl font-display font-black uppercase italic mb-6">ESTIMATE YOUR<br />MONTHLY PAY</h4>
               <div className="space-y-8">
                  <div className="space-y-2">
                     <div className="flex justify-between text-xs font-display font-bold uppercase tracking-widest">
                        <span>Project Total</span>
                        <span className="text-brand-blue">$600</span>
                     </div>
                     <div className="h-2 bg-brand-cream rounded-full overflow-hidden">
                        <div className="h-full bg-brand-blue w-1/3"></div>
                     </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                     <div className="bg-brand-cream p-4 rounded-xl text-center border border-brand-charcoal/5">
                        <span className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">3 Months</span>
                        <span className="font-display font-bold text-brand-charcoal">$200/mo</span>
                     </div>
                     <div className="bg-brand-blue p-4 rounded-xl text-center shadow-lg transform scale-110">
                        <span className="block text-[10px] uppercase font-bold text-white/50 mb-1">6 Months</span>
                        <span className="font-display font-bold text-white">$100/mo</span>
                     </div>
                     <div className="bg-brand-cream p-4 rounded-xl text-center border border-brand-charcoal/5">
                        <span className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">12 Months</span>
                        <span className="font-display font-bold text-brand-charcoal">$50/mo</span>
                     </div>
                  </div>
                  <p className="text-[10px] text-zinc-400 italic text-center">*Estimated based on standard interest rates and approved credit.</p>
               </div>
            </div>
         </div>

         {/* Plans */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PlanCard 
               title="The Quick Fix"
               highlight="SNAP-FI"
               features={[
                 "No credit check required",
                 "100-day payment option",
                 "Instant pre-approval",
                 "Small down payment",
                 "Ideal for used tires"
               ]}
            />
            <PlanCard 
               primary
               title="Premium Choice"
               highlight="KAFENE"
               features={[
                 "Highest approval rates",
                 "Flexible weekly/monthly",
                 "Up to $5,000 limit",
                 "Shop now, pay later",
                 "Perfect for new sets"
               ]}
            />
            <PlanCard 
               title="Traditional"
               highlight="WELLS FARGO"
               features={[
                 "Requires established credit",
                 "0% APR for 12 months",
                 "Largest credit limits",
                 "Monthly billing",
                 "Great for fleets"
               ]}
            />
         </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 px-4 bg-brand-charcoal text-white text-center">
         <div className="max-w-2xl mx-auto">
            <h3 className="text-4xl font-display font-black uppercase italic mb-8">DON'T LET COST <span className="text-brand-blue">STOP COMFORT.</span></h3>
            <Link to="/contact" className="inline-flex items-center gap-2 font-display font-bold uppercase tracking-widest text-brand-blue hover:gap-4 transition-all">
               Speak with a specialist <ChevronRight />
            </Link>
         </div>
      </section>
    </div>
  );
}
