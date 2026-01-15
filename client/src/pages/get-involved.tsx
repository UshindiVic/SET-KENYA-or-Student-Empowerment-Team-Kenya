import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";

export default function GetInvolved() {
  return (
    <Layout>
      <section className="bg-secondary py-32">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">Join the Movement</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Your journey to leadership and impact starts here.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="grid md:grid-cols-3 bg-slate-50 border-b border-slate-100">
              <button className="p-6 font-bold text-primary border-b-2 border-primary bg-white">Membership</button>
              <button className="p-6 font-bold text-slate-500 hover:text-slate-800">Volunteer</button>
              <button className="p-6 font-bold text-slate-500 hover:text-slate-800">Partner</button>
            </div>
            
            <div className="p-8 md:p-12">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Become a Member</h2>
                <p className="text-slate-600">Join a network of over 5,000 visionary youth leaders.</p>
              </div>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="Jane" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="jane@example.com" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="+254..." />
                </div>

                <div className="space-y-2">
                  <Label>Current Status</Label>
                  <RadioGroup defaultValue="student">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="student" id="student" />
                      <Label htmlFor="student">University Student</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="highschool" id="highschool" />
                      <Label htmlFor="highschool">High School Student</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="professional" id="professional" />
                      <Label htmlFor="professional">Young Professional</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="motivation">Why do you want to join SET KENYA?</Label>
                  <Textarea id="motivation" placeholder="Tell us about your leadership goals..." />
                </div>

                <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white font-bold">Submit Application</Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
