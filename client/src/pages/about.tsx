import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Check, Users } from "lucide-react";

import victorImage from "@assets/IMG_2904-Photoroom_1768513659093.png";
import joyceImage from "@assets/IMG-20251222-WA0126_1768518102618.jpg";
import mosesImage from "@assets/musir_1768518169453.png";
import abigaelImage from "@assets/WhatsApp_Image_2026-01-16_at_02.14.53_1768518927031.jpeg";
import stacyImage from "@assets/STACY_1768520288054.jpg";
import clayImage from "@assets/clay_1768520492843.jpg";
import esOutImage from "@assets/ES_out_1768522077607.jpg";
import graduandsImage from "@assets/GRADUANDS_TRIBUTE_1768522097791.jpg";

export default function About() {
  const leaders = [
    { name: "Victor Frankline", position: "President", image: victorImage },
    { name: "Joyce Wanjala", position: "Vice President", image: joyceImage },
    { name: "Stacy Kweto", position: "Secretary", image: stacyImage },
    { name: "Moses Tsiavoga", position: "Programs Director", image: mosesImage },
    { name: "Abigael Edina", position: "Treasurer", image: abigaelImage },
    { name: "CasperClay Simiyu", position: "Media & Communications Director", image: clayImage },
  ];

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
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
              <p className="text-slate-600 leading-relaxed">
                To empower the students and youths into realizing their full potential as members of the society.
              </p>
            </div>
            <div className="bg-primary p-8 rounded-2xl border border-primary shadow-lg text-white">
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-white/90 leading-relaxed">
                To holistically take part in national development, by sensitizing and motivating students and youths into pursuing their due purpose in life through informed career choices.
              </p>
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
                Our journey began in 2011 at Jomo Kenyatta University of Agriculture and Technology (JKUAT). Originally founded as a club known as WESO JKUAT Associates (WESET), our primary mission was to reach out to high school students in Western Kenya to address the low university transition rates in the region.
              </p>
              <p>
                What started as a focused regional initiative quickly grew in vision. In 2017, the organization was formally registered as Student Empowerment Team Kenya (SET KENYA), broadening its scope to empower youth across the entire nation through structured leadership development, mentorship, and civic engagement.
              </p>
              <p>
                Today, SET KENYA stands as a beacon of hope and structure, bridging the gap between academic potential and real-world impact for thousands of students across all 47 counties.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden shadow-xl h-64 border border-slate-200">
              <img src={esOutImage} alt="SET KENYA Team" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl h-64 border border-slate-200 mt-12">
              <img src={graduandsImage} alt="Graduation Celebration" className="w-full h-full object-cover" />
            </div>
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
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {leaders.map((leader, i) => (
              <div key={i} className="text-center group">
                <div className="w-48 h-48 mx-auto bg-slate-100 rounded-2xl mb-6 overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-500 border border-slate-200 relative">
                  {leader.image ? (
                    <>
                      {leader.name === "CasperClay Simiyu" ? (
                        <div className="relative w-full h-full">
                          <img 
                            src={leader.image} 
                            alt={leader.name} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                            style={{ 
                              objectPosition: "50% 10%",
                              transform: "scale(1.4)",
                              transformOrigin: "50% 10%"
                            }}
                          />
                        </div>
                      ) : leader.name === "Stacy Kweto" ? (
                        <div className="relative w-full h-full">
                          <img 
                            src={leader.image} 
                            alt={leader.name} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                            style={{ 
                              filter: "brightness(1.1) contrast(1.05)",
                              objectPosition: "50% 15%",
                              transform: "scale(1.8)",
                              transformOrigin: "50% 15%"
                            }}
                          />
                        </div>
                      ) : leader.name === "Moses Tsiavoga" ? (
                        <div className="relative w-full h-full bg-slate-100">
                          <img 
                            src={leader.image} 
                            alt={leader.name} 
                            className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500" 
                            style={{ filter: "brightness(1.1) contrast(1.1)" }}
                          />
                          <div className="absolute inset-0 bg-slate-200/40 mix-blend-overlay pointer-events-none" />
                        </div>
                      ) : (
                        <img src={leader.image} alt={leader.name} className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500" />
                      )}
                    </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-primary/5 text-primary/20">
                      <Users size={48} />
                    </div>
                  )}
                </div>
                <h4 className="text-xl font-bold text-slate-900">{leader.name}</h4>
                <p className="text-primary font-medium uppercase tracking-wider text-xs mt-1">{leader.position}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
