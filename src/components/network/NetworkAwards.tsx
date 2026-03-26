import { motion } from "framer-motion";
import { Award, Star } from "lucide-react";

const awards = [
  { title: "European Commission", desc: "One of the 12 projects highlighted as a reference of best practices in youth work." },
  { title: "Virtual Educa Prize", desc: "Recognized by Virtual Educa for educational innovation with the José María Antón Award." },
  { title: "Erasmus+ Prize", desc: "Recognized as a good practice in the fields of Inclusion and Diversity." },
  { title: "OECD/EU Prize", desc: "Selected for the Better Entrepreneurship Policy Tool for its social entrepreneurship program." },
  { title: "Human Rights Education", desc: "Nominated for the Oscar Arnulfo Romero Award for Human Rights Education." },
];

const recognitions = [
  { title: "World Bank Group", desc: "Methodology used in the training programs of the Vice Presidency for Ethics and Internal Justice." },
  { title: "MARS 2030", desc: "Methodology chosen for the project reflecting on the future of humanity on Mars." },
  { title: "Knowledge Academy", desc: "Recognized by the Calouste Gulbenkian Foundation as Academias Gulbenkian de Conhecimento." },
  { title: "European Parliament", desc: "Ubuntu Leaders Academy — A Leadership Focused on Building Bridges — February 2019." },
];

export function NetworkAwards() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
    >
      <h2 className="font-display text-2xl font-semibold text-foreground mb-6">Awards & Recognitions</h2>

      <div className="grid sm:grid-cols-2 gap-8">
        {/* Awards */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Award className="h-4 w-4 text-primary" />
            <h3 className="font-display text-lg font-semibold text-foreground">Awards</h3>
          </div>
          <div className="space-y-3">
            {awards.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="rounded-lg border border-border bg-card p-4"
              >
                <h4 className="font-display text-xs font-semibold text-foreground mb-1">{a.title}</h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recognitions */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Star className="h-4 w-4 text-primary" />
            <h3 className="font-display text-lg font-semibold text-foreground">Recognitions</h3>
          </div>
          <div className="space-y-3">
            {recognitions.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="rounded-lg border border-border bg-card p-4"
              >
                <h4 className="font-display text-xs font-semibold text-foreground mb-1">{r.title}</h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">{r.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
