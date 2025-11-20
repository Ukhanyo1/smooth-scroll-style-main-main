import { Briefcase } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  responsibilities: string[];
  skills: string[];
}

const experiences: ExperienceItem[] = [
  {
    title: "Digital Associate",
    company: "Capaciti",
    period: "Jul 2025 – Present",
    responsibilities: [
      "Learning, growing, and contributing to digital projects that involve IT support and cloud tech",
      "Collaborating with teammates to drive digital transformation ideas",
      "Building confidence in applying technical knowledge in real-world settings"
    ],
    skills: ["IT Support", "Cloud Technology", "Digital Transformation", "Team Collaboration"]
  },
  {
    title: "Software Developer Intern",
    company: "KingsTechco",
    period: "Jan 2025 – Jun 2025",
    responsibilities: [
      "Got hands-on with debugging, testing, and web app development",
      "Worked side-by-side with experienced developers, learning Agile and Git workflows",
      "Gained real-world exposure to building and deploying digital solutions"
    ],
    skills: ["Web Development", "Debugging", "Agile", "Git", "Testing"]
  },
  {
    title: "Cashier & Ticket Scanner",
    company: "Howler",
    period: "Nov 2021 - Dec 2023",
    responsibilities: [
      "Brought good vibes and quick problem-solving to high-energy events",
      "Managed ticketing and customer queries under pressure with a cool head",
      "Learned the value of teamwork, adaptability, and staying sharp in fast-paced environments"
    ],
    skills: ["Customer Service", "Problem Solving", "Teamwork", "Adaptability"]
  }
];

export const Experience = () => {
  return (
    <section id="experience" className="min-h-screen py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-primary">Experience</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            My professional journey in tech, from customer service to software development
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {experiences.map((exp, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:-translate-y-1 border-border bg-card"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Briefcase className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl group-hover:text-primary transition-colors">
                        {exp.title}
                      </CardTitle>
                      <CardDescription className="text-sm mt-1">
                        {exp.company} • {exp.period}
                      </CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-4">
                  {exp.responsibilities.map((resp, respIndex) => (
                    <li key={respIndex} className="text-sm text-muted-foreground flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      variant="secondary"
                      className="hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
