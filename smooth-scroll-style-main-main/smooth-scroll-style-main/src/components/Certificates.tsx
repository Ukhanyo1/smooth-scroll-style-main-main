import { useState } from "react";
import { Award, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";


interface Certificate {
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  link?: string;
  skills: string[];
  thumbnail?: string;
}

const certificates: Certificate[] = [
  {
    name: "Advanced Learning Algorithms",
    issuer: "Professional Certification",
    date: "2024",
    credentialId: "AI-ESS-2024",
    link: "https://example.com",
    skills: ["Machine Learning", "AI Ethics", "AI Strategy"],
    thumbnail: "/certificates/Advanced Learning Algorithms.jpeg",
  },
  {
    name: "CompTIA A+",
    issuer: "Professional Certification",
    date: "2024",
    credentialId: "AI-ALL-2024",
    link: "https://example.com",
    skills: ["Natural Language Processing", "Computer Vision", "AI Applications"],
    thumbnail: "/certificates/CompTIA A+.jpeg",
  },
  {
    name: "CompTIA Network+",
    issuer: "Professional Certification",
    date: "2024",
    credentialId: "GEN-AI-2024",
    link: "https://example.com",
    skills: ["Deep Learning Fundamentals", "Generative Models", "AI Techniques"],
    thumbnail: "/certificates/CompTIA N+.jpeg",
  },
  {
    name: "Introduction to Cloud Computing",
    issuer: "Professional Certification",
    date: "2024",
    credentialId: "AI-ALL-2024",
    link: "https://example.com",
    skills: ["Natural Language Processing", "Computer Vision", "AI Applications"],
    thumbnail: "/certificates/Introduction to Cloud Computing.jpeg",
  },
  {
    name: "Introduction to HTML,CSS & JS",
    issuer: "Professional Certification",
    date: "2024",
    credentialId: "GEN-AI-2024",
    link: "https://example.com",
    skills: ["Deep Learning Fundamentals", "Generative Models", "AI Techniques"],
    thumbnail: "/certificates/Introduction to HTML,CSS & JS.jpeg",
  },
  {
    name: "Introduction to Resposnsible AI",
    issuer: "Professional Certification",
    date: "2024",
    credentialId: "AI-ESS-2024",
    link: "https://example.com",
    skills: ["Machine Learning", "AI Ethics", "AI Strategy"],
    thumbnail: "/certificates/Introduction to Responsible AI.jpeg",
  },
  {
    name: "Introduction to Software Engineering",
    issuer: "Professional Certification",
    date: "2024",
    credentialId: "AI-ALL-2024",
    link: "https://example.com",
    skills: ["Natural Language Processing", "Computer Vision", "AI Applications"],
    thumbnail: "/certificates/Introduction to Software Engineering.jpeg",
  },
  {
    name: "Leading with Impact",
    issuer: "Professional Certification",
    date: "2024",
    credentialId: "GEN-AI-2024",
    link: "https://example.com",
    skills: ["Deep Learning Fundamentals", "Generative Models", "AI Techniques"],
    thumbnail: "/certificates/Leading with Impact.jpeg",
  },
  {
    name: "Supervised Machine Learning",
    issuer: "Professional Certification",
    date: "2024",
    credentialId: "AI-ESS-2024",
    link: "https://example.com",
    skills: ["Machine Learning", "AI Ethics", "AI Strategy"],
    thumbnail: "/certificates/Supervised Machine Learning.jpeg",
  },
  {
    name: "Trustworthy AI",
    issuer: "Professional Certification",
    date: "2024",
    credentialId: "AI-ALL-2024",
    link: "https://example.com",
    skills: ["Natural Language Processing", "Computer Vision", "AI Applications"],
    thumbnail: "/certificates/Trustworthy AI.jpeg",
  },
  {
    name: "Unsupervised Learning",
    issuer: "Professional Certification",
    date: "2024",
    credentialId: "GEN-AI-2024",
    link: "https://example.com",
    skills: ["Deep Learning Fundamentals", "Generative Models", "AI Techniques"],
    thumbnail: "/certificates/Unsupervised Learning.jpeg",
  },
];

export const Certificates = () => {
  const [showAll, setShowAll] = useState(false);
  const displayedCertificates = showAll ? certificates : certificates.slice(0, 2);

  return (
    <section id="certificates" className="min-h-screen py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Certificates & <span className="text-primary">Achievements</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional certifications and courses that showcase my commitment to continuous learning
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {displayedCertificates.map((cert, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:-translate-y-1 border-border bg-card overflow-hidden"
            >
              {cert.thumbnail && (
                <div className="relative h-48 overflow-hidden bg-muted">
                  <img
                    src={cert.thumbnail}
                    alt={cert.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                </div>
              )}
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Award className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl group-hover:text-primary transition-colors">
                        {cert.name}
                      </CardTitle>
                      <CardDescription className="text-sm mt-1">
                        {cert.issuer} • {cert.date}
                      </CardDescription>
                    </div>
                  </div>
                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full hover:bg-secondary transition-colors"
                      aria-label="View certificate"
                    >
                      <ExternalLink className="h-4 w-4 text-muted-foreground hover:text-primary transition-colors" />
                    </a>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {cert.credentialId && (
                  <p className="text-xs text-muted-foreground mb-3 font-mono">
                    ID: {cert.credentialId}
                  </p>
                )}
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill, skillIndex) => (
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

        {certificates.length > 2 && (
          <div className="flex justify-center mt-12">
            <Button
              onClick={() => setShowAll(!showAll)}
              variant="outline"
              size="lg"
              className="border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              {showAll ? (
                <>
                  Show Less <ChevronUp className="ml-2 h-4 w-4" />
                </>
              ) : (
                <>
                  Show More <ChevronDown className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};
