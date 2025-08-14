import { type Network, type InsertNetwork, type Show, type InsertShow, type Profile, type InsertProfile } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getProfile(): Promise<Profile | undefined>;
  getNetworks(): Promise<Network[]>;
  getShows(): Promise<Show[]>;
  getShow(id: string): Promise<Show | undefined>;
}

export class MemStorage implements IStorage {
  private profile: Profile | undefined;
  private networks: Map<string, Network>;
  private shows: Map<string, Show>;

  constructor() {
    this.networks = new Map();
    this.shows = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize profile
    this.profile = {
      id: randomUUID(),
      name: "Sarah Mitchell",
      title: "TV & News Professional",
      bio: "With over 15 years of experience in television and news broadcasting, I've dedicated my career to telling the stories that matter most. From breaking news coverage to in-depth investigative pieces, I bring authenticity and professionalism to every project.\n\nMy journey has taken me from local affiliate stations to major network productions, where I've served as an anchor, field reporter, and production coordinator. I thrive in fast-paced environments and excel at connecting with audiences through compelling storytelling.\n\nWhether it's live breaking news, documentary features, or studio productions, I bring the same level of dedication and expertise that has earned me recognition throughout my career in broadcast journalism.",
      profileImageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b647?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=600",
      skills: ["News Anchor", "Field Reporter", "Producer", "Investigative Journalist"]
    };

    // Initialize networks
    const networkData = [
      { name: "CNN", logoUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=128&h=80", order: "1" },
      { name: "BBC", logoUrl: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=128&h=80", order: "2" },
      { name: "NBC", logoUrl: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?ixlib=rb-4.0.3&auto=format&fit=crop&w=128&h=80", order: "3" },
      { name: "ABC", logoUrl: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=128&h=80", order: "4" },
      { name: "CBS", logoUrl: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=128&h=80", order: "5" },
      { name: "Fox News", logoUrl: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?ixlib=rb-4.0.3&auto=format&fit=crop&w=128&h=80", order: "6" },
      { name: "MSNBC", logoUrl: "https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?ixlib=rb-4.0.3&auto=format&fit=crop&w=128&h=80", order: "7" },
      { name: "ESPN", logoUrl: "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=128&h=80", order: "8" }
    ];

    networkData.forEach(network => {
      const id = randomUUID();
      this.networks.set(id, { ...network, id });
    });

    // Initialize shows
    const showsData = [
      {
        title: "Evening News Tonight",
        role: "Lead Anchor",
        coverUrl: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=400",
        description: "As the lead anchor for Evening News Tonight, I was responsible for delivering breaking news and in-depth analysis to viewers across the metropolitan area. This role required exceptional quick thinking and the ability to adapt to rapidly changing news cycles. During my tenure, I covered major stories including natural disasters, political campaigns, and community events. Key achievements included increasing viewership by 25% over two years and receiving the Regional Broadcasting Excellence Award for outstanding journalism.",
        responsibilities: ["Live broadcast anchoring during prime time slots", "Breaking news coverage and emergency broadcasts", "Conducting interviews with newsmakers and experts", "Script writing and story development", "Mentoring junior reporters and interns"],
        mainImage: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        galleryImages: [
          "https://images.unsplash.com/photo-1586952518485-11b180e92764?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
          "https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
          "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
        ],
        tags: ["Live Broadcasting", "Breaking News", "Interviewing", "Script Writing"],
        order: "1"
      },
      {
        title: "Morning Coffee",
        role: "Co-Host & Producer",
        coverUrl: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=400",
        description: "Co-hosted and produced this popular morning show that focused on lifestyle, current events, and community stories. Responsible for segment planning, guest booking, and live interview coordination. Successfully grew the show's social media following by 300% and established partnerships with local businesses.",
        responsibilities: ["Co-hosting daily morning segments", "Producer duties and show planning", "Guest coordination and booking", "Social media content creation", "Community outreach and partnerships"],
        mainImage: "https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        galleryImages: [
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
          "https://images.unsplash.com/photo-1586952518485-11b180e92764?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
          "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
          "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
        ],
        tags: ["Morning Show", "Lifestyle", "Community", "Social Media"],
        order: "2"
      },
      {
        title: "Investigative Reports",
        role: "Chief Correspondent",
        coverUrl: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=400",
        description: "Led investigative journalism team focusing on government accountability, corporate misconduct, and social justice issues. Conducted in-depth research and exposed several high-profile cases that led to policy changes and legal action. Won three journalism awards for investigative excellence.",
        responsibilities: ["Leading investigative research teams", "Source development and protection", "Long-form documentary production", "Legal compliance and fact-checking", "Public records investigation"],
        mainImage: "https://images.unsplash.com/photo-1586952518485-11b180e92764?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        galleryImages: [
          "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
          "https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
          "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
        ],
        tags: ["Investigative", "Documentary", "Research", "Awards"],
        order: "3"
      }
    ];

    // Add 17 more shows to reach 20 total
    const additionalShows = [
      { title: "Weekend Update", role: "Weekend Anchor" },
      { title: "Election Coverage 2020", role: "Political Correspondent" },
      { title: "Breaking News Special", role: "Field Reporter" },
      { title: "Sports Tonight", role: "Sports Anchor" },
      { title: "Community Focus", role: "Host & Producer" },
      { title: "Weather Watch", role: "Meteorologist" },
      { title: "Documentary Special", role: "Executive Producer" },
      { title: "Late Night News", role: "Night Anchor" },
      { title: "Health Report", role: "Health Correspondent" },
      { title: "Tech Today", role: "Tech Reporter" },
      { title: "Financial Focus", role: "Business Correspondent" },
      { title: "Travel Spotlight", role: "Travel Host" },
      { title: "Crime Watch", role: "Crime Reporter" },
      { title: "Entertainment Tonight", role: "Entertainment Host" },
      { title: "Special Report", role: "Special Correspondent" },
      { title: "Live From...", role: "Live Reporter" },
      { title: "News Roundup", role: "Desk Anchor" }
    ];

    const imageUrls = [
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=400",
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=400",
      "https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=400",
      "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=400",
      "https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=400",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=400",
      "https://images.unsplash.com/photo-1586952518485-11b180e92764?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=400",
      "https://images.unsplash.com/photo-1569235186275-626cb53b83ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=400"
    ];

    additionalShows.forEach((show, index) => {
      const id = randomUUID();
      this.shows.set(id, {
        id,
        ...show,
        coverUrl: imageUrls[index % imageUrls.length],
        description: `Professional experience in ${show.title} as ${show.role}. Contributed to high-quality broadcast journalism with focus on accuracy, timeliness, and audience engagement. Collaborated with production teams to deliver compelling content that informed and educated viewers.`,
        responsibilities: [
          `Primary ${show.role.toLowerCase()} duties`,
          "Content research and preparation",
          "Live broadcast delivery",
          "Team collaboration and coordination",
          "Audience engagement and feedback"
        ],
        mainImage: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        galleryImages: [
          "https://images.unsplash.com/photo-1586952518485-11b180e92764?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
          "https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
          "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
        ],
        tags: ["Broadcasting", "Journalism", "Live TV", "Professional"],
        order: (index + 4).toString()
      });
    });

    // Add the first 3 detailed shows
    showsData.forEach((show, index) => {
      const id = randomUUID();
      this.shows.set(id, { ...show, id });
    });
  }

  async getProfile(): Promise<Profile | undefined> {
    return this.profile;
  }

  async getNetworks(): Promise<Network[]> {
    return Array.from(this.networks.values()).sort((a, b) => 
      parseInt(a.order || '0') - parseInt(b.order || '0')
    );
  }

  async getShows(): Promise<Show[]> {
    return Array.from(this.shows.values()).sort((a, b) => 
      parseInt(a.order || '0') - parseInt(b.order || '0')
    );
  }

  async getShow(id: string): Promise<Show | undefined> {
    return this.shows.get(id);
  }
}

export const storage = new MemStorage();
