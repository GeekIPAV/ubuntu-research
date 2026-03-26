import { motion } from "framer-motion";
import { Quote } from "lucide-react";

interface Story {
  quote: string;
  author: string;
  role: string;
}

interface RegionalStoriesProps {
  title: string;
  stories: Story[];
  accentColor: string;
}

export function RegionalStories({ title, stories, accentColor }: RegionalStoriesProps) {
  return (
    <section className="mb-12">
      <h2 className="font-display text-2xl font-semibold text-foreground mb-6">{title}</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stories.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="rounded-xl border border-border bg-card p-6 relative"
          >
            <Quote className="h-5 w-5 mb-3 opacity-30" style={{ color: accentColor }} />
            <p className="text-sm text-foreground/80 leading-relaxed italic mb-4">"{s.quote}"</p>
            <div className="border-t border-border pt-3">
              <span className="text-sm font-semibold text-foreground">{s.author}</span>
              <span className="block text-xs text-muted-foreground">{s.role}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
