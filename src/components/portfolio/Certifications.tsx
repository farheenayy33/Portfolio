import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Brain, Zap, GitPullRequest } from "lucide-react";

export function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-100px" });

  return (
    <section id="certifications" className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-primary tracking-widest uppercase">
              Credentials
            </span>
            <h2 className="text-4xl md:text-5xl font-black mt-2 text-foreground">
              Certifications
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="rounded-2xl bg-card border border-card-border hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 p-8"
                data-testid="card-certification"
              >
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-xl bg-linear-to-br from-accent to-primary flex items-center justify-center shrink-0">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-bold text-foreground">
                        GrowthSchool
                      </h3>
                    </div>
                    <p className="text-accent font-semibold mb-3">
                      AI Mastermind Sessions
                    </p>
                    <p className="text-muted-foreground leading-relaxed mb-5">
                      AI Mastermind Sessions — 2026: advanced prompt engineering,
                      AI-assisted workflows, and LLM-driven feature integration.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Brain className="w-4 h-4 text-accent shrink-0" />
                        <span>Effective AI prompting techniques</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Zap className="w-4 h-4 text-primary shrink-0" />
                        <span>Real-world AI project building</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="rounded-2xl bg-card border border-card-border hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 p-8"
              >
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-xl bg-linear-to-br from-primary to-accent flex items-center justify-center shrink-0">
                    <GitPullRequest className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1">Open Source Contributions</h3>
                    <p className="text-primary font-semibold mb-3">Collaborative Development</p>
                    <p className="text-muted-foreground leading-relaxed">
                      Contributed to public GitHub repositories through pull requests
                      and collaborative issue-tracking workflows.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="rounded-2xl bg-card border border-card-border hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 p-8"
                data-testid="card-certification-2"
              >
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-xl bg-linear-to-br from-accent to-primary flex items-center justify-center shrink-0">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-bold text-foreground">
                        NCEAC–HEC
                      </h3>
                    </div>
                    <p className="text-accent font-semibold mb-3">
                      Generative AI Application Developer
                    </p>
                    <p className="text-muted-foreground leading-relaxed mb-5">
                      Generative AI Training Cohort 3 in collaboration with HEC Pakistan
                      and Pak Angels. Earned the Generative AI Application Developer certificate.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Brain className="w-4 h-4 text-accent shrink-0" />
                        <span>Generative AI application development</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Zap className="w-4 h-4 text-primary shrink-0" />
                        <span>
                          Industry-aligned practical session completion
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
