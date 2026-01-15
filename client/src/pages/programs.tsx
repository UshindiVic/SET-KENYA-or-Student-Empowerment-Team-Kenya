import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import programImage from "@assets/generated_images/african_youth_mentorship_workshop_session.png";
import highSchoolImage from "@assets/Debbie1_1768516603050.jpg";
import summitImage from "@assets/ES_main_1768516829861.jpg";
import bootcampImage from "@assets/joo_2_1768517022201.jpg";
import cleanupImage from "@assets/cleanup_1768517623653.jpg";
import sportsImage from "@assets/games_1768517969389.jpg";

export default function Programs() {
  const programs = [
    {
      title: "Campus Ambassadors Program",
      category: "Leadership",
      description: "A year-long fellowship for select university students to represent SET KENYA on their campuses, organizing events and driving membership.",
      outcomes: ["Leadership certification", "Project management skills", "Network building"],
      image: programImage
    },
    {
      title: "High School Mentorship Tour",
      category: "Outreach",
      description: "University students visit high schools to provide career guidance, academic motivation, and life skills training to teenagers.",
      outcomes: ["Community service hours", "Public speaking", "Mentorship experience"],
      image: highSchoolImage
    },
    {
      title: "High Growth Masterclass",
      category: "Professional Development",
      description: "A premier training program focusing on leadership, 21st Century competencies, and Entrepreneurship. This masterclass delves deep into Youth and Governance, Personal Branding, and critical matters of national interest and policy, equipping young leaders with the strategic mindset needed for high-impact careers and civic contribution.",
      outcomes: ["Leadership & Governance", "Entrepreneurial Mindset", "Personal Branding", "Policy Awareness"],
      image: summitImage
    },
    {
      title: "Digital Skills Bootcamp",
      category: "Capacity Building",
      description: "Equipping young people with essential digital skills including coding, digital marketing, and data literacy for the modern job market.",
      outcomes: ["Technical skills", "Career readiness", "Digital certification"],
      image: bootcampImage
    },
    {
      title: "Community Service & Market Cleanup",
      category: "Civic Engagement",
      description: "Instilling a sense of responsibility and servant leadership through regular community service initiatives. Our market cleanup exercises mobilize youth to take pride in their local environment, promoting hygiene and sustainable living while building stronger community bonds.",
      outcomes: ["Servant Leadership", "Community Bonding", "Environmental Awareness", "Civic Duty"],
      image: cleanupImage
    },
    {
      title: "Sports & Talent Development",
      category: "Youth Engagement",
      description: "Leveraging the power of sports to foster teamwork, discipline, and healthy competition. Our sports programs provide a platform for young people to showcase their athletic talents while engaging in character-building workshops that promote mental wellness and social cohesion.",
      outcomes: ["Teamwork & Discipline", "Talent Showcasing", "Mental Wellness", "Social Cohesion"],
      image: sportsImage
    }
  ];

  return (
    <Layout>
      <section className="bg-slate-900 py-32">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">Our Programs</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Practical, impact-driven initiatives designed to unlock potential and create opportunities.
          </p>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {programs.map((program, i) => (
              <Card key={i} className="overflow-hidden border-none shadow-lg group">
                <div className="h-64 bg-slate-200 relative overflow-hidden">
                  {program.image && (
                    <img 
                      src={program.image} 
                      alt={program.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/90 text-primary font-bold hover:bg-white">{program.category}</Badge>
                  </div>
                </div>
                <CardContent className="p-8">
                  <CardTitle className="text-2xl font-bold mb-3">{program.title}</CardTitle>
                  <CardDescription className="text-base text-slate-600 mb-6 leading-relaxed">
                    {program.description}
                  </CardDescription>
                  
                  <div className="mb-8">
                    <h5 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-2">Key Outcomes:</h5>
                    <div className="flex flex-wrap gap-2">
                      {program.outcomes.map((outcome, j) => (
                        <span key={j} className="text-sm bg-slate-100 px-3 py-1 rounded-full text-slate-600">
                          {outcome}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold">
                    Apply / Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary/10">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-heading font-bold text-slate-900 mb-6">Have a Program Idea?</h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            We are always open to innovative ideas that can help us empower more youth. Partner with us to launch a new initiative.
          </p>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white font-bold px-8">
            Contact Program Director
          </Button>
        </div>
      </section>
    </Layout>
  );
}
