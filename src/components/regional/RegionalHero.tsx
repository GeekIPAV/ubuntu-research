import { motion } from "framer-motion";

interface RegionalHeroProps {
  region: string;
  subtitle: string;
  stats: { value: string; label: string }[];
  accentColor: string;
}

export function RegionalHero({ region, subtitle, stats, accentColor }: RegionalHeroProps) {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-foreground text-background mb-12">
      {/* Gradient overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: `linear-gradient(135deg, ${accentColor} 0%, transparent 60%)`,
        }}
      />
      <div className="relative z-10 px-8 py-16 sm:px-12 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span
            className="inline-block text-xs font-bold uppercase tracking-[0.15em] mb-4 px-3 py-1 rounded-full"
            style={{ backgroundColor: accentColor, color: "#1a1a1a" }}
          >
            Ubuntu Global Network
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-3">
            Ubuntu in {region}
          </h1>
          <p className="text-lg text-background/70 max-w-xl">{subtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-wrap gap-10"
        >
          {stats.map((s, i) => (
            <div key={i}>
              <span className="font-display text-3xl sm:text-4xl font-bold" style={{ color: accentColor }}>
                {s.value}
              </span>
              <span className="block text-xs uppercase tracking-wider text-background/60 mt-1">
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
