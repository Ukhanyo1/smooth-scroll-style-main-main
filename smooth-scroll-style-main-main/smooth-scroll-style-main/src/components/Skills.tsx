import { Code, Network, Settings, Cloud, Bug, FileText, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface Skill {
  icon: any;
  title: string;
  level: number;
  description: string;
}

const skills: Skill[] = [
  {
    icon: Settings,
    title: "Tech Fixer",
    level: 90,
    description: "Hardware & software troubleshooting, user support, system setup"
  },
  {
    icon: Network,
    title: "Networking Basics",
    level: 80,
    description: "LAN/WAN, firewall setup, keeping things connected"
  },
  {
    icon: Settings,
    title: "System Know-How",
    level: 70,
    description: "Configurations, updates, and security best practices"
  },
  {
    icon: Cloud,
    title: "Cloud & Databases",
    level: 50,
    description: "Exposure to Microsoft Azure and database tools"
  },
  {
    icon: Bug,
    title: "Code & Debugging",
    level: 60,
    description: "Hands-on with web apps, testing, and Git version control"
  },
  {
    icon: FileText,
    title: "Tools I Use",
    level: 100,
    description: "Microsoft Office Suite, peripheral management"
  },
  {
    icon: Users,
    title: "People Skills",
    level: 90,
    description: "Problem-solving, adaptability, teamwork, and communication"
  }
];

const additionalSkills = [
  "Agile Methodologies",
  "Customer Support",
  "Digital Transformation",
  "Event Management",
  "Quality Assurance",
  "Technical Documentation"
];

export const Skills = () => {
  return (
    <section id="skills" className="min-h-screen py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-primary">Skills</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive overview of my technical abilities and expertise
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <Card
                key={index}
                className="group hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:-translate-y-1 border-border bg-card"
              >
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {skill.title}
                    </CardTitle>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Proficiency</span>
                      <span className="text-primary font-semibold">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>{skill.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold mb-6 text-center">Additional Expertise</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {additionalSkills.map((skill, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="text-sm py-2 px-4 hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
