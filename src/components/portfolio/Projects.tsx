import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  metric?: string;
}

const projects: Project[] = [
  {
    number: "01",
    title: "Expense Tracker",
    category: "MERN Stack",
    description: "Full-stack expense management with secure authentication, transaction tracking, balance calculations, and an interactive dashboard.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    liveUrl: "https://expense-tracker-eight-fawn-49.vercel.app/",
    repoUrl: "https://github.com/farheenayy33/Expense-Tracker-MERN",
  },
  {
    number: "02",
    title: "Lumina AI Chatbot",
    category: "AI Integration",
    description: "AI-powered chatbot with multiple conversations, persistent history, search, automatic titles, and dark/light mode.",
    tags: ["React", "Vite", "Gemini API", "Cohere API"],
    liveUrl: "https://lumina-ai-chatbot-reactjs.netlify.app/",
    repoUrl: "https://github.com/farheenayy33/Lumina-AI-Chatbot",
  },
  {
    number: "03",
    title: "Savora Bistro",
    category: "Frontend Development",
    description: "Responsive restaurant application with categorized menus, table reservations, persistent cart, and an admin dashboard.",
    tags: ["React", "JavaScript", "Tailwind CSS", "Context API"],
    liveUrl: "https://savorabistrocom.vercel.app/",
    repoUrl: "https://github.com/farheenayy33/Savora-Bistro-Resturant",
  },
  {
    number: "04",
    title: "Ford Car Price Prediction",
    category: "Machine Learning",
    description: "End-to-end regression pipeline covering cleaning, EDA, outlier detection, feature engineering, encoding, scaling, and Linear Regression.",
    tags: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    repoUrl: "https://github.com/farheenayy33/Ford_car_price_prediction_Linear_Regression",
    metric: "R² 0.847 · MAE 1368 · RMSE 1847",
  },
  {
    number: "05",
    title: "Face Age Detector",
    category: "Computer Vision",
    description: "Face age estimation application using pretrained Caffe models and OpenCV DNN, with an interactive Gradio interface.",
    tags: ["Python", "OpenCV DNN", "Caffe", "Gradio"],
    repoUrl: "https://github.com/farheenayy33/SoftSuite-Task-Face-age-detector",
  },
  {
    number: "06",
    title: "QuakeRescue AI",
    category: "AI Algorithms",
    description: "Interactive earthquake rescue simulation featuring city damage, survivor placement, autonomous rescue navigation, and A* pathfinding.",
    tags: ["React", "Tailwind CSS", "Python", "BFS", "Dijkstra", "A*"],
    repoUrl: "https://github.com/farheenayy33/QuakeRescue-AI",
  },
];

export function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-80px" });

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-primary tracking-widest uppercase">Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-black mt-2 text-foreground">Projects</h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              MERN applications, AI integrations, machine learning, and computer vision projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative flex flex-col rounded-2xl bg-card border border-card-border transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 overflow-hidden"
                data-testid={`card-project-${i}`}
              >
                <div className="p-6 flex flex-col flex-1">
                  <span className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
                    {project.number} / {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-foreground mb-3">{project.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">{project.description}</p>
                  {project.metric && (
                    <p className="mt-4 rounded-lg border border-primary/20 bg-primary/5 px-3 py-2 text-xs font-semibold text-primary">
                      {project.metric}
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {(project.liveUrl || project.repoUrl) && (
                  <div className="px-6 pb-5 flex items-center gap-3">
                    {project.liveUrl && project.liveUrl !== "#" && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline transition-colors"
                        data-testid={`link-project-live-${i}`}
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                        data-testid={`link-project-repo-${i}`}
                      >
                        <Github className="w-4 h-4" />
                        GitHub
                      </a>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
