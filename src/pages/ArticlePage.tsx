import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { articles } from "@/data/articles";
import { ArrowLeft, ArrowRight, BookOpen, Target, FlaskConical, AlertTriangle, Lightbulb } from "lucide-react";
import { useI18n } from "@/hooks/use-i18n";
import { tx } from "@/lib/i18n-helpers";

const ArticlePage = () => {
  const { t, lang } = useI18n();
  const { id } = useParams();
  const articleIndex = articles.findIndex((a) => a.id === Number(id));
  const article = articleIndex >= 0 ? articles[articleIndex] : null;

  const resultTypeBadge: Record<string, { label: string; className: string }> = {
    positive: { label: t("result.positive"), className: "bg-accent/20 text-accent-foreground" },
    exploratory: { label: t("result.exploratory"), className: "bg-primary/10 text-primary" },
    reflective: { label: t("result.reflective"), className: "bg-muted text-muted-foreground" },
  };

  if (!article) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="font-display text-2xl text-foreground mb-4">{t("nav.notFound")}</p>
          <Link to="/" className="text-primary hover:underline text-sm">
            ← {t("nav.back")}
          </Link>
        </div>
      </div>
    );
  }

  const badge = resultTypeBadge[article.resultType];
  const prevArticle = articleIndex > 0 ? articles[articleIndex - 1] : null;
  const nextArticle = articleIndex < articles.length - 1 ? articles[articleIndex + 1] : null;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-[800px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            {t("nav.back")}
          </Link>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-10"
        >
          {/* Header */}
          <header>
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <span className="text-label">n.º {article.issue} · {article.year}</span>
              <span className={`text-[10px] uppercase tracking-[0.1em] font-bold px-2 py-0.5 rounded-md ${badge.className}`}>
                {badge.label}
              </span>
              <span className="metric-tag">{article.language === "en" ? "English" : "Português"}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-foreground leading-tight tracking-tight">
              {tx(article.title, lang)}
            </h1>
            <p className="text-lg text-muted-foreground mt-3 leading-relaxed">{tx(article.subtitle, lang)}</p>
            <p className="text-base text-foreground mt-4 font-medium">{article.authors.join(", ")}</p>
            {article.affiliations.length > 0 && (
              <p className="text-sm text-muted-foreground mt-1 italic">{article.affiliations.join(" · ")}</p>
            )}
          </header>

          {/* Abstract */}
          <section className="surface-elevated border border-border rounded-[12px] p-6 sm:p-8">
            <h2 className="text-label mb-4">{t("detail.abstract")}</h2>
            <p className="text-foreground leading-relaxed">{tx(article.abstract, lang)}</p>
          </section>

          {/* Objectives */}
          {article.objectives.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-4 h-4 text-primary" />
                <h2 className="text-label">{t("detail.objectives")}</h2>
              </div>
              <ul className="space-y-2">
                {article.objectives.map((obj, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
                    className="flex gap-3 items-start"
                  >
                    <span className="text-primary mt-1 shrink-0 font-bold">→</span>
                    <p className="text-foreground leading-relaxed">{tx(obj, lang)}</p>
                  </motion.li>
                ))}
              </ul>
            </section>
          )}

          {/* Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <MetricBox label={t("detail.methodology")} value={tx(article.methodology, lang)} />
            <MetricBox label={t("detail.sample")} value={tx(article.sampleType, lang)} />
            <MetricBox label={t("detail.pages")} value={article.pages} mono />
            <MetricBox label={t("detail.impactArea")} value={tx(article.impactArea, lang)} />
          </div>

          {/* Methodology Detail */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <FlaskConical className="w-4 h-4 text-primary" />
              <h2 className="text-label">{t("detail.methodologyDetail")}</h2>
            </div>
            <p className="text-foreground leading-relaxed">{tx(article.methodologyDetail, lang)}</p>
          </section>

          {/* Sample Detail */}
          <section>
            <h2 className="text-label mb-3">{t("detail.sampleDetail")}</h2>
            <p className="text-muted-foreground leading-relaxed">{tx(article.sampleDetail, lang)}</p>
          </section>

          {/* Instruments */}
          {article.instruments.length > 0 && (
            <section>
              <h2 className="text-label mb-3">{t("detail.instruments")}</h2>
              <div className="flex flex-wrap gap-2">
                {article.instruments.map((inst, i) => (
                  <span key={i} className="metric-tag">{tx(inst, lang)}</span>
                ))}
              </div>
            </section>
          )}

          <div className="border-t border-border" />

          {/* Key Findings */}
          <section>
            <div className="flex items-center gap-2 mb-6">
              <BookOpen className="w-4 h-4 text-primary" />
              <h2 className="text-label">{t("detail.keyFindings")}</h2>
            </div>
            <div className="space-y-4">
              {article.keyFindings.map((finding, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex gap-4 items-start"
                >
                  <span className="font-mono-data text-xs text-label mt-1 shrink-0 w-6 text-right">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="spine-line pl-5 pb-1">
                    <p className="text-foreground leading-relaxed">{tx(finding, lang)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Detailed Results */}
          <section>
            <h2 className="text-label mb-4">{t("detail.mainResults")}</h2>
            <p className="text-foreground leading-relaxed">{tx(article.mainResults, lang)}</p>
          </section>

          {/* Conclusion */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="surface-elevated border border-border rounded-[12px] p-6 sm:p-8"
          >
            <h2 className="text-label mb-4">{t("detail.conclusion")}</h2>
            <p className="font-display text-lg text-foreground leading-relaxed italic">
              "{tx(article.conclusion, lang)}"
            </p>
          </motion.section>

          {/* Limitations & Recommendations */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <section className="bg-surface-sunken rounded-[12px] p-5">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-3.5 h-3.5 text-muted-foreground" />
                <h2 className="text-label">{t("detail.limitations")}</h2>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{tx(article.limitations, lang)}</p>
            </section>
            <section className="bg-surface-sunken rounded-[12px] p-5">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="w-3.5 h-3.5 text-primary" />
                <h2 className="text-label">{t("detail.recommendations")}</h2>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{tx(article.recommendations, lang)}</p>
            </section>
          </div>

          {/* Keywords */}
          <section>
            <h2 className="text-label mb-3">{t("detail.keywords")}</h2>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag, i) => (
                <span key={i} className="metric-tag">{tx(tag, lang)}</span>
              ))}
            </div>
          </section>

          {/* References */}
          {article.references.length > 0 && (
            <section>
              <h2 className="text-label mb-4">{t("detail.references")}</h2>
              <ul className="space-y-2">
                {article.references.map((ref, i) => (
                  <li key={i} className="text-sm text-muted-foreground leading-relaxed pl-4 border-l-2 border-border">
                    {ref}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Source */}
          <div className="text-xs text-muted-foreground border-t border-border pt-4">
            <span className="text-label block mb-1">{t("detail.source")}</span>
            Ubuntu: Revista de Ciências Sociais e Humanas, n.º {article.issue}, {article.year}, pp. {article.pages}. 
            Conselho Científico da Academia de Líderes Ubuntu. ISSN: 2975-9072.
          </div>

          {/* Navigation */}
          <nav className="border-t border-border pt-6 flex items-center justify-between gap-4">
            {prevArticle ? (
              <Link
                to={`/artigo/${prevArticle.id}`}
                className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors min-w-0"
              >
                <ArrowLeft className="w-4 h-4 shrink-0 group-hover:-translate-x-0.5 transition-transform" />
                <div className="min-w-0">
                  <span className="text-label block mb-0.5">{t("nav.previous")}</span>
                  <span className="font-display text-foreground line-clamp-1">{tx(prevArticle.title, lang)}</span>
                </div>
              </Link>
            ) : <div />}
            {nextArticle ? (
              <Link
                to={`/artigo/${nextArticle.id}`}
                className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors text-right min-w-0"
              >
                <div className="min-w-0">
                  <span className="text-label block mb-0.5">{t("nav.next")}</span>
                  <span className="font-display text-foreground line-clamp-1">{tx(nextArticle.title, lang)}</span>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ) : <div />}
          </nav>
        </motion.article>
      </div>
    </div>
  );
};

function MetricBox({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="bg-surface-sunken rounded-[8px] p-3">
      <span className="text-label">{label}</span>
      <p className={`text-sm font-medium text-foreground mt-1 ${mono ? "font-mono-data" : ""}`}>
        {value}
      </p>
    </div>
  );
}

export default ArticlePage;
