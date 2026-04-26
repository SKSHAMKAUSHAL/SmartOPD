import { useState, useEffect, useCallback } from "react";
import { Users, Clock, Building2, Stethoscope, Search, ListOrdered, ArrowRight } from "lucide-react";
import PublicLayout from "@/components/PublicLayout";
import { queueService } from "@/services/queueService";
import { departmentService } from "@/services/departmentService";
import { QueueState, Department, Doctor, QueueEntry } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

export const QueueDashboard = () => {
  const [queue, setQueue] = useState<QueueState | null>(null);
  const [entries, setEntries] = useState<QueueEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedDept, setSelectedDept] = useState("");
  const [selectedDoc, setSelectedDoc] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    departmentService.getDepartments().then((depts) => {
      setDepartments(depts);
      if (depts.length > 0) setSelectedDept(depts[0].id);
    });
  }, []);

  useEffect(() => {
    if (selectedDept) {
      departmentService.getDoctors(selectedDept).then((docs) => {
        setDoctors(docs);
        if (docs.length > 0) {
          setSelectedDoc(docs[0].id);
        } else {
          setSelectedDoc("");
        }
      });
    }
  }, [selectedDept]);

  const fetchQueue = useCallback(async () => {
    if (!selectedDoc) return;
    const data = await queueService.getQueueStatus(selectedDept, selectedDoc);
    const entryData = await queueService.getQueueEntries(selectedDoc);
    setQueue(data);
    setEntries(entryData);
    setLoading(false);
  }, [selectedDept, selectedDoc]);

  useEffect(() => {
    if (selectedDoc) {
      setLoading(true);
      fetchQueue();
      const interval = setInterval(fetchQueue, 5000);
      return () => clearInterval(interval);
    } else {
      setQueue(null);
      setEntries([]);
      setLoading(false);
    }
  }, [selectedDoc, fetchQueue]);

  const selectedDoctorName = doctors.find((d) => d.id === selectedDoc)?.name || "Select a Doctor";
  const selectedDepartmentName = departments.find((d) => d.id === selectedDept)?.name || "Select Department";

  const performSearch = async () => {
    if (!searchQuery.trim()) return;

    const tokenNumber = parseInt(searchQuery.trim().replace(/\D/g, ''), 10);
    if (isNaN(tokenNumber)) {
      toast.error("Please enter a valid token number");
      return;
    }
    
    const result = await queueService.searchToken(tokenNumber);
    if (result) {
      // Fetch doctors for the new department first to ensure we can select the doctor
      const docs = await departmentService.getDoctors(result.departmentId);
      setDoctors(docs);
      setSelectedDept(result.departmentId);
      setSelectedDoc(result.doctorId);
      setSearchQuery("");
      toast.success(`Found token ${tokenNumber}`);
    } else {
      toast.error("Token not found or already completed");
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      performSearch();
    }
  };

  const nextTokens = entries.filter((e) => e.status === "waiting");
  
  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-8 md:py-12 flex flex-col gap-8">
      {/* Header & Controls */}
        <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-xs font-semibold text-green-600 uppercase tracking-wider">Live Updates Active</span>
              <span className="text-sm font-normal text-muted-foreground ml-2">• Last updated just now</span>
            </div>
            <h1 className="text-3xl font-semibold font-sans tracking-tight text-foreground">Queue Status</h1>
          </div>
          
          {/* Filters & Search */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative w-full sm:w-auto">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <select
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  className="w-full sm:w-48 pl-10 pr-8 py-2.5 bg-card border border-border rounded-lg text-sm text-foreground focus:ring-2 focus:ring-primary focus:border-primary appearance-none cursor-pointer"
                >
                  {departments.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
                <span className="absolute right-3 top-1/2 -translate-y-1/2 border-l border-b border-muted-foreground w-2 h-2 -rotate-45 pointer-events-none mt-[-2px]"></span>
              </div>
              <div className="relative w-full sm:w-auto">
                <Stethoscope className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <select
                  value={selectedDoc}
                  onChange={(e) => setSelectedDoc(e.target.value)}
                  className="w-full sm:w-48 pl-10 pr-8 py-2.5 bg-card border border-border rounded-lg text-sm text-foreground focus:ring-2 focus:ring-primary focus:border-primary appearance-none cursor-pointer"
                >
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
                <span className="absolute right-3 top-1/2 -translate-y-1/2 border-l border-b border-muted-foreground w-2 h-2 -rotate-45 pointer-events-none mt-[-2px]"></span>
              </div>
            </div>
            <div className="w-full sm:w-72 flex shadow-sm">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <input
                  className="w-full pl-9 pr-4 py-2.5 bg-card border border-border border-r-0 rounded-l-lg text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary focus:border-primary focus:z-10 relative"
                  placeholder="Find token number..."
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearchKeyDown}
                />
              </div>
              <button 
                onClick={performSearch}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2.5 border border-primary rounded-r-lg flex items-center justify-center transition-colors focus:ring-2 focus:ring-primary focus:outline-none focus:z-10 relative font-medium text-sm"
                aria-label="Search"
              >
                Search
              </button>
            </div>
          </div>
        </header>

        {loading ? (
          <div className="space-y-4">
            <Skeleton className="h-64 rounded-xl" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Skeleton className="h-24 rounded-xl" />
              <Skeleton className="h-24 rounded-xl" />
            </div>
          </div>
        ) : queue ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Current Token Display (Col 8) */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              {/* Hero Token Card */}
              <div className="bg-card border border-border rounded-xl p-8 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[400px]">
                {/* Decorative Background element */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none"></div>
                <div className="z-10 flex flex-col items-center">
                  <span className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">Now Serving</span>
                  <div className="bg-primary text-primary-foreground rounded-xl px-16 py-8 mb-8 shadow-md border border-primary/20">
                    <span className="text-6xl md:text-[4rem] font-bold leading-none tracking-tight block">
                      {queue.currentToken > 0 ? queue.currentToken : "None"}
                    </span>
                  </div>
                  <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
                    <div className="flex flex-col items-center md:items-end md:border-r border-border md:pr-8">
                      <span className="text-xl font-semibold text-foreground">{selectedDoctorName}</span>
                      <span className="text-sm text-muted-foreground">{selectedDepartmentName}</span>
                    </div>
                    <div className="flex flex-col items-center md:items-start md:pl-4">
                      <span className="text-xs font-semibold text-muted-foreground uppercase mb-1">Proceed To</span>
                      <span className="text-2xl font-semibold text-primary">Consultation</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Secondary Metric Cards Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-xl p-6 shadow-sm flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1">Est. Wait per Patient</span>
                    <span className="text-xl font-semibold text-foreground">~10 Mins</span>
                  </div>
                </div>
                <div className="bg-card border border-border rounded-xl p-6 shadow-sm flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1">Patients Waiting</span>
                    <span className="text-xl font-semibold text-foreground">{queue.waitingCount}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Up Next Sidebar (Col 4) */}
            <div className="lg:col-span-4 bg-card border border-border rounded-xl shadow-sm flex flex-col overflow-hidden max-h-[600px]">
              <div className="p-6 border-b border-border bg-muted/20">
                <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                  <ListOrdered className="w-5 h-5 text-muted-foreground" />
                  Up Next
                </h2>
                <p className="text-sm text-muted-foreground mt-1">Tokens approaching soon</p>
              </div>
              <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
                {nextTokens.length === 0 ? (
                  <div className="text-center p-6 text-muted-foreground">
                    No patients waiting.
                  </div>
                ) : (
                  nextTokens.map((token, index) => (
                    <div 
                      key={token.tokenNumber}
                      className={`p-4 rounded-lg flex items-center justify-between transition-colors ${
                        index === 0 
                        ? "bg-background border border-border shadow-sm" 
                        : "bg-muted/30 hover:bg-muted/50"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          index === 0 
                          ? "bg-primary/20 text-primary font-semibold text-lg" 
                          : "bg-muted text-muted-foreground font-medium text-sm"
                        }`}>
                          {index + 1}
                        </div>
                        <div className="flex flex-col">
                          <span className={`${index === 0 ? "text-lg font-semibold" : "text-base font-medium"} text-foreground`}>
                            {token.tokenNumber}
                          </span>
                          {index === 0 && <span className="text-sm text-muted-foreground">Please prepare</span>}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`block ${index === 0 ? "text-sm font-medium text-primary" : "text-sm text-muted-foreground"}`}>
                          Est. {token.estimatedWaitMinutes} min
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div className="p-4 border-t border-border bg-muted/20 text-center">
                <button className="text-sm font-medium text-primary hover:underline flex items-center justify-center gap-1 w-full">
                  View Full Queue
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : null}
    </div>
  );
};

const QueueStatus = () => {
  return (
    <PublicLayout>
      <QueueDashboard />
    </PublicLayout>
  );
};

export default QueueStatus;
