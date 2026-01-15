import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays } from "lucide-react";

export default function News() {
  return (
    <Layout>
      <section className="bg-slate-50 pt-32 pb-20">
         <div className="container mx-auto px-4 md:px-6">
           <h1 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-6">News & Insights</h1>
           <p className="text-xl text-slate-600">Latest updates, thought leadership, and success stories from our community.</p>
         </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="border border-slate-200 shadow-none hover:shadow-lg transition-shadow">
                <div className="h-48 bg-slate-200 w-full"></div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                     <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">Event</Badge>
                     <div className="text-xs text-slate-500 flex items-center gap-1"><CalendarDays size={12} /> Oct 12, 2025</div>
                  </div>
                  <CardTitle className="text-xl font-bold line-clamp-2">
                    SET KENYA Launches New Mentorship Chapter in Mombasa
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 text-sm line-clamp-3">
                    We are excited to announce our expansion to the coastal region, partnering with 3 major universities to bring leadership training to over 500 students.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button variant="link" className="px-0 text-primary font-bold">Read More &rarr;</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
