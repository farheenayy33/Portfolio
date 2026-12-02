import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, MapPin, CalendarDays } from "lucide-react";

export function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-100px" });

  return (
    <section id="experience" className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-primary tracking-widest uppercase">Professional Experience</span>
            <h2 className="text-4xl md:text-5xl font-black mt-2 text-foreground">Experience</h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative max-w-3xl mx-auto overflow-hidden rounded-2xl border border-card-border bg-card p-7 md:p-8"
          >
            <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary to-accent" />
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent">
                <Briefcase className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">Software Development Intern</h3>
                    <p className="mt-1 font-semibold text-primary">SoftSuite Technologies</p>
                  </div>
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                    <CalendarDays className="h-3.5 w-3.5" />
                    5 Months
                  </span>
                </div>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Gained professional workplace exposure and practical software development experience.
                  Strengthened problem-solving skills and developed consistent professional working habits
                  in a collaborative software development environment.
                </p>
                <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-accent" />
                  Multan, Pakistan
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
