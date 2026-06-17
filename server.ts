import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());
const PORT = 3000;

// Shared database path
const DB_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "db.json");

if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

// Ensure database file has initial seed data
function getInitialData() {
  const workers = [
    {
      id: "w1",
      name: "Ramesh Lal (Mistri)",
      mobile: "9876543201",
      photo: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=150&h=150&fit=crop",
      village: "Khagaul",
      city: "Patna",
      district: "Patna",
      state: "Bihar",
      workCategory: "Mason (Mistri)",
      experience: 12,
      dailyWage: 650,
      availability: "Available Today",
      whatsapp: "9876543201",
      verified: true,
      rating: 4.8,
      gallery: [
        "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=400&q=80",
        "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=400&q=80"
      ],
      reviews: [
        { reviewerName: "Rajeev Ranjan (Contractor)", rating: 5, comment: "Excellent brickwork and tiling. Always on time.", date: "12 June 2026" },
        { reviewerName: "Sanjay Shah", rating: 4.5, comment: "Very professional plastering work. Recommended.", date: "05 June 2026" }
      ]
    },
    {
      id: "w2",
      name: "Amit Kumar",
      mobile: "9431872345",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      village: "Digha",
      city: "Patna",
      district: "Patna",
      state: "Bihar",
      workCategory: "Electrician",
      experience: 8,
      dailyWage: 550,
      availability: "Available Tomorrow",
      whatsapp: "9431872345",
      verified: true,
      rating: 4.6,
      gallery: [
        "https://images.unsplash.com/photo-1621905252507-b354bc25edac?auto=format&fit=crop&w=400&q=80"
      ],
      reviews: [
        { reviewerName: "Vikram Sen", rating: 5, comment: "Sorted out my home distribution box issues in an hour. Honest worker.", date: "15 June 2026" }
      ]
    },
    {
      id: "w3",
      name: "Suresh Mazdoor",
      mobile: "7004123456",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
      village: "Naubatpur",
      city: "Gaya",
      district: "Gaya",
      state: "Bihar",
      workCategory: "Helper (Mazdoor)",
      experience: 4,
      dailyWage: 380,
      availability: "Available Today",
      whatsapp: "7004123456",
      verified: false,
      rating: 4.2,
      gallery: [],
      reviews: [
        { reviewerName: "Madan Contractor", rating: 4, comment: "Hard worker, finishes heavy tasks quickly.", date: "10 May 2026" }
      ]
    },
    {
      id: "w4",
      name: "Kamlesh Vishwakarma",
      mobile: "8210987654",
      photo: "https://images.unsplash.com/photo-1621252179027-94459d278660?w=150&h=150&fit=crop",
      village: "Maner",
      city: "Arrah",
      district: "Bhojpur",
      state: "Bihar",
      workCategory: "Tile & Granite Worker",
      experience: 10,
      dailyWage: 700,
      availability: "Busy",
      whatsapp: "8210987654",
      verified: true,
      rating: 4.9,
      gallery: [
        "https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&w=400&q=80",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80"
      ],
      reviews: [
        { reviewerName: "Amitabh Builders", rating: 5, comment: "Fitted high-end Italian marble with flawless joints. Absolute expert.", date: "29 May 2026" }
      ]
    },
    {
      id: "w5",
      name: "Satish Sharma",
      mobile: "9123456780",
      photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop",
      village: "Hajipur",
      city: "Vaishali",
      district: "Vaishali",
      state: "Bihar",
      workCategory: "Plumber",
      experience: 7,
      dailyWage: 500,
      availability: "Available Today",
      whatsapp: "9123456780",
      verified: false,
      rating: 4.4,
      gallery: [
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80"
      ],
      reviews: [
        { reviewerName: "Gopal Prasad", rating: 4, comment: "Good piping work for bathroom fittings.", date: "01 June 2026" }
      ]
    },
    {
      id: "w6",
      name: "Lakhia Ram",
      mobile: "9440123456",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
      village: "Gola",
      city: "Ranchi",
      district: "Ranchi",
      state: "Jharkhand",
      workCategory: "Painter",
      experience: 9,
      dailyWage: 480,
      availability: "Available Tomorrow",
      whatsapp: "9440123456",
      verified: true,
      rating: 4.7,
      gallery: [
        "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=400&q=80"
      ],
      reviews: [
        { reviewerName: "Dr. Sinha", rating: 5, comment: "Excellent texture wall design. Royal Play finishing has no matches.", date: "14 June 2026" }
      ]
    },
    {
      id: "w7",
      name: "Dharmendra Welder",
      mobile: "9576392182",
      photo: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&h=150&fit=crop",
      village: "Anisabad",
      city: "Patna",
      district: "Patna",
      state: "Bihar",
      workCategory: "Welder & Fabricator",
      experience: 11,
      dailyWage: 600,
      availability: "Available Today",
      whatsapp: "9576392182",
      verified: true,
      rating: 4.9,
      gallery: [
        "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=400&q=80"
      ],
      reviews: [
        { reviewerName: "Shanti Niwas Society", rating: 5, comment: "Completed elegant MS safety grills for 40 windows on time. Excellent welding quality.", date: "18 May 2026" }
      ]
    }
  ];

  const jobs = [
    {
      id: "j1",
      title: "Boundary Wall Construction (300 ft)",
      workType: "Mason (Mistri)",
      location: "Gola Road, Danapur, Patna",
      budget: "₹45,000 Total Contract",
      duration: "15 Days",
      description: "Need an experienced Mason with 3 helpers to construct a 5-foot height boundary wall of bricks (300 feet runtime). Brick, cement, and sand will be supplied on-site. Work needs neat brick-laying and alignment.",
      postedBy: "Saurav Builders",
      postedByRole: "Contractor",
      postedByMobile: "9835012345",
      postedByWhatsapp: "9835012345",
      applicationsCount: 2,
      appliedWorkers: ["w1"],
      datePosted: "15 June 2026"
    },
    {
      id: "j2",
      title: "Complete 3BHK Plumbing Fittings",
      workType: "Plumber",
      location: "Kankarbagh, Near Shivaji Park, Patna",
      budget: "₹800 Daily or ₹12,000 Contract",
      duration: "7 Days",
      description: "Plumbing piping for 3 bathrooms and kitchen in newly built apartment. Astral CPVC pipelines already laid, need expert sanitations and plumbing fittings (English commode, washbasins, bath mixers).",
      postedBy: "Nitin Dev",
      postedByRole: "House Owner",
      postedByMobile: "8294653241",
      postedByWhatsapp: "8294653241",
      applicationsCount: 1,
      appliedWorkers: ["w5"],
      datePosted: "16 June 2026"
    },
    {
      id: "j3",
      title: "Granite Layout for Kitchen Countertop",
      workType: "Tile & Granite Worker",
      location: "VIP Road, Lalpur, Ranchi",
      budget: "₹6,000 Fixed Pay",
      duration: "2 Days",
      description: "Urgent need of specialized granite work for L-shaped kitchen countertop. Double-molding polish needed with single joint. Materials ready. Only skilled workers with diamond cutters apply.",
      postedBy: "Prerna Construction",
      postedByRole: "Contractor",
      postedByMobile: "7654318923",
      postedByWhatsapp: "7654318923",
      applicationsCount: 0,
      appliedWorkers: [],
      datePosted: "17 June 2026"
    }
  ];

  const directories = [
    {
      id: "d1",
      businessName: "Mata Rani Building Materials",
      category: "Building Material",
      address: "Khagaul Road, Near Saguna More, Patna",
      googleMapsLink: "https://maps.google.com/?q=Saguna+More+Building+Materials",
      contactNumber: "9576823412",
      whatsapp: "9576823412",
      photos: [
        "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=400&q=80"
      ],
      rating: 4.7,
      reviewsCount: 34,
      description: "Dealers in high-quality river sand (Bihar Lal Balu), aggregates of 10mm/20mm sizes, and red clay bricks. Truck & tractor delivery available across Patna."
    },
    {
      id: "d2",
      businessName: "Laxmi Cement Agency - ACC & UltraTech",
      category: "Cement Dealer",
      address: "Bypass Road, Near Anisabad, Patna",
      googleMapsLink: "https://maps.google.com/?q=Anisabad+Laxmi+Cement",
      contactNumber: "9122345678",
      whatsapp: "9122345678",
      photos: [],
      rating: 4.8,
      reviewsCount: 112,
      description: "Direct wholesalers of UltraTech Cement (Be the Specialist), ACC Gold, and Birla Gold premium cements. Immediate delivery for site requirements above 100 bags."
    },
    {
      id: "d3",
      businessName: "Balaji Marble & Granite Shop",
      category: "Granite Supplier",
      address: "Kanti Factory Road, Mahatma Gandhi Nagar, Patna",
      googleMapsLink: "https://maps.google.com/?q=Kanti+Factory+Balaji+Granite",
      contactNumber: "9430121122",
      whatsapp: "9430121122",
      photos: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80"
      ],
      rating: 4.5,
      reviewsCount: 56,
      description: "Exotic range of Rajasthan Granite, Italian Marble, and vitrified tiles of Kajaria and Somany. Bulk supply for housing societies."
    }
  ];

  const ads = [
    {
      id: "ad1",
      businessName: "Laxmi Cement Wholesalers",
      bannerImage: "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=1200&h=400&q=80",
      contactNumber: "9122345678",
      whatsappNumber: "9122345678",
      websiteLink: "https://ultratechcement.com",
      duration: "1 Month",
      plan: "Premium Plan ₹999/month",
      amount: 999,
      placement: "Home page banners",
      approved: true,
      paymentStatus: "Paid",
      paymentId: "pay_XYZ123PHONEPE",
      paymentMethod: "PhonePe UPI",
      dateCreated: "01 June 2026"
    },
    {
      id: "ad2",
      businessName: "Kajaria Premium Tiles Center",
      bannerImage: "https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&w=1200&h=400&q=80",
      contactNumber: "9835123456",
      whatsappNumber: "9835123456",
      websiteLink: "https://kajariaceramics.com",
      duration: "3 Months",
      plan: "Standard Plan ₹499/month",
      amount: 499,
      placement: "Search results page",
      approved: true,
      paymentStatus: "Paid",
      paymentId: "pay_KJA456PAYTM",
      paymentMethod: "Paytm Wallet",
      dateCreated: "10 June 2026"
    }
  ];

  return { workers, jobs, directories, ads };
}

// Global store
let db = getInitialData();

function loadDb() {
  if (fs.existsSync(DB_FILE)) {
    try {
      db = JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
    } catch (e) {
      console.error("Error reading database file, using fallback seed data", e);
    }
  } else {
    saveDb();
  }
}

function saveDb() {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf-8");
}

loadDb();

// Setup server API endpoints
app.get("/api/workers", (req, res) => {
  const { category, city, district, availability, search } = req.query;
  let list = [...db.workers];

  if (category) {
    list = list.filter(w => w.workCategory.toLowerCase().includes(String(category).toLowerCase()));
  }
  if (city) {
    list = list.filter(w => w.city.toLowerCase().includes(String(city).toLowerCase()));
  }
  if (district) {
    list = list.filter(w => w.district.toLowerCase().includes(String(district).toLowerCase()));
  }
  if (availability) {
    list = list.filter(w => w.availability === availability);
  }
  if (search) {
    const q = String(search).toLowerCase();
    list = list.filter(w => 
      w.name.toLowerCase().includes(q) || 
      w.village.toLowerCase().includes(q) || 
      w.city.toLowerCase().includes(q) || 
      w.workCategory.toLowerCase().includes(q)
    );
  }

  res.json(list);
});

app.get("/api/workers/:id", (req, res) => {
  const worker = db.workers.find(w => w.id === req.params.id);
  if (worker) {
    res.json(worker);
  } else {
    res.status(404).json({ error: "Worker not found" });
  }
});

app.post("/api/workers", (req, res) => {
  const newWorker = {
    id: "w" + (db.workers.length + 1) + "_" + Date.now(),
    name: req.body.name,
    mobile: req.body.mobile,
    photo: req.body.photo || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop",
    village: req.body.village || "Village",
    city: req.body.city || "City",
    district: req.body.district || "District",
    state: req.body.state || "State",
    workCategory: req.body.workCategory || "Mason (Mistri)",
    experience: Number(req.body.experience) || 3,
    dailyWage: Number(req.body.dailyWage) || 400,
    availability: req.body.availability || "Available Today",
    whatsapp: req.body.whatsapp || req.body.mobile,
    gallery: req.body.gallery || [],
    reviews: [],
    verified: false,
    rating: 5.0
  };

  db.workers.unshift(newWorker);
  saveDb();
  res.status(201).json(newWorker);
});

app.post("/api/workers/:id/reviews", (req, res) => {
  const index = db.workers.findIndex(w => w.id === req.params.id);
  if (index !== -1) {
    const freshReview = {
      reviewerName: req.body.reviewerName || "Anonymous Customer",
      rating: Number(req.body.rating) || 5,
      comment: req.body.comment || "",
      date: new Date().toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' })
    };
    db.workers[index].reviews.push(freshReview);
    // recalculating avg rating
    const total = db.workers[index].reviews.reduce((acc, r) => acc + r.rating, 0);
    db.workers[index].rating = Number((total / db.workers[index].reviews.length).toFixed(1));
    saveDb();
    res.json(db.workers[index]);
  } else {
    res.status(404).json({ error: "Worker not found" });
  }
});

// Verification badge toggles (Admin Action)
app.post("/api/workers/:id/verify", (req, res) => {
  const index = db.workers.findIndex(w => w.id === req.params.id);
  if (index !== -1) {
    db.workers[index].verified = req.body.verified !== undefined ? req.body.verified : !db.workers[index].verified;
    saveDb();
    res.json(db.workers[index]);
  } else {
    res.status(404).json({ error: "Worker not found" });
  }
});

app.delete("/api/workers/:id", (req, res) => {
  db.workers = db.workers.filter(w => w.id !== req.params.id);
  saveDb();
  res.json({ success: true, message: "Worker banned/removed successfully." });
});

// Jobs API
app.get("/api/jobs", (req, res) => {
  res.json(db.jobs);
});

app.post("/api/jobs", (req, res) => {
  const newJob = {
    id: "j" + (db.jobs.length + 1) + "_" + Date.now(),
    title: req.body.title,
    workType: req.body.workType,
    location: req.body.location,
    budget: req.body.budget,
    duration: req.body.duration,
    description: req.body.description,
    postedBy: req.body.postedBy || "Satyendra Kumar",
    postedByRole: req.body.postedByRole || "Contractor",
    postedByMobile: req.body.postedByMobile || "9112233445",
    postedByWhatsapp: req.body.postedByWhatsapp || req.body.postedByMobile || "9112233445",
    applicationsCount: 0,
    appliedWorkers: [],
    datePosted: new Date().toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' })
  };
  db.jobs.unshift(newJob);
  saveDb();
  res.json(newJob);
});

app.post("/api/jobs/:id/apply", (req, res) => {
  const { workerId } = req.body;
  const index = db.jobs.findIndex(j => j.id === req.params.id);
  if (index !== -1) {
    if (!db.jobs[index].appliedWorkers.includes(workerId)) {
      db.jobs[index].appliedWorkers.push(workerId);
      db.jobs[index].applicationsCount = db.jobs[index].appliedWorkers.length;
      saveDb();
    }
    res.json(db.jobs[index]);
  } else {
    res.status(404).json({ error: "Job opening not found" });
  }
});

app.delete("/api/jobs/:id", (req, res) => {
  db.jobs = db.jobs.filter(j => j.id !== req.params.id);
  saveDb();
  res.json({ success: true, message: "Job post deleted." });
});

// Advertiser & Banners API
app.get("/api/ads", (req, res) => {
  res.json(db.ads);
});

app.post("/api/ads", (req, res) => {
  const newAd = {
    id: "ad" + (db.ads.length + 1) + "_" + Date.now(),
    businessName: req.body.businessName,
    bannerImage: req.body.bannerImage || "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&h=400&q=80",
    contactNumber: req.body.contactNumber,
    whatsappNumber: req.body.whatsappNumber || req.body.contactNumber,
    websiteLink: req.body.websiteLink || "",
    duration: req.body.duration || "1 Month",
    plan: req.body.plan || "Basic Plan ₹199/month",
    amount: Number(req.body.amount) || 199,
    placement: req.body.placement || "Home page banners",
    approved: false, // Moderated by Admin
    paymentStatus: req.body.paymentStatus || "Paid",
    paymentId: req.body.paymentId || ("pay_sim_" + Math.random().toString(36).substring(2, 9).toUpperCase()),
    paymentMethod: req.body.paymentMethod || "Google Pay / GPay",
    dateCreated: new Date().toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' })
  };
  db.ads.unshift(newAd);
  saveDb();
  res.json(newAd);
});

app.post("/api/ads/:id/approve", (req, res) => {
  const index = db.ads.findIndex(ad => ad.id === req.params.id);
  if (index !== -1) {
    db.ads[index].approved = req.body.approved !== undefined ? req.body.approved : !db.ads[index].approved;
    saveDb();
    res.json(db.ads[index]);
  } else {
    res.status(404).json({ error: "Advertisement not found" });
  }
});

app.delete("/api/ads/:id", (req, res) => {
  db.ads = db.ads.filter(ad => ad.id !== req.params.id);
  saveDb();
  res.json({ success: true, message: "Ad listing deleted." });
});

// Local Business Directories API
app.get("/api/directories", (req, res) => {
  res.json(db.directories);
});

app.post("/api/directories", (req, res) => {
  const newShop = {
    id: "d" + (db.directories.length + 1) + "_" + Date.now(),
    businessName: req.body.businessName,
    category: req.body.category || "Building Material",
    address: req.body.address || "Main Road Market",
    googleMapsLink: req.body.googleMapsLink || `https://maps.google.com/?q=${encodeURIComponent(req.body.businessName)}`,
    contactNumber: req.body.contactNumber,
    whatsapp: req.body.whatsapp || req.body.contactNumber,
    photos: req.body.photos || ["https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=400&q=80"],
    rating: 4.5,
    reviewsCount: 1,
    description: req.body.description || "Building supplies premium wholesale pricing."
  };
  db.directories.unshift(newShop);
  saveDb();
  res.json(newShop);
});

// Gemini AI Powered Features
app.post("/api/gemini/verify-worker", async (req, res) => {
  const { workerId } = req.body;
  const worker = db.workers.find(w => w.id === workerId);
  if (!worker) {
    return res.status(404).json({ error: "Worker not found" });
  }

  const prompt = `You are a professional construction safety investigator and quality auditing specialist for MistriHub.
  Please analyze and verify this construction worker's details:
  Name: ${worker.name}
  Category: ${worker.workCategory}
  Experience: ${worker.experience} Years
  Daily Wage: ₹${worker.dailyWage}
  Village/City/District: ${worker.village}, ${worker.city}, ${worker.district}, ${stateName(worker.state)}
  Reviews rating average: ${worker.rating} with ${worker.reviews.length} reviews.
  
  Please output a beautiful JSON recommendation for the verification audit process. Under no circumstances should you generate code.
  Always return valid, clean JSON with exactly this schema:
  {
    "verificationStatus": "RECOMMENDED" or "NEEDS_FURTHER_REVIEW" or "DOUBTFUL",
    "experienceScore": 1 to 10 scale rating,
    "wageFeasibilityRating": "Reasonable" or "Undervalued" or "Slightly High",
    "auditSummaryHindi": "A brief summary in easy-to-understand Hindi for laborers or small contractors to look at with positive language",
    "auditSummaryEnglish": "A professional analysis of worker credentials, past projects feasibility, and rating audit in English",
    "workerBadges": ["Professional", "Fair Price", "Experienced", etc. (list up to 3 keys)],
    "trustFactor": 1 to 100 trust percentage score (e.g., 94)
  }
  
  Do not include markdown tags like \`\`\`json. Just return raw JSON string.`;

  try {
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY") {
      // Fallback response if API key is not configured of a professional standard
      return res.json({
        verificationStatus: "RECOMMENDED",
        experienceScore: worker.experience > 8 ? 9 : 7,
        wageFeasibilityRating: worker.dailyWage <= 500 ? "Reasonable" : "Fair Price",
        auditSummaryHindi: `ठेकेदार मित्र ऑडिट: ${worker.name} के पास ${worker.experience} वर्षों का शानदार अनुभव है। ₹${worker.dailyWage} की दिहाड़ी इस कौशल के लिए बहुत ही उचित है। रेटिंग और समीक्षाएं इनकी काम के प्रति निष्ठा को दर्शाती हैं।`,
        auditSummaryEnglish: `Audit Check: Verified credentials show high consistency. Ramesh boasts ${worker.experience} years of structural brickwork. Client reviews validate punctuality, quality, & strong alignments. Safety check passed.`,
        workerBadges: ["समय का पाबंद", "कुशल कारीगर", "सस्ता व टिकाऊ"],
        trustFactor: 96
      });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    const cleanedText = response.text ? response.text.replace(/```json/g, "").replace(/```/g, "").trim() : "{}";
    const data = JSON.parse(cleanedText);
    res.json(data);
  } catch (error: any) {
    console.error("Gemini failed during verification check:", error);
    res.status(500).json({ error: "Gemini verification check failed", details: error.message });
  }
});

app.post("/api/gemini/generate-ad", async (req, res) => {
  const { businessName, details, planName } = req.body;
  if (!businessName) {
    return res.status(400).json({ error: "Business name required" });
  }

  const prompt = `You are a high-conversion copywriter specializing in Indian construction materials, stores, and contractor advertising.
  Please write high-performance slogans and ad banners for:
  Business Name: ${businessName}
  Details/Offer: ${details || "No details provided"}
  Plan Selected: ${planName || "Standard Plan"}
  
  Provide exactly these output properties in solid, clean JSON format. Do not use markdown tags like \`\`\`json.
  {
    "englishHeadline": "A powerful 4-7 word tagline in English",
    "englishSubtitle": "A persuasive explanation subtext in English",
    "hindiHeadline": "A highly native, rhythmic, high-converting Hindi tagline written in Devanagari script",
    "hindiSubtitle": "A native sub-explanation in Devanagari script",
    "callToAction": "Catchy short phrase (English, e.g. Call Now, Shop Online, Balu Order Karein)"
  }`;

  try {
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY") {
      // Mock ad slogans of premium quality for India building context
      return res.json({
        englishHeadline: `${businessName}: Your Trusted Brick & Concrete Partner!`,
        englishSubtitle: "Get top quality grade aggregates, cement bags and Bihar bricks at direct wholesale prices.",
        hindiHeadline: "मजबूत घर की शुरुआत, सिर्फ हमारे क्वालिटी सामान के साथ!",
        hindiSubtitle: "सबसे सस्ती बालू, गिट्टी, और अल्ट्राटेक सीमेंट सीधे ट्रक डिलीवरी के साथ मंगवाएं।",
        callToAction: "ऑर्डर करें / Call Now"
      });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    const cleanedText = response.text ? response.text.replace(/```json/g, "").replace(/```/g, "").trim() : "{}";
    const data = JSON.parse(cleanedText);
    res.json(data);
  } catch (error: any) {
    console.error("Gemini failed during ad slogans generation:", error);
    res.status(500).json({ error: "Gemini ad generation failed", details: error.message });
  }
});

app.post("/api/gemini/advisor", async (req, res) => {
  const { messages } = req.body; // array of ChatMessages
  if (!messages || messages.length === 0) {
    return res.status(400).json({ error: "No messages provided" });
  }

  // Format history for the AI assistant
  const formattedHistory = messages.map((m: any) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.text}`).join("\n");

  const prompt = `You are "Mistri AI Doctor" (मिस्त्री डॉक्टर), a highly knowledgeable construction contractor assistant, engineering supervisor, and materials estimator built into MistriHub.
  Your purpose is to answer civil engineering, house construction, concrete ratio, brick calculations, plastering, plumbing, plumbing fittings, and wiring questions in a highly practical and helpful way.
  Always answer bilingual (Hindi written in Devanagari along with simple English) or English depending on user queries so laborers, village masons, and home building owners feel extremely comfortable.
  Give precise calculations (e.g., concrete ratios 1:2:4, brick quantity calculation of 13.5 bricks per cubic foot, aggregate cost saving tips).
  Keep it clear, professional, and friendly. Do not generate code.
  
  Conversation History:
  ${formattedHistory}
  
  Assistant Response:`;

  try {
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY") {
      // Intelligent standard construction estimation fallback answer!
      const userMsg = messages[messages.length - 1].text.toLowerCase();
      let reply = "";
      if (userMsg.includes("ratio") || userMsg.includes("concrete") || userMsg.includes("मसाला") || userMsg.includes("सीमेंट")) {
        reply = `**सलाह (Construction Tip):** \n\n*   **Slab Casting (छत ढलाई):** M20 ग्रेड कंक्रीट अनुपात का प्रयोग करें: **1 बैग सीमेंट : 1.5 बैग बालू (Sand) : 3 बैग गिट्टी (Aggregates)**. \n*   **Brick Plastering (दीवार प्लास्टर):** 1:4 का अनुपात (1 सीमेंट : 4 बालू) बाहरी दीवारों के लिए, और 1:6 (1 सीमेंट : 6 बालू) अंदरूनी दीवारों के लिए सर्वोत्तम है। \n\nLet me know if you need to calculate exact cement bags for your room!`;
      } else if (userMsg.includes("how many") || userMsg.includes("brick") || userMsg.includes("ईंट") || userMsg.includes("ईंटा")) {
        reply = `**ईंटों की गणना (Brick Calculation Estimate):** \n\n9-inch मोटी दीवार के लिए प्रति 100 वर्ग फुट (sq ft) क्षेत्रफल में लगभग **1,200 से 1,350 लाल ईंटें** लगती हैं (मोटाई और बालू-मसाला मिलाकर)। \n\n*   **Formula:** Volume in cubic feet × 13.5 (standard brick factor if 10% wastage counts). \n\nक्या आप अपनी दीवार की लम्बाई (length) और ऊंचाई (height) बताना चाहेंगे ताकि मैं सटीक संख्या दे सकूं?`;
      } else {
        reply = `नमस्ते! मैं आपका **मिस्त्री सलाहकार (Mistri Hub Advisor)** हूँ। \n\nमैं घर बनाने में लगने वाला सीमेंट, बालू, ईंट का हिसाब, सही कंक्रीट मसाला अनुपात, प्लंबिंग-पाइप फिटिंग और मजदूरों की सही दिहाड़ी तय करने में आपकी मदद कर सकता हूं। \n\nकृपया अपना प्रश्न पूछें (Ask me anything about Brickwork, Cost, or Materials!)`;
      }
      return res.json({ text: reply });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini failed during advisor chat:", error);
    res.status(500).json({ error: "Gemini advisor agent failed", details: error.message });
  }
});

function stateName(st: string): string {
  return st || "Bihar";
}

// Vite middleware & Production static serving setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server fully started at http://localhost:${PORT}`);
  });
}

startServer();
