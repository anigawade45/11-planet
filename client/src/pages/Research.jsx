import React, { useState, useEffect, useCallback } from "react";
import { useAuth } from "@clerk/clerk-react";
import { motion, AnimatePresence } from "framer-motion";
import api from "@/lib/api";
import ResearchTable from "@/components/research/ResearchTable";
import ResearchSubmitForm from "@/components/research/ResearchSubmitForm";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { 
    LayoutGrid, 
    PlusCircle, 
    Search, 
    Filter, 
    ArrowRight, 
    Lock,
    Sparkles,
    FileText,
    PieChart,
    Users
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const DUMMY_SUBMISSIONS = [
  {
    _id: "1",
    title: "Deep Learning Architectures for Real-time Object Detection in Edge Devices",
    documentType: "Research Paper",
    status: "Published",
    createdAt: "2024-03-15T10:00:00Z",
    abstract: "This research explores optimized convolutional neural network architectures specifically designed for edge computing environments with limited computational resources. We propose a novel pruning technique that reduces model size by 40% while maintaining 95% accuracy on standard benchmarks.",
    authors: ["Aniket Gaikwad", "Dr. Sarah Johnson"],
    guideName: "Prof. Robert Wilson",
    pdfUrl: "#",
  },
  {
    _id: "2",
    title: "Sustainable Urban Planning: Integrating Green Spaces in Metropolis Design",
    documentType: "Final Report",
    status: "Pending",
    createdAt: "2024-03-28T14:30:00Z",
    abstract: "A comprehensive study on the impact of vertical gardens and decentralized parks on city microclimates. The report suggests a mathematical model for optimal green space distribution to reduce the urban heat island effect by up to 3 degrees Celsius.",
    authors: ["Aniket Gaikwad"],
    guideName: "Ar. Meera Reddy",
    pdfUrl: "#",
  },
  {
    _id: "3",
    title: "Blockchain in Supply Chain: Transparency and Ethical Sourcing",
    documentType: "Journal",
    status: "Under Review",
    createdAt: "2024-04-01T09:15:00Z",
    abstract: "Investigating the implementation of Hyperledger Fabric in tracking raw material provenance in the textile industry. This paper discusses the technical hurdles and social benefits of creating an immutable ledger for consumer transparency.",
    authors: ["Aniket Gaikwad", "James Miller", "Priya Das"],
    guideName: "Dr. Alan Turing",
    pdfUrl: "#",
  },
];

const Research = () => {
  const { isLoaded, isSignedIn } = useAuth();
  const [activeTab, setActiveTab] = useState("my-submissions");
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSubmissions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get("/research/my");
      setSubmissions(response.data?.data || DUMMY_SUBMISSIONS);
    } catch (err) {
      console.warn("Backend not active, using dummy data");
      setSubmissions(DUMMY_SUBMISSIONS);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isSignedIn) {
      fetchSubmissions();
    }
  }, [isSignedIn, fetchSubmissions]);

  if (!isLoaded) {
    return (
      <div className="container mx-auto px-6 py-24 min-h-screen">
          <Skeleton className="h-12 w-64 mb-12 rounded-2xl" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 rounded-3xl" />)}
          </div>
          <Skeleton className="h-[600px] w-full rounded-3xl" />
      </div>
    );
  }

  if (!isSignedIn) {
    return (
      <div className="container mx-auto px-6 py-32 flex flex-col items-center justify-center min-h-[80vh] text-center">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-8 relative">
            <Lock className="h-10 w-10 text-muted-foreground" />
            <div className="absolute inset-0 border-2 border-dashed border-primary/30 rounded-full animate-spin-slow" />
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">Research Access Restricted</h1>
        <p className="text-xl text-muted-foreground max-w-md mb-12 leading-relaxed">
          Please sign in to access your personal research dashboard and manage your submissions.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="rounded-full px-10 h-14 text-lg font-bold shadow-xl shadow-primary/20" asChild>
                <a href="/sign-in">Sign In Now</a>
            </Button>
            <Button variant="ghost" size="lg" className="rounded-full px-10 h-14 text-lg font-bold" asChild>
                <a href="/">Return Home</a>
            </Button>
        </div>
      </div>
    );
  }

  const handleDelete = (id) => {
    setSubmissions((prev) => prev.filter((s) => s._id !== id));
    toast.success("Submission deleted successfully");
  };

  const handleDownload = (url) => {
    if (!url) {
        toast.error("File URL not available");
        return;
    }
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-background via-muted/30 to-background">
      <div className="container mx-auto px-6 pt-32 pb-24">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
                <Sparkles className="h-3 w-3" /> Dashboard
             </div>
             <h1 className="text-5xl font-black tracking-tighter">Research Hub</h1>
             <p className="text-xl text-muted-foreground font-medium max-w-xl">
               Manage your academic journey, track your publication progress and submit groundbreaking work.
             </p>
          </div>
          
          {/* Dashboard Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-3xl border bg-card/50 backdrop-blur-sm group hover:scale-105 transition-all">
                  <p className="text-[10px] font-bold uppercase text-muted-foreground mb-1 flex items-center gap-2">
                    <FileText className="h-3 w-3 text-violet-500" /> Documents
                  </p>
                  <p className="text-2xl font-black">{submissions.length}</p>
              </div>
              <div className="p-4 rounded-3xl border bg-card/50 backdrop-blur-sm group hover:scale-105 transition-all">
                  <p className="text-[10px] font-bold uppercase text-muted-foreground mb-1 flex items-center gap-2">
                    <PieChart className="h-3 w-3 text-emerald-500" /> Pending
                  </p>
                  <p className="text-2xl font-black">{submissions.filter(s => s.status?.toLowerCase() === 'pending').length}</p>
              </div>
              <div className="hidden sm:block p-4 rounded-3xl border bg-card/50 backdrop-blur-sm group hover:scale-105 transition-all">
                  <p className="text-[10px] font-bold uppercase text-muted-foreground mb-1 flex items-center gap-2">
                    <Users className="h-3 w-3 text-blue-500" /> Authorship
                  </p>
                  <p className="text-2xl font-black">{(submissions.reduce((acc, curr) => acc + (curr.authors?.length || 0), 0) / (submissions.length || 1)).toFixed(1)}</p>
              </div>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-col gap-12">
            <div className="flex items-center justify-between border-b pb-1">
                <div className="flex items-center gap-8">
                    <button
                        onClick={() => setActiveTab("my-submissions")}
                        className={cn(
                            "relative py-4 text-sm font-bold uppercase tracking-widest transition-all",
                            activeTab === "my-submissions" ? "text-primary" : "text-muted-foreground hover:text-foreground"
                        )}
                    >
                        My Submissions
                        {activeTab === "my-submissions" && (
                            <motion.div layoutId="active-tab" className="absolute bottom-0 inset-x-0 h-1 bg-primary rounded-full shadow-lg shadow-primary/40" />
                        )}
                    </button>
                    <button
                        onClick={() => setActiveTab("submit-new")}
                        className={cn(
                            "relative py-4 text-sm font-bold uppercase tracking-widest transition-all",
                            activeTab === "submit-new" ? "text-primary" : "text-muted-foreground hover:text-foreground"
                        )}
                    >
                        Submit New
                        {activeTab === "submit-new" && (
                            <motion.div layoutId="active-tab" className="absolute bottom-0 inset-x-0 h-1 bg-primary rounded-full shadow-lg shadow-primary/40" />
                        )}
                    </button>
                </div>

                {activeTab === "my-submissions" && (
                    <div className="hidden md:flex items-center gap-2">
                        <Button variant="outline" size="sm" className="rounded-full h-10 px-6 gap-2 border-muted-foreground/20 text-muted-foreground">
                            <Search className="h-4 w-4" /> Search
                        </Button>
                        <Button variant="outline" size="sm" className="rounded-full h-10 px-6 gap-2 border-muted-foreground/20 text-muted-foreground">
                            <Filter className="h-4 w-4" /> Filter
                        </Button>
                    </div>
                )}
            </div>

            <div className="relative min-h-[600px]">
                <AnimatePresence mode="wait">
                    {activeTab === "my-submissions" ? (
                        <motion.div
                            key="my-submissions"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -30 }}
                            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        >
                            {error ? (
                                <div className="flex flex-col items-center justify-center py-32 text-center bg-card/20 rounded-3xl border border-dashed border-red-500/20">
                                    <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
                                        <Filter className="h-10 w-10 text-red-500" />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-2">Something went wrong</h3>
                                    <p className="text-muted-foreground mb-8 max-w-sm">{error}</p>
                                    <Button 
                                        onClick={fetchSubmissions} 
                                        className="rounded-full h-12 px-10 font-bold shadow-lg shadow-primary/20"
                                    >
                                        Try Again
                                    </Button>
                                </div>
                            ) : (
                                <ResearchTable
                                    submissions={submissions}
                                    loading={loading}
                                    onDelete={handleDelete}
                                    onDownload={handleDownload}
                                    onSwitchTab={(tab) => setActiveTab(tab)}
                                />
                            )}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="submit-new"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <div className="mb-12">
                                <h3 className="text-3xl font-black mb-2 flex items-center gap-3">
                                    Submit Research <ArrowRight className="h-8 w-8 text-primary" />
                                </h3>
                                <p className="text-muted-foreground font-medium">Follow the steps below to upload your research document and metadata.</p>
                            </div>
                            <ResearchSubmitForm 
                                onSubmitSuccess={() => {
                                    setActiveTab("my-submissions");
                                    fetchSubmissions();
                                }}
                                onCancel={() => setActiveTab("my-submissions")}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Research;