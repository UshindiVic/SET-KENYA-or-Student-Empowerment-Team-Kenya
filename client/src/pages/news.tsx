import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CalendarDays, ArrowRight, Newspaper } from "lucide-react";
import { Link } from "wouter";

export default function News() {
  const newsItems = [
    {
      id: 0,
      title: "SET Kenya Pad a Girl Initiative - Thiririka Comprehensive School Outreach",
      date: "Jan 16, 2026",
      category: "Community Outreach",
      summary: "Empowering 341 primary school girls and 300+ boys with leadership mentoring and sanitary towel donations in partnership with Curve Girls Pad Initiative.",
      image: "/attached_assets/_MG_7900_1769057527195.JPG",
      additionalImages: ["/attached_assets/_MG_7890_1769057527193.JPG"],
      content: `Yesterday, the Student Empowerment Team Kenya was at Thiririka Primary with the Curve Girls Pad Initiative. We reached out to 341 Primary school girls and over 300 boys. They were empowered and we also donated Sanitary towels to our beloved girls.

SET Kenya continues to set the pace and impact the younger generation through mentoring and empowering them to be reliable members of the society.

Gratitude to the almighty God, to all SET KENYA delegates, partners, alumni & associates - for choosing to support our girls through your contributions, in-kind support, physical presence, and for believing in the vision. Your efforts have impacted a Kenyan Girl today!

Great thanks to Curve Girls Pad Initiative, SCOPHeroes, YBGF, and all other stakeholders that wholeheartedly chose to participate out of good will. May God bless you.

We are on a mission to reach out to communities. #SettingThePace`,
    },
    {
      id: 1,
      title: "SET KENYA Launches National Mentorship Drive 2026",
      date: "Jan 15, 2026",
      category: "Mentorship",
      summary: "We are reaching out to 100+ high schools across Kenya to provide career guidance and leadership training.",
      image: "https://images.unsplash.com/photo-1523240715624-69c57d77054f?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 2,
      title: "The Elevate Summit 2026: Registration Now Open",
      date: "Jan 10, 2026",
      category: "Events",
      summary: "Join us at the iPIC Centre for a day of transformation, networking, and high-value leadership training.",
      image: "https://images.unsplash.com/photo-1540575861501-7ad05823c9f5?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 3,
      title: "Impact Report: 20,000 Students Mentored in 2025",
      date: "Dec 20, 2025",
      category: "Impact",
      summary: "Our annual report highlights the measurable difference SET KENYA has made in the lives of Kenyan youth.",
      image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return (
    <Layout>
      <section className="pt-32 pb-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Badge className="mb-4 bg-primary text-white border-none px-4 py-1">Updates</Badge>
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-slate-900 mb-6">
            News & <span className="text-primary">Updates</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Stay informed about our latest initiatives, upcoming events, and stories of impact from across the country.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {newsItems.map((item) => (
              <Card key={item.id} className="group overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/90 text-primary border-none shadow-sm backdrop-blur-sm">
                      {item.category}
                    </Badge>
                  </div>
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2 text-slate-500 text-sm mb-2">
                    <CalendarDays size={14} />
                    <span>{item.date}</span>
                  </div>
                  <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors leading-tight">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 mb-6 line-clamp-3 leading-relaxed">
                    {item.summary}
                  </p>
                  <Button variant="link" className="p-0 h-auto text-primary font-bold group">
                    Read More <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-20 bg-slate-900 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 text-white relative overflow-hidden">
            <div className="absolute right-0 top-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
            <div className="relative z-10 max-w-xl">
              <h2 className="text-3xl font-heading font-bold mb-4 flex items-center gap-3">
                <Newspaper className="text-primary" /> Never Miss an Update
              </h2>
              <p className="text-slate-400 text-lg">
                Subscribe to our monthly newsletter for youth opportunities, leadership tips, and organization news.
              </p>
            </div>
            <div className="relative z-10 flex w-full md:w-auto gap-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-white/10 border-none text-white placeholder:text-slate-500 rounded-xl px-6 py-4 w-full md:w-80 focus:ring-2 focus:ring-primary"
              />
              <Button className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-8 rounded-xl shadow-lg">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
