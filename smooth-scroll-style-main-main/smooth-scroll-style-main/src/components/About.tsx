export const About = () => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card p-8 md:p-12 rounded-2xl shadow-xl">
            <p className="text-lg text-muted-foreground leading-relaxed">
              A curious mind who enjoys solving problems with tech and turning challenges into 
              opportunities to learn and grow. When I'm not coding, you'll find me sharpening 
              my skills, exploring new tools, or working on passion projects that push my limits.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
