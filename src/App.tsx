import React, { useState, useEffect } from "react";
import {
  Search,
  Phone,
  Send,
  CheckCircle,
  AlertTriangle,
  Languages,
  Briefcase,
  Plus,
  Filter,
  MessageSquare,
  MapPin,
  Building,
  Store,
  CreditCard,
  Sparkles,
  X,
  Heart,
  Smartphone,
  Monitor,
  Check,
  Trash2,
  Lock,
  User,
  ExternalLink,
  ChevronRight,
  Info,
  Menu
} from "lucide-react";
import { translations, Language } from "./translations";
import { WorkerProfile, JobPosting, BusinessListing, Advertisement, ChatMessage, AvailabilityStatus } from "./types";

export default function App() {
  const [lang, setLang] = useState<Language>("en");
  const t = translations[lang];

  // Simulator frames
  const [isMobileMode, setIsMobileMode] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  // Core collections in state
  const [workers, setWorkers] = useState<WorkerProfile[]>([]);
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [directories, setDirectories] = useState<BusinessListing[]>([]);
  const [ads, setAds] = useState<Advertisement[]>([]);

  // Navigation and Filtering State
  const [activeTab, setActiveTab] = useState<string>("dashboard"); // dashboard, workers, jobs, directory, advertiser, advisor, admin
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedAvailability, setSelectedAvailability] = useState("");
  const [selectedRating, setSelectedRating] = useState<number | "">("");

  // Directory Category Filter
  const [selectedShopCat, setSelectedShopCat] = useState("");

  // Saved Favorites
  const [favorites, setFavorites] = useState<string[]>([]);

  // Auth / Active Registration role
  const [userRole, setUserRole] = useState<"House Owner" | "Contractor" | "Worker" | "Advertiser" | "Admin">("House Owner");
  const [userPhone, setUserPhone] = useState("");
  const [isAppLoggedIn, setIsAppLoggedIn] = useState(false);
  const [loginOtp, setLoginOtp] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);

  // New Worker Registration State
  const [newWorker, setNewWorker] = useState({
    name: "",
    mobile: "",
    village: "",
    city: "",
    district: "Patna",
    state: "Bihar",
    workCategory: "Mason (Mistri)",
    experience: 5,
    dailyWage: 500,
    availability: "Available Today" as AvailabilityStatus,
    whatsapp: "",
  });

  // Unique category constants
  const tradeCategories = [
    "Mason (Mistri)",
    "Helper (Mazdoor)",
    "Tile & Granite Worker",
    "Painter",
    "Plumber",
    "Electrician",
    "Welder & Fabricator"
  ];

  const shopCategories = [
    "Building Material",
    "Cement Dealer",
    "Granite Supplier",
    "Tile Shop",
    "Hardware Store",
    "Electrical Shop",
    "Plumbing Supplier"
  ];

  const biharDistricts = ["Patna", "Gaya", "Bhojpur", "Muzaffarpur", "Vaishali", "Nalanda", "Ranchi"];

  // Selected worker details modal
  const [selectedWorker, setSelectedWorker] = useState<WorkerProfile | null>(null);
  const [auditResult, setAuditResult] = useState<any>(null);
  const [isAuditLoading, setIsAuditLoading] = useState(false);

  // Review states
  const [newReviewerName, setNewReviewerName] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState("");

  // Job post state
  const [newJob, setNewJob] = useState({
    title: "",
    workType: "Mason (Mistri)",
    location: "",
    budget: "",
    duration: "",
    description: "",
    postedBy: "",
    postedByRole: "Contractor" as "House Owner" | "Contractor",
    postedByMobile: "",
  });

  // Advertisement form state
  const [newAd, setNewAd] = useState({
    businessName: "",
    details: "",
    bannerImage: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80",
    contactNumber: "",
    whatsappNumber: "",
    websiteLink: "",
    plan: "Standard Plan ₹499/month",
    placement: "Home page banners",
  });

  // Gemini Generated AdsTagline
  const [generatedAdSlogans, setGeneratedAdSlogans] = useState<any>(null);
  const [isGeneratingAd, setIsGeneratingAd] = useState(false);

  // Simulation parameters
  const [notification, setNotification] = useState<string | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedAdPlanAmount, setSelectedAdPlanAmount] = useState(499);

  // Advisor chat State
  const [advisorMessages, setAdvisorMessages] = useState<ChatMessage[]>([
    { role: "model", text: "नमस्ते! मैं 'मिस्त्री एआई सलाहकार' हूँ। मैं कंक्रीट मसाला अनुपात, घर निर्माण में लगने वाली ईंटों और लागत का तुरंत सटीक हिसाब दे सकता हूँ। कृपया अपना प्रश्न पूछें!", timestamp: new Date().toLocaleTimeString() }
  ]);
  const [advisorInput, setAdvisorInput] = useState("");
  const [isAdvisorLoading, setIsAdvisorLoading] = useState(false);

  // Initialize and Fetch
  useEffect(() => {
    fetchWorkers();
    fetchJobs();
    fetchDirectories();
    fetchAds();
  }, []);

  const fetchWorkers = async () => {
    try {
      const res = await fetch(`/api/workers?category=${selectedCategory}&district=${selectedDistrict}&availability=${selectedAvailability}&search=${searchQuery}`);
      if (res.ok) {
        const data = await res.json();
        setWorkers(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchJobs = async () => {
    try {
      const res = await fetch("/api/jobs");
      if (res.ok) {
        const data = await res.json();
        setJobs(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchDirectories = async () => {
    try {
      const res = await fetch("/api/directories");
      if (res.ok) {
        const data = await res.json();
        setDirectories(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchAds = async () => {
    try {
      const res = await fetch("/api/ads");
      if (res.ok) {
        const data = await res.json();
        setAds(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Trigger filters callback
  useEffect(() => {
    fetchWorkers();
  }, [selectedCategory, selectedDistrict, selectedAvailability, searchQuery]);

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 4000);
  };

  // Authenticate OTP Sim
  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userPhone || userPhone.length < 10) {
      triggerNotification("Please enter a valid 10-digit mobile number / कृपया सही मोबाइल नंबर डालें");
      return;
    }
    setIsOtpSent(true);
    triggerNotification(`OTP Sim Sent to ${userPhone}: 4702`);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginOtp === "4702" || loginOtp === "1234" || loginOtp.length >= 4) {
      setIsAppLoggedIn(true);
      triggerNotification("Login Successful! / लॉगिन सफल रहा!");
    } else {
      triggerNotification("Invalid OTP. Enter '4702' / गलत ओटीपी");
    }
  };

  // Worker registration
  const handleWorkerRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWorker.name || !newWorker.mobile) {
      triggerNotification("Please enter full name and mobile number");
      return;
    }
    try {
      const res = await fetch("/api/workers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newWorker),
      });
      if (res.ok) {
        triggerNotification("Profile Registered Successfully! Admin will review details.");
        fetchWorkers();
        // Reset or switch view to dashboard
        setActiveTab("dashboard");
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Add rating / review
  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedWorker) return;
    if (!newReviewerName || !newReviewComment) {
      triggerNotification("Please enter name and comments");
      return;
    }
    try {
      const res = await fetch(`/api/workers/${selectedWorker.id}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reviewerName: newReviewerName,
          rating: newReviewRating,
          comment: newReviewComment,
        }),
      });
      if (res.ok) {
        const updatedWorker = await res.json();
        setSelectedWorker(updatedWorker);
        setNewReviewerName("");
        setNewReviewComment("");
        fetchWorkers();
        triggerNotification("Feedback submitted successfully!");
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Post dynamic job
  const handlePostJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJob.title || !newJob.location || !newJob.budget) {
      triggerNotification("Please fill in key job details");
      return;
    }
    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newJob,
          postedBy: newJob.postedBy || "Saurav Builders",
          postedByRole: userRole === "Worker" ? "Contractor" : userRole,
          postedByMobile: newJob.postedByMobile || "9112233445"
        }),
      });
      if (res.ok) {
        triggerNotification("Construction Job requirements published successfully!");
        fetchJobs();
        // Reset
        setNewJob({
          title: "",
          workType: "Mason (Mistri)",
          location: "",
          budget: "",
          duration: "",
          description: "",
          postedBy: "",
          postedByRole: "Contractor",
          postedByMobile: "",
        });
        setActiveTab("jobs");
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Apply to Job
  const handleApplyJob = async (jobId: string, workerId: string) => {
    try {
      const res = await fetch(`/api/jobs/${jobId}/apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workerId }),
      });
      if (res.ok) {
        triggerNotification("Applied successfully! Contractor will receive your mobile number.");
        fetchJobs();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Advertisement Gemini Generation
  const generateAdSlogan = async () => {
    if (!newAd.businessName) {
      triggerNotification("Please enter Business Name to generate AI slogans");
      return;
    }
    setIsGeneratingAd(true);
    try {
      const res = await fetch("/api/gemini/generate-ad", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName: newAd.businessName,
          details: newAd.details,
          planName: newAd.plan,
        }),
      });
      if (res.ok) {
        const sloganData = await res.json();
        setGeneratedAdSlogans(sloganData);
        triggerNotification("AI Copy Generated!");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingAd(false);
    }
  };

  // Simulate Payments Modal
  const initiateAdListingWithPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAd.businessName || !newAd.contactNumber) {
      triggerNotification("Please fill advertisement details!");
      return;
    }
    let cost = 199;
    if (newAd.plan.includes("499")) cost = 499;
    if (newAd.plan.includes("999")) cost = 999;
    setSelectedAdPlanAmount(cost);
    setShowPaymentModal(true);
  };

  const handleSimulatePaymentSuccess = async (method: string) => {
    try {
      const res = await fetch("/api/ads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName: newAd.businessName,
          bannerImage: newAd.bannerImage,
          contactNumber: newAd.contactNumber,
          whatsappNumber: newAd.whatsappNumber,
          websiteLink: newAd.websiteLink,
          duration: "1 Month",
          plan: newAd.plan,
          amount: selectedAdPlanAmount,
          placement: newAd.placement,
          paymentStatus: "Paid",
          paymentMethod: method,
        }),
      });
      if (res.ok) {
        setShowPaymentModal(false);
        triggerNotification(`Payment received via ${method}! Advertisement is sent for quick Moderator approval.`);
        fetchAds();
        // reset form
        setNewAd({
          businessName: "",
          details: "",
          bannerImage: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80",
          contactNumber: "",
          whatsappNumber: "",
          websiteLink: "",
          plan: "Standard Plan ₹499/month",
          placement: "Home page banners",
        });
        setGeneratedAdSlogans(null);
        setActiveTab("dashboard");
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Gemini AI Quality/Safety Audit Checks
  const fetchWorkerAuditCheck = async (workerId: string) => {
    setIsAuditLoading(true);
    setAuditResult(null);
    try {
      const res = await fetch("/api/gemini/verify-worker", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workerId }),
      });
      if (res.ok) {
        const audit = await res.json();
        setAuditResult(audit);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsAuditLoading(false);
    }
  };

  // Toggle favorite worker status
  const toggleFav = (id: string) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(f => f !== id));
      triggerNotification("Removed from favorites!");
    } else {
      setFavorites([...favorites, id]);
      triggerNotification("Added to your favorite list!");
    }
  };

  // Admin approval lists & Ban
  const handleApproveAd = async (id: string, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/ads/${id}/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ approved: !currentStatus }),
      });
      if (res.ok) {
        triggerNotification(currentStatus ? "Ad paused" : "Sponsor Ad Approved & Published!");
        fetchAds();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleVerifyWorkerBadge = async (id: string, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/workers/${id}/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ verified: !currentStatus }),
      });
      if (res.ok) {
        triggerNotification(currentStatus ? "Verification revoked" : "Worker Verified Badge updated successfully!");
        fetchWorkers();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleBanWorker = async (id: string) => {
    if (!confirm("Are you sure you want to ban this profile from the MistriHub safety registry?")) return;
    try {
      const res = await fetch(`/api/workers/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        triggerNotification("Profile blocked/deleted due to quality guidelines breach.");
        setSelectedWorker(null);
        fetchWorkers();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // AI Advisor advisor response
  const handleAdvisorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!advisorInput.trim()) return;
    const userMsg = { role: "user" as const, text: advisorInput, timestamp: new Date().toLocaleTimeString() };
    const updatedMessages = [...advisorMessages, userMsg];
    setAdvisorMessages(updatedMessages);
    setAdvisorInput("");
    setIsAdvisorLoading(true);

    try {
      const res = await fetch("/api/gemini/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });
      if (res.ok) {
        const data = await res.json();
        setAdvisorMessages([...updatedMessages, {
          role: "model",
          text: data.text,
          timestamp: new Date().toLocaleTimeString()
        }]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsAdvisorLoading(false);
    }
  };

  // Helper filter shop directory List
  const filteredDirectories = directories.filter(d => {
    if (!selectedShopCat) return true;
    return d.category === selectedShopCat;
  });

  // Calculate stats for footer
  const totalVerifiedWorkers = workers.filter(w => w.verified).length;
  const activeJobsCount = jobs.length;
  const activeSponsorsCount = ads.filter(ad => ad.approved).length;

  // Active home banner ad (approved banner)
  const homeBanners = ads.filter(ad => ad.approved && ad.placement === "Home page banners");

  // Core Render of the layout wrapper
  const renderAppContent = () => {
    return (
      <div className="flex flex-col h-full bg-[#F1F5F9] text-slate-900 font-sans">
        
        {/* TOP BAR / BANNER */}
        <div className="bg-amber-500 text-slate-950 px-3 py-1.5 text-xs font-bold flex justify-between items-center shrink-0 border-b border-amber-600">
          <div className="flex items-center gap-2 min-w-0">
            <span className="bg-slate-950 text-white px-1.5 py-0.5 rounded text-[10px] uppercase font-black tracking-wider shrink-0">MISTRI FAST PATH</span>
            <span className="truncate text-[10px] sm:text-xs">
              <span className="hidden leading-normal md:inline">{t.taglineHindiText} </span>
              <span>{t.tagline}</span>
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={() => setLang(lang === "en" ? "hi" : "en")}
              className="flex items-center gap-1 bg-white hover:bg-slate-100 text-slate-900 text-[10px] px-2 py-0.5 rounded cursor-pointer transition font-bold"
            >
              <Languages size={12} />
              <span className="hidden xs:inline">{lang === "en" ? "हिन्दी" : "English"}</span>
              <span className="xs:hidden">{lang === "en" ? "हिन्दी" : "EN"}</span>
            </button>
            <span className="text-slate-900/40 font-normal hidden xs:inline">|</span>
            <span className="text-[10px] font-mono opacity-80 hidden xs:inline">UTC: 2026-06-17</span>
          </div>
        </div>

        {/* APP MAIN CONTAINER */}
        <div className="flex-1 flex overflow-hidden relative">
          
          {/* SIDE NAVIGATION (DESKTOP MODE) */}
          <aside className="hidden md:flex w-56 bg-[#0F172A] text-white flex-col shrink-0 border-r border-slate-800">
            <div className="p-4 border-b border-slate-800 flex items-center gap-2">
              <div className="w-9 h-9 bg-amber-500 rounded flex items-center justify-center font-black text-slate-950 text-xl shadow-lg shadow-amber-500/20">
                M
              </div>
              <div>
                <span className="text-base font-bold tracking-tight block text-white">
                  {t.appName}
                </span>
                <span className="text-[10px] text-amber-500 font-bold uppercase tracking-wider block">
                  Bihar Tech Registry
                </span>
              </div>
            </div>

            {/* Quick Login Info */}
            <div className="p-3 bg-slate-900 border-b border-slate-800">
              <div className="flex items-center gap-2 text-xs">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-slate-300 font-medium">Role: {userRole}</span>
              </div>
              {isAppLoggedIn ? (
                <div className="flex justify-between items-center mt-1">
                  <span className="text-[10px] text-slate-400 truncate">{userPhone || "987XXXXX32"}</span>
                  <button 
                    onClick={() => { setIsAppLoggedIn(false); setIsOtpSent(false); }} 
                    className="text-[9px] text-red-400 underline hover:text-red-300"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => { setActiveTab("workerSignUp"); }} 
                  className="mt-1 text-[10px] text-amber-400 flex items-center gap-1 hover:underline"
                >
                  <Lock size={10} /> Link Mobile Phone
                </button>
              )}
            </div>

            {/* Role quick toggle */}
            <div className="p-3 border-b border-slate-800 bg-slate-900/50">
              <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block mb-1">
                {t.selectRole}
              </label>
              <select
                value={userRole}
                onChange={(e) => {
                  setUserRole(e.target.value as any);
                  triggerNotification(`Switched view mode to: ${e.target.value}`);
                }}
                className="w-full bg-slate-800 text-white text-xs py-1 px-1.5 rounded border border-slate-700 outline-none"
              >
                <option value="House Owner">House Owner (मकान मालिक)</option>
                <option value="Contractor">Contractor (ठेकेदार)</option>
                <option value="Worker">Worker (मिस्त्री / मजदूर)</option>
                <option value="Advertiser">Advertiser (विज्ञापनदाता)</option>
                <option value="Admin">Admin Panel (एडमिन मॉडरेटर)</option>
              </select>
            </div>

            {/* NAV LINKS */}
            <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
              <button
                onClick={() => { setActiveTab("dashboard"); setSelectedCategory(""); }}
                className={`w-full text-left py-2 px-3 rounded text-xs font-bold transition flex items-center gap-2.5 ${
                  activeTab === "dashboard" ? "bg-amber-500 text-slate-950 font-black" : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                <Store size={14} />
                <span>Home / Dashboard</span>
              </button>

              <button
                onClick={() => { setActiveTab("workers"); }}
                className={`w-full text-left py-2 px-3 rounded text-xs font-bold transition flex items-center gap-2.5 ${
                  activeTab === "workers" ? "bg-amber-500 text-slate-950 font-black" : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                <User size={14} />
                <span>{t.searchButton} ({workers.length})</span>
              </button>

              <button
                onClick={() => { setActiveTab("jobs"); }}
                className={`w-full text-left py-2 px-3 rounded text-xs font-bold transition flex items-center gap-2.5 ${
                  activeTab === "jobs" ? "bg-amber-500 text-slate-950 font-black" : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                <Briefcase size={14} />
                <span>{t.findContractors} ({jobs.length})</span>
              </button>

              <button
                onClick={() => { setActiveTab("directory"); }}
                className={`w-full text-left py-2 px-3 rounded text-xs font-bold transition flex items-center gap-2.5 ${
                  activeTab === "directory" ? "bg-amber-500 text-slate-950 font-black" : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                <Building size={14} />
                <span>{t.localDirectories}</span>
              </button>

              <button
                onClick={() => { setActiveTab("advertiser"); }}
                className={`w-full text-left py-2 px-3 rounded text-xs font-bold transition flex items-center gap-2.5 ${
                  activeTab === "advertiser" ? "bg-amber-500 text-slate-950 font-black" : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                <CreditCard size={14} />
                <span>{t.advertiseHere}</span>
              </button>

              <button
                onClick={() => { setActiveTab("advisor"); }}
                className={`w-full text-left py-2 px-3 rounded text-xs font-bold transition flex items-center gap-2.5 ${
                  activeTab === "advisor" ? "bg-amber-500 text-slate-950 font-black" : "text-amber-400 hover:bg-slate-800"
                }`}
              >
                <Sparkles size={14} />
                <span>{t.askAiAdvisor}</span>
              </button>

              <div className="pt-2 border-t border-slate-800 mt-2">
                <button
                  onClick={() => { setActiveTab("admin"); }}
                  className={`w-full text-left py-2 px-3 rounded text-xs font-bold transition flex items-center justify-between ${
                    activeTab === "admin" ? "bg-red-600 text-white font-black" : "text-red-400 hover:bg-slate-800"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <ShieldCheckIcon />
                    <span>{t.roleAdmin}</span>
                  </span>
                  <span className="bg-red-950 text-red-300 text-[8px] font-black px-1 py-0.5 rounded">SECURE</span>
                </button>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => { setActiveTab("workerSignUp"); }}
                  className={`w-full text-left py-2 px-3 rounded text-xs font-bold transition flex items-center gap-2.5 ${
                    activeTab === "workerSignUp" ? "bg-amber-500 text-slate-950 font-black" : "text-emerald-400 hover:bg-slate-800"
                  }`}
                >
                  <Plus size={14} />
                  <span>{t.registerAsWorker}</span>
                </button>
              </div>
            </nav>

            {/* AD PLAN BANNER IN SIDEBAR */}
            <div className="p-3 mt-auto">
              <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 text-center">
                <span className="inline-block bg-amber-500 text-slate-950 text-[8px] font-bold px-1.5 py-0.5 rounded-full mb-1">
                  MEMBER RATE
                </span>
                <p className="text-[10px] text-slate-350 leading-relaxed font-semibold">
                  List Your Hardware Shop Today for ₹199/mo!
                </p>
                <button
                  onClick={() => { setActiveTab("advertiser"); }}
                  className="mt-2 w-full bg-slate-800 hover:bg-slate-700 text-amber-500 text-[9px] py-1 rounded font-bold uppercase transition"
                >
                  Register Shop
                </button>
              </div>
            </div>
          </aside>

          {/* MOBILE NAVIGATION DRAWER OVERLAY (SLIDEOUT PANELS) */}
          {isMobileSidebarOpen && (
            <div className="fixed inset-0 z-40 flex md:hidden">
              {/* Backdrop */}
              <div 
                className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
                onClick={() => setIsMobileSidebarOpen(false)}
              />
              
              {/* Drawer Container */}
              <div className="relative flex w-64 max-w-xs flex-col bg-[#0F172A] text-white pb-4 shadow-2xl z-50">
                <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-950">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center font-black text-slate-950 text-lg shadow-md">
                      M
                    </div>
                    <div>
                      <span className="text-sm font-bold tracking-tight text-white block">
                        {t.appName}
                      </span>
                      <span className="text-[9px] text-amber-500 font-bold uppercase block -mt-1">
                        Bihar Tech Registry
                      </span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsMobileSidebarOpen(false)}
                    className="text-slate-400 hover:text-white p-1 rounded-lg"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Login Info details */}
                <div className="p-3 bg-slate-900 border-b border-slate-800">
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-slate-300 font-semibold">Role: {userRole}</span>
                  </div>
                  {isAppLoggedIn ? (
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-[10px] text-slate-400 truncate">{userPhone || "987XXXXX32"}</span>
                      <button 
                        onClick={() => { setIsAppLoggedIn(false); setIsOtpSent(false); setIsMobileSidebarOpen(false); }} 
                        className="text-[9px] text-red-400 underline hover:text-red-300"
                      >
                        Logout
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => { setActiveTab("workerSignUp"); setIsMobileSidebarOpen(false); }} 
                      className="mt-1 text-[10px] text-amber-400 flex items-center gap-1 hover:underline"
                    >
                      <Lock size={10} /> Link Mobile Phone
                    </button>
                  )}
                </div>

                {/* Role Switcher */}
                <div className="p-3 border-b border-slate-800 bg-slate-900/50">
                  <label className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block mb-1">
                    {t.selectRole}
                  </label>
                  <select
                    value={userRole}
                    onChange={(e) => {
                      setUserRole(e.target.value as any);
                      triggerNotification(`Switched view mode to: ${e.target.value}`);
                      setIsMobileSidebarOpen(false);
                    }}
                    className="w-full bg-slate-800 text-white text-xs py-1 px-1.5 rounded border border-slate-700 outline-none"
                  >
                    <option value="House Owner">House Owner (मकान मालिक)</option>
                    <option value="Contractor">Contractor (ठेकेदार)</option>
                    <option value="Worker">Worker (मिस्त्री / मजदूर)</option>
                    <option value="Advertiser">Advertiser (विज्ञापनदाता)</option>
                    <option value="Admin">Admin Panel (एडमिन मॉडरेटर)</option>
                  </select>
                </div>

                {/* Nav list */}
                <nav className="flex-1 p-2.5 space-y-1 overflow-y-auto">
                  <button
                    onClick={() => { setActiveTab("dashboard"); setSelectedCategory(""); setIsMobileSidebarOpen(false); }}
                    className={`w-full text-left py-2 px-3 rounded text-xs font-bold transition flex items-center gap-2.5 ${
                      activeTab === "dashboard" ? "bg-amber-500 text-slate-950 font-black" : "text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <Store size={14} />
                    <span>Home / Dashboard</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab("workers"); setIsMobileSidebarOpen(false); }}
                    className={`w-full text-left py-2 px-3 rounded text-xs font-bold transition flex items-center gap-2.5 ${
                      activeTab === "workers" ? "bg-amber-500 text-slate-950 font-black" : "text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <User size={14} />
                    <span>{t.searchButton} ({workers.length})</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab("jobs"); setIsMobileSidebarOpen(false); }}
                    className={`w-full text-left py-2 px-3 rounded text-xs font-bold transition flex items-center gap-2.5 ${
                      activeTab === "jobs" ? "bg-amber-500 text-slate-950 font-black" : "text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <Briefcase size={14} />
                    <span>{t.findContractors} ({jobs.length})</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab("directory"); setIsMobileSidebarOpen(false); }}
                    className={`w-full text-left py-2 px-3 rounded text-xs font-bold transition flex items-center gap-2.5 ${
                      activeTab === "directory" ? "bg-amber-500 text-slate-950 font-black" : "text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <Building size={14} />
                    <span>{t.localDirectories}</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab("advertiser"); setIsMobileSidebarOpen(false); }}
                    className={`w-full text-left py-2 px-3 rounded text-xs font-bold transition flex items-center gap-2.5 ${
                      activeTab === "advertiser" ? "bg-amber-500 text-slate-950 font-black" : "text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <CreditCard size={14} />
                    <span>{t.advertiseHere}</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab("advisor"); setIsMobileSidebarOpen(false); }}
                    className={`w-full text-left py-2 px-3 rounded text-xs font-bold transition flex items-center gap-2.5 ${
                      activeTab === "advisor" ? "bg-amber-500 text-slate-950 font-black" : "text-amber-400 hover:bg-slate-800"
                    }`}
                  >
                    <Sparkles size={14} />
                    <span>{t.askAiAdvisor}</span>
                  </button>

                  <div className="pt-2 border-t border-slate-800 mt-2">
                    <button
                      onClick={() => { setActiveTab("admin"); setIsMobileSidebarOpen(false); }}
                      className={`w-full text-left py-2 px-3 rounded text-xs font-bold transition flex items-center justify-between ${
                        activeTab === "admin" ? "bg-red-600 text-white font-black" : "text-red-400 hover:bg-slate-800"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <ShieldCheckIcon />
                        <span>{t.roleAdmin}</span>
                      </span>
                      <span className="bg-red-950 text-red-300 text-[8px] font-black px-1 py-0.5 rounded">SECURE</span>
                    </button>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => { setActiveTab("workerSignUp"); setIsMobileSidebarOpen(false); }}
                      className={`w-full text-left py-2 px-3 rounded text-xs font-bold transition flex items-center gap-2.5 ${
                        activeTab === "workerSignUp" ? "bg-amber-500 text-slate-950 font-black" : "text-emerald-400 hover:bg-slate-800"
                      }`}
                    >
                      <Plus size={14} />
                      <span>{t.registerAsWorker}</span>
                    </button>
                  </div>
                </nav>

                {/* AD PLAN FOR MOBILE BANNER IN DRAWER */}
                <div className="p-3">
                  <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 text-center">
                    <span className="inline-block bg-amber-500 text-slate-950 text-[8px] font-bold px-1.5 py-0.5 rounded-full mb-1">
                      MEMBER RATE
                    </span>
                    <p className="text-[10px] text-slate-350 leading-relaxed font-semibold">
                      List Your Hardware Shop Today for ₹199/mo!
                    </p>
                    <button
                      onClick={() => { setActiveTab("advertiser"); setIsMobileSidebarOpen(false); }}
                      className="mt-2 w-full bg-slate-800 hover:bg-slate-700 text-amber-500 text-[9px] py-1 rounded font-bold uppercase transition"
                    >
                      Register Shop
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MAIN CHANGER DIV */}
          <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">

            {/* MOBILE ONLY NAVIGATION TOP HEADER BAR */}
            <header className="md:hidden bg-[#0F172A] text-white px-4 py-3 shrink-0 flex items-center justify-between border-b border-slate-800 select-none">
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setIsMobileSidebarOpen(true)}
                  className="p-1 -ml-1 text-slate-200 hover:text-white transition rounded-md hover:bg-slate-800 focus:outline-none"
                  aria-label="Toggle Navigation Side Drawer"
                >
                  <Menu size={20} />
                </button>
                <div className="flex items-center gap-1.5">
                  <div className="w-7 h-7 bg-amber-500 rounded flex items-center justify-center font-black text-slate-950 text-sm shadow-md">
                    M
                  </div>
                  <div>
                    <span className="text-xs font-black tracking-tight text-white block">
                      {t.appName}
                    </span>
                    <span className="text-[8px] text-amber-400 font-bold uppercase block -mt-1 tracking-wider">
                      Bihar Registry
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="bg-slate-800 text-amber-400 text-[8px] font-extrabold px-2 py-0.5 rounded border border-slate-700">
                  {userRole}
                </span>
              </div>
            </header>
            
            {/* SPONSORED SLIDER / HERO SECTION */}
            {homeBanners.length > 0 && activeTab === "dashboard" && (
              <div className="m-4 mb-1 p-3 bg-gradient-to-r from-amber-600 to-amber-800 rounded-lg shadow-sm text-white flex justify-between items-center relative overflow-hidden">
                <div className="z-10">
                  <span className="text-[8px] bg-black text-amber-400 font-extrabold uppercase px-1.5 py-0.5 rounded">
                    SPONSORED BUSINESS BANNER
                  </span>
                  <h3 className="text-base font-black leading-tight mt-1">
                    {homeBanners[0].businessName}
                  </h3>
                  <p className="text-xs opacity-95">
                    Direct material supplier. Cement, sand aggregates and Italian Tiles.
                  </p>
                  <div className="flex gap-2 mt-2">
                    <a
                      href={`https://wa.me/91${homeBanners[0].whatsappNumber}`}
                      target="_blank"
                      className="bg-green-500 hover:bg-green-600 text-white font-bold text-[10px] px-2.5 py-1 rounded flex items-center gap-1.5 transition"
                    >
                      <MessageSquare size={10} />
                      WhatsApp Order
                    </a>
                    {homeBanners[0].websiteLink && (
                      <a
                        href={homeBanners[0].websiteLink}
                        target="_blank"
                        className="bg-slate-950 hover:bg-black text-white font-bold text-[10px] px-2.5 py-1 rounded flex items-center gap-1 transition"
                      >
                        Visit Shop <ExternalLink size={10} />
                      </a>
                    )}
                  </div>
                </div>
                <img
                  className="absolute right-0 top-0 h-full w-1/3 object-cover opacity-20 z-0 bg-blend-multiply"
                  src={homeBanners[0].bannerImage}
                  alt="ad banner"
                />
              </div>
            )}

            {/* DASHBOARD TABVIEW */}
            {activeTab === "dashboard" && (
              <div className="p-4 space-y-4">
                
                {/* HERO WELCOME */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm relative overflow-hidden">
                  <div className="max-w-2xl">
                    <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
                      Bihar's Trusted Skilled Labor Registry <span className="text-amber-500 font-extrabold">MistriHub</span>
                    </h1>
                    <p className="text-slate-600 text-xs mt-1 font-medium leading-relaxed">
                      Connecting house construction owners directly with skilled artisans including Rajmistri, plumbers, wiring specialists, masons and painters. Completely free direct calling & direct messaging! No third-party cuts.
                    </p>
                    
                    {/* FAST STATS ROW */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                      <div className="bg-slate-100 p-2 rounded-lg border border-slate-200">
                        <span className="text-slate-500 text-[10px] uppercase font-bold block">Artisans Listed</span>
                        <span className="text-slate-900 text-sm font-black">{workers.length} Skilled Men</span>
                      </div>
                      <div className="bg-slate-100 p-2 rounded-lg border border-slate-200">
                        <span className="text-slate-500 text-[10px] uppercase font-bold block">Verified Quality Check</span>
                        <span className="text-amber-600 text-sm font-black">{totalVerifiedWorkers} Passes</span>
                      </div>
                      <div className="bg-indigo-50 p-2 rounded-lg border border-indigo-100">
                        <span className="text-indigo-600 text-[10px] uppercase font-bold block">Instant Job Alerts</span>
                        <span className="text-slate-900 text-sm font-black">{activeJobsCount} Active Sites</span>
                      </div>
                      <div className="bg-emerald-50 p-2 rounded-lg border border-emerald-100">
                        <span className="text-emerald-600 text-[10px] uppercase font-bold block">Zero Brokerage Cost</span>
                        <span className="text-emerald-700 text-sm font-black">₹0 Commission</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* SEARCH INPUT REDIRECT SECTION */}
                <div className="bg-[#0F172A] p-4 rounded-xl text-white">
                  <h3 className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-2">
                    🔍 FIND YOUR WORKER NEARBY
                  </h3>
                  <div className="flex flex-col md:flex-row gap-2">
                    <div className="flex-1 min-w-0 relative">
                      <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Type Mason, Welder, Electrician, Plumber or village..."
                        className="bg-slate-800 text-white pl-9 pr-4 py-2 rounded-lg w-full text-xs outline-none border border-slate-700 focus:border-amber-500"
                      />
                    </div>
                    {/* District selection quick */}
                    <select
                      value={selectedDistrict}
                      onChange={(e) => {
                        setSelectedDistrict(e.target.value);
                        setActiveTab("workers");
                      }}
                      className="bg-slate-800 text-white text-xs px-3 py-2 rounded-lg border border-slate-700 outline-none"
                    >
                      <option value="">{t.allDistricts}</option>
                      {biharDistricts.map((d) => (
                        <option key={d} value={d}>
                          {d} (बिहार)
                        </option>
                      ))}
                    </select>

                    <button
                      onClick={() => {
                        setActiveTab("workers");
                        fetchWorkers();
                      }}
                      className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-4 py-2 rounded-lg transition shrink-0"
                    >
                      {t.searchButton}
                    </button>
                  </div>

                  {/* Trade quick tags */}
                  <div className="flex flex-wrap gap-2 mt-3 text-[10px]">
                    <span className="text-slate-400 py-1 font-bold">Popular Categories:</span>
                    {tradeCategories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          setSelectedCategory(cat);
                          setActiveTab("workers");
                        }}
                        className={`px-2.5 py-1 rounded-full border transition font-bold ${
                          selectedCategory === cat
                            ? "bg-amber-500 border-amber-500 text-slate-950"
                            : "border-slate-700 text-slate-300 hover:border-slate-500"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* DUAL COLS: FEATURED WORKERS & JOB ALERT BOARD */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  
                  {/* LEFT: FEATURED WORKERS */}
                  <div className="lg:col-span-8 space-y-3">
                    <div className="flex justify-between items-center px-1">
                      <h3 className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">
                        {t.featuredWorkers}
                      </h3>
                      <button
                        onClick={() => {
                          setSelectedCategory("");
                          setActiveTab("workers");
                        }}
                        className="text-[10px] font-bold text-amber-600 hover:underline"
                      >
                        View All Workers
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {workers.slice(0, 4).map((w) => (
                        <div
                          key={w.id}
                          className="bg-white border border-slate-200 hover:border-slate-350 rounded-xl p-3 shadow-xs flex gap-3 transition"
                        >
                          <div className="relative shrink-0">
                            <img
                              className="w-14 h-14 bg-slate-300 rounded-lg object-cover border border-slate-200"
                              src={w.photo}
                              alt={w.name}
                            />
                            {w.verified && (
                              <div className="absolute -bottom-1 -right-1 w-4.5 h-4.5 bg-green-500 rounded-full flex items-center justify-center border border-white" title="Verified Worker">
                                <span className="text-white text-[9px] font-black">✓</span>
                              </div>
                            )}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start">
                              <h4 className="font-bold text-xs text-slate-900 truncate">
                                {w.name}
                              </h4>
                              <button
                                onClick={() => toggleFav(w.id)}
                                className={`text-[10px] p-0.5 ${favorites.includes(w.id) ? "text-red-500" : "text-slate-300 hover:text-slate-400"}`}
                              >
                                <Heart size={14} fill={favorites.includes(w.id) ? "currentColor" : "none"} />
                              </button>
                            </div>
                            
                            <p className="text-[10px] text-amber-600 font-extrabold uppercase mt-0.5">
                              {w.workCategory}
                            </p>
                            
                            <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-1">
                              <span className="font-semibold bg-slate-100 px-1 rounded">{w.experience} Yrs Exp</span>
                              <span className="font-bold text-slate-900">₹{w.dailyWage}/{t.day}</span>
                            </div>

                            <div className="text-[10px] font-semibold text-slate-400 mt-1 flex items-center gap-1">
                              <MapPin size={8} /> {w.village}, {w.city} ({w.district})
                            </div>

                            <span className={`inline-block mt-1 text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                              w.availability === "Available Today" 
                                ? "bg-green-100 text-green-700" 
                                : w.availability === "Available Tomorrow"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-red-100 text-red-700"
                            }`}>
                              {w.availability}
                            </span>

                            <div className="mt-2.5 flex gap-1.5">
                              <button
                                onClick={() => {
                                  setSelectedWorker(w);
                                  setAuditResult(null);
                                }}
                                className="flex-1 bg-slate-100 hover:bg-slate-200 py-1 rounded text-[9px] font-black text-slate-700 uppercase transition tracking-wider"
                              >
                                View Bio
                              </button>
                              <a
                                href={`https://wa.me/91${w.whatsapp}`}
                                target="_blank"
                                className="bg-[#25D366] text-white py-1 px-2 rounded text-[9px] font-black uppercase transition text-center hover:opacity-90 shrink-0"
                              >
                                Whatsapp
                              </a>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* MISTRI AI ADVISOR BANNER WIDGET */}
                    <div className="bg-gradient-to-r from-slate-900 to-indigo-950 p-4 rounded-xl text-white flex items-center justify-between border border-indigo-900">
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="bg-indigo-600 text-[8px] font-black px-2 py-0.5 rounded uppercase text-indigo-100">
                            FREE AI ASSISTANT
                          </span>
                          <span className="text-[9px] text-slate-450 font-bold">No internet calculations needed</span>
                        </div>
                        <h4 className="text-sm font-black mt-1">
                          Calculations are confusing? Try Mistri Hub Advisor!
                        </h4>
                        <p className="text-[11px] text-slate-350 mt-1">
                          Estimate brick layouts, sand concrete mixing, and plumber wage ratios with one single question!
                        </p>
                      </div>
                      <button
                        onClick={() => { setActiveTab("advisor"); }}
                        className="bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black py-2 px-3.5 rounded-lg shrink-0 transition"
                      >
                        Ask Advisor Bot
                      </button>
                    </div>

                    {/* LOCAL DIRECTORY PREVIEW ON LANDING TAB */}
                    <div className="space-y-2 mt-4">
                      <div className="flex justify-between items-center">
                        <h4 className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">
                          🏠 LOCAL HARDWARE & BUILDING SUPPLIERS
                        </h4>
                        <button onClick={() => setActiveTab("directory")} className="text-[10px] text-amber-600 font-bold hover:underline">
                          View Store Directory
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {directories.slice(0, 3).map((shop) => (
                          <div key={shop.id} className="bg-white border border-slate-200 p-3 rounded-xl flex flex-col justify-between hover:border-amber-350 transition">
                            <div>
                              <span className="text-[8px] bg-amber-50 text-amber-800 border border-amber-200 font-black uppercase px-2 py-0.5 rounded">
                                {shop.category}
                              </span>
                              <h5 className="font-bold text-xs text-slate-900 mt-1 leading-tight">{shop.businessName}</h5>
                              <p className="text-[10px] text-slate-505 line-clamp-2 mt-1">{shop.description}</p>
                            </div>
                            
                            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                              <span className="text-[10px] text-slate-500">⭐ {shop.rating}</span>
                              <a
                                href={`tel:${shop.contactNumber}`}
                                className="text-slate-900 hover:text-amber-600 inline-flex items-center gap-1 text-[10px] font-black"
                              >
                                <Phone size={10} /> Call Supplier
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* RIGHT PANEL: LIVE JOB BOARD */}
                  <div className="lg:col-span-4 space-y-3">
                    <div className="flex justify-between items-center px-1">
                      <h3 className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">
                        🛠️ LIVE SITE REQUISITION CORNER
                      </h3>
                      <button
                        onClick={() => { setActiveTab("jobs"); }}
                        className="text-[10px] font-bold text-amber-600 hover:underline"
                      >
                        Publish a Job Slot
                      </button>
                    </div>

                    <div className="space-y-3 bg-white border border-slate-200 rounded-xl p-3 shadow-xs">
                      {jobs.length === 0 ? (
                        <p className="text-[11px] text-slate-500 p-2 text-center">No active building job listings</p>
                      ) : (
                        jobs.slice(0, 4).map((j) => (
                          <div
                            key={j.id}
                            className="bg-slate-50 hover:bg-slate-100 p-3 rounded-lg border border-slate-100 transition"
                          >
                            <div className="flex justify-between items-center">
                              <span className="bg-amber-100 text-amber-800 text-[8px] font-black px-1.5 py-0.5 rounded-full uppercase">
                                {j.workType}
                              </span>
                              <span className="text-[9px] text-slate-400 font-semibold italic">
                                {j.datePosted}
                              </span>
                            </div>

                            <h4 className="text-xs font-bold text-slate-950 mt-1 block">
                              {j.title}
                            </h4>

                            <p className="text-[10px] text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                              {j.description}
                            </p>

                            <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-200/50 text-[10px]">
                              <div>
                                <span className="text-slate-400 block text-[8px] uppercase font-bold">Estimated Pay</span>
                                <span className="text-slate-800 font-bold text-[9px]">{j.budget}</span>
                              </div>
                              <div>
                                <span className="text-slate-400 block text-[8px] uppercase font-bold">Location</span>
                                <span className="text-slate-800 font-bold text-[9px] truncate block">{j.location}</span>
                              </div>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <span className="text-[9px] text-slate-400">
                                {j.applicationsCount} Applications
                              </span>
                              <button
                                onClick={() => {
                                  // Simulation apply with random worker if not logged in as worker, else worker
                                  const workerId = isAppLoggedIn && userRole === "Worker" ? "w1" : "w2";
                                  handleApplyJob(j.id, workerId);
                                }}
                                className="bg-slate-800 hover:bg-slate-950 text-white font-bold text-[9px] px-2.5 py-1 rounded transition uppercase tracking-wider"
                              >
                                Apply Immediately
                              </button>
                            </div>
                          </div>
                        ))
                      )}

                      <button
                        onClick={() => { setActiveTab("jobs"); }}
                        className="w-full bg-slate-900 text-white hover:bg-slate-950 py-1.5 rounded-lg text-xs font-extrabold uppercase transition block text-center"
                      >
                        Publish Free Job Vacancy
                      </button>
                    </div>

                    {/* ADVERTISEMENT PLANS PROMOTIONAL BANNER */}
                    <div className="bg-[#FEF3C7] border border-amber-200 p-3.5 rounded-xl text-slate-900">
                      <h4 className="text-xs font-black uppercase text-amber-900 tracking-wider">
                        📈 ADVERTISE ON MISTRIHUB
                      </h4>
                      <p className="text-[10px] mt-1 text-amber-800 leading-relaxed font-semibold">
                        Get massive business orders for construction materials & trade contracting. Plans start as low as ₹199 per month. Auto-activation with UPI!
                      </p>
                      <button
                        onClick={() => setActiveTab("advertiser")}
                        className="mt-3 bg-amber-600 text-white font-extrabold hover:bg-amber-700 w-full text-center py-1.5 rounded-lg text-xs transition"
                      >
                        Get Customers Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* REGISTER PORTAL FOR WORKERS / SIGNUP */}
            {activeTab === "workerSignUp" && (
              <div className="p-4 max-w-xl mx-auto space-y-4">
                <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
                  <h2 className="text-base font-black text-slate-950 uppercase tracking-widest flex items-center gap-2">
                    <User /> {t.workerPortal}
                  </h2>
                  <p className="text-[11px] text-slate-505 mt-1">
                    Register your labor rate or mistri profile to join Bihar's largest network. No middleman fees. Direct calls and direct WhatsApp chats with contractors in Bihar.
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <span className="text-xs font-black text-slate-900 block mb-2">Step 1: Secure Device Mobile Verification (सत्यापन)</span>
                    
                    {!isAppLoggedIn ? (
                      <form onSubmit={isOtpSent ? handleVerifyOtp : handleSendOtp} className="bg-slate-50 p-3.5 rounded-lg border border-slate-150 space-y-3">
                        <div>
                          <label className="text-[10px] font-black text-slate-500 uppercase block mb-1">
                            {t.workerPhone}
                          </label>
                          <div className="relative">
                            <span className="absolute left-3 top-2 text-xs font-bold text-slate-400">+91</span>
                            <input
                              type="tel"
                              required
                              disabled={isOtpSent}
                              maxLength={10}
                              value={userPhone}
                              onChange={(e) => setUserPhone(e.target.value)}
                              placeholder="9876543210"
                              className="bg-white text-slate-900 pl-11 pr-4 py-1.5 rounded border border-slate-250 w-full text-xs outline-none"
                            />
                          </div>
                        </div>

                        {isOtpSent && (
                          <div>
                            <label className="text-[10px] font-black text-slate-500 uppercase block mb-1">
                              Enter 4-Digit Security Code (ओटीपी दर्ज करें)
                            </label>
                            <input
                              type="text"
                              required
                              maxLength={4}
                              value={loginOtp}
                              onChange={(e) => setLoginOtp(e.target.value)}
                              placeholder="Type '4702'"
                              className="bg-white text-slate-900 px-3 py-1.5 rounded border border-slate-250 w-full text-xs outline-none font-bold placeholder-amber-600"
                            />
                            <p className="text-[9px] text-amber-700 font-semibold mt-1">
                              * Enter standard passcode 4702 to simulate verification
                            </p>
                          </div>
                        )}

                        <button
                          type="submit"
                          className="w-full bg-slate-900 text-white font-extrabold py-2 rounded text-xs hover:bg-slate-950 transition uppercase"
                        >
                          {isOtpSent ? "Verify Security SMS OTP" : "Send Verification SMS Code"}
                        </button>
                      </form>
                    ) : (
                      <div className="bg-green-50 border border-green-200 text-green-800 p-2.5 rounded-lg text-[10px] flex items-center gap-2 font-bold justify-between">
                        <span className="flex items-center gap-1.5">
                          <CheckCircle size={14} className="text-green-600" />
                          Validated Phone: +91 {userPhone || "9381203492"}
                        </span>
                        <span className="bg-green-600 text-white text-[8px] py-0.5 px-1.5 rounded uppercase font-black">
                          Secured
                        </span>
                      </div>
                    )}
                  </div>

                  {/* STEP 2 FORM */}
                  <form onSubmit={handleWorkerRegister} className="mt-5 space-y-3.5">
                    <span className="text-xs font-black text-slate-900 block border-b border-slate-100 pb-1">
                      Step 2: {t.enterDetails} (काम की जानकारी)
                    </span>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">
                          {t.workerName} *
                        </label>
                        <input
                          type="text"
                          required
                          value={newWorker.name}
                          onChange={(e) => setNewWorker({ ...newWorker, name: e.target.value })}
                          placeholder="Mohammad Shakir"
                          className="w-full bg-slate-50 border border-slate-250 text-xs rounded p-1.5 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">
                          {t.whatsappNumberLabel} *
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={10}
                          value={newWorker.whatsapp}
                          onChange={(e) => setNewWorker({ ...newWorker, whatsapp: e.target.value })}
                          placeholder="9876543210"
                          className="w-full bg-slate-50 border border-slate-250 text-xs rounded p-1.5 outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">
                          {t.workTypeNeeded}
                        </label>
                        <select
                          value={newWorker.workCategory}
                          onChange={(e) => setNewWorker({ ...newWorker, workCategory: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-250 text-xs rounded p-1.5 outline-none"
                        >
                          {tradeCategories.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">
                          {t.experienceLabel}
                        </label>
                        <input
                          type="number"
                          value={newWorker.experience}
                          onChange={(e) => setNewWorker({ ...newWorker, experience: Number(e.target.value) })}
                          min={1}
                          className="w-full bg-slate-50 border border-slate-250 text-xs rounded p-1.5 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">
                          {t.dailyWageLabel}
                        </label>
                        <input
                          type="number"
                          value={newWorker.dailyWage}
                          onChange={(e) => setNewWorker({ ...newWorker, dailyWage: Number(e.target.value) })}
                          min={100}
                          className="w-full bg-slate-50 border border-slate-250 text-xs rounded p-1.5 outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">
                          {t.villageLabel} (गांव)
                        </label>
                        <input
                          type="text"
                          value={newWorker.village}
                          onChange={(e) => setNewWorker({ ...newWorker, village: e.target.value })}
                          placeholder="Digha"
                          className="w-full bg-slate-50 border border-slate-250 text-xs rounded p-1.5 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">
                          {t.cityLabel}
                        </label>
                        <input
                          type="text"
                          value={newWorker.city}
                          onChange={(e) => setNewWorker({ ...newWorker, city: e.target.value })}
                          placeholder="Patna"
                          className="w-full bg-slate-50 border border-slate-250 text-xs rounded p-1.5 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">
                          {t.districtLabel}
                        </label>
                        <select
                          value={newWorker.district}
                          onChange={(e) => setNewWorker({ ...newWorker, district: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-250 text-xs rounded p-1.5 outline-none"
                        >
                          {biharDistricts.map((d) => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">
                          {t.stateLabel}
                        </label>
                        <input
                          type="text"
                          value={newWorker.state}
                          disabled
                          className="w-full bg-slate-100 border border-slate-250 text-xs rounded p-1.5 outline-none cursor-not-allowed"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-600 block mb-1">
                        {t.availabilityLabel}
                      </label>
                      <select
                        value={newWorker.availability}
                        onChange={(e) => setNewWorker({ ...newWorker, availability: e.target.value as any })}
                        className="w-full bg-slate-50 border border-slate-250 text-xs rounded p-1.5 outline-none"
                      >
                        <option value="Available Today">Available Today (आज उपलब्ध)</option>
                        <option value="Available Tomorrow">Available Tomorrow (कल से उपलब्ध)</option>
                        <option value="Busy">Busy Today (अभी काम चालू है)</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs py-2 rounded-xl border border-amber-600 transition tracking-widest uppercase mt-4"
                    >
                      {t.submitRegister}
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* LIVE WORKERS DIRECTORY VIEW */}
            {activeTab === "workers" && (
              <div className="p-4 space-y-4">
                
                {/* ADVANCED FILTER WORKER BAR */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
                  <h3 className="text-xs uppercase font-extrabold text-slate-400 tracking-wider mb-3">
                    🔍 Trade & District Filters
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    
                    {/* Trade Category */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Trade Category</label>
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full bg-slate-50 text-xs border border-slate-200 rounded p-1.5 outline-none text-slate-800 font-semibold"
                      >
                        <option value="">{t.allCategories}</option>
                        {tradeCategories.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    {/* District selection */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">District</label>
                      <select
                        value={selectedDistrict}
                        onChange={(e) => setSelectedDistrict(e.target.value)}
                        className="w-full bg-slate-50 text-xs border border-slate-200 rounded p-1.5 outline-none text-slate-800 font-semibold"
                      >
                        <option value="">{t.allDistricts}</option>
                        {biharDistricts.map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>

                    {/* Availability */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Availability</label>
                      <select
                        value={selectedAvailability}
                        onChange={(e) => setSelectedAvailability(e.target.value)}
                        className="w-full bg-slate-50 text-xs border border-slate-200 rounded p-1.5 outline-none text-slate-800 font-semibold"
                      >
                        <option value="">All Availabilities</option>
                        <option value="Available Today">{t.availToday}</option>
                        <option value="Available Tomorrow">{t.availTomorrow}</option>
                        <option value="Busy">{t.busy}</option>
                      </select>
                    </div>

                    {/* Search by Query */}
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Rapid Keyword Search</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="e.g. Ramesh, Plaster, Danapur"
                          className="w-full bg-slate-50 text-xs border border-slate-200 rounded p-1.5 pl-7 outline-none text-slate-800"
                        />
                        <Search className="absolute left-2 top-2 text-slate-400" size={12} />
                      </div>
                    </div>
                  </div>

                  {/* Reset filters */}
                  <div className="flex justify-between items-center mt-3 pt-2 border-t border-slate-100">
                    <span className="text-[10px] text-slate-500">
                      Found <span className="font-bold text-slate-800">{workers.length}</span> artisans matches
                    </span>
                    <button
                      onClick={() => {
                        setSelectedCategory("");
                        setSelectedDistrict("");
                        setSelectedAvailability("");
                        setSearchQuery("");
                      }}
                      className="text-[10px] text-red-500 font-bold hover:underline"
                    >
                      Clear All Filter Keys
                    </button>
                  </div>
                </div>

                {/* WORKER REGISTRY GRID LIST */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {workers.length === 0 ? (
                    <div className="col-span-full bg-white p-12 text-center rounded-xl border border-slate-200 space-y-2">
                      <AlertTriangle className="mx-auto text-amber-500" size={32} />
                      <h4 className="text-sm font-black">No matching workers found</h4>
                      <p className="text-xs text-slate-500">Try changing district selection, removing trade filters, or typing simpler keywords.</p>
                    </div>
                  ) : (
                    workers.map((w) => (
                      <div
                        key={w.id}
                        className="bg-white border border-slate-200 hover:border-slate-350 rounded-xl p-4 shadow-xs flex flex-col justify-between transition relative"
                      >
                        <div>
                          {/* Rating and fav row */}
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-250 px-2 py-0.5 rounded font-black uppercase">
                              {w.workCategory}
                            </span>
                            <div className="flex items-center gap-1">
                              <span className="text-amber-500 text-xs">⭐</span>
                              <span className="text-[10px] font-black text-slate-800">{w.rating}</span>
                              <span className="text-[8px] text-slate-400">({w.reviews.length})</span>
                            </div>
                          </div>

                          <div className="flex gap-3">
                            <img
                              className="w-14 h-14 bg-slate-300 rounded-lg object-cover border border-slate-200 shrink-0"
                              src={w.photo}
                              alt={w.name}
                            />
                            <div>
                              <h4 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                                {w.name}
                                {w.verified && (
                                  <span className="inline-block bg-green-500 text-white text-[8px] px-1 py-0.2 rounded uppercase font-black tracking-wider">
                                    Verified
                                  </span>
                                )}
                              </h4>
                              <p className="text-[11px] text-slate-500 font-semibold mb-1">
                                {w.experience} {t.years} Experience
                              </p>
                              
                              <p className="text-[10px] text-slate-500 flex items-center gap-0.5">
                                <MapPin size={9} /> {w.village}, {w.city}
                              </p>
                            </div>
                          </div>

                          <div className="mt-3 bg-slate-50 rounded p-2 border border-slate-100 flex items-center justify-between text-xs">
                            <span className="text-slate-500 text-[10px] font-semibold block">{t.dailyRate}</span>
                            <span className="text-slate-900 font-black text-[13px]">₹{w.dailyWage}/{t.day}</span>
                          </div>

                          <div className="mt-2 text-right">
                            <span className={`inline-block text-[9px] font-extrabold uppercase px-2 py-0.5 rounded ${
                              w.availability === "Available Today" 
                                ? "bg-green-100 text-green-700" 
                                : w.availability === "Available Tomorrow"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-red-100 text-red-700"
                            }`}>
                              ● {w.availability}
                            </span>
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-100 flex gap-2">
                          <button
                            onClick={() => {
                              setSelectedWorker(w);
                              setAuditResult(null);
                            }}
                            className="flex-1 bg-slate-100 hover:bg-slate-200 py-1.5 rounded text-[10px] font-black text-slate-700 uppercase transition tracking-wider text-center"
                          >
                            View Bio Details
                          </button>
                          
                          <a
                            href={`https://wa.me/91${w.whatsapp}`}
                            target="_blank"
                            className="bg-[#25D366] text-white py-1.5 px-3 rounded text-[10px] font-black uppercase transition text-center hover:opacity-90 flex items-center gap-1 justify-center shrink-0"
                          >
                            Whatsapp
                          </a>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* LIVE CONSTRUCTION JOB BOARD */}
            {activeTab === "jobs" && (
              <div className="p-4 space-y-4">
                
                {/* NEW JOB REQUISITION POST FORM PANEL */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs max-w-2xl mx-auto">
                  <h3 className="text-sm font-black text-slate-950 uppercase tracking-widest border-b border-slate-100 pb-2">
                    📢 PUBLISH NEW SITE JOB REQUIREMENT
                  </h3>
                  <p className="text-[11px] text-slate-505 mt-1 leading-relaxed mb-4">
                    Masons, tile layers, and general helpers browse this bulletin daily. Describe your location, payment offerings, and date requirements. Work proposals are shared immediately!
                  </p>

                  <form onSubmit={handlePostJob} className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">
                          {t.jobTitle} * (उदा: बाउंड्री वाल और प्लास्टर)
                        </label>
                        <input
                          type="text"
                          required
                          value={newJob.title}
                          onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                          placeholder="Wall Plastering & Brickwork for 2 Stories"
                          className="w-full bg-slate-50 border border-slate-250 text-xs rounded p-1.5 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">
                          {t.workTypeNeeded}
                        </label>
                        <select
                          value={newJob.workType}
                          onChange={(e) => setNewJob({ ...newJob, workType: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-250 text-xs rounded p-1.5 outline-none"
                        >
                          {tradeCategories.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">
                          {t.locationAddress} * (काम का पता)
                        </label>
                        <input
                          type="text"
                          required
                          value={newJob.location}
                          onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                          placeholder="Saguna More, Patna"
                          className="w-full bg-slate-50 border border-slate-250 text-xs rounded p-1.5 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">
                          {t.budgetOffer} *
                        </label>
                        <input
                          type="text"
                          required
                          value={newJob.budget}
                          onChange={(e) => setNewJob({ ...newJob, budget: e.target.value })}
                          placeholder="₹600 Daily or ₹15,000 Contract"
                          className="w-full bg-slate-50 border border-slate-250 text-xs rounded p-1.5 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">
                          {t.durationWeeks} *
                        </label>
                        <input
                          type="text"
                          required
                          value={newJob.duration}
                          onChange={(e) => setNewJob({ ...newJob, duration: e.target.value })}
                          placeholder="e.g. 15 Days / 1 Month"
                          className="w-full bg-slate-50 border border-slate-250 text-xs rounded p-1.5 outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-600 block mb-1">
                        {t.jobDescription} *
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={newJob.description}
                        onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                        placeholder="Need 2 Masons (Mistri) and 3 Helpers for structural foundation and lintel reinforcement. Cement bags and tools are provided. Immediate start."
                        className="w-full bg-slate-50 border border-slate-250 text-xs rounded p-1.5 outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">
                          Publisher Name (आपका नाम / फर्म)
                        </label>
                        <input
                          type="text"
                          value={newJob.postedBy}
                          onChange={(e) => setNewJob({ ...newJob, postedBy: e.target.value })}
                          placeholder="Sanjay Maurya"
                          className="w-full bg-slate-50 border border-slate-250 text-xs rounded p-1.5 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">
                          Contact Mobile (मोबाइल नंबर)
                        </label>
                        <input
                          type="tel"
                          value={newJob.postedByMobile}
                          onChange={(e) => setNewJob({ ...newJob, postedByMobile: e.target.value })}
                          placeholder="e.g. 9835012345"
                          className="w-full bg-slate-50 border border-slate-250 text-xs rounded p-1.5 outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs py-2 rounded-xl mt-3 border border-amber-600 transition uppercase tracking-wider"
                    >
                      {t.postJobButton}
                    </button>
                  </form>
                </div>

                {/* JOBS LIST BULLETINS */}
                <div className="space-y-3 max-w-4xl mx-auto pt-4">
                  <h3 className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">
                    📋 Active Construction Vacancies Bulletin ({jobs.length})
                  </h3>

                  {jobs.length === 0 ? (
                    <p className="text-xs text-slate-500 py-8 text-center bg-white rounded-xl border border-slate-200">
                      No jobs published yet. Be the first to post site needs!
                    </p>
                  ) : (
                    jobs.map((j) => (
                      <div key={j.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs relative">
                        <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                          <div className="flex items-center gap-2">
                            <span className="bg-amber-500/10 text-amber-900 border border-amber-250 text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
                              {j.workType}
                            </span>
                            <span className="bg-slate-100 text-slate-700 text-[8px] font-bold px-2 py-0.5 rounded">
                              By {j.postedBy} ({j.postedByRole || "Contractor"})
                            </span>
                          </div>
                          
                          <span className="text-[9px] text-slate-400 font-semibold uppercase">
                            Posted {j.datePosted}
                          </span>
                        </div>

                        <h4 className="text-sm font-bold text-slate-950 mt-1">{j.title}</h4>
                        <p className="text-xs text-slate-650 mt-2 leading-relaxed">{j.description}</p>

                        <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-lg text-xs">
                          <div>
                            <span className="text-slate-400 block text-[8px] uppercase font-bold">Estimated Budget</span>
                            <span className="text-slate-900 font-black text-[11px]">{j.budget}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 block text-[8px] uppercase font-bold">Site Address</span>
                            <span className="text-slate-900 font-bold text-[11px] block truncate">{j.location}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 block text-[8px] uppercase font-bold">Project Duration</span>
                            <span className="text-slate-900 font-bold text-[11px]">{j.duration}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-slate-400 block text-[8px] uppercase font-bold">Total Applicants</span>
                            <span className="text-indigo-650 font-black text-sm">{j.applicationsCount}</span>
                          </div>
                        </div>

                        {/* Apply corner */}
                        <div className="mt-4 flex justify-between items-center bg-amber-50 rounded px-3 py-2 border border-amber-100">
                          <span className="text-[10px] text-amber-800 font-semibold leading-relaxed">
                            * Applying will instantly share your mobile profile directly to the contracting partner.
                          </span>
                          <button
                            onClick={() => handleApplyJob(j.id, "w1")}
                            className="bg-slate-900 hover:bg-black text-white font-extrabold text-[10px] px-4 py-1.5 rounded transition uppercase tracking-wider whitespace-nowrap"
                          >
                            Apply with My Profile
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* SUPPLIER DIRECTORY FOR HARDWARE AND CEMENT */}
            {activeTab === "directory" && (
              <div className="p-4 space-y-4">
                
                {/* HEADLINE */}
                <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs">
                  <h3 className="text-sm font-black text-slate-950 uppercase tracking-widest">
                    🏬 {t.localDirectories}
                  </h3>
                  <p className="text-[11px] text-slate-505 mt-1 leading-relaxed">
                    Filter brick kilns (लाल ईंट), ACC & UltraTech cement dealers, local stone shops, and standard plumbing suppliers in Patna and nearby sectors.
                  </p>

                  {/* Filter tabs */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    <button
                      onClick={() => setSelectedShopCat("")}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${
                        selectedShopCat === "" ? "bg-amber-500 text-slate-900" : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                      }`}
                    >
                      All Categories
                    </button>
                    {shopCategories.map((sc) => (
                      <button
                        key={sc}
                        onClick={() => setSelectedShopCat(sc)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${
                          selectedShopCat === sc ? "bg-amber-500 text-slate-900" : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                        }`}
                      >
                        {sc}
                      </button>
                    ))}
                  </div>
                </div>

                {/* STORES GRID */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {filteredDirectories.length === 0 ? (
                    <p className="text-center col-span-full py-12 text-slate-500 text-xs">No local supplier in this category registered yet.</p>
                  ) : (
                    filteredDirectories.map((shop) => (
                      <div key={shop.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs flex flex-col justify-between hover:border-amber-400 transition">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="bg-indigo-50 text-indigo-800 text-[8px] font-black px-2 py-0.5 rounded border border-indigo-200 uppercase">
                              {shop.category}
                            </span>
                            <span className="text-[11px] font-bold text-slate-700">⭐ {shop.rating} ({shop.reviewsCount} {t.reviewsCount})</span>
                          </div>

                          <h4 className="font-bold text-sm text-slate-900 leading-tight block">{shop.businessName}</h4>
                          <p className="text-[11px] text-slate-505 leading-relaxed mt-2">{shop.description}</p>
                          
                          <div className="mt-3 text-[10px] text-slate-400 space-y-1">
                            <p className="flex items-start gap-1 font-semibold leading-normal">
                              <MapPin size={9} className="text-slate-500 shrink-0 mt-0.5" />
                              <span>{shop.address}</span>
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-100 flex gap-2">
                          <a
                            href={`https://wa.me/91${shop.whatsapp}`}
                            target="_blank"
                            className="flex-1 bg-green-500 hover:bg-green-600 text-white font-extrabold text-[10px] py-2 rounded text-center uppercase tracking-wider transition"
                          >
                            WhatsApp Chat
                          </a>
                          <a
                            href={`tel:${shop.contactNumber}`}
                            className="bg-slate-900 hover:bg-black text-white px-3 py-2 rounded text-[10px] font-black uppercase transition text-center"
                          >
                            Call Supplier
                          </a>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* ADVERTISEMENTS MANAGEMENT CENTER */}
            {activeTab === "advertiser" && (
              <div className="p-4 space-y-4 max-w-3xl mx-auto">
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
                    <h2 className="text-base font-black text-slate-950 uppercase tracking-widest flex items-center gap-2">
                      <Sparkles size={16} className="text-amber-500" /> {t.advertiseHere}
                    </h2>
                    <span className="bg-amber-500 text-slate-950 text-[9px] font-extrabold px-2.5 py-0.5 rounded-full">
                      AUTOMATIC ACTIVATION
                    </span>
                  </div>

                  <p className="text-slate-650 text-xs leading-relaxed mb-4">
                    Fill in your contractor firm or building supply shop information to show banner ads at Home Banners pages or Trade Worker results pages. Over 20,000 house builders and local contractors browse MistriHub in Bihar monthly.
                  </p>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 mb-5">
                    <h3 className="text-xs font-extrabold uppercase text-slate-700 tracking-wider mb-2">
                      1. Select Your Sponsorship Package 🪙
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <button
                        type="button"
                        onClick={() => setNewAd({ ...newAd, plan: "Basic Plan ₹199/month" })}
                        className={`p-3 rounded-lg border text-left flex flex-col justify-between transition ${
                          newAd.plan.includes("199") 
                            ? "bg-amber-50 border-amber-500 ring-2 ring-amber-500/20" 
                            : "bg-white border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <div>
                          <span className="text-[9px] bg-slate-950 text-white font-extrabold uppercase px-1.5 py-0.5 rounded">BASIC</span>
                          <span className="text-xs font-black block mt-2">Search results banner</span>
                        </div>
                        <span className="text-xs font-black text-amber-600 block mt-2">₹199 / Month</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setNewAd({ ...newAd, plan: "Standard Plan ₹499/month" })}
                        className={`p-3 rounded-lg border text-left flex flex-col justify-between transition ${
                          newAd.plan.includes("499") 
                            ? "bg-amber-50 border-amber-500 ring-2 ring-amber-500/20" 
                            : "bg-white border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <div>
                          <span className="text-[9px] bg-slate-950 text-white font-extrabold uppercase px-1.5 py-0.5 rounded">STANDARD</span>
                          <span className="text-xs font-black block mt-2">Category pages banner</span>
                        </div>
                        <span className="text-xs font-black text-amber-600 block mt-2">₹499 / Month</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setNewAd({ ...newAd, plan: "Premium Plan ₹999/month" })}
                        className={`p-3 rounded-lg border text-left flex flex-col justify-between transition ${
                          newAd.plan.includes("999") 
                            ? "bg-amber-50 border-amber-500 ring-2 ring-amber-500/20" 
                            : "bg-white border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <div>
                          <span className="text-[9px] bg-amber-600 text-white font-extrabold uppercase px-1.5 py-0.5 rounded">PREMIUM 🔥</span>
                          <span className="text-xs font-black block mt-2">Home Banner slider + bio page ads</span>
                        </div>
                        <span className="text-xs font-black text-amber-600 block mt-2">₹999 / Month</span>
                      </button>
                    </div>
                  </div>

                  <form onSubmit={initiateAdListingWithPayment} className="space-y-4">
                    <h3 className="text-xs font-extrabold uppercase text-slate-700 tracking-wider">
                      2. Advertisement Asset Details 🎨
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                          {t.advertiserName} *
                        </label>
                        <input
                          type="text"
                          required
                          value={newAd.businessName}
                          onChange={(e) => setNewAd({ ...newAd, businessName: e.target.value })}
                          placeholder="Manya Marble & Tiles Distributors"
                          className="w-full bg-slate-50 border border-slate-250 text-xs rounded p-2 outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                          Ad Banner Image URL
                        </label>
                        <input
                          type="text"
                          required
                          value={newAd.bannerImage}
                          onChange={(e) => setNewAd({ ...newAd, bannerImage: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-250 text-xs rounded p-2 outline-none font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                          Contact Call Phone *
                        </label>
                        <input
                          type="tel"
                          required
                          maxLength={10}
                          value={newAd.contactNumber}
                          onChange={(e) => setNewAd({ ...newAd, contactNumber: e.target.value })}
                          placeholder="9835012345"
                          className="w-full bg-slate-50 border border-slate-220 text-xs rounded p-2 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                          Whatsapp Order Number
                        </label>
                        <input
                          type="tel"
                          maxLength={10}
                          value={newAd.whatsappNumber}
                          onChange={(e) => setNewAd({ ...newAd, whatsappNumber: e.target.value })}
                          placeholder="Same as call phone"
                          className="w-full bg-slate-50 border border-slate-220 text-xs rounded p-2 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                          Website Link URL (e.g. Google Maps/Shop Link)
                        </label>
                        <input
                          type="text"
                          value={newAd.websiteLink}
                          onChange={(e) => setNewAd({ ...newAd, websiteLink: e.target.value })}
                          placeholder="https://maps.google.com/..."
                          className="w-full bg-slate-50 border border-slate-220 text-xs rounded p-2 outline-none font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1 flex justify-between">
                        <span>Details / Special Offer 🏷️</span>
                        <span className="text-amber-600 font-extrabold text-[9px]">GEMINI AI POWERED COPYWRITING PROMPTS</span>
                      </label>
                      <textarea
                        rows={2}
                        value={newAd.details}
                        onChange={(e) => setNewAd({ ...newAd, details: e.target.value })}
                        placeholder="e.g. 5% discount on UltraTech cement above 150 sacks purchase, free river sand tractor delivery within 4 kilometers."
                        className="w-full bg-slate-50 border border-slate-220 text-xs rounded p-2 outline-none"
                      />
                    </div>

                    {/* AI COPYWRITING SPARK */}
                    <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] font-black text-indigo-700 flex items-center gap-1">
                          <Sparkles size={12} className="text-indigo-600" />
                          {t.genHeadlineAI} (बिहार कॉपिराइटिंग नारें)
                        </span>
                        <button
                          type="button"
                          disabled={isGeneratingAd}
                          onClick={generateAdSlogan}
                          className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-extrabold text-[9px] px-3 py-1 rounded transition uppercase"
                        >
                          {isGeneratingAd ? "Crafting..." : "Generate Native Ad copy"}
                        </button>
                      </div>

                      {generatedAdSlogans ? (
                        <div className="space-y-2 text-xs">
                          <div>
                            <span className="text-slate-400 text-[8px] uppercase font-bold block">Native Hindi Tagline (हिंदी देवनागरी)</span>
                            <p className="font-extrabold text-indigo-950 text-sm leading-relaxed">{generatedAdSlogans.hindiHeadline}</p>
                            <p className="text-[11px] text-slate-700">{generatedAdSlogans.hindiSubtitle}</p>
                          </div>
                          <div className="pt-1.5 border-t border-indigo-100/50">
                            <span className="text-slate-400 text-[8px] uppercase font-bold block">English Billboard Tagline</span>
                            <p className="font-bold text-slate-800">{generatedAdSlogans.englishHeadline}</p>
                            <p className="text-[11px] text-slate-600">{generatedAdSlogans.englishSubtitle}</p>
                          </div>
                          <div className="inline-block bg-slate-900 text-white text-[9px] font-black px-2 py-0.5 rounded uppercase mt-1">
                            Recommended CTA: {generatedAdSlogans.callToAction}
                          </div>
                        </div>
                      ) : (
                        <p className="text-[10px] text-slate-500 leading-normal font-semibold">
                          Click Generate above! Gemini AI will immediately draft high-converting billboards in Devanagari script tailored specifically for Bihar laborers and construction contractors to look at with admiration!
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs py-2.5 rounded-xl border border-amber-600 transition tracking-widest uppercase mt-4"
                    >
                      Process Ad Activation & simulated Checkout
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* INTEGRATED GEMINI ADVISOR ASSISTANT */}
            {activeTab === "advisor" && (
              <div className="p-4 max-w-4xl mx-auto flex flex-col h-full space-y-3">
                <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-center justify-between shrink-0">
                  <div>
                    <h3 className="text-sm font-black text-slate-950 uppercase tracking-widest flex items-center gap-1.5">
                      <Sparkles size={16} className="text-amber-500" />
                      {t.askAiAdvisor}
                    </h3>
                    <p className="text-[11px] text-slate-505 leading-relaxed mt-0.5">
                      Calculate exact concrete ratio mixtures, bricks per square foot, aggregate density and plumbing accessories pricing directly inside Bihar's system.
                    </p>
                  </div>
                  <span className="bg-slate-900 text-amber-500 text-[8px] font-black p-1.5 rounded uppercase tracking-wider">
                    GEMINI LIVE
                  </span>
                </div>

                {/* Chat window panel */}
                <div className="flex-1 bg-white border border-slate-200 rounded-xl flex flex-col overflow-hidden min-h-[400px]">
                  
                  {/* messages list */}
                  <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-[450px]">
                    {advisorMessages.map((m, idx) => (
                      <div
                        key={idx}
                        className={`flex flex-col max-w-[85%] ${m.role === "user" ? "ml-auto items-end" : "mr-auto items-start"}`}
                      >
                        <div
                          className={`rounded-xl p-3 text-xs leading-relaxed ${
                            m.role === "user"
                              ? "bg-slate-900 text-white font-semibold rounded-tr-none"
                              : "bg-slate-100 text-slate-900 rounded-tl-none border border-slate-150"
                          }`}
                        >
                          {/* Parse markdown very simply for bold tips */}
                          <div className="whitespace-pre-wrap">
                            {m.text}
                          </div>
                        </div>
                        <span className="text-[8px] text-slate-400 font-bold mt-1 px-1">
                          {m.role === "user" ? "You" : "Advisor Bot"} • {m.timestamp}
                        </span>
                      </div>
                    ))}

                    {isAdvisorLoading && (
                      <div className="mr-auto items-start max-w-[80%] flex flex-col">
                        <div className="bg-slate-100 text-slate-600 rounded-xl rounded-tl-none border border-slate-150 p-3 text-xs flex items-center gap-2">
                          <div className="flex gap-1">
                            <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"></span>
                            <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-75"></span>
                            <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-150"></span>
                          </div>
                          <span>Assistant calculations computing...</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* input form */}
                  <form onSubmit={handleAdvisorSubmit} className="p-3 bg-slate-50 border-t border-slate-200 shrink-0 flex gap-2">
                    <input
                      type="text"
                      value={advisorInput}
                      onChange={(e) => setAdvisorInput(e.target.value)}
                      placeholder={t.aiPlaceholder}
                      className="flex-1 bg-white text-slate-900 text-xs px-3 py-2 rounded-lg border border-slate-250 outline-none focus:border-amber-500 font-semibold"
                    />
                    <button
                      type="submit"
                      disabled={isAdvisorLoading}
                      className="bg-slate-900 hover:bg-black text-white px-4 py-2 rounded-lg text-xs font-black uppercase transition shrink-0 flex items-center gap-1.5"
                    >
                      <Send size={12} />
                      {t.sendMsg}
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* ADIM PANEL WITH USER BAN AND VERIFICATION AUDIT AND SETTINGS */}
            {activeTab === "admin" && (
              <div className="p-4 space-y-4">
                
                {/* Stats board */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div className="bg-slate-900 text-white p-4 rounded-xl border border-slate-800">
                    <span className="text-slate-400 text-[10px] font-extrabold uppercase tracking-widest block">Artisan Safety Registry</span>
                    <span className="text-xl font-black block mt-1">{workers.length} Accounts</span>
                    <span className="text-[10px] text-green-400 block mt-1">● Active State Monitoring</span>
                  </div>
                  <div className="bg-slate-900 text-white p-4 rounded-xl border border-slate-800">
                    <span className="text-slate-400 text-[10px] font-extrabold uppercase tracking-widest block">Verified Quality Badges</span>
                    <span className="text-xl font-black block mt-1">{totalVerifiedWorkers} Passes</span>
                    <span className="text-[10px] text-amber-500 block mt-1">⭐ Direct Quality Check Badge</span>
                  </div>
                  <div className="bg-slate-900 text-white p-4 rounded-xl border border-slate-800">
                    <span className="text-slate-400 text-[10px] font-extrabold uppercase tracking-widest block">Active Sponsor Ads</span>
                    <span className="text-xl font-black block mt-1">{ads.length} Running</span>
                    <p className="text-[10px] text-slate-400 mt-1">Standard subscription plan billing</p>
                  </div>
                  <div className="bg-slate-900 text-white p-4 rounded-xl border border-slate-800">
                    <span className="text-slate-400 text-[10px] font-extrabold uppercase tracking-widest block">Construction Jobs Feed</span>
                    <span className="text-xl font-black block mt-1">{jobs.length} Sites</span>
                    <span className="text-[10px] text-indigo-400 block mt-1">Bihar Region coverage</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  
                  {/* WORKER VERIFICATION MODERATOR TABLE */}
                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
                    <h3 className="text-xs font-black uppercase text-slate-900 tracking-wider mb-3 pb-2 border-b border-slate-100">
                      🛠️ Worker Quality Badges & Verification Moderation
                    </h3>

                    <div className="space-y-2 max-h-[400px] overflow-y-auto">
                      {workers.map((w) => (
                        <div key={w.id} className="bg-slate-50 p-2.5 rounded-lg border border-slate-150 flex items-center justify-between text-xs transition">
                          <div>
                            <span className="font-bold text-slate-900">{w.name} ({w.workCategory})</span>
                            <span className="text-[10px] text-slate-500 block">Experience: {w.experience} Yrs • Village: {w.village}</span>
                          </div>

                          <div className="flex gap-2 shrink-0">
                            <button
                              onClick={() => handleVerifyWorkerBadge(w.id, w.verified)}
                              className={`text-[9px] font-extrabold uppercase px-2.5 py-1 rounded transition ${
                                w.verified ? "bg-green-100 text-green-700 hover:bg-green-200" : "bg-slate-250 text-slate-700 hover:bg-slate-350"
                              }`}
                            >
                              {w.verified ? "Verified Badged" : "Click to Verify"}
                            </button>

                            <button
                              onClick={() => handleBanWorker(w.id)}
                              className="bg-red-50 hover:bg-red-100 text-red-600 p-1.5 rounded transition"
                              title="Ban user due to fraud/spam"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ADS APPROVAL LIST */}
                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
                    <h3 className="text-xs font-black uppercase text-slate-900 tracking-wider mb-3 pb-2 border-b border-slate-100">
                      📈 Paid Advertisements & Sponsor Banners Moderation
                    </h3>

                    <div className="space-y-2 max-h-[400px] overflow-y-auto">
                      {ads.length === 0 ? (
                        <p className="text-xs text-slate-500 py-4 text-center">No sponsorships submitted</p>
                      ) : (
                        ads.map((ad) => (
                          <div key={ad.id} className="bg-slate-50 p-2.5 rounded-lg border border-slate-150 flex flex-col gap-2">
                            <div className="flex justify-between items-start text-xs">
                              <div>
                                <span className="font-black text-slate-900 block">{ad.businessName}</span>
                                <span className="text-[10px] text-indigo-700 font-semibold">{ad.plan} • {ad.placement}</span>
                              </div>
                              <span className={`inline-block text-[9px] font-extrabold uppercase px-2 py-0.5 rounded ${
                                ad.approved ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"
                              }`}>
                                {ad.approved ? "Approved & Showing" : "Awaiting mod approval"}
                              </span>
                            </div>

                            <div className="flex items-center justify-between text-[10px] bg-white p-1.5 rounded border border-slate-100 font-mono">
                              <span>SIM PAID ID: {ad.paymentId || "NOT_STORED"}</span>
                              <span>Method: {ad.paymentMethod || "UPI"}</span>
                            </div>

                            <button
                              onClick={() => handleApproveAd(ad.id, ad.approved)}
                              className={`w-full text-center py-1 rounded text-[9px] font-black uppercase transition ${
                                ad.approved ? "bg-stone-500 text-white hover:bg-stone-600" : "bg-amber-500 text-slate-950 hover:bg-amber-400"
                              }`}
                            >
                              {ad.approved ? "Click to Pause / Disapprove" : "Approve & Publish Ad Banner NOW"}
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>

        {/* BOTTOM STATS / FOOTER */}
        <footer className="h-10 bg-white border-t border-slate-200 flex items-center justify-between px-4 shrink-0 text-[10px] font-semibold text-slate-500">
          <div className="flex gap-4">
            <span className="uppercase tracking-wider">Active Workers: <span className="text-slate-900 font-bold">{workers.length}</span></span>
            <span className="uppercase tracking-wider">Verified Masons: <span className="text-green-600 font-bold">{totalVerifiedWorkers}</span></span>
            <span className="uppercase tracking-wider">Active Banners: <span className="text-slate-900 font-bold">{activeSponsorsCount}</span></span>
          </div>
          <div>
            <span>MistriHub Bihar • Powered by Gemini AI • 2026</span>
          </div>
        </footer>
        
        {/* DETAIL PROFILE AND REVIEWS POPUP DIALOG */}
        {selectedWorker && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto relative">
              
              {/* Close Button */}
              <button
                onClick={() => { setSelectedWorker(null); setAuditResult(null); }}
                className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 p-1 rounded-full text-xs"
              >
                <X size={16} />
              </button>

              <div className="flex flex-wrap gap-4 items-start border-b border-slate-100 pb-4 mb-4">
                <img
                  className="w-16 h-16 bg-slate-250 rounded-xl object-cover border-2 border-slate-200"
                  src={selectedWorker.photo}
                  alt={selectedWorker.name}
                />
                
                <div>
                  <span className="bg-amber-500 text-slate-950 text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full inline-block">
                    {selectedWorker.workCategory}
                  </span>
                  <h2 className="text-base font-black text-slate-900 flex items-center gap-2 mt-1">
                    {selectedWorker.name}
                    {selectedWorker.verified && (
                      <span className="inline-block bg-green-500 text-white text-[8px] px-2 py-0.5 rounded font-black tracking-wider uppercase">
                        {t.verifiedBadge}
                      </span>
                    )}
                  </h2>
                  
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-505 font-bold mt-1.5">
                    <span>Exp: {selectedWorker.experience} {t.years}</span>
                    <span>•</span>
                    <span className="text-slate-900">Wage: ₹{selectedWorker.dailyWage}/{t.day}</span>
                    <span>•</span>
                    <span className="text-amber-700 bg-amber-50 px-1.5 rounded">{selectedWorker.availability}</span>
                  </div>

                  <p className="text-[10px] text-slate-450 mt-1 flex items-center gap-0.5">
                    <MapPin size={9} /> {selectedWorker.village}, {selectedWorker.city}, {selectedWorker.district}, {selectedWorker.state}
                  </p>
                </div>
              </div>

              {/* ACTION LINKS BOX */}
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-150 grid grid-cols-2 gap-3 mb-4">
                <a
                  href={`tel:${selectedWorker.mobile}`}
                  className="bg-slate-900 hover:bg-black text-white py-2 rounded-lg text-xs font-black text-center flex items-center justify-center gap-1.5 transition"
                >
                  <Phone size={12} />
                  Call Mobile Number
                </a>

                <a
                  href={`https://wa.me/91${selectedWorker.whatsapp}`}
                  target="_blank"
                  className="bg-[#25D366] hover:bg-[#20ba59] text-white py-2 rounded-lg text-xs font-black text-center flex items-center justify-center gap-1.5 transition"
                >
                  <MessageSquare size={12} />
                  Send WhatsApp Message
                </a>
              </div>

              {/* PAST WORK GALLERY (PHOTOS SUBMITTED BY WORKERS) */}
              <div className="mb-4">
                <span className="text-xs font-black text-slate-900 block mb-2 uppercase tracking-wider select-none">
                  🖼️ {t.galleryPreviousWork} ({selectedWorker.gallery.length} Photos)
                </span>
                
                {selectedWorker.gallery.length === 0 ? (
                  <div className="bg-slate-50 p-4 text-center rounded-lg border border-dashed border-slate-200">
                    <span className="text-[10px] text-slate-500 block">No construction site photos uploaded yet. Coming soon!</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    {selectedWorker.gallery.map((photo, i) => (
                      <img
                        key={i}
                        className="w-full h-24 object-cover rounded-lg border border-slate-150 hover:opacity-90 transition cursor-pointer"
                        src={photo}
                        alt="site work"
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* GEMINI AI TRUST FACTOR INVESTIGATION AUDIT CHECK */}
              <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 mb-4 select-none">
                <div className="flex justify-between items-center mb-1 bg-indigo-100/50 p-1 rounded">
                  <span className="text-[10px] font-black text-indigo-800 flex items-center gap-1">
                    <CheckCircle size={12} className="text-indigo-600" />
                    GEMINI TRUST FACTOR & COMPLIANCE VERIFICATION AUDIT Checked
                  </span>

                  <button
                    onClick={() => fetchWorkerAuditCheck(selectedWorker.id)}
                    disabled={isAuditLoading}
                    className="bg-indigo-650 hover:bg-indigo-700 disabled:opacity-50 text-white font-extrabold text-[9px] px-2.5 py-0.5 rounded transition uppercase tracking-wider"
                  >
                    {isAuditLoading ? "Auditing Worker..." : "Trigger AI Trust Audit Check"}
                  </button>
                </div>

                {auditResult ? (
                  <div className="space-y-2 text-xs leading-relaxed pt-2">
                    <div className="grid grid-cols-3 gap-2 bg-white/70 p-2 rounded-lg text-[9px]">
                      <div>
                        <span className="text-slate-400 uppercase font-bold block text-[8px]">Audit Recommendation</span>
                        <span className={`font-black ${auditResult.verificationStatus === "RECOMMENDED" ? "text-green-700" : "text-amber-700"}`}>
                          ● {auditResult.verificationStatus}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 uppercase font-bold block text-[8px]">Wage Assessment</span>
                        <span className="text-slate-900 font-black">{auditResult.wageFeasibilityRating}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 uppercase font-bold block text-[8px]">Security Rating</span>
                        <span className="text-green-600 font-black">{auditResult.trustFactor}/100 Trust Score</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-slate-500 font-bold block text-[9px]">Auditor Checkpoint Summary (English Analysis)</span>
                      <p className="text-slate-700 bg-white p-2 rounded text-[11px] leading-normal">{auditResult.auditSummaryEnglish}</p>
                    </div>

                    <div className="pt-1.5 border-t border-indigo-100/50">
                      <span className="text-slate-500 font-bold block text-[9px]">बिहार कारीगर सत्यापन विश्लेषण (Hindi Simple version)</span>
                      <p className="text-indigo-950 font-semibold">{auditResult.auditSummaryHindi}</p>
                    </div>

                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {auditResult.workerBadges && auditResult.workerBadges.map((badge: string, bidx: number) => (
                        <span key={bidx} className="bg-indigo-100 text-indigo-800 text-[9px] font-black px-2 py-0.5 rounded">
                          ✓ {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-[10px] text-slate-505 font-bold mb-0">
                    Click "Trigger AI Trust Audit Check" to let Gemini AI cross-verify this artisan's daily labor rates, village region density indicators, and user reviews ratings instantly!
                  </p>
                )}
              </div>

              {/* REVIEWS & RATINGS LISTS */}
              <div>
                <span className="text-xs font-black text-slate-900 block mb-2 uppercase tracking-widest">
                  📝 {t.reviewsRatings} ({selectedWorker.reviews.length})
                </span>

                <div className="space-y-2 mb-4 max-h-[220px] overflow-y-auto">
                  {selectedWorker.reviews.length === 0 ? (
                    <p className="text-[11px] text-slate-550 italic p-3 text-center bg-slate-50 rounded-lg">{t.noReviewsYet}</p>
                  ) : (
                    selectedWorker.reviews.map((r, ri) => (
                      <div key={ri} className="bg-slate-50/50 border border-slate-150 p-2.5 rounded-lg text-xs">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-extrabold text-slate-800">{r.reviewerName}</span>
                          <span className="text-amber-500">{"★".repeat(r.rating)}{"☆".repeat(5-r.rating)}</span>
                        </div>
                        <p className="text-[11px] text-slate-650 leading-relaxed">{r.comment}</p>
                        <span className="text-[8px] text-slate-400 font-bold block text-right mt-1">{r.date}</span>
                      </div>
                    ))
                  )}
                </div>

                {/* FORM FOR POSTING NEW REVIEW */}
                <form onSubmit={handleAddReview} className="bg-amber-50/40 border border-amber-200/60 p-3 rounded-xl space-y-2">
                  <span className="text-[10px] uppercase font-black text-amber-900 block mb-1">
                    Add Quality Review / Plaster Finish Comments
                  </span>

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      placeholder="Your name (e.g. Madhav Builders)"
                      value={newReviewerName}
                      onChange={(e) => setNewReviewerName(e.target.value)}
                      className="bg-white border border-slate-250 text-[11px] rounded px-2 py-1 outline-none font-semibold text-slate-800"
                    />
                    <select
                      value={newReviewRating}
                      onChange={(e) => setNewReviewRating(Number(e.target.value))}
                      className="bg-white border border-slate-250 text-[11px] rounded px-2 py-1 outline-none font-semibold text-slate-800"
                    >
                      <option value={5}>⭐⭐⭐⭐⭐ (5 / Excellent)</option>
                      <option value={4}>⭐⭐⭐⭐ (4 / Good finish)</option>
                      <option value={3}>⭐⭐⭐ (3 / Average)</option>
                      <option value={2}>⭐⭐ (2 / Layoffs/Slow)</option>
                    </select>
                  </div>

                  <input
                    type="text"
                    required
                    placeholder="Write comment on clean joint layout, masonry punctuality, etc."
                    value={newReviewComment}
                    onChange={(e) => setNewReviewComment(e.target.value)}
                    className="bg-white border border-slate-250 text-[11px] rounded px-2 py-1.5 w-full outline-none font-medium"
                  />

                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[10px] uppercase px-3 py-1.5 rounded transition tracking-widest block text-right ml-auto"
                  >
                    Post FeedBack Now
                  </button>
                </form>
              </div>

              {/* BAN BAD ACCOUNT ACTION (ONLY ADMIN VISIBLE OR FLOATED BUTTON FOR SAFETY REPUTATION) */}
              <div className="pt-4 mt-4 border-t border-slate-200 flex justify-between items-center text-xs">
                <span className="text-slate-400">Profile ID: {selectedWorker.id}</span>
                <button
                  onClick={() => handleBanWorker(selectedWorker.id)}
                  className="bg-red-50 hover:bg-red-100 text-red-600 font-bold px-2 py-1 rounded text-[10px] flex items-center gap-1 uppercase transition border border-red-200"
                >
                  <AlertTriangle size={10} /> Report Fake Profile / Ban
                </button>
              </div>

            </div>
          </div>
        )}

        {/* UPI PAYMENT SIMULATION DIALOG */}
        {showPaymentModal && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl p-5 max-w-sm w-full shadow-2xl relative select-none">
              <button
                onClick={() => setShowPaymentModal(false)}
                className="absolute right-4 top-4 text-slate-400 hover:text-white"
              >
                <X size={16} />
              </button>

              <div className="text-center space-y-2 mb-4">
                <span className="inline-block bg-amber-500 text-slate-950 font-extrabold text-[8px] px-3 py-0.5 rounded-full uppercase tracking-wider">
                  MISTRIHUB SECURED UPI INTERFACE
                </span>
                <h3 className="text-base font-black uppercase text-slate-100 tracking-wider">
                  Sponsor Ad Subscription CheckOut
                </h3>
                <p className="text-xs text-slate-400">
                  Total Billing: <span className="text-amber-500 font-extrabold text-sm">₹{selectedAdPlanAmount} INR</span>
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 mb-4 space-y-2 text-center text-xs">
                <p className="text-slate-400 text-[10px]">Verify details before paying</p>
                <p className="font-extrabold text-xs">{newAd.businessName}</p>
                <p className="text-[11px] text-amber-500">{newAd.plan} • Automatic renewal check</p>
              </div>

              <div className="space-y-2.5">
                <button
                  onClick={() => handleSimulatePaymentSuccess("PhonePe Wallet / UPI")}
                  className="w-full bg-[#5f259f] text-white py-2 rounded-xl text-xs font-black uppercase transition hover:opacity-90 tracking-wide block"
                >
                  Pay ₹{selectedAdPlanAmount} with PhonePe
                </button>

                <button
                  onClick={() => handleSimulatePaymentSuccess("Google Pay / GPay UPI")}
                  className="w-full bg-[#1a73e8] text-white py-2 rounded-xl text-xs font-black uppercase transition hover:opacity-90 tracking-wide block"
                >
                  Pay ₹{selectedAdPlanAmount} with Google Pay
                </button>

                <button
                  onClick={() => handleSimulatePaymentSuccess("Paytm Fast Checkout")}
                  className="w-full bg-[#00baf2] text-white py-2 rounded-xl text-xs font-black uppercase transition hover:opacity-90 tracking-wide block"
                >
                  Pay ₹{selectedAdPlanAmount} with Paytm UPI
                </button>
              </div>

              <p className="text-[9px] text-slate-500 text-center leading-normal mt-4">
                This is a secure offline sandbox environment simulating Razorpay or PhonePe merchant interfaces. No real funds are transferred. All listings are activated immediately in database.
              </p>
            </div>
          </div>
        )}

        {/* NOTIFICATION TOAST POPUP */}
        {notification && (
          <div className="fixed bottom-12 right-4 bg-slate-950 text-white text-xs px-4 py-3 rounded-xl border border-slate-800 shadow-2xl flex items-center gap-2 z-50 max-w-sm animate-bounce">
            <Check className="text-green-500 shrink-0" size={16} />
            <span className="font-semibold">{notification}</span>
          </div>
        )}

      </div>
    );
  };

  {/* RENDER DUAL BEZELS (EMBEDDED FLUTTER SMARTPHONE SCREEN FOR HIGH-CRAFT SHOWCASE!) */}
  return (
    <div className="h-screen w-full flex flex-col bg-[#0F172A] overflow-hidden">
      
      {/* GLOBAL VIEW MODE SWITCHER HEADER */}
      <span className="bg-[#1e293b] text-slate-300 py-1.5 px-4 text-xs font-bold border-b border-slate-800 flex justify-between items-center shrink-0">
        <span className="flex items-center gap-2">
          <Smartphone size={14} className="text-amber-500" />
          <span>MistriHub Multiverse Sandbox View (Flutter App + Web Engine)</span>
        </span>
        <div className="flex gap-2">
          <button
            onClick={() => setIsMobileMode(false)}
            className={`px-3 py-0.5 rounded text-[10px] font-extrabold uppercase transition ${
              !isMobileMode ? "bg-amber-500 text-slate-950 font-black shadow-md" : "bg-slate-700 hover:bg-slate-650 text-slate-200"
            }`}
          >
            💻 Responsive Website Mode
          </button>
          
          <button
            onClick={() => setIsMobileMode(true)}
            className={`px-3 py-0.5 rounded text-[10px] font-extrabold uppercase transition ${
              isMobileMode ? "bg-amber-500 text-slate-950 font-black shadow-md" : "bg-slate-700 hover:bg-slate-650 text-slate-200"
            }`}
          >
            📱 Flutter Android App Simulator Mode
          </button>
        </div>
      </span>

      {/* CORE DISPLAY PORT AREA */}
      <div className="flex-1 overflow-hidden relative flex justify-center items-center">
        {isMobileMode ? (
          /* ANDROID APP MOCK FLUTTER CONTAINER FRAMEWORK */
          <div className="relative w-[370px] h-[780px] bg-slate-950 rounded-[40px] p-[10px] shadow-2xl border-4 border-slate-700 flex flex-col overflow-hidden my-4">
            
            {/* Top camera Notch sensor cut and Time Bar */}
            <div className="h-6 w-full shrink-0 flex justify-between items-center px-6 text-white text-[9px] font-bold select-none">
              <span className="font-mono">10:48 AM</span>
              <div className="w-16 h-4.5 bg-black rounded-b-xl absolute left-1/2 -translate-x-1/2 top-0 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[#111] border border-slate-700/50"></div>
              </div>
              <div className="flex gap-1.5 items-center">
                <span className="text-[8px] bg-amber-500 text-slate-950 text-[7px] font-black px-1 rounded">5G</span>
                <span>VOLTE</span>
              </div>
            </div>

            {/* Simulated Flutter Canvas Container */}
            <div className="flex-1 bg-white rounded-[32px] overflow-hidden border border-slate-800">
              {renderAppContent()}
            </div>

            {/* Bottom Android System Indicator navigation Pill */}
            <div className="h-5 w-full shrink-0 flex justify-center items-center">
              <div className="w-24 h-1 bg-slate-600/60 rounded-full"></div>
            </div>
          </div>
        ) : (
          /* RESPONSIVE DESKTOP/TABLET WEB CANVAS */
          <div className="w-full h-full">
            {renderAppContent()}
          </div>
        )}
      </div>

    </div>
  );
}

// Inline secure Shield Check icon
function ShieldCheckIcon() {
  return (
    <svg className="w-3.5 h-3.5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  );
}
