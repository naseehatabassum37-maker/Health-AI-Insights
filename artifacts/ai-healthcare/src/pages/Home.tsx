import { motion } from "framer-motion";
import { 
  Activity, 
  BrainCircuit, 
  Stethoscope, 
  Microscope, 
  Bot, 
  Dna, 
  Building2, 
  CheckCircle2, 
  ShieldAlert, 
  Scale, 
  FileWarning, 
  Network, 
  HeartHandshake,
  ArrowRight
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { cn } from "@/lib/utils";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background relative selection:bg-primary/20 selection:text-primary">
      <Navbar />

      {/* Background Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-screen overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[50%] h-[50%] rounded-full bg-secondary/5 blur-[150px]" />
      </div>

      <main>
        {/* 1. HERO SECTION */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-2xl"
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <BrainCircuit className="w-4 h-4" />
                <span>The Future of Medicine is Here</span>
              </motion.div>
              
              <motion.h1 variants={fadeInUp} className="text-5xl lg:text-7xl font-display font-extrabold leading-[1.1] text-foreground mb-6">
                <span className="text-gradient">Artificial Intelligence</span><br/>
                in Health Care.
              </motion.h1>
              
              <motion.p variants={fadeInUp} className="text-lg lg:text-xl text-muted-foreground leading-relaxed mb-8">
                Transforming medicine by enabling faster diagnoses, personalized treatments, and improved patient outcomes through the power of advanced data analysis.
              </motion.p>
              
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
                <a href="#introduction" className="px-8 py-4 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2">
                  Discover How <ArrowRight className="w-4 h-4" />
                </a>
                <a href="#challenges" className="px-8 py-4 rounded-xl bg-white text-foreground font-medium border border-border hover:border-primary/30 hover:bg-primary/5 transition-all duration-300">
                  View Challenges
                </a>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="relative lg:h-[600px] flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-[2.5rem] blur-3xl" />
              <img 
                src={`${import.meta.env.BASE_URL}images/hero-abstract.png`} 
                alt="Abstract AI in Healthcare" 
                className="relative z-10 w-full h-auto max-h-full object-cover rounded-[2.5rem] shadow-2xl border border-white/20"
              />
              
              {/* Floating Badge */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -bottom-6 -left-6 glass-card p-4 rounded-2xl flex items-center gap-4 z-20 animate-in slide-in-from-bottom-8"
              >
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Diagnostic Accuracy</p>
                  <p className="text-xl font-bold text-foreground">+42% Increase</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* 2. INTRODUCTION */}
        <section id="introduction" className="py-24 bg-white relative">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <h2 className="text-3xl lg:text-4xl font-display font-bold mb-8 text-gradient-dark">
                The Paradigm Shift in Medical Care
              </h2>
              <p className="text-lg lg:text-2xl text-muted-foreground leading-relaxed font-light">
                Artificial Intelligence is transforming health care by enabling faster diagnoses, personalized treatments, and improved patient outcomes. With the ability to analyze vast amounts of medical data, AI systems support clinicians in decision-making and streamline hospital operations.
              </p>
            </motion.div>
          </div>
        </section>

        {/* 3. KEY APPLICATIONS */}
        <section id="applications" className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-3xl lg:text-5xl font-display font-bold mb-6">Key Applications of AI</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Discover the primary domains where machine learning and artificial intelligence are making the most profound impact today.
              </p>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {[
                {
                  title: "Medical Imaging & Diagnostics",
                  desc: "AI models detect anomalies in X-rays, MRIs, and CT scans with high accuracy, assisting radiologists in identifying diseases like cancer or cardiovascular conditions.",
                  icon: Stethoscope,
                  color: "text-blue-500",
                  bg: "bg-blue-50"
                },
                {
                  title: "Predictive Analytics",
                  desc: "Machine learning algorithms forecast patient risks (e.g., likelihood of readmission, disease progression) to enable proactive, preventive care.",
                  icon: Activity,
                  color: "text-indigo-500",
                  bg: "bg-indigo-50"
                },
                {
                  title: "Drug Discovery",
                  desc: "AI accelerates the identification of potential drug candidates, drastically reducing the time and cost associated with lengthy clinical trials.",
                  icon: Microscope,
                  color: "text-purple-500",
                  bg: "bg-purple-50"
                },
                {
                  title: "Virtual Health Assistants",
                  desc: "Chatbots and AI-driven platforms provide 24/7 patient support, preliminary symptom checking, and automated appointment scheduling.",
                  icon: Bot,
                  color: "text-teal-500",
                  bg: "bg-teal-50"
                },
                {
                  title: "Personalized Medicine",
                  desc: "AI tailors treatments based on an individual's genetic makeup, lifestyle, and clinical data, improving effectiveness and reducing side effects.",
                  icon: Dna,
                  color: "text-rose-500",
                  bg: "bg-rose-50"
                },
                {
                  title: "Operational Efficiency",
                  desc: "Hospitals leverage AI for intelligent resource allocation, optimized staff scheduling, and robust supply chain management.",
                  icon: Building2,
                  color: "text-amber-500",
                  bg: "bg-amber-50"
                }
              ].map((app, i) => (
                <motion.div 
                  key={i} 
                  variants={fadeInUp}
                  className="bg-card p-8 rounded-3xl border border-border shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 group"
                >
                  <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-300", app.bg, app.color)}>
                    <app.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{app.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm lg:text-base">
                    {app.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 4. BENEFITS */}
        <section id="benefits" className="py-24 bg-primary/5 px-6 relative border-y border-primary/10">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeInUp} className="text-3xl lg:text-5xl font-display font-bold mb-8">
                Transformative <span className="text-gradient">Benefits</span>
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-10">
                The integration of AI systems into the healthcare ecosystem provides immediate, measurable improvements across clinical and administrative workflows.
              </motion.p>
              
              <div className="space-y-4">
                {[
                  "Faster and more accurate diagnoses",
                  "Significantly reduced medical errors",
                  "Cost savings in treatment and operations",
                  "Enhanced patient engagement and monitoring",
                  "Improved accessibility to health care in remote areas"
                ].map((benefit, i) => (
                  <motion.div key={i} variants={fadeInUp} className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-border shadow-sm">
                    <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0 mt-0.5" />
                    <span className="font-medium text-foreground text-lg">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative hidden lg:block"
            >
              <div className="aspect-square rounded-full border border-primary/20 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] animate-[spin_60s_linear_infinite]" />
              <div className="aspect-square rounded-full border border-secondary/30 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] animate-[spin_40s_linear_infinite_reverse]" />
              
              <div className="relative z-10 bg-white p-10 rounded-[3rem] shadow-2xl border border-white">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-6">
                    <div className="h-32 rounded-3xl bg-primary/10 flex items-center justify-center text-primary">
                      <Activity className="w-12 h-12" />
                    </div>
                    <div className="h-48 rounded-3xl bg-secondary/10 flex items-center justify-center text-secondary">
                      <Microscope className="w-12 h-12" />
                    </div>
                  </div>
                  <div className="space-y-6 pt-12">
                    <div className="h-48 rounded-3xl bg-teal-50 flex items-center justify-center text-teal-500">
                      <Stethoscope className="w-12 h-12" />
                    </div>
                    <div className="h-32 rounded-3xl bg-indigo-50 flex items-center justify-center text-indigo-500">
                      <Bot className="w-12 h-12" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 5. CHALLENGES */}
        <section id="challenges" className="py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-3xl lg:text-5xl font-display font-bold mb-6 text-foreground">Critical Challenges</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                While the potential is massive, implementing AI in healthcare requires navigating complex ethical, technical, and regulatory hurdles.
              </p>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {[
                { title: "Data Privacy & Security", desc: "Protecting sensitive patient information from breaches and unauthorized access.", icon: ShieldAlert },
                { title: "Bias & Fairness", desc: "Ensuring AI systems do not reinforce historical health disparities in diagnostic outcomes.", icon: Scale },
                { title: "Regulatory Compliance", desc: "Meeting strict standards set by global health authorities like FDA and HIPAA.", icon: FileWarning },
                { title: "System Integration", desc: "Aligning cutting-edge AI tools with legacy, existing hospital IT systems.", icon: Network },
                { title: "Trust & Adoption", desc: "Gaining acceptance and building trust among clinicians and skeptical patients.", icon: HeartHandshake },
              ].map((challenge, i) => (
                <motion.div 
                  key={i} 
                  variants={fadeInUp}
                  className="p-8 rounded-3xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-700 mb-6 border border-gray-100">
                    <challenge.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">{challenge.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {challenge.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 6. FUTURE OUTLOOK */}
        <section id="future" className="py-32 px-6 relative overflow-hidden bg-foreground text-white">
          <div className="absolute inset-0 z-0 opacity-20">
            <img 
              src={`${import.meta.env.BASE_URL}images/future-medical.png`} 
              alt="Future Medical Interface" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-foreground/80" />
          </div>
          
          <div className="max-w-4xl mx-auto relative z-10 text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <h2 className="text-3xl lg:text-5xl font-display font-bold mb-8">
                The Future Outlook
              </h2>
              <p className="text-xl lg:text-2xl text-gray-300 leading-relaxed font-light mb-12">
                AI is expected to play a central role in <strong className="text-white font-semibold">precision medicine, robotic surgery, and real-time health monitoring</strong> through wearable devices. Collaboration between technologists, clinicians, and policymakers will be crucial to maximize benefits while minimizing risks.
              </p>
              
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 border border-white/20 backdrop-blur-md">
                <Activity className="w-5 h-5 text-secondary" />
                <span className="font-medium tracking-wide">The next era of healthcare</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 7. CONCLUSION */}
        <section className="py-24 px-6 bg-background">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="p-10 lg:p-16 rounded-[3rem] bg-white border border-border shadow-2xl shadow-primary/5 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-secondary to-primary" />
              
              <BrainCircuit className="w-12 h-12 text-primary mx-auto mb-8 opacity-80" />
              
              <h3 className="text-2xl font-bold mb-6 text-foreground">Empowering, Not Replacing</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                AI in health care is not about replacing doctors but empowering them with better tools. By combining human expertise with machine intelligence, the future of medicine promises to be more efficient, personalized, and accessible.
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="py-8 text-center border-t border-border">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} MediAI Insights. Informational concepts based on modern healthcare technology.
        </p>
      </footer>
    </div>
  );
}
