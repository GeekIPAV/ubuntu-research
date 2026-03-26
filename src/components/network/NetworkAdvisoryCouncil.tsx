import { motion } from "framer-motion";

const members = [
  { name: "Ako Eyo Oku", country: "Nigeria", desc: "Media Professional. Lifelong Learning enthusiast and Advocate for equality, diversity and inclusion." },
  { name: "Angel Serrano", country: "Spain", desc: "Educator. Former CEO at Fundación Tomillo, Padre Pio School and other Jesuits missions related." },
  { name: "Eduardo Seidenthal", country: "Brasil", desc: "EDUcator dedicated to develop people and teams to achieve interdependent results that matter." },
  { name: "Harry Mwailengo", country: "Brasil", desc: "EDUcator dedicated to develop people and teams to achieve interdependent results that matter." },
  { name: "Luisa Oliveira", country: "Portugal", desc: "Teacher. Former Principal of one of the Ubuntu Schools in Portugal developing ULA." },
  { name: "Miguel Jaramillo", country: "Colombia", desc: "Management Engineer, with interdisciplinaries and multicultural groups." },
  { name: "Moses Machipisa", country: "Zimbabwe", desc: "Educator by training, passionate about ULA and believes in the power of young people." },
  { name: "Radovan Seidenthal", country: "Brasil", desc: "EDUcator dedicated to develop people and teams to achieve interdependent results that matter." },
  { name: "Pedro Santos", country: "Portugal", desc: "Co-founder of Meeru, believes we can build a future where our shared humanity prevails." },
  { name: "Tânia Neves", country: "Portugal", desc: "IPAV deputy manager and ULA curator in connection with Academic & Scientific Circle." },
];

export function NetworkAdvisoryCouncil() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      <h2 className="font-display text-2xl font-semibold text-foreground mb-2">Advisory Council</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Composed by representatives of the whole network. Frequency of meeting: <strong>every month</strong>.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {members.map((m, i) => (
          <motion.div
            key={m.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.03 }}
            className="rounded-xl border border-border bg-card p-4 text-center"
          >
            <div className="w-10 h-10 rounded-full bg-muted mx-auto mb-2 flex items-center justify-center text-sm font-bold text-primary">
              {m.name.split(" ").map(n => n[0]).join("")}
            </div>
            <h4 className="font-display text-xs font-semibold text-foreground">{m.name}</h4>
            <p className="text-[10px] text-primary font-medium">{m.country}</p>
            <p className="text-[10px] text-muted-foreground mt-1.5 leading-relaxed">{m.desc}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
