import { motion } from "framer-motion";
import { Activity, ShieldCheck, Clock } from "lucide-react";

export default function Features() {
  const features = [
    { icon: <Activity className="h-10 w-10 text-primary" />, title: "Advanced Diagnostics", desc: "Wide range of tests from accredited labs." },
    { icon: <ShieldCheck className="h-10 w-10 text-primary" />, title: "Secure Records", desc: "Encrypted medical history for your access only." },
    { icon: <Clock className="h-10 w-10 text-primary" />, title: "Fast Results", desc: "Reports delivered digitally within 24h." },
  ];

  return (
    <section className="py-2 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
      {features.map(f => (
        <motion.div whileHover={{ y: -5 }} className="bg-card p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-xl" key={f.title}>
          <div className="bg-primary/5 w-16 h-16 rounded-xl flex items-center justify-center mb-6">{f.icon}</div>
          <h3 className="text-xl font-bold mb-3">{f.title}</h3>
          <p className="text-muted-foreground">{f.desc}</p>
        </motion.div>
      ))}
    </section>
  );
}
