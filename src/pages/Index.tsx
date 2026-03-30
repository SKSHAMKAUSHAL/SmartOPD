import { Link } from "react-router-dom";
import { Users, Clock, Shield, CheckCircle2, Activity, ArrowRight, ActivitySquare, Stethoscope, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import PublicLayout from "@/components/PublicLayout";

const Index = () => {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background">
        {/* Subtle background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-background -z-10" />
        
        <div className="container py-20 md:py-32 max-w-5xl mx-auto px-4 relative">
          <div className="text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="text-5xl md:text-7xl font-extrabold text-foreground tracking-tight leading-[1.1]">
              Wait Less. <span className="text-primary italic inline-block hover:scale-110 transition-transform cursor-default">See More.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground/80 leading-relaxed max-w-2xl mx-auto">
              SmartOPD lets patients register online, get a real-time token, and arrive just when the doctor is ready. Skip the crowded waiting rooms and take back your time.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button asChild size="lg" className="h-14 px-8 text-base rounded-xl shadow-lg shadow-primary/25 transition-all hover:scale-105 active:scale-95 group">
                <Link to="/register">
                  Register as Patient
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-14 px-8 text-base rounded-xl border-2 hover:bg-muted transition-all hover:scale-105 active:scale-95">
                <Link to="/queue">
                  Check Live Queue
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-muted/30 border-y">
        <div className="container py-12 max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-border">
            <div className="text-center flex flex-col items-center pt-4 md:pt-0 group hover:scale-110 transition-transform duration-300 cursor-default">
              <div className="text-5xl font-bold tracking-tighter text-foreground mb-2 group-hover:text-primary transition-colors">10k+</div>
              <p className="text-muted-foreground font-medium group-hover:text-foreground transition-colors">Patients Registered</p>
            </div>
            <div className="text-center flex flex-col items-center pt-4 md:pt-0 group hover:scale-110 transition-transform duration-300 cursor-default">
              <div className="text-5xl font-bold tracking-tighter text-foreground mb-2 group-hover:text-primary transition-colors">50+</div>
              <p className="text-muted-foreground font-medium group-hover:text-foreground transition-colors">Verified Doctors</p>
            </div>
            <div className="text-center flex flex-col items-center pt-4 md:pt-0 group hover:scale-110 transition-transform duration-300 cursor-default">
              <div className="text-5xl font-bold tracking-tighter text-foreground mb-2 group-hover:text-primary transition-colors">30m</div>
              <p className="text-muted-foreground font-medium group-hover:text-foreground transition-colors">Average Time Saved</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - Cards */}
      <section className="bg-background py-24 overflow-hidden">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center space-y-4 mb-16 relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">How it works</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">Three simple steps to a seamless doctor visit.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-[45px] left-[15%] right-[15%] h-0.5 bg-border -z-10" />

            <div className="group bg-card p-8 rounded-2xl border shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative cursor-default">
              <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">1</div>
              <h3 className="text-xl font-bold text-foreground mb-3 text-center group-hover:text-primary transition-colors">Register Online</h3>
              <p className="text-muted-foreground text-center">Enter your details and pick your doctor in under 30 seconds. No apps needed.</p>
            </div>

            <div className="group bg-card p-8 rounded-2xl border shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative cursor-default delay-75">
              <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">2</div>
              <h3 className="text-xl font-bold text-foreground mb-3 text-center group-hover:text-primary transition-colors">Get Your Token</h3>
              <p className="text-muted-foreground text-center">Receive an instant digital token number and your live position in the queue.</p>
            </div>

            <div className="group bg-card p-8 rounded-2xl border shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative cursor-default delay-150">
              <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">3</div>
              <h3 className="text-xl font-bold text-foreground mb-3 text-center group-hover:text-primary transition-colors">Arrive Only When Called</h3>
              <p className="text-muted-foreground text-center">Monitor the queue in real-time and head to the clinic exactly when it's your turn.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Feature Sections */}
      <section className="py-24 bg-muted/20 border-t">
        <div className="container max-w-6xl mx-auto px-4">
          {/* For Doctors */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24 cursor-default group/section">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute inset-0 bg-primary/10 rounded-3xl transform -rotate-3 scale-105 -z-10 transition-transform duration-700 group-hover/section:rotate-0" />
              <img 
                src="/image.png" 
                alt="Doctor dashboard overview" 
                loading="lazy"
                decoding="async"
                className="w-full rounded-2xl shadow-2xl border bg-background hover:scale-[1.02] transition-transform duration-500"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none'; // fallback for missing image
                }}
              />
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm mb-4 font-semibold hover:shadow-md transition-shadow">
                  <Stethoscope className="w-4 h-4 animate-pulse" /> Provider Benefits
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Why doctors trust it</h2>
                <p className="text-muted-foreground mt-4 text-lg">Streamline your clinic operations and keep patients happy with predictable scheduling.</p>
              </div>
              
              <div className="space-y-2 -ml-4">
                <div className="group flex gap-4 p-4 rounded-xl hover:bg-background hover:shadow-sm transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                    <Shield className="w-6 h-6 text-primary group-hover:-rotate-12 transition-transform" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">Secure & Compliant</h3>
                    <p className="text-muted-foreground">Patient data goes nowhere. Complies with required privacy standards securely.</p>
                  </div>
                </div>
                <div className="group flex gap-4 p-4 rounded-xl hover:bg-background hover:shadow-sm transition-all duration-300 delay-75">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                    <Users className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">Reduces No-Shows</h3>
                    <p className="text-muted-foreground">When patients monitor wait times, they show up accurately. No wasted slots.</p>
                  </div>
                </div>
                <div className="group flex gap-4 p-4 rounded-xl hover:bg-background hover:shadow-sm transition-all duration-300 delay-150">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                    <Activity className="w-6 h-6 text-primary group-hover:rotate-90 transition-transform duration-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">Better Workflow</h3>
                    <p className="text-muted-foreground">Simple tools. Easy for staff. Integrates perfectly with any busy clinic environment.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* For Patients */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center cursor-default group/section2">
            <div className="space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm mb-4 font-semibold hover:shadow-md transition-shadow">
                  <Smartphone className="w-4 h-4 animate-bounce" /> Patient Benefits
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Why patients prefer it</h2>
                <p className="text-muted-foreground mt-4 text-lg">Enjoy a modern healthcare experience entirely from your phone browser.</p>
              </div>
              
              <div className="space-y-2 -ml-4">
                <div className="group flex gap-4 p-4 rounded-xl hover:bg-background hover:shadow-sm transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                    <Clock className="w-6 h-6 text-primary group-hover:rotate-180 transition-transform duration-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">No More Wasted Time</h3>
                    <p className="text-muted-foreground">Come to the clinic when it's your turn, not two hours early to reserve a spot.</p>
                  </div>
                </div>
                <div className="group flex gap-4 p-4 rounded-xl hover:bg-background hover:shadow-sm transition-all duration-300 delay-75">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                    <CheckCircle2 className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">Live Tracking</h3>
                    <p className="text-muted-foreground">Check the public display board from home. Know exactly who is ahead of you.</p>
                  </div>
                </div>
                <div className="group flex gap-4 p-4 rounded-xl hover:bg-background hover:shadow-sm transition-all duration-300 delay-150">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                    <Shield className="w-6 h-6 text-primary group-hover:-rotate-12 transition-transform" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">Safer Waiting</h3>
                    <p className="text-muted-foreground">Avoid sitting in crowded, contagious waiting rooms. Wait comfortably at home or in your car.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/10 rounded-3xl transform rotate-3 scale-105 -z-10 transition-transform duration-700 group-hover/section2:rotate-0" />
              <img 
                src="/image2.png" 
                alt="Patient tracking queue on mobile" 
                loading="lazy"
                decoding="async"
                className="w-full rounded-2xl shadow-2xl border bg-background hover:scale-[1.02] transition-transform duration-500"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none'; // fallback for missing image
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground relative overflow-hidden group">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        <div className="container py-24 max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight group-hover:scale-[1.02] transition-transform duration-500">Ready to clear your waiting room?</h2>
          <p className="text-xl opacity-90 mb-10 font-medium delay-100 transition-all">Join thousands of patients and doctors making healthcare simpler.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="h-14 px-10 text-base rounded-xl shadow-lg hover:scale-110 active:scale-95 transition-all duration-300 group/btn">
              <Link to="/register">
                Register as Patient
                <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-14 px-10 text-base rounded-xl bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-white hover:scale-105 active:scale-95 transition-all duration-300">
              <Link to="/admin/login">
                Clinic / Admin Login
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Simple Footer Info */}
      <section className="bg-card py-12 border-t">
        <div className="container max-w-5xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-muted-foreground text-sm">
            <div className="flex items-center gap-2 font-medium hover:text-primary transition-colors cursor-pointer">
              <ActivitySquare className="w-5 h-5 text-primary" />
              <span className="text-foreground">SmartOPD</span>
            </div>
            <p>Built for real clinics. Trusted by doctors and patients.</p>
            <div className="flex gap-4">
              <span className="flex items-center gap-1 hover:text-foreground cursor-default transition-colors"><Shield className="w-4 h-4"/> Encrypted</span>
              <span className="flex items-center gap-1 hover:text-foreground cursor-default transition-colors"><Shield className="w-4 h-4"/> Privacy First</span>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default Index;
