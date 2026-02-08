import { Button } from "../common/Button";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Hero() {
  return (
    <section className="relative pt-24 pb-32 text-center overflow-hidden">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-5xl md:text-6xl font-bold mb-6"
      >
        Healthcare that{" "}
        <span className="text-primary">Revolves Around You</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
      >
        Book lab tests, consult with top specialists, and manage your health
        records in one secure platform.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="flex justify-center gap-4"
      >
        <Link href="/tests">
          <Button>Book a Test</Button>
        </Link>

        <Link href="/auth?mode=login">
          <Button variant="outline">Patient Login</Button>
        </Link>
      </motion.div>
    </section>
  );
}
