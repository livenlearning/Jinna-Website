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
      name: "Jinna Moyer",
      title: "TV & Media Professional",
      bio: "CREATIVE STORYTELLER\n\"The mark of a master is to select only a few moments, but give us a lifetime.\" —Robert McKee\n\nStories are supposed to have a beginning, middle, and end. That's the rule, right? Except sometimes you start with the disaster. Or the punchline. Or the silence that makes everyone lean in. And having those three parts? Doesn't mean much. It's how you tell it. I've spent 15 years making sure people care — about the moment, about the message, about what happens next. The right producer lines up the moving parts so it doesn't just look good. It lands. That's what I do.\n\nPRODUCTION & LOGISTICS MANAGER\n\"Give me six hours to chop down a tree and I will spend the first four sharpening the axe.\" —Abraham Lincoln\n\nThings never go exactly to plan. Trucks break down, weather turns, the one piece of gear you can't shoot without is in another city. I'm built for that — partly from experience, partly because Mom Anxiety has trained me to picture every worst-case scenario in advance. I turn last-minute chaos into a run-of-show that actually works, keeping crews in sync and details airtight so everything plays out like it was meant to all along.\n\nTALENT & TEAM LEADER\n\"Daring leaders make sure people can be themselves and feel a sense of belonging.\" —Brené Brown\n\nEvery project takes its own shape — from the on-camera talent to the crew behind it — and calls for an adaptable leader. I've worked with high-profile celebrities who know exactly what they want and industry newcomers who don't know where to start. I've led countless teams on dozens of shows, each with new faces, new systems, and new ways of working. By adapting on the fly, I keep things moving and take the job seriously without taking myself too seriously. After all, the drama's best left for the content, not the people making it.",
      profileImageUrl: "/src/assets/images/profile-headshot.jpg",
      skills: ["Creative Storyteller", "Production Manager", "Team Leader", "Media Producer"]
    };

    // Initialize networks with real company logos
    const networkData = [
      { name: "Warner Bros", logoUrl: "https://images.seeklogo.com/logo-png/15/1/warner-bros-logo-png_seeklogo-151467.png", order: "1" },
      { name: "ABC", logoUrl: "https://images.seeklogo.com/logo-png/49/1/abc-network-logo-png_seeklogo-498358.png", order: "2" },
      { name: "Netflix", logoUrl: "https://pngimg.com/uploads/netflix/netflix_PNG16.png", order: "3" },
      { name: "Hulu", logoUrl: "https://cdn.freebiesupply.com/images/large/2x/hulu-logo-transparent.png", order: "4" },
      { name: "HBO Max", logoUrl: "https://images.seeklogo.com/logo-png/39/1/hbo-max-logo-png_seeklogo-392240.png", order: "5" },
      { name: "Discovery", logoUrl: "https://images.seeklogo.com/logo-png/28/1/discovery-channel-logo-png_seeklogo-283135.png", order: "6" },
      { name: "CNBC", logoUrl: "https://images.seeklogo.com/logo-png/57/1/cnbc-logo-png_seeklogo-571412.png", order: "7" },
      { name: "Supercell", logoUrl: "https://images.seeklogo.com/logo-png/26/1/supercell-logo-png_seeklogo-260820.png", order: "8" },
      { name: "History", logoUrl: "https://images.seeklogo.com/logo-png/28/1/history-channel-logo-png_seeklogo-283135.png", order: "9" },
      { name: "A&E", logoUrl: "https://images.seeklogo.com/logo-png/21/1/ae-network-logo-png_seeklogo-219139.png", order: "10" },
      { name: "National Geographic", logoUrl: "https://images.seeklogo.com/logo-png/97/1/national-geographic-logo-png_seeklogo-97288.png", order: "11" }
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