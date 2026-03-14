import { Link } from "react-router";
import { motion } from "motion/react";

export function NotFound() {
  return (
    <section className="min-h-screen bg-t1-charcoal flex items-center justify-center px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <span
          className="font-[Oswald] text-t1-text-primary/[0.06] block"
          style={{
            fontSize: "clamp(8rem, 20vw, 16rem)",
            fontWeight: 700,
            lineHeight: 0.85,
          }}
        >
          404
        </span>
        <h1
          className="font-[Oswald] text-t1-text-primary -mt-8 mb-4"
          style={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "0.08em" }}
        >
          PAGE NOT FOUND
        </h1>
        <p
          className="font-[Inter] text-[13px] text-t1-text-secondary mb-8"
          style={{ fontWeight: 300 }}
        >
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          to="/"
          className="inline-block font-[Inter] text-[10px] tracking-[0.3em] uppercase text-t1-charcoal bg-t1-text-primary px-8 py-3 hover:bg-t1-green-bright transition-colors duration-300"
          style={{ fontWeight: 500 }}
        >
          Back to Home
        </Link>
      </motion.div>
    </section>
  );
}
