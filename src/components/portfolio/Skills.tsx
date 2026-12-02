import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  SiBootstrap,
  SiCss,
  SiGit,
  SiGithub,
  SiJavascript,
  SiJupyter,
  SiMongodb,
  SiNodedotjs,
  SiNumpy,
  SiOpencv,
  SiPandas,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";
import type { IconType } from "react-icons";

const skillGroups = [
  {
    label: "MERN Stack Development",
    color: "primary",
    skills: ["MongoDB", "MongoDB Atlas", "Express.js", "React.js", "Node.js", "Mongoose", "RESTful APIs", "JWT Authentication", "bcrypt", "CRUD Operations"],
  },
  {
    label: "Frontend Development",
    color: "accent",
    skills: ["JavaScript ES6+", "TypeScript", "React Hooks", "React Router", "Redux Toolkit", "TanStack Query", "Context API", "Tailwind CSS", "Bootstrap", "HTML5", "CSS3", "Framer Motion", "Axios", "Zod", "Vite", "Responsive Web Design"],
  },
  {
    label: "Machine Learning",
    color: "primary",
    skills: ["Python", "Scikit-learn", "Pandas", "NumPy", "Linear Regression", "EDA", "Data Preprocessing", "Feature Engineering", "Feature Scaling", "Model Evaluation", "Matplotlib", "Seaborn"],
  },
  {
    label: "Deep Learning & Computer Vision",
    color: "accent",
    skills: ["Artificial Neural Networks", "Convolutional Neural Networks", "Deep Learning Fundamentals", "OpenCV", "Image Processing", "Pretrained Models"],
  },
  {
    label: "AI & Generative AI",
    color: "primary",
    skills: ["Google Gemini API", "Cohere API", "Prompt Engineering", "AI Application Integration", "Gradio"],
  },
  {
    label: "Tools & Core Concepts",
    color: "accent",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Jupyter Notebook", "Kaggle", "Vercel", "Netlify", "Data Structures", "Database Design", "REST Architecture", "Software Requirements"],
  },
];

const skillIcons: Record<string, IconType> = {
  "MongoDB": SiMongodb,
  "MongoDB Atlas": SiMongodb,
  "React.js": SiReact,
  "Node.js": SiNodedotjs,
  "JavaScript ES6+": SiJavascript,
  "TypeScript": SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  "Bootstrap": SiBootstrap,
  "HTML5": SiJavascript,
  "CSS3": SiCss,
  "Vite": SiVite,
  "Python": SiPython,
  "Scikit-learn": SiScikitlearn,
  "Pandas": SiPandas,
  "NumPy": SiNumpy,
  "OpenCV": SiOpencv,
  "Git": SiGit,
  "GitHub": SiGithub,
  "VS Code": VscCode,
  "Jupyter Notebook": SiJupyter,
  "Vercel": SiVercel,
};

export function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-100px" });

  return (
    <section id="skills" className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-primary tracking-widest uppercase">Technical Stack</span>
            <h2 className="text-4xl md:text-5xl font-black mt-2 text-foreground">Skills</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5 max-w-6xl mx-auto">
            {skillGroups.map((group, gi) => (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{ duration: 0.5, delay: gi * 0.1 }}
                className="group rounded-2xl border border-card-border bg-card p-6 hover:border-primary/40 transition-colors"
                data-testid={`skill-group-${gi}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-2 h-2 rounded-full ${group.color === "primary" ? "bg-primary" : "bg-accent"}`} />
                  <h3 className="text-sm font-bold text-muted-foreground tracking-widest uppercase">{group.label}</h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill, si) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.3, delay: gi * 0.1 + si * 0.05 }}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs md:text-sm font-medium border transition-all duration-300 cursor-default hover:-translate-y-0.5 ${
                        group.color === "primary"
                          ? "bg-primary/10 border-primary/20 text-primary hover:bg-primary/20 hover:border-primary/40"
                          : "bg-accent/10 border-accent/20 text-accent hover:bg-accent/20 hover:border-accent/40"
                      }`}
                      data-testid={`skill-badge-${skill.replace(/\s+/g, "-").toLowerCase()}`}
                    >
                      {skillIcons[skill] && (() => {
                        const SkillIcon = skillIcons[skill];
                        return <SkillIcon className="w-4 h-4 shrink-0" />;
                      })()}
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
