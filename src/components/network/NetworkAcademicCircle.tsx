import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const groups = [
  {
    num: 1,
    title: "Scientific Council",
    desc: "Responsible for the strictly scientific dimension of the Academic and Scientific Circle. It ensures that the methodologies, instruments, and products of the Ubuntu Leaders Academy are grounded in solid, rigorous, and up-to-date evidence, contributing to its academic credibility and recognition in the field of educational research and developmental psychology.",
  },
  {
    num: 2,
    title: "Social Responsibility of Higher Education",
    desc: "Focuses on the articulation between ULA and the social mission of higher education institutions. Promotes a social responsibility that finds in the pillar of Service the foundation for its action, asserting that higher education institutions are fundamental actors in the construction of more equitable, solidary, and participatory societies.",
  },
  {
    num: 3,
    title: "ULA Bridging Program",
    desc: "Working group dedicated to building academic and institutional bridges between regions of the globe, inspired by ULA. It departs from the conviction that servant leadership also develops through encounter with difference, in dialogue between cultures, and in the shared construction of possible futures.",
  },
  {
    num: 4,
    title: "Collaborative Online Ubuntu Learning",
    desc: "Joint conception and development of contents in the domains Ubuntu methodology, and socio-emotional and relational learning, through Collaborative Online International Learning (COIL), inscribing the Ubuntu methodology within the emerging paradigm of digital transnational collaboration between Higher Education Institutions.",
  },
];

export function NetworkAcademicCircle() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.35 }}
    >
      <div className="flex items-center gap-2 mb-6">
        <GraduationCap className="h-5 w-5 text-primary" />
        <h2 className="font-display text-2xl font-semibold text-foreground">Academic Circle</h2>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {groups.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.06 }}
            className="rounded-xl border border-border bg-card p-5"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                {g.num}
              </span>
              <h3 className="font-display text-sm font-semibold text-foreground">{g.title}</h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">{g.desc}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
