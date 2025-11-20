import { Button } from "@/components/ui/button";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import profileImage from "@/assets/profile.jpg";
import resumeFile from "@/assets/UKHANYO_SIYAZI_Resume.docx";

export const Hero = () => {
  const handleDownloadCV = () => {
    // Create a link element
    const link = document.createElement("a");
    link.href = resumeFile;
    link.download = "UKHANYO_SIYAZI_Resume.docx";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1 text-center lg:text-left space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold">
              Hi, I'm <span className="text-primary">Ukhanyo</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Full Stack Developer & Creative Problem Solver
            </p>
            <p className="text-lg text-muted-foreground max-w-2xl">
              I build modern web applications with a focus on clean code, beautiful design,
              and exceptional user experiences.
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Button
                onClick={handleDownloadCV}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Download className="mr-2 h-5 w-5" />
                Download CV
              </Button>
              <Button
                onClick={() => scrollToSection("#contact")}
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Mail className="mr-2 h-5 w-5" />
                Contact Me
              </Button>
            </div>

            <div className="flex gap-4 justify-center lg:justify-start pt-4">
              <a
                href="https://github.com/Ukhanyo1"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-secondary hover:bg-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href="www.linkedin.com/in/ukhanyo-siyazi-44a36b222"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-secondary hover:bg-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>

          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative group">
              {/* Animated glow effects */}
              <div className="absolute inset-0 bg-gradient-to-r from-glow-primary via-glow-secondary to-accent-orange rounded-full blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 animate-pulse"></div>
              <div className="absolute -inset-4 bg-gradient-to-r from-primary via-accent-purple to-accent-orange rounded-full opacity-0 group-hover:opacity-20 blur-2xl transition-all duration-700 group-hover:animate-spin-slow"></div>
              
              {/* Profile image container */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-primary shadow-2xl transform transition-all duration-500 group-hover:scale-105 group-hover:border-accent-purple group-hover:shadow-[0_0_40px_rgba(var(--glow-primary),0.5)]">
                <img
                  src={profileImage}
                  alt="Ukhanyo - Full Stack Developer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-accent-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              
              {/* Floating accent dots */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-accent-orange rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:animate-bounce"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-accent-purple rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 group-hover:animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
