import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, MessageSquare } from "lucide-react";
import { cn } from "@/src/lib/utils";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [resMessage, setResMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setResMessage(data.message);
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setResMessage(data.error);
      }
    } catch (err) {
      setStatus("error");
      setResMessage("Failed to send message.");
    }
  };

  return (
    <div className="bg-brand-off-white min-h-screen">
      {/* Header */}
      <section className="bg-brand-blue py-24 px-4 text-center">
         <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
         >
           <h1 className="text-5xl md:text-8xl font-display font-black text-white uppercase italic tracking-tighter mb-4">GET IN TOUCH</h1>
           <p className="text-white/70 font-display font-bold uppercase tracking-[.4em] text-lg">We're listening</p>
         </motion.div>
      </section>

      <section className="py-24 px-4 max-w-7xl mx-auto">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Info */}
            <div className="space-y-12">
               <div>
                  <h2 className="text-brand-blue font-display font-bold uppercase tracking-widest mb-6">Contact Info</h2>
                  <h3 className="text-4xl font-display font-black uppercase italic mb-8 text-brand-charcoal">STOP BY THE GARAGE</h3>
                  <p className="text-zinc-600 text-lg leading-relaxed mb-12 italic">
                     Whether you need a quick quote or have a complex fleet question, we're here to help. Drop us a line or swing by during business hours.
                  </p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white p-8 rounded-2xl border border-brand-charcoal/5 retro-shadow">
                     <div className="bg-brand-blue/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                        <Phone className="text-brand-blue" />
                     </div>
                     <h4 className="font-display font-bold uppercase text-brand-charcoal mb-2">Give us a ring</h4>
                     <p className="text-zinc-500 font-medium">(903) 555-0123</p>
                  </div>
                  <div className="bg-white p-8 rounded-2xl border border-brand-charcoal/5 retro-shadow">
                     <div className="bg-brand-blue/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                        <Mail className="text-brand-blue" />
                     </div>
                     <h4 className="font-display font-bold uppercase text-brand-charcoal mb-2">Send an email</h4>
                     <p className="text-zinc-500 font-medium">hello@castillotire.com</p>
                  </div>
                  <div className="bg-white p-8 rounded-2xl border border-brand-charcoal/5 retro-shadow md:col-span-2">
                     <div className="bg-brand-charcoal/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                        <MapPin className="text-brand-charcoal" />
                     </div>
                     <h4 className="font-display font-bold uppercase text-brand-charcoal mb-2">Visit the shop</h4>
                     <p className="text-zinc-500 font-medium">1234 Park St, Commerce, TX 75428</p>
                  </div>
               </div>

               <div className="bg-brand-charcoal p-8 rounded-2xl text-white flex justify-between items-center italic">
                  <div>
                    <h4 className="font-display font-bold uppercase tracking-widest text-brand-blue text-sm mb-1">Open Now</h4>
                    <p className="text-zinc-400 text-xs">Closes at 6:00 PM</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-display font-bold">MON - SAT</p>
                    <p className="text-brand-blue text-xs">8:00 AM - 6:00 PM</p>
                  </div>
               </div>
            </div>

            {/* Form */}
            <div className="bg-white p-8 md:p-12 rounded-2xl border-2 border-brand-charcoal/5 shadow-xl relative">
               <div className="absolute top-0 right-12 w-12 h-4 bg-brand-blue"></div>
               
               <div className="flex items-center gap-4 mb-10">
                  <MessageSquare className="text-brand-blue" size={32} />
                  <h3 className="text-3xl font-display font-black uppercase text-brand-charcoal tracking-tight">DIRECT MESSAGE</h3>
               </div>

               {status === "success" ? (
                 <div className="py-20 text-center">
                    <CheckCircle2 className="text-green-500 mx-auto mb-6" size={64} />
                    <h4 className="text-2xl font-display font-bold uppercase mb-4">Message Received!</h4>
                    <p className="text-zinc-500 mb-8 italic">{resMessage}</p>
                    <button 
                      onClick={() => setStatus("idle")}
                      className="bg-brand-blue text-white px-8 py-3 rounded-xl font-display uppercase tracking-widest text-sm"
                    >
                      Send Another
                    </button>
                 </div>
               ) : (
                 <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                       <label className="text-xs font-display font-bold uppercase tracking-widest text-brand-charcoal opacity-60">Your Name</label>
                       <input 
                         required
                         type="text" 
                         className="w-full bg-brand-cream border-2 border-transparent focus:border-brand-blue p-4 rounded-xl outline-none transition-all placeholder:text-zinc-400"
                         placeholder="Jane Smith"
                         value={formData.name}
                         onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-display font-bold uppercase tracking-widest text-brand-charcoal opacity-60">Email Address</label>
                       <input 
                         required
                         type="email" 
                         className="w-full bg-brand-cream border-2 border-transparent focus:border-brand-blue p-4 rounded-xl outline-none transition-all placeholder:text-zinc-400"
                         placeholder="jane@example.com"
                         value={formData.email}
                         onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-display font-bold uppercase tracking-widest text-brand-charcoal opacity-60">Message</label>
                       <textarea 
                         required
                         rows={5}
                         className="w-full bg-brand-cream border-2 border-transparent focus:border-brand-blue p-4 rounded-xl outline-none transition-all placeholder:text-zinc-400 resize-none"
                         placeholder="How can we help you today?"
                         value={formData.message}
                         onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                       />
                    </div>

                    {status === "error" && (
                      <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-center gap-2 text-sm">
                        <AlertCircle size={18} /> {resMessage}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className={cn(
                        "w-full bg-brand-charcoal text-white py-5 rounded-xl font-display font-bold uppercase tracking-[.3em] text-lg retro-shadow transition-all group flex items-center justify-center gap-3",
                        status === "loading" ? "opacity-70 cursor-not-allowed" : "hover:bg-brand-blue active:translate-y-1 active:shadow-none"
                      )}
                    >
                      {status === "loading" ? "Sending..." : "Send Message"}
                      <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                 </form>
               )}
            </div>
         </div>
      </section>

      {/* Map Placeholder */}
      <section className="bg-brand-cream py-12 px-4">
         <div className="max-w-7xl mx-auto">
            <div className="aspect-[21/9] bg-brand-charcoal/5 rounded-2xl border-4 border-dashed border-brand-charcoal/10 flex flex-col items-center justify-center text-brand-charcoal/20">
               <MapPin size={48} className="mb-4" />
               <span className="font-display font-bold uppercase italic tracking-widest">Map View: Commerce, Texas</span>
            </div>
         </div>
      </section>
    </div>
  );
}
