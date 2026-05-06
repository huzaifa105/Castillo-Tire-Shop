import React, { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, AlertCircle, Calendar, Clock, PenTool as Tool, User, Phone, Mail } from "lucide-react";
import { cn } from "@/src/lib/utils";

export default function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    date: "",
    time: ""
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setMessage(data.message);
        setFormData({ name: "", phone: "", email: "", service: "", date: "", time: "" });
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong.");
      }
    } catch (err) {
      setStatus("error");
      setMessage("Failed to connect to the server.");
    }
  };

  return (
    <div className="bg-brand-cream min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-display font-black text-brand-charcoal uppercase italic mb-6">RESERVE YOUR SERVICE</h1>
          <p className="text-zinc-600 text-lg max-w-2xl mx-auto italic">
            Speedy service is our specialty. Book your slot below and we'll have you back on the road in no time.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Info Side */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-brand-charcoal text-white p-8 rounded-xl retro-shadow">
               <h3 className="font-display font-bold uppercase tracking-widest text-brand-blue mb-6">Service Hours</h3>
               <ul className="space-y-4 text-sm font-medium">
                  <li className="flex justify-between border-b border-white/10 pb-2">
                     <span>Monday - Friday</span>
                     <span className="text-brand-blue">8:00 - 18:00</span>
                  </li>
                  <li className="flex justify-between border-b border-white/10 pb-2">
                     <span>Saturday</span>
                     <span className="text-brand-blue">8:00 - 15:00</span>
                  </li>
                  <li className="flex justify-between text-zinc-500">
                     <span>Sunday</span>
                     <span>CLOSED</span>
                  </li>
               </ul>
            </div>

            <div className="bg-brand-blue p-8 rounded-xl text-white retro-shadow shadow-brand-blue/30">
               <h3 className="font-display font-bold uppercase tracking-widest mb-4">Quick Note</h3>
               <p className="text-sm text-white/80 leading-relaxed italic">
                 For emergency roadside assistance or massive fleet orders, please call us directly for immediate routing.
               </p>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-2">
             <div className="bg-white p-8 md:p-12 border-2 border-brand-charcoal/10 rounded-2xl shadow-sm">
                {status === "success" ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }} 
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-12"
                  >
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 size={48} />
                    </div>
                    <h2 className="text-3xl font-display font-bold uppercase mb-4">Booking Confirmed!</h2>
                    <p className="text-zinc-600 mb-8">{message}</p>
                    <button 
                      onClick={() => setStatus("idle")}
                      className="bg-brand-charcoal text-white px-8 py-3 rounded-lg font-display uppercase tracking-widest text-sm"
                    >
                      New Booking
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-display font-bold uppercase tracking-widest text-brand-charcoal flex items-center gap-2">
                          <User size={14} className="text-brand-blue" /> Full Name
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="John Doe"
                          className="w-full bg-brand-cream border-2 border-transparent focus:border-brand-blue p-4 rounded-xl outline-none transition-all placeholder:text-zinc-400"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-display font-bold uppercase tracking-widest text-brand-charcoal flex items-center gap-2">
                          <Phone size={14} className="text-brand-blue" /> Phone Number
                        </label>
                        <input
                          required
                          type="tel"
                          placeholder="(903) 555-0123"
                          className="w-full bg-brand-cream border-2 border-transparent focus:border-brand-blue p-4 rounded-xl outline-none transition-all placeholder:text-zinc-400"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-display font-bold uppercase tracking-widest text-brand-charcoal flex items-center gap-2">
                        <Mail size={14} className="text-brand-blue" /> Email Address
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="john@example.com"
                        className="w-full bg-brand-cream border-2 border-transparent focus:border-brand-blue p-4 rounded-xl outline-none transition-all placeholder:text-zinc-400"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-display font-bold uppercase tracking-widest text-brand-charcoal flex items-center gap-2">
                        <Tool size={14} className="text-brand-blue" /> Service Required
                      </label>
                      <select
                        required
                        className="w-full bg-brand-cream border-2 border-transparent focus:border-brand-blue p-4 rounded-xl outline-none transition-all appearance-none cursor-pointer"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      >
                        <option value="">Select a service</option>
                        <option value="tire-installation">Full Tire Installation</option>
                        <option value="flat-repair">Flat Tire Repair</option>
                        <option value="balancing">Wheel Balancing</option>
                        <option value="alignment">Alignment Check</option>
                        <option value="rotation">Tire Rotation</option>
                        <option value="used-tires">Used Tire Consultation</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-display font-bold uppercase tracking-widest text-brand-charcoal flex items-center gap-2">
                          <Calendar size={14} className="text-brand-blue" /> Preferred Date
                        </label>
                        <input
                          required
                          type="date"
                          className="w-full bg-brand-cream border-2 border-transparent focus:border-brand-blue p-4 rounded-xl outline-none transition-all"
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-display font-bold uppercase tracking-widest text-brand-charcoal flex items-center gap-2">
                          <Clock size={14} className="text-brand-blue" /> Preferred Time
                        </label>
                        <input
                          required
                          type="time"
                          className="w-full bg-brand-cream border-2 border-transparent focus:border-brand-blue p-4 rounded-xl outline-none transition-all"
                          value={formData.time}
                          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        />
                      </div>
                    </div>

                    {status === "error" && (
                      <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-center gap-2 text-sm">
                        <AlertCircle size={18} /> {message}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className={cn(
                        "w-full bg-brand-blue text-white py-5 rounded-xl font-display font-bold uppercase tracking-[.2em] text-lg retro-shadow transition-all",
                        status === "loading" ? "opacity-70 cursor-not-allowed" : "hover:scale-[1.01] active:scale-[0.99] active:shadow-none"
                      )}
                    >
                      {status === "loading" ? "Confirming..." : "Confirm Appointment"}
                    </button>
                  </form>
                )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
