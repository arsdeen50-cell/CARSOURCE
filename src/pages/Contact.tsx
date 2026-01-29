"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  Globe,
  Clock,
  ShieldAlert,
  Activity,
} from "lucide-react";

import { Layout } from "@/components/layout/Layout";
import { toast } from "@/hooks/use-toast";
import { submitContact } from "@/api/contactApi";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Required Fields",
        description: "Please fill in all empty fields.",
        variant: "destructive",
      });
      return;
    }

    try {
      setLoading(true);
      await submitContact(formData);
      setIsSubmitted(true);

      toast({
        title: "Success",
        description: "Your message has been sent.",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      toast({
        title: "Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <main className="min-h-screen bg-white transition-colors duration-500">
        {/* HEADER SECTION */}
        <header className="relative pt-32 pb-20 overflow-hidden min-h-[550px] flex items-center bg-[#000000]">
          <div className="absolute inset-0 z-0">
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at center,
                  rgba(255,255,255,0.95) 0%,
                  rgba(30,30,30,1) 45%,
                  rgba(0,0,0,1) 80%)`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />
          </div>

          <div className="container-luxury relative z-10 w-full">
            <div className="border-l-4 border-[#E33E33] pl-8 py-4">
              <span className="flex items-center gap-3 text-[#E33E33] mb-2">
                <Activity className="w-3 h-3 animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.5em]">
                  Contact Us // Online
                </span>
              </span>

              <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none text-white drop-shadow-[0_0_40px_rgba(255,255,255,0.4)]">
                Get In <br />
                <span className="text-zinc-900 [text-shadow:_-1px_-1px_0_#52525b,_1px_-1px_0_#52525b,_-1px_1px_0_#52525b,_1px_1px_0_#52525b]">
                  Touch
                </span>
              </h1>
            </div>
          </div>
        </header>

        {/* BODY SECTION */}
        <section className="container-luxury -mt-10 pb-24 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-zinc-200 border border-zinc-200 shadow-2xl overflow-hidden">
            
            {/* LEFT INFO PANEL */}
            <div className="lg:col-span-4 bg-white p-8 md:p-12 space-y-12">
              <div className="space-y-8">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 border-b border-zinc-100 pb-4">
                  Contact Details
                </h3>

                <div className="space-y-10">
                  <InfoRow icon={Phone} label="Phone Number" value="+91 98765 43210" />
                  <InfoRow icon={Mail} label="Email Address" value="HQ@CARSOURCE.IN" />
                  <InfoRow icon={MapPin} label="Our Location" value="Sector 18, Noida, UP" />
                </div>
              </div>

              <div className="pt-12 border-t border-zinc-100 space-y-4">
                <MetaRow icon={Clock} text="Open: 09:00 - 21:00" />
                <MetaRow icon={Globe} text="Serving All India" />
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="lg:col-span-8 bg-[#0a0a0a] p-8 md:p-12 relative overflow-hidden">
              <div 
                className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, backgroundSize: '30px 30px' }} 
              />

              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="relative z-10 space-y-12">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-6">
                    <div>
                      <h2 className="text-xs font-black uppercase tracking-[0.4em] text-[#E33E33]">
                        Message Details
                      </h2>
                      <p className="text-[9px] text-zinc-500 font-mono mt-1">STATUS: READY TO SEND</p>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                      <div className="w-2 h-2 rounded-full bg-zinc-800" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                    <FormInput
                      label="01_FULL_NAME"
                      name="name"
                      placeholder="YOUR NAME..."
                      value={formData.name}
                      onChange={handleChange}
                    />
                    <FormInput
                      label="02_EMAIL_ADDRESS"
                      name="email"
                      type="email"
                      placeholder="YOUR@EMAIL.COM"
                      value={formData.email}
                      onChange={handleChange}
                    />
                    <FormSelect
                      label="03_SELECT_TOPIC"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                    />
                    <FormInput
                      label="04_PHONE_NUMBER"
                      name="phone"
                      placeholder="+91 XXXX-XXXXXX"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <FormTextarea
                    label="05_YOUR_MESSAGE"
                    name="message"
                    placeholder="WRITE YOUR MESSAGE HERE..."
                    value={formData.message}
                    onChange={handleChange}
                  />

                  <div className="pt-6 flex flex-col md:flex-row items-center gap-8">
                    <button
                      disabled={loading}
                      type="submit"
                      className="group relative w-full md:w-80 bg-[#E33E33] text-white py-6 font-black uppercase tracking-[0.3em] text-[11px] overflow-hidden transition-all hover:bg-white hover:text-black shadow-[0_0_20px_rgba(227,62,51,0.3)]"
                    >
                      <div className="absolute inset-0 flex items-center justify-center translate-y-0 group-hover:-translate-y-full transition-transform duration-300">
                        <span className="flex items-center gap-3">
                          <Send className="w-4 h-4" />
                          {loading ? "SENDING..." : "Send Message"}
                        </span>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center translate-y-full group-hover:translate-y-0 transition-transform duration-300 font-mono italic">
                        Confirm Send?
                      </div>
                    </button>
                    
                    <div className="hidden md:block text-zinc-600">
                      <p className="text-[8px] font-mono uppercase leading-relaxed tracking-tighter">
                        We will reply soon. <br />
                        Your privacy is protected. <br />
                        Office: CarSource HQ
                      </p>
                    </div>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-20 bg-zinc-900/30 border border-zinc-800 rounded-lg"
                >
                  <div className="w-20 h-20 bg-[#E33E33]/10 flex items-center justify-center rounded-full mb-6 border border-[#E33E33]/30">
                    <Send className="w-8 h-8 text-[#E33E33] animate-pulse" />
                  </div>
                  <h3 className="text-3xl font-black uppercase tracking-tighter text-white mb-2">
                    Message Sent
                  </h3>
                  <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest max-w-xs mx-auto">
                    We received your message. We will contact you within 24 hours.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-10 text-[10px] font-black uppercase tracking-[0.3em] text-[#E33E33] hover:text-white transition-all underline underline-offset-8"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}

const InfoRow = ({ icon: Icon, label, value }: any) => (
  <div>
    <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest mb-2 flex items-center gap-2">
      <Icon className="w-3 h-3 text-[#E33E33]" />
      {label}
    </p>
    <p className="text-xl font-bold text-zinc-900 tracking-tight">{value}</p>
  </div>
);

const MetaRow = ({ icon: Icon, text }: any) => (
  <div className="flex gap-4 text-zinc-400 text-[10px] font-black uppercase tracking-widest">
    <Icon className="w-4 h-4 text-zinc-300" />
    {text}
  </div>
);

const FormInput = ({ label, ...props }: any) => (
  <div className="space-y-3 group">
    <label className="text-[10px] font-bold uppercase text-zinc-600 tracking-widest flex items-center gap-2">
      <span className="w-1 h-1 bg-[#E33E33]" /> {label}
    </label>
    <input
      {...props}
      className="w-full bg-transparent border-b border-zinc-800 py-3 text-white font-mono text-sm focus:border-[#E33E33] outline-none transition-all placeholder:text-zinc-800"
    />
  </div>
);

const FormTextarea = ({ label, ...props }: any) => (
  <div className="space-y-3">
    <label className="text-[10px] font-bold uppercase text-zinc-600 tracking-widest flex items-center gap-2">
      <span className="w-1 h-1 bg-[#E33E33]" /> {label}
    </label>
    <textarea
      {...props}
      rows={4}
      className="w-full bg-zinc-900/40 border border-zinc-800 p-4 text-white font-mono text-sm focus:border-[#E33E33] outline-none transition-all placeholder:text-zinc-800"
    />
  </div>
);

const FormSelect = ({ label, ...props }: any) => (
  <div className="space-y-3">
    <label className="text-[10px] font-bold uppercase text-zinc-600 tracking-widest flex items-center gap-2">
      <span className="w-1 h-1 bg-[#E33E33]" /> {label}
    </label>
    <select
      {...props}
      className="w-full bg-transparent border-b border-zinc-800 py-3 text-white font-mono text-sm outline-none focus:border-[#E33E33] appearance-none cursor-pointer"
    >
      <option value="" className="bg-zinc-950">SELECT SUBJECT</option>
      <option value="buying" className="bg-zinc-950">BUYING A CAR</option>
      <option value="selling" className="bg-zinc-950">SELLING A CAR</option>
      <option value="service" className="bg-zinc-950">REPAIR & SERVICE</option>
    </select>
  </div>
);