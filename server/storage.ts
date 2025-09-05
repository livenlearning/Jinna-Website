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
      bio: "CREATIVE STORYTELLER\n\"The mark of a master is to select only a few moments, but give us a lifetime.\" -Robert McKee\n\nStories are supposed to have a beginning, middle, and end. That's the rule, right? Except sometimes you start with the disaster. Or the punchline. Or the silence that makes everyone lean in. And having those three parts? Doesn't mean much. It's how you tell it. I've spent 15 years making sure people care — about the moment, about the message, about what happens next. The right producer lines up the moving parts so it doesn't just look good. It lands. That's what I do.\n\nPRODUCTION & LOGISTICS MANAGER\n\"You're going to need a bigger boat.\" —Jaws\n\nThings never go exactly to plan. Trucks break down, weather turns, the one piece of gear you can't shoot without is in another city. I'm built for that — partly from experience, partly because Mom Anxiety has trained me to picture every worst-case scenario in advance. I turn last-minute chaos into a run-of-show that actually works, keeping crews in sync and details airtight so everything plays out like it was meant to all along.\n\nTALENT & TEAM LEADER\n\“Daring leaders make sure people can be themselves and feel a sense of belonging.\” —Brené Brown\n\nEvery project takes its own shape — from the on-camera talent to the crew behind it — and calls for an adaptable leader. I've worked with high-profile celebrities who know exactly what they want and industry newcomers who don't know where to start. I've led countless teams on dozens of shows, each with new faces, new systems, and new ways of working. By adapting on the fly, I keep things moving and take the job seriously without taking myself too seriously. After all, the drama's best left for the content, not the people making it.",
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
      { name: "Discovery", logoUrl: "/discovery-logo.png", order: "6" },
      { name: "CNBC", logoUrl: "/cnbc-logo.png", order: "7" },
      { name: "Supercell", logoUrl: "https://images.seeklogo.com/logo-png/26/1/supercell-logo-png_seeklogo-260820.png", order: "8" },
      { name: "History", logoUrl: "https://images.seeklogo.com/logo-png/28/1/history-channel-logo-png_seeklogo-283135.png", order: "9" },
      { name: "A&E", logoUrl: "https://images.seeklogo.com/logo-png/21/1/ae-network-logo-png_seeklogo-219139.png", order: "10" },
      { name: "National Geographic", logoUrl: "/national-geographic-logo.png", order: "11" }
    ];

    networkData.forEach(network => {
      const id = randomUUID();
      this.networks.set(id, { ...network, id });
    });

    // Initialize shows with authentic portfolio data
    const showsData = [
      {
        "thumbnail": "Bachelor 29",
        "hoverText": "The Bachelor\n\nABC",
        "videoLink": "https://www.youtube.com/watch?v=c0c4ZDw0ngo&list=PLzbaCnveYOrd82blx3ELt8LH4ksLjtOVp&index=105&ab_channel=BachelorNation",
        "showInfo": "The Bachelor\nNetwork: ABC\nProduction Company: Next Entertainment\nRole: Producer\nSeasons: 24–29\nGenre: Reality | Dating | Competition\nHighlight: Maintained 6–8 million live viewers per premiere, with season 25 making cultural history as the first Black Bachelor.",
        "order": "1"
      },
      {
        "thumbnail": "Bachelorette 21",
        "hoverText": "The Bachelorette\n\nABC",
        "videoLink": "https://www.youtube.com/watch?v=x0YEMjxJ9SA&list=PLzbaCnveYOrdrp5uYvHNHMZ2RotSiUA85&index=2&ab_channel=BachelorNation",
        "showInfo": "The Bachelorette\nNetwork: ABC\nProduction Company: Next Entertainment\nRole: Producer\nSeasons: 16, 17, 19-21\nGenre: Reality | Dating | Competition\nHighlight: Produced premieres and finales that generated 1.1–1.5 million tweets per week and 180–250 million combined social views across Instagram and TikTok.",
        "order": "2"
      },
      {
        "thumbnail": "bip9",
        "hoverText": "Bachelor in Paradise \n\nABC",
        "videoLink": "https://www.youtube.com/watch?v=ej0FyguyhCI&ab_channel=BachelorNation",
        "showInfo": "Bachelor in Paradise\nNetwork: ABC\nProduction Company: Next Entertainment\nRole: Supervising Producer, Producer\nSeasons: 6-9\nGenre: Reality | Dating | Competition\nHighlight: Helped grow social engagement season-over-season, from 250k to 310k tweets per week, with TikTok and Instagram clips reaching 50–65 million combined views",
        "order": "3"
      },
      {
        "thumbnail": "Jay leno's garage",
        "hoverText": "Jay Leno's Garage \n\nCNBC",
        "videoLink": "https://www.youtube.com/watch?v=JLVZ6scf568&ab_channel=CNBCAmbition",
        "showInfo": "Jay Leno's Garage\nNetwork: CNBC\nProduction Company: Original Productions\nRole: Producer\nSeasons: 3-7\nGenre: Automotive | Celebrity | Lifestyle | Comedy",
        "order": "4"
      },
      {
        "thumbnail": "Swamp people",
        "hoverText": "Swamp People \n\nHistory",
        "videoLink": "https://www.youtube.com/watch?v=TPFDENpR7k0&ab_channel=WotNot",
        "showInfo": "Swamp People\nNetwork: History\nProduction Company: Truly Original \nRole: Producer\nSeasons: 10, 13-15\nGenre: Reality | Occupational | Docu-follow\nHighlight: Grew social engagement season-over-season, with Twitter mentions rising from ~50k to 65k per season and official clips on YouTube and Facebook reaching 15–22 million combined views.",
        "order": "5"
      },
      {
        "thumbnail": "Instant dream home",
        "hoverText": "Instant Dream Home\n\nNetflix",
        "videoLink": "https://www.youtube.com/watch?v=XyJRl54zJdU&ab_channel=Netflix",
        "showInfo": "Instant Dream Home\nNetwork: Netflix\nProduction Company: Critical Content\nRole: Senior Story Producer\nSeasons: 6-9\nGenre: Lifestyle | Home Makeover | How-To\nHighlight: Emmy Award winner for \"Outstanding Instructional / How-To Program\" for 2022-23",
        "order": "6"
      },
      {
        "thumbnail": "Kings of bbq_ALT",
        "hoverText": "Kings of BBQ \n\nA&E",
        "videoLink": "https://www.youtube.com/watch?v=penDzX2U56A&ab_channel=A%26E",
        "showInfo": "Kings of BBQ\nNetwork: A&E\nProduction Company: Propagate\nRole: Story Producer\nGenre: Reality | Food | Cooking | Comedy",
        "order": "7"
      },
      {
        "thumbnail": "clash-royale-league",
        "hoverText": "Clash Royale League Esports\n\nYouTube",
        "videoLink": "https://www.youtube.com/watch?v=DEONju7YFQo&t=14s&ab_channel=ClashRoyaleEsports",
        "showInfo": "Clash Royale League\nNetwork: YouTube\nProduction Company: Whiz Bang Productions, Supercell\nRole: Supervising Producer\nSeason: 1\nGenre: Gaming | Esports | Competition | Live Event | Streaming\nHighlights: \n• Produced the world's first sports show designed for portrait orientation on mobile devices. Drove 2X average watchtime YoY. \n• Grew the Clash Royale Esports YouTube channel from scratch, adding 400K+ subscribers in 5 months.",
        "order": "8"
      },
      {
        "thumbnail": "Ghost hunters",
        "hoverText": "Ghost Hunters\n\nSyFy",
        "videoLink": "https://www.youtube.com/watch?v=9zKd9UM2lFg&ab_channel=SYFY",
        "showInfo": "Ghost Hunters\nNetwork: SyFy\nProduction Company: Pilgrim Studios\nRole: Field Producer\nSeason: 9\nGenre: Paranormal | Docu-reality",
        "order": "9"
      },
      {
        "thumbnail": "Ax men",
        "hoverText": "Ax Men\n\nHistory",
        "videoLink": "https://www.youtube.com/watch?v=ENwfpb8WnsA&ab_channel=HISTORY",
        "showInfo": "Ax Men\nNetwork: History\nProduction Company: Original Productions\nRole: Field Producer, Post Producer, Associate Producer\nSeasons: 4-8\nGenre: Reality | Occupational | Docu-follow\nHighlight: Produced most-watched seasons of series, drawing 3-4 million live viewers per episode.",
        "order": "10"
      },
      {
        "thumbnail": "Street outlaws",
        "hoverText": "Street Outlaws: Fastest in America\n\nDiscovery",
        "videoLink": "https://go.discovery.com/video/street-outlaws-fastest-in-america-discovery/biggest-street-race-ever?xp=dds-atve_dsc_episode_watchon_street-outlaws-fastest-in-america",
        "showInfo": "Street Outlaws: Fastest in America\nNetwork: Discovery\nProduction Company: Pilgrim Studios\nRole: Producer\nSeason: 1\nGenre: Reality | Competition | Docu-reality | Sports",
        "order": "11"
      },
      {
        "thumbnail": "My mom your dad",
        "hoverText": "My Mom, Your Dad\n\nHBO Max",
        "videoLink": "https://www.youtube.com/watch?v=pvm7gpkx8MI&ab_channel=HBOMax",
        "showInfo": "My Mom, Your Dad\nNetwork: HBO Max\nProduction Company: ITV America\nRole: Producer\nGenre: Reality | Dating | Competition | Comedy",
        "order": "12"
      },
      {
        "thumbnail": "candified",
        "hoverText": "Candified: Home for the Holidays\n\nHulu",
        "videoLink": "https://www.youtube.com/watch?v=z5gD0UzXTdw&ab_channel=Hulu",
        "showInfo": "Candified: Home for the Holidays\nNetwork: Netflix\nProduction Company: All3Media\nRole: Producer\nGenre: Lifestyle | Reality | Holiday Special",
        "order": "13"
      },
      {
        "thumbnail": "Listen to your heart",
        "hoverText": "The Bachelor Presents: Listen to Your Heart\n\nABC",
        "videoLink": "https://www.youtube.com/watch?v=CJnLz3wAgt4&ab_channel=BachelorNation",
        "showInfo": "The Bachelor Presents: Listen To Your Heart\nNetwork: ABC\nProduction Company: Next Entertainment\nRole: Producer\nSeasons: 6-9\nGenre: Reality | Dating | Music | Competition",
        "order": "14"
      },
      {
        "thumbnail": "My Strange Addiction",
        "hoverText": "My Strange Addiction\n\nTLC",
        "videoLink": "https://youtu.be/guU7WVdk-vk?feature=shared&t=998",
        "showInfo": "My Strange Addiction\nNetwork: TLC\nProduction Company: 20West\nRole: Field Producer\nSeason: 3\nGenre: Docu-reality | Lifestyle",
        "order": "15"
      },
      {
        "thumbnail": "Serpent invasion",
        "hoverText": "Swamp People: Serpent Invasion\n\nHistory",
        "videoLink": "https://www.youtube.com/watch?v=W0Sud8kTkEQ&ab_channel=WotNot",
        "showInfo": "Swamp People: Serpent Invasion\nNetwork: History\nProduction Company: Truly Original \nRole: Producer\nSeason: 4\nGenre: Reality | Occupational | Docu-follow",
        "order": "16"
      },
      {
        "thumbnail": "Bering Sea Gold",
        "hoverText": "Bering Sea Gold: Under the Ice\n\nDiscovery",
        "videoLink": "https://youtu.be/NpDdQY_D8Eo?feature=shared&t=8",
        "showInfo": "Bering Sea Gold\nNetwork: Discovery\nProduction Company: Original Productions\nRole: Producer\nSeason: 2\nGenre: Reality | Family | Medical",
        "order": "17"
      },
      {
        "thumbnail": "Swamp mysteries",
        "hoverText": "Swamp Mysteries with Troy Landry\n\nHistory",
        "videoLink": "https://www.youtube.com/watch?v=6kkYw2K2RMI&ab_channel=OutdoorChannelAsia",
        "showInfo": "Swamp Mysteries with Troy Landry\nNetwork: History\nProduction Company: Truly Original \nRole: Producer\nSeason: 4\nGenre: Reality | Occupational | Docu-follow",
        "order": "18"
      },
      {
        "thumbnail": "Billion dollar wreck",
        "hoverText": "Billion Dollar Wreck\n\nHistory",
        "videoLink": "https://www.youtube.com/watch?v=RhE6qfm2_RA&ab_channel=HISTORY",
        "showInfo": "Billion Dollar Wreck\nNetwork: History\nProduction Company: Original Productions\nRole: Producer\nGenre: Reality | Occupational | Docu-follow",
        "order": "19"
      },
      {
        "thumbnail": "The boonies",
        "hoverText": "The Boonies\n\nNational Geographic Channel",
        "videoLink": "https://www.youtube.com/watch?v=LEIJfm2NmXE&ab_channel=ImageFactoryDC",
        "showInfo": "The Boonies\nNetwork: National Geographic Channel\nProduction Company: Relativity Media\nRole: Producer\nGenre: Reality | Docu-follow",
        "order": "20"
      },
      {
        "thumbnail": "Sons of winter",
        "hoverText": "Sons of Winter\n\nDiscovery",
        "videoLink": "https://youtu.be/e7IOtccQseQ?feature=shared&t=8",
        "showInfo": "Sons of Winter\nNetwork: Discovery\nProduction Company: Gurney Productions\nRole: Producer\nGenre: Reality | Occupational | Docu-follow",
        "order": "21"
      },
      {
        "thumbnail": "Big fish texas",
        "hoverText": "Big Fish Texas\n\nNational Geographic Channel",
        "videoLink": "https://www.youtube.com/watch?v=kJh7c7R3u3U&ab_channel=NationalGeographic",
        "showInfo": "Big Fish Texas\nNetwork: National Geographic Channel\nProduction Company: Asylum Entertainment\nRole: Producer\nGenre: Reality | Occupational | Docu-follow",
        "order": "22"
      },
      {
        "thumbnail": "Appalachian Outlaws",
        "hoverText": "Appalachian Outlaws\n\nHistory",
        "videoLink": "https://www.youtube.com/watch?v=aIyhjOBe3lI&ab_channel=HISTORY",
        "showInfo": "Appalachian Outlaws\nNetwork: History\nProduction Company: Original Productions\nRole: Producer\nSeason: 2\nGenre: Reality | Occupational | Docu-follow\nHighlight: Live viewership grew ~18% over its premiere season and social engagement expanded, with ~25k tweets and 5–6M digital clip views.",
        "order": "23"
      },
      {
        "thumbnail": "Mississippi Men",
        "hoverText": "Mississippi Men\n\nHistory",
        "videoLink": "https://www.youtube.com/watch?v=c6zAG8oC8tI&ab_channel=HISTORY",
        "showInfo": "Mississippi Men\nNetwork: History\nProduction Company: Original Productions\nRole: Producer\nGenre: Reality | Occupational | Docu-follow",
        "order": "24"
      },
      {
        "thumbnail": "Chicago tonight",
        "hoverText": "Chicago Tonight\n\nPBS WTTW-11",
        "videoLink": "https://news.wttw.com/2016/09/15/murder-valerie-percy-cloud-over-kenilworth-remains-unsolved",
        "showInfo": "Chicago Tonight\nNetwork: WTTW-11 (PBS)\nRole: Field Reporter, Producer, Line Producer\nGenre: News | Investigation \nHighlight: Newton N. Minow Fellowship recipient",
        "order": "25"
      },
      {
        "thumbnail": "The Little Couple",
        "hoverText": "The Little Couple\n\nTLC",
        "videoLink": "https://www.youtube.com/watch?v=REAisvWT1p4&ab_channel=TL",
        "showInfo": "The Little Couple\nNetwork: TLC\nProduction Company: LMNO Productions\nRole: Producer\nSeason: 12\nGenre: Reality | Occupational | Docu-follow",
        "order": "26"
      }
    ];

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
