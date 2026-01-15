import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import communityImage from "@assets/generated_images/community_impact_and_volunteering_in_kenya.png";

export default function Impact() {
  return (
    <Layout>
      <section className="relative h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <img src={communityImage} alt="Community Impact" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/70"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-6">Measuring Change</h1>
          <p className="text-xl text-slate-200 max-w-2xl mx-auto">
            We believe in tangible results. Every number represents a life transformed, a leader equipped, and a community uplifted.
          </p>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
             <div className="text-center p-8 bg-slate-50 rounded-2xl">
               <div className="text-4xl md:text-5xl font-heading font-bold text-primary mb-2">47</div>
               <div className="text-slate-600 font-medium">Counties Reached</div>
             </div>
             <div className="text-center p-8 bg-slate-50 rounded-2xl">
               <div className="text-4xl md:text-5xl font-heading font-bold text-secondary mb-2">150+</div>
               <div className="text-slate-600 font-medium">School Visits</div>
             </div>
             <div className="text-center p-8 bg-slate-50 rounded-2xl">
               <div className="text-4xl md:text-5xl font-heading font-bold text-blue-600 mb-2">20,000+</div>
               <div className="text-slate-600 font-medium">Youth Members</div>
             </div>
             <div className="text-center p-8 bg-slate-50 rounded-2xl">
               <div className="text-4xl md:text-5xl font-heading font-bold text-green-600 mb-2">10k+</div>
               <div className="text-slate-600 font-medium">Trees Planted</div>
             </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-8 text-center">Stories of Change</h2>
            <div className="space-y-12">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="w-full md:w-1/3 bg-slate-200 aspect-[4/3] rounded-xl shrink-0"></div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">"SET KENYA gave me a voice."</h3>
                  <p className="text-slate-600 italic mb-4">
                    "Before joining the Campus Ambassadors program, I was shy and unsure of my potential. Through the training, I learned public speaking and project management. Today, I am the Student Council President at my university."
                  </p>
                  <p className="font-bold text-primary">— Sarah M., University of Nairobi</p>
                </div>
              </div>
              
              <hr className="border-slate-100" />

              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="w-full md:w-1/3 bg-slate-200 aspect-[4/3] rounded-xl shrink-0"></div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Community Transformation</h3>
                  <p className="text-slate-600 italic mb-4">
                    "The mentorship tour to our high school in Turkana was life-changing. We rarely get visitors who encourage us to pursue STEM. Because of SET KENYA, 15 of us started a coding club."
                  </p>
                  <p className="font-bold text-primary">— James O., High School Student</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-white text-center">
        <div className="container mx-auto px-4 md:px-6">
           <h2 className="text-3xl font-heading font-bold mb-6">Read Our Annual Reports</h2>
           <p className="text-white/80 mb-8 max-w-xl mx-auto">Download our detailed impact reports to see how we utilize resources and track our progress.</p>
           <div className="flex justify-center gap-4">
             <Button variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary">2024 Impact Report</Button>
             <Button variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary">2023 Impact Report</Button>
           </div>
        </div>
      </section>
    </Layout>
  );
}
