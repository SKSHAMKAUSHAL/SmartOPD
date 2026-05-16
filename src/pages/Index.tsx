import { Link } from "react-router-dom";
import { Users, Clock, Shield, CheckCircle2, Activity, ArrowRight, ActivitySquare, Stethoscope, Smartphone, Monitor, Database, UserPlus, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import PublicLayout from "@/components/PublicLayout";
import { QueueDashboard } from "./QueueStatus";

const FeatureCard = ({ icon: Icon, title, description, linkTo, linkText }: any) => (
  <div className="group bg-card p-8 rounded-2xl border border-border/50 shadow-sm hover:shadow-xl hover:border-primary/20 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden flex flex-col h-full">
    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-150 duration-500 pointer-events-none text-primary">
      <Icon className="w-32 h-32" />
    </div>
    <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 shadow-inner">
      <Icon className="w-7 h-7" />
    </div>
    <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">{title}</h3>
    <p className="text-muted-foreground mb-8 text-base leading-relaxed flex-grow">{description}</p>
    <div className="mt-auto">
      <Button asChild variant="ghost" className="group/btn p-0 hover:bg-transparent text-primary hover:text-primary/80 transition-colors">
        <Link to={linkTo} className="flex items-center text-sm font-semibold uppercase tracking-wider">
          {linkText}
          <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-2 transition-transform duration-300" />
        </Link>
      </Button>
    </div>
  </div>
);

const Index = () => {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center flex-col justify-center">
        {/* Background Image Setup */}
        <div 
          className="absolute inset-0 -z-20"
          style={{
            backgroundImage: 'url("/imag1.png")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        />
        {/* Gradient overlays to make text pop while keeping image visible */}
        <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] -z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent -z-10" />
        
        <div className="container py-20 max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background/80 backdrop-blur-md text-primary text-sm font-semibold mb-4 border border-primary/20 shadow-sm">
              <Zap className="w-4 h-4" /> 
              Next-Gen Clinic Management
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-foreground tracking-tight leading-[1.1]">
              Zero Waiting. <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">Infinite Care.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              SmartOPD revolutionizes the patient experience. Register from home, get a digital token, track the live queue, and step into the clinic exactly when the doctor is ready.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button asChild size="lg" className="h-14 px-8 text-base rounded-xl shadow-xl shadow-primary/25 hover:shadow-primary/40 transition-all hover:-translate-y-1 group">
                <Link to="/register">
                  Book Appointment Now
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-14 px-8 text-base rounded-xl border-2 hover:bg-muted transition-all hover:-translate-y-1">
                <Link to="/queue">
                  View Live Queue
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive Platform Overview */}
      <section className="py-24 bg-muted/30 border-y relative">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">One Platform. Every Role.</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              SmartOPD isn't just a queue. It's a complete ecosystem designed for patients, doctors, and clinic administrators.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon={UserPlus}
              title="Patient Registration"
              description="Seamless self-registration portal. Patients can select their department, choose a doctor, and receive an instant digital token without waiting in line."
              linkTo="/register"
              linkText="Try Registration"
            />
            <FeatureCard 
              icon={Smartphone}
              title="Live Queue Status"
              description="Real-time public dashboard. Patients can track their token progress, view estimated wait times, and search globally for their exact status."
              linkTo="/queue"
              linkText="View Live Queue"
            />
            <FeatureCard 
              icon={Stethoscope}
              title="Doctor Dashboard"
              description="Dedicated interface for doctors to manage their active queue, call the next patient, skip no-shows, and complete consultations efficiently."
              linkTo="/admin/login"
              linkText="Doctor Login"
            />
            <FeatureCard 
              icon={Database}
              title="Admin Control"
              description="Powerful administrative tools. Manage staff, view audit logs, control clinic settings, and oversee the entire operation from a single dashboard."
              linkTo="/admin/login"
              linkText="Admin Portal"
            />
          </div>
        </div>
      </section>

      {/* Live Queue Embed Section */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="container max-w-7xl mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
              <Monitor className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">Experience it Live</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              This is the exact interface your patients will see on their phones or on the clinic TV displays. It updates instantly.
            </p>
          </div>
          
          <div className="bg-card/50 rounded-3xl border border-border/50 shadow-2xl p-2 md:p-4 backdrop-blur-sm relative z-10">
            {/* Window Controls Decoration */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50 mb-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <div className="ml-4 text-xs text-muted-foreground font-mono bg-muted px-2 py-1 rounded-md">smartopd.clinic/queue</div>
            </div>
            {/* The actual Queue Dashboard */}
            <div className="pointer-events-auto">
              <QueueDashboard />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - Visual Steps */}
      <section className="bg-muted/20 py-24 border-t">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">How it works for Patients</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">Three simple steps to a stress-free doctor visit.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-[45px] left-[15%] right-[15%] h-1 bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20 rounded-full -z-10" />

            <div className="group text-center">
              <div className="w-24 h-24 rounded-2xl bg-background border-2 border-primary shadow-lg flex items-center justify-center text-3xl font-black text-primary mx-auto mb-6 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">1</div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Register Online</h3>
              <p className="text-muted-foreground">Enter details and pick a doctor in under 30 seconds. No apps needed.</p>
            </div>

            <div className="group text-center delay-75">
              <div className="w-24 h-24 rounded-2xl bg-background border-2 border-primary shadow-lg flex items-center justify-center text-3xl font-black text-primary mx-auto mb-6 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">2</div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Get Digital Token</h3>
              <p className="text-muted-foreground">Receive an instant token number and see your live position in the queue.</p>
            </div>

            <div className="group text-center delay-150">
              <div className="w-24 h-24 rounded-2xl bg-background border-2 border-primary shadow-lg flex items-center justify-center text-3xl font-black text-primary mx-auto mb-6 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">3</div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Arrive Just in Time</h3>
              <p className="text-muted-foreground">Monitor the queue remotely and head to the clinic exactly when it's your turn.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent opacity-50" />
        <div className="container py-24 max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Ready to clear your waiting room?</h2>
          <p className="text-xl opacity-90 mb-10 font-medium">Join thousands of patients and doctors making healthcare simpler and smarter.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="h-14 px-10 text-lg rounded-xl shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 text-primary">
              <Link to="/register">
                Register as Patient
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-14 px-10 text-lg rounded-xl bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground hover:scale-105 active:scale-95 transition-all duration-300">
              <Link to="/admin/login">
                Staff Login
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer Info */}
      <section className="bg-card py-12 border-t">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-muted-foreground text-sm">
            <div className="flex items-center gap-2 font-bold text-lg hover:text-primary transition-colors cursor-pointer text-foreground">
              <ActivitySquare className="w-6 h-6 text-primary" />
              <span>SmartOPD</span>
            </div>
            <p className="font-medium text-center md:text-left">Built for real clinics. Trusted by doctors and patients.</p>
            <div className="flex gap-6">
              <span className="flex items-center gap-1.5 hover:text-primary cursor-default transition-colors font-medium"><Shield className="w-4 h-4"/> Enterprise Security</span>
              <span className="flex items-center gap-1.5 hover:text-primary cursor-default transition-colors font-medium"><CheckCircle2 className="w-4 h-4"/> 99.9% Uptime</span>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default Index;
