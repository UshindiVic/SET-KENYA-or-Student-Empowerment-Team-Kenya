import React, { useState } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Users, GraduationCap, Globe, CheckCircle2, CalendarDays, MapPin, Smartphone, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/group_of_young_african_leaders_in_a_modern_collaborative_space.png";
import programImage from "@assets/generated_images/african_youth_mentorship_workshop_session.png";

import eventImage from "@assets/ELEVATE_SUMMIT_2026_1768512945340.png";
import vihigaImage from "@assets/vihiga_1_1768523847716.jpg";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Home() {
  const [isDonateModalOpen, setIsDonateModalOpen] = useState(false);
  const [donationAmount, setDonationAmount] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [step, setStep] = useState(1); 
  
  const amounts = ["50", "100", "200", "500", "1000", "5000", "10000", "20000"];

  const handleDonate = () => {
    setStep(3);
    setTimeout(() => {
      alert(`STK Push sent to ${phoneNumber}. Please enter your M-Pesa PIN on your phone to complete the donation of Ksh. ${donationAmount} to Till 3623689.`);
      setIsDonateModalOpen(false);
      setStep(1);
      setDonationAmount("");
      setPhoneNumber("");
    }, 2000);
  };

  return (
    <Layout>
      {/* Donation Modal */}
      <Dialog open={isDonateModalOpen} onOpenChange={setIsDonateModalOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-heading font-bold text-slate-900">Support SET KENYA</DialogTitle>
            <DialogDescription>
              Your contribution helps us empower more youth across Kenya.
            </DialogDescription>
          </DialogHeader>
          
          {step === 1 && (
            <div className="space-y-6 py-4">
              <Label className="text-base font-bold text-slate-900">Select Amount (Ksh)</Label>
              <div className="grid grid-cols-4 gap-3">
                {amounts.map((amt) => (
                  <Button
                    key={amt}
                    variant={donationAmount === amt ? "default" : "outline"}
                    className={`rounded-xl h-12 font-bold ${donationAmount === amt ? "bg-primary text-white" : "border-slate-200"}`}
                    onClick={() => setDonationAmount(amt)}
                  >
                    {amt}
                  </Button>
                ))}
              </div>
              <div className="space-y-2">
                <Label htmlFor="custom-amount">Other Amount</Label>
                <Input
                  id="custom-amount"
                  type="number"
                  placeholder="Enter amount"
                  value={donationAmount}
                  onChange={(e) => setDonationAmount(e.target.value)}
                  className="h-12 rounded-xl"
                />
              </div>
              <Button 
                disabled={!donationAmount}
                className="w-full bg-primary text-white h-14 rounded-xl font-bold text-lg mt-4"
                onClick={() => setStep(2)}
              >
                Continue
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 py-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-4">
                <p className="text-sm text-slate-500 uppercase tracking-widest font-bold">Amount to Donate</p>
                <p className="text-2xl font-heading font-bold text-primary">Ksh. {donationAmount}</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">M-Pesa Phone Number</Label>
                <div className="relative">
                  <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="e.g. 0712345678"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="h-12 pl-12 rounded-xl"
                  />
                </div>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-2">
                  <Smartphone size={12} /> A secure STK Push prompt will appear on this phone.
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1 h-14 rounded-xl" onClick={() => setStep(1)}>Back</Button>
                <Button 
                  disabled={!phoneNumber}
                  className="flex-[2] bg-primary text-white h-14 rounded-xl font-bold text-lg"
                  onClick={handleDonate}
                >
                  Donate via M-Pesa
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
              <h3 className="text-xl font-bold text-slate-900">Requesting STK Push...</h3>
              <p className="text-slate-500">Check your phone for the M-Pesa PIN prompt to pay to Till 3623689.</p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Youth leaders collaborating" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10 pt-20">
          <div className="max-w-3xl animate-in slide-in-from-left-10 duration-700 fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-accent font-bold text-sm mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
              Leading the Future of Kenya
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-white leading-[1.1] mb-6">
              Empowering <span className="text-secondary">Youth</span> to Lead with Purpose
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-xl leading-relaxed">
              SET KENYA is building a generation of ethical, competent, and visionary leaders through mentorship, governance training, and community impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/get-involved">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white font-bold text-lg px-8 py-6 rounded-full">
                  Join the Movement
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="bg-white/5 border-white/30 text-white hover:bg-white/10 font-medium text-lg px-8 py-6 rounded-full backdrop-blur-sm">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Event Feature */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-primary/5 rounded-3xl p-8 md:p-12 flex flex-col lg:flex-row items-center gap-12 border border-primary/10">
            <div className="w-full lg:w-1/2">
              <img src={eventImage} alt="The Elevate Summit 2026" className="w-full h-auto rounded-2xl shadow-2xl" />
            </div>
            <div className="w-full lg:w-1/2">
              <Badge className="mb-4 bg-secondary text-white border-none">Upcoming Event</Badge>
              <h2 className="text-4xl font-heading font-bold text-slate-900 mb-4">The Elevate Summit 2026</h2>
              <p className="text-xl font-bold text-primary mb-6">Equipping the Youth as Thought Leaders in Business, Innovation and Leadership</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm shrink-0"><CalendarDays size={20} /></div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Date & Time</p>
                    <p className="font-bold text-slate-900">Sat, March 21st, 2026<br/>9:00 AM - 4:00 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm shrink-0"><MapPin size={20} /></div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Location</p>
                    <p className="font-bold text-slate-900">iPIC Centre<br/>Nairobi, Kenya</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                <p className="font-bold text-slate-900">What to Expect:</p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-600">
                  <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-secondary" /> Keynote sessions</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-secondary" /> Panel Discussions</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-secondary" /> Life conversations</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-secondary" /> High-value networking</li>
                </ul>
              </div>

              <div className="flex items-center gap-6 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <div>
                  <p className="text-sm text-slate-500 uppercase tracking-widest font-bold">Ticket Price</p>
                  <p className="text-3xl font-heading font-bold text-slate-900">Ksh. 500</p>
                </div>
                <Button size="lg" className="flex-grow bg-primary hover:bg-primary/90 text-white font-bold h-14 rounded-xl">Register Now</Button>
              </div>
              <p className="text-center mt-4 text-sm text-slate-500 font-medium">Deadline: 18th March 2026</p>
            </div>
          </div>
        </div>
      </section>

      {/* Snapshot / Mission */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img src={programImage} alt="Mentorship Session" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-primary p-8 rounded-xl shadow-xl hidden md:block max-w-xs">
                <p className="text-white font-bold text-lg italic">
                  "When a generation is mentored and equipped right, a strong nation is built."
                </p>
              </div>
            </div>
            <div>
              <h4 className="text-secondary font-bold uppercase tracking-wider mb-2">Who We Are</h4>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-6">
                Cultivating Credibility & Structure in Leadership
              </h2>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                Student Empowerment Team Kenya (SET KENYA) is more than an organization; it is a catalyst for transformation. We bridge the gap between academic potential and real-world impact.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-primary shrink-0 mt-1" />
                  <span className="text-slate-700 font-medium">Structured Mentorship Programs</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-primary shrink-0 mt-1" />
                  <span className="text-slate-700 font-medium">Governance & Policy Training</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-primary shrink-0 mt-1" />
                  <span className="text-slate-700 font-medium">Community-Centered Impact Projects</span>
                </li>
              </ul>
              <Link href="/about">
                <Button variant="ghost" className="text-primary hover:text-primary/80 font-bold p-0 text-lg group">
                  Read our full story <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Programs Preview */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-heading font-bold text-slate-900 mb-4">Our Programs</h2>
            <p className="text-slate-600 text-lg">
              We design initiatives that equip young people with the tools they need to succeed in leadership, career, and civic duty.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <GraduationCap className="w-8 h-8 text-primary" />,
                title: "Campus Leadership",
                desc: "Training student leaders in governance, accountability, and ethical management across universities."
              },
              {
                icon: <Users className="w-8 h-8 text-secondary" />,
                title: "Mentorship Circle",
                desc: "Connecting students with industry professionals and alumni for career guidance and life coaching."
              },
              {
                icon: <Globe className="w-8 h-8 text-blue-600" />,
                title: "Civic Engagement",
                desc: "Mobilizing youth to participate in policy making, community service, and national development discourse."
              }
            ].map((program, i) => (
              <Card key={i} className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-6">
                    {program.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{program.title}</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {program.desc}
                  </p>
                  <Link href="/programs">
                    <span className="text-primary font-bold cursor-pointer hover:underline">Learn details &rarr;</span>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={vihigaImage} 
            alt="SET KENYA Impact in Vihiga" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/90 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-primary/50 to-primary"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
              <div className="text-5xl md:text-6xl font-heading font-bold text-white mb-2">50+</div>
              <div className="text-white/80 font-medium tracking-wide uppercase text-sm">Partner Institutions</div>
            </div>
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
              <div className="text-5xl md:text-6xl font-heading font-bold text-white mb-2">20k+</div>
              <div className="text-white/80 font-medium tracking-wide uppercase text-sm">Students Mentored</div>
            </div>
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
              <div className="text-5xl md:text-6xl font-heading font-bold text-white mb-2">47</div>
              <div className="text-white/80 font-medium tracking-wide uppercase text-sm">Counties Reached</div>
            </div>
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-400">
              <div className="text-5xl md:text-6xl font-heading font-bold text-white mb-2">10+</div>
              <div className="text-white/80 font-medium tracking-wide uppercase text-sm">Years of Impact</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-slate-900 rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
            
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
                Ready to Make a Difference?
              </h2>
              <p className="text-slate-300 text-lg mb-8">
                Whether you're a student looking to lead, or a partner looking to support, there is a place for you at SET KENYA.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/get-involved">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-6 rounded-full text-lg">
                    Join as Member
                  </Button>
                </Link>
                <Button 
                  size="lg" 
                  onClick={() => setIsDonateModalOpen(true)}
                  className="bg-accent hover:bg-accent/90 text-slate-900 font-bold px-8 py-6 rounded-full text-lg shadow-xl hover:shadow-2xl transition-all"
                >
                  <Heart className="mr-2 fill-current" size={20} /> Support Us
                </Button>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 font-bold px-8 py-6 rounded-full text-lg">
                    Partner With Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
