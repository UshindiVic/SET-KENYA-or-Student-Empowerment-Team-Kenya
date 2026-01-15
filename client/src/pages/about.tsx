import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function About() {
  return (
    <Layout>
      {/* Header */}
      <section className="bg-slate-50 pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl">
            <h4 className="text-primary font-bold uppercase tracking-wider mb-4">About Us</h4>
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-slate-900 mb-6">
              Building a Legacy of Youth Leadership in Africa
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              SET KENYA envisions a society where young people are not just beneficiaries of development, but active architects of their own future.
            </p>
          </div>
        </div>
      </section>

      {/* Mission/Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
              <p className="text-slate-600 leading-relaxed">
                To be the premier youth organization in Africa that nurtures transformative leaders for sustainable development.
              </p>
            </div>
            <div className="bg-primary p-8 rounded-2xl border border-primary shadow-lg text-white">
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-white/90 leading-relaxed">
                To empower students and youth through mentorship, capacity building, and governance training to take up leadership roles with integrity and competence.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Core Values</h3>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-center gap-2"><Check className="text-secondary w-5 h-5" /> Integrity</li>
                <li className="flex items-center gap-2"><Check className="text-secondary w-5 h-5" /> Innovation</li>
                <li className="flex items-center gap-2"><Check className="text-secondary w-5 h-5" /> Inclusivity</li>
                <li className="flex items-center gap-2"><Check className="text-secondary w-5 h-5" /> Excellence</li>
                <li className="flex items-center gap-2"><Check className="text-secondary w-5 h-5" /> Servant Leadership</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-lg text-slate-600 leading-relaxed">
              <p>
                Founded in 2015, Student Empowerment Team Kenya began as a small initiative in a single university campus. We recognized a gap: students were graduating with degrees but lacking the soft skills, networks, and leadership acumen required to navigate the professional world.
              </p>
              <p>
                Over the years, we have grown into a national movement. We have partnered with dozens of institutions, trained thousands of student leaders, and launched initiatives that have directly impacted communities across the country.
              </p>
              <p>
                Today, SET KENYA stands as a beacon of hope and structure, proving that when youth are given the right platform, they can drive meaningful change.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-200 rounded-2xl h-64 w-full"></div>
            <div className="bg-slate-300 rounded-2xl h-64 w-full mt-12"></div>
          </div>
        </div>
      </section>

      {/* Governance */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">Leadership & Governance</h2>
            <p className="text-slate-600 text-lg">
              We practice what we preach. Our organization is governed by a transparent structure including a Board of Advisors and a National Executive Council.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="text-center group">
                <div className="w-40 h-40 mx-auto bg-slate-100 rounded-full mb-6 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                  {/* Placeholder for team headshots */}
                </div>
                <h4 className="text-xl font-bold text-slate-900">Leader Name</h4>
                <p className="text-primary font-medium">Position Title</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
