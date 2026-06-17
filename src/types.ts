export interface Review {
  reviewerName: string;
  rating: number;
  comment: string;
  date: string;
}

export type AvailabilityStatus = "Available Today" | "Available Tomorrow" | "Busy" | "Available after specific date";

export interface WorkerProfile {
  id: string;
  name: string;
  mobile: string;
  photo: string;
  village: string;
  city: string;
  district: string;
  state: string;
  workCategory: string;
  experience: number;
  dailyWage: number;
  availability: AvailabilityStatus;
  availabilityDetail?: string;
  whatsapp: string;
  gallery: string[];
  reviews: Review[];
  verified: boolean;
  rating: number;
}

export interface JobPosting {
  id: string;
  title: string;
  workType: string;
  location: string;
  budget: string;
  duration: string;
  description: string;
  postedBy: string;
  postedByRole: "House Owner" | "Contractor";
  postedByMobile: string;
  postedByWhatsapp: string;
  applicationsCount: number;
  appliedWorkers: string[]; // Worker IDs
  datePosted: string;
}

export interface BusinessListing {
  id: string;
  businessName: string;
  category: "Building Material" | "Cement Dealer" | "Granite Supplier" | "Tile Shop" | "Hardware Store" | "Electrical Shop" | "Plumbing Supplier";
  address: string;
  googleMapsLink?: string;
  contactNumber: string;
  whatsapp: string;
  photos: string[];
  rating: number;
  reviewsCount: number;
  description: string;
}

export type AdPlan = "Basic Plan ₹199/month" | "Standard Plan ₹499/month" | "Premium Plan ₹999/month";
export type AdPlacement = "Home page banners" | "Search results page" | "Worker profile page" | "Category pages" | "Local business section";

export interface Advertisement {
  id: string;
  businessName: string;
  bannerImage: string;
  contactNumber: string;
  whatsappNumber: string;
  websiteLink: string;
  duration: string; // e.g. "1 Month", "6 Months"
  plan: AdPlan;
  amount: number;
  placement: AdPlacement;
  approved: boolean;
  paymentStatus: "Pending" | "Paid";
  paymentId?: string;
  paymentMethod?: string;
  dateCreated: string;
}

export interface ChatMessage {
  role: "user" | "model";
  text: string;
  timestamp: string;
}
