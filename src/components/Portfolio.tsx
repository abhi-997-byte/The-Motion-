import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Eye, X, Film, Volume2, Calendar, User, Clock, FileText } from "lucide-react";

interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: string;
  filters: string[];
  thumbnail: string;
  duration: string;
  year: string;
  youtubeId: string; // fallback playable id
  details: string;
  videoUrl?: string;
  frameRate?: string;
  resolution?: string;
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  const filters = [
    "All",
    "Hospitality & Luxury Hotels",
    "Food & Restaurant",
    "Cinematography & Motion graphics",
    "Real Estate & Architectural Showcase",
    "DJ Events, Music Festivals & Nightlife",
    "Wedding Films & Cinematic Celebrations",
    "Corporate & Brand Promotions",
    "Social Media Content Creation",
    "Commercial Advertisements",
    "Travel & Lifestyle Films",
    "Product Showcase Videos",
    "YouTube Content Production",
    "Event Coverage & Highlight Reels",
    "Fashion & Lifestyle Campaigns",
    "Personal Branding & Creator Content"
  ];

  const projects: PortfolioItem[] = [
    {
      id: "1",
      title: "The Grand Sanctuary",
      client: "Sienna Resort & Spa",
      category: "Hospitality & Luxury Hotels",
      filters: ["Hospitality & Luxury Hotels", "Food & Restaurant", "DJ Events, Music Festivals & Nightlife", "Social Media Content Creation", "Commercial Advertisements", "Personal Branding & Creator Content"],
      thumbnail: "https://drive.google.com/thumbnail?id=1tU3UIxZWag93u7KGAhOfjnLCy1BllwnW&sz=w800",
      duration: "03:15",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/1tU3UIxZWag93u7KGAhOfjnLCy1BllwnW/view?usp=drive_link",
      details: "An premium cinematic tour of luxury hotel suites, exquisite gastronomy experiences, and vibrant nocturnal atmospheres.",
      frameRate: "24.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "2",
      title: "Urban Oasis Showcase",
      client: "Metro Beats Media",
      category: "Hospitality & Luxury Hotels",
      filters: ["Hospitality & Luxury Hotels", "Food & Restaurant", "DJ Events, Music Festivals & Nightlife", "Corporate & Brand Promotions", "Social Media Content Creation", "Commercial Advertisements"],
      thumbnail: "https://drive.google.com/thumbnail?id=1qinxvOerezxkv740Rqa5GZlWREYQ-umf&sz=w800",
      duration: "02:05",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/1qinxvOerezxkv740Rqa5GZlWREYQ-umf/view?usp=drive_link",
      details: "Sleek architectural perspectives and high-fidelity transitions framing premium social destinations and dining environments.",
      frameRate: "60.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "3",
      title: "Sunset Revelry & Celebrations",
      client: "Wanderlust Chronicles",
      category: "Hospitality & Luxury Hotels",
      filters: ["Hospitality & Luxury Hotels", "Food & Restaurant", "Cinematography & Motion graphics", "DJ Events, Music Festivals & Nightlife", "Wedding Films & Cinematic Celebrations", "Social Media Content Creation", "Commercial Advertisements", "Event Coverage & Highlight Reels"],
      thumbnail: "https://drive.google.com/thumbnail?id=1QrUvPXiG7rBYynBYbESlcDyMlQVRXE2Z&sz=w800",
      duration: "01:50",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/1QrUvPXiG7rBYynBYbESlcDyMlQVRXE2Z/view?usp=drive_link",
      details: "Splendid golden hour visual sweeps compiling luxury event production, high-profile weddings, and modern hospitality.",
      frameRate: "60.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "4",
      title: "Modernist Archways",
      client: "Apex Realty Group",
      category: "Real Estate & Architectural Showcase",
      filters: ["Hospitality & Luxury Hotels", "Real Estate & Architectural Showcase", "Corporate & Brand Promotions", "Commercial Advertisements"],
      thumbnail: "https://drive.google.com/thumbnail?id=1VW9EVj-Q1b892s7DG_AL2dAP8Xe-7h2c&sz=w800",
      duration: "02:45",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/1VW9EVj-Q1b892s7DG_AL2dAP8Xe-7h2c/view?usp=drive_link",
      details: "Elegant structural lines, premium indoor aerial tracks, and pristine materials captured in high dynamic range.",
      frameRate: "24.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "5",
      title: "Golden Hour Escape",
      client: "Wanderlust Chronicles",
      category: "Travel & Lifestyle Films",
      filters: ["Hospitality & Luxury Hotels", "Cinematography & Motion graphics", "DJ Events, Music Festivals & Nightlife", "Wedding Films & Cinematic Celebrations", "Event Coverage & Highlight Reels", "Fashion & Lifestyle Campaigns"],
      thumbnail: "https://drive.google.com/thumbnail?id=1Xe1doeN_7gFb0vw0UQVFFteIvePNIL5Z&sz=w800",
      duration: "03:10",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/1Xe1doeN_7gFb0vw0UQVFFteIvePNIL5Z/view?usp=drive_link",
      details: "Warm cinematic hues, sun-drenched lens flares, and fluid lifestyle cuts illustrating high-end travel logs.",
      frameRate: "60.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "6",
      title: "Aura Resonance Portfolio",
      client: "Aura Records",
      category: "Cinematography & Motion graphics",
      filters: ["Hospitality & Luxury Hotels", "Cinematography & Motion graphics", "DJ Events, Music Festivals & Nightlife", "Wedding Films & Cinematic Celebrations", "Social Media Content Creation", "Commercial Advertisements", "Event Coverage & Highlight Reels", "Fashion & Lifestyle Campaigns"],
      thumbnail: "https://drive.google.com/thumbnail?id=13D40jzpvpfPP9n0mMn7WHlRIeo_5T3VX&sz=w800",
      duration: "01:30",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/13D40jzpvpfPP9n0mMn7WHlRIeo_5T3VX/view?usp=drive_link",
      details: "A comprehensive highlights cut spotlighting professional event captures, modern DJ booths, and creative lifestyle films.",
      frameRate: "120.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "7",
      title: "Epicurean Journeys",
      client: "Self-Care Hub",
      category: "Food & Restaurant",
      filters: ["Hospitality & Luxury Hotels", "Food & Restaurant", "Social Media Content Creation", "Commercial Advertisements", "Travel & Lifestyle Films"],
      thumbnail: "https://drive.google.com/thumbnail?id=1tHWDSH1Nj_pZCztBY_b4rasSC7FOxIQG&sz=w800",
      duration: "00:58",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/1tHWDSH1Nj_pZCztBY_b4rasSC7FOxIQG/view?usp=drive_link",
      details: "Immersive macro cinematography showcasing culinary preparation and gourmet tasting events in rich colors.",
      frameRate: "24.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "8",
      title: "The Culinary Hearth",
      client: "Hustle Media Group",
      category: "Food & Restaurant",
      filters: ["Hospitality & Luxury Hotels", "Food & Restaurant"],
      thumbnail: "https://drive.google.com/thumbnail?id=1OI9G0q7hOYeh_gHFjUOcpVkegJ0JX38D&sz=w800",
      duration: "01:15",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/1OI9G0q7hOYeh_gHFjUOcpVkegJ0JX38D/view?usp=drive_link",
      details: "Artistic kitchen behind-the-scenes editing that captures the precision and passion of elite culinary art.",
      frameRate: "60.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "9",
      title: "Gastronomy Reimagined",
      client: "Elite Lifestyle",
      category: "Food & Restaurant",
      filters: ["Food & Restaurant", "Commercial Advertisements", "Product Showcase Videos", "Personal Branding & Creator Content"],
      thumbnail: "https://drive.google.com/thumbnail?id=1-4z7RTuemzmHLqBaqEoPeIveVOEuGvDx&sz=w800",
      duration: "01:45",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/1-4z7RTuemzmHLqBaqEoPeIveVOEuGvDx/view?usp=drive_link",
      details: "Sizzling high-definition textures and fast editorial cuts representing signature culinary craftsmanship.",
      frameRate: "60.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "10",
      title: "The Mountain Escape",
      client: "Wanderlust Chronicles",
      category: "Travel & Lifestyle Films",
      filters: ["Cinematography & Motion graphics", "Social Media Content Creation", "YouTube Content Production"],
      thumbnail: "https://img.youtube.com/vi/TsH6YwBAYJo/hqdefault.jpg",
      duration: "03:15",
      year: "2026",
      youtubeId: "TsH6YwBAYJo",
      details: "Splendid landscape cinematography incorporating pristine aerials, modern speed ramps, and high-fidelity atmosphere sounds.",
      frameRate: "60.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "11",
      title: "Urban Exploration Beats",
      client: "Metro Beats Media",
      category: "Cinematography & Motion graphics",
      filters: ["Cinematography & Motion graphics", "Social Media Content Creation", "YouTube Content Production"],
      thumbnail: "https://img.youtube.com/vi/IZ4GpvdUUag/hqdefault.jpg",
      duration: "01:45",
      year: "2025",
      youtubeId: "IZ4GpvdUUag",
      details: "Modern, high-contrast city sequence utilizing stylized transitions, synchronized beats, and custom visual layers.",
      frameRate: "120.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "12",
      title: "Minimalist Morning Routine",
      client: "Self-Care Hub",
      category: "Social Media Content Creation",
      filters: ["Cinematography & Motion graphics", "Social Media Content Creation", "YouTube Content Production", "Personal Branding & Creator Content"],
      thumbnail: "https://img.youtube.com/vi/l-Qa8eBNo_s/hqdefault.jpg",
      duration: "00:58",
      year: "2026",
      youtubeId: "l-Qa8eBNo_s",
      details: "Cozy morning workflow optimized for vertical layouts, rendered with delicate film grain and warm pastel colors.",
      frameRate: "24.00 FPS",
      resolution: "1080x1920 HD"
    },
    {
      id: "13",
      title: "Modern Architectural Masterpiece",
      client: "Apex Realty Group",
      category: "Real Estate & Architectural Showcase",
      filters: ["Cinematography & Motion graphics", "Real Estate & Architectural Showcase", "Corporate & Brand Promotions", "Social Media Content Creation", "YouTube Content Production"],
      thumbnail: "https://img.youtube.com/vi/9IAYox6pNHc/hqdefault.jpg",
      duration: "02:30",
      year: "2026",
      youtubeId: "9IAYox6pNHc",
      details: "Sleek geometric perspectives, slow pans, and smooth tracking shots emphasizing spacious modern real estate.",
      frameRate: "60.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "14",
      title: "Ethereal Soundscapes",
      client: "Aura Records",
      category: "Cinematography & Motion graphics",
      filters: ["Cinematography & Motion graphics", "Social Media Content Creation", "YouTube Content Production"],
      thumbnail: "https://img.youtube.com/vi/VAdGGUqYWFk/hqdefault.jpg",
      duration: "04:12",
      year: "2025",
      youtubeId: "VAdGGUqYWFk",
      details: "Avant-garde artistic clip utilizing custom audio visualizers, chromatic effects, and glitched lower-thirds.",
      frameRate: "30.00 FPS",
      resolution: "1080p Full HD"
    },
    {
      id: "15",
      title: "The Creative Mind",
      client: "Chandra Sekhar Sahoo",
      category: "Personal Branding",
      filters: ["Cinematography & Motion graphics", "Social Media Content Creation", "YouTube Content Production", "Personal Branding & Creator Content"],
      thumbnail: "https://img.youtube.com/vi/MaCM_KMVLio/hqdefault.jpg",
      duration: "02:05",
      year: "2026",
      youtubeId: "MaCM_KMVLio",
      details: "Inspirational creator promo highlighting high-end setups, camera handling, and polished storytelling.",
      frameRate: "24.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "16",
      title: "Legacy Brand Identity",
      client: "Stark & Co. Enterprises",
      category: "Corporate & Brand Promotions",
      filters: ["Cinematography & Motion graphics", "Real Estate & Architectural Showcase", "Corporate & Brand Promotions", "Social Media Content Creation", "Commercial Advertisements", "YouTube Content Production", "Personal Branding & Creator Content"],
      thumbnail: "https://img.youtube.com/vi/g__jpYCmxsA/hqdefault.jpg",
      duration: "03:45",
      year: "2026",
      youtubeId: "g__jpYCmxsA",
      details: "Premium corporate campaign with executive interview tracks, dynamic studio b-rolls, and cinematic lower-thirds.",
      frameRate: "24.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "17",
      title: "The Golden Hour Retreat",
      client: "Sienna Resort & Spa",
      category: "Hospitality & Luxury Hotels",
      filters: ["Cinematography & Motion graphics", "Real Estate & Architectural Showcase", "Corporate & Brand Promotions", "Social Media Content Creation", "Commercial Advertisements", "YouTube Content Production", "Personal Branding & Creator Content"],
      thumbnail: "https://img.youtube.com/vi/EFqm5CVmiOU/hqdefault.jpg",
      duration: "01:50",
      year: "2026",
      youtubeId: "EFqm5CVmiOU",
      details: "Tranquil outdoor views and majestic sunrise drone sequences capturing elite resorts in their best light.",
      frameRate: "60.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "18",
      title: "Vogue Streetwear Campaign",
      client: "Aura Apparel",
      category: "Fashion & Lifestyle Campaigns",
      filters: ["Cinematography & Motion graphics", "Corporate & Brand Promotions", "Social Media Content Creation", "Commercial Advertisements", "YouTube Content Production", "Fashion & Lifestyle Campaigns", "Personal Branding & Creator Content"],
      thumbnail: "https://img.youtube.com/vi/VHwSb05MO_I/hqdefault.jpg",
      duration: "01:15",
      year: "2026",
      youtubeId: "VHwSb05MO_I",
      details: "Edgy fashion promo designed with high-contrast grading, urban aesthetics, and energetic timing.",
      frameRate: "120.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "19",
      title: "Tech Startup Launch Promo",
      client: "Zenith Software",
      category: "Corporate & Brand Promotions",
      filters: ["Cinematography & Motion graphics", "Corporate & Brand Promotions", "Social Media Content Creation", "Commercial Advertisements", "YouTube Content Production", "Personal Branding & Creator Content"],
      thumbnail: "https://img.youtube.com/vi/yf9BQByXnsc/hqdefault.jpg",
      duration: "02:10",
      year: "2025",
      youtubeId: "yf9BQByXnsc",
      details: "Modern and professional tech startup showcase focusing on elegant dashboards and streamlined interfaces.",
      frameRate: "30.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "20",
      title: "Ultimate Workspace Setup",
      client: "Minimalist Desk Tech",
      category: "Product Showcase Videos",
      filters: ["Cinematography & Motion graphics", "Corporate & Brand Promotions", "Social Media Content Creation", "Commercial Advertisements", "YouTube Content Production", "Personal Branding & Creator Content"],
      thumbnail: "https://img.youtube.com/vi/PVfGjM5Dxqk/hqdefault.jpg",
      duration: "04:30",
      year: "2026",
      youtubeId: "PVfGjM5Dxqk",
      details: "Macro keyboard close-ups, cozy warm workspace aesthetics, and desk setup details compiled beautifully.",
      frameRate: "60.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "21",
      title: "Commercial Luxury Brand Film",
      client: "Elite Lifestyle",
      category: "Commercial Advertisements",
      filters: ["Cinematography & Motion graphics", "Corporate & Brand Promotions", "Social Media Content Creation", "Commercial Advertisements", "YouTube Content Production", "Personal Branding & Creator Content"],
      thumbnail: "https://img.youtube.com/vi/8-ZcZXxtKwc/hqdefault.jpg",
      duration: "02:15",
      year: "2026",
      youtubeId: "8-ZcZXxtKwc",
      details: "High-end cinematic commercial that conveys status, elegance, and sophisticated lifestyle brand attributes.",
      frameRate: "60.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "22",
      title: "Elite Studio Workspace",
      client: "Minimalist Desk Tech",
      category: "Product Showcase Videos",
      filters: ["Cinematography & Motion graphics", "Commercial Advertisements", "Product Showcase Videos"],
      thumbnail: "https://drive.google.com/thumbnail?id=1nnmkOQfeX2dT0Yei2aJ5MyRcF7z4IWms&sz=w800",
      duration: "01:24",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/1nnmkOQfeX2dT0Yei2aJ5MyRcF7z4IWms/view?usp=drive_link",
      details: "Detail-focused macros, mechanical switch sounds, and warm desk b-rolls capturing elite workspace gear.",
      frameRate: "60.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "23",
      title: "Sleek Carbon Watch",
      client: "Cronos Timepieces",
      category: "Product Showcase Videos",
      filters: ["Real Estate & Architectural Showcase", "Corporate & Brand Promotions", "Social Media Content Creation", "Commercial Advertisements", "Product Showcase Videos", "YouTube Content Production", "Personal Branding & Creator Content"],
      thumbnail: "https://img.youtube.com/vi/EWpW4gF0QFI/hqdefault.jpg",
      duration: "01:00",
      year: "2025",
      youtubeId: "EWpW4gF0QFI",
      details: "A stunning macro b-roll sequence focusing on luxury mechanical watch actions, dials, and premium leather straps.",
      frameRate: "120.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "24",
      title: "The Grind Podcast Intro",
      client: "Hustle Media Group",
      category: "YouTube Content Production",
      filters: ["Corporate & Brand Promotions", "Social Media Content Creation", "Commercial Advertisements", "Personal Branding & Creator Content"],
      thumbnail: "https://img.youtube.com/vi/BOBsHsqfzvE/hqdefault.jpg",
      duration: "00:30",
      year: "2026",
      youtubeId: "BOBsHsqfzvE",
      details: "High-octane YouTube intro styled with neon strokes, kinetic captions, and customized camera sweeps.",
      frameRate: "30.00 FPS",
      resolution: "1080p Full HD"
    },
    {
      id: "25",
      title: "Summer Solstice Collection",
      client: "Sienna Label",
      category: "Fashion & Lifestyle Campaigns",
      filters: ["Corporate & Brand Promotions", "Social Media Content Creation", "Fashion & Lifestyle Campaigns", "Personal Branding & Creator Content"],
      thumbnail: "https://img.youtube.com/vi/uEUB_bAhvA8/hqdefault.jpg",
      duration: "01:30",
      year: "2026",
      youtubeId: "uEUB_bAhvA8",
      details: "Sunny, dreamy fashion styling emphasizing lightweight linen, natural breeze movements, and elegant color grades.",
      frameRate: "60.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "26",
      title: "Creative Catalyst",
      client: "Self-Care Hub",
      category: "Social Media Content Creation",
      filters: ["Social Media Content Creation", "Commercial Advertisements", "Product Showcase Videos"],
      thumbnail: "https://drive.google.com/thumbnail?id=1oFMI-JIGppggLUshamCk0GRg24cQbdSF&sz=w800",
      duration: "01:05",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/1oFMI-JIGppggLUshamCk0GRg24cQbdSF/view?usp=drive_link",
      details: "Vibrant creative highlight package tailored for lifestyle product commercial campaigns and fast-paced mobile feeds.",
      frameRate: "60.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "27",
      title: "Culinary Elegance",
      client: "The Daily Plate",
      category: "Product Showcase Videos",
      filters: ["Product Showcase Videos"],
      thumbnail: "https://drive.google.com/thumbnail?id=13Yh6DbBjyyox56gTbQayMwxDhofhgKSj&sz=w800",
      duration: "01:12",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/13Yh6DbBjyyox56gTbQayMwxDhofhgKSj/view?usp=drive_link",
      details: "Close-up cinematic focus capturing organic textures, product curves, and rich warm dining aesthetics.",
      frameRate: "60.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "28",
      title: "Ambient Aesthetics",
      client: "Luxe Decor",
      category: "Product Showcase Videos",
      filters: ["Product Showcase Videos"],
      thumbnail: "https://drive.google.com/thumbnail?id=1UoAvZ-QK_dDNHhP0_PTbz4-IbBoGdyTj&sz=w800",
      duration: "01:40",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/1UoAvZ-QK_dDNHhP0_PTbz4-IbBoGdyTj/view?usp=drive_link",
      details: "Luxurious home decoration visual sequence emphasizing shadows, high-quality finishes, and delicate tracking.",
      frameRate: "60.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "29",
      title: "Elysian Heights Residence",
      client: "Verdant Estates",
      category: "Real Estate & Architectural Showcase",
      filters: ["Real Estate & Architectural Showcase", "Cinematography & Motion graphics", "Corporate & Brand Promotions"],
      thumbnail: "https://drive.google.com/thumbnail?id=1tI1Y5XAs-QjMCreiNjt3mfIlzLIdNRZW&sz=w800",
      duration: "02:15",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/1tI1Y5XAs-QjMCreiNjt3mfIlzLIdNRZW/view?usp=drivesdk",
      details: "Cinematic property tour highlighting magnificent sunset views, pristine structural framing, and high-end residential details.",
      frameRate: "60.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "30",
      title: "The Obsidian Pavilion",
      client: "Architectural Digest India",
      category: "Real Estate & Architectural Showcase",
      filters: ["Real Estate & Architectural Showcase", "Cinematography & Motion graphics", "Commercial Advertisements"],
      thumbnail: "https://drive.google.com/thumbnail?id=1pgPPvgSn162JmcwzlLbMCseq0DR-Vh0N&sz=w800",
      duration: "01:50",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/1pgPPvgSn162JmcwzlLbMCseq0DR-Vh0N/view?usp=drivesdk",
      details: "A striking display of modern minimalism, shadows, and architectural precision in a luxury private pavilion.",
      frameRate: "24.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "31",
      title: "Zion Crest Villa",
      client: "Summit Realty",
      category: "Real Estate & Architectural Showcase",
      filters: ["Real Estate & Architectural Showcase", "Corporate & Brand Promotions", "Commercial Advertisements"],
      thumbnail: "https://drive.google.com/thumbnail?id=1B4WnuqdL_wgTyaHaggRNv2qfWdprqrrE&sz=w800",
      duration: "02:40",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/1B4WnuqdL_wgTyaHaggRNv2qfWdprqrrE/view?usp=drivesdk",
      details: "Breathtaking architectural cuts capturing fluid water reflections, open-plan structural framing, and premium home design.",
      frameRate: "60.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "32",
      title: "Helix Corporate Hub",
      client: "Apex Office Spaces",
      category: "Real Estate & Architectural Showcase",
      filters: ["Real Estate & Architectural Showcase", "Corporate & Brand Promotions", "Commercial Advertisements"],
      thumbnail: "https://drive.google.com/thumbnail?id=1ZOXHATEgj4MlOgfxc-coYAgNImnGRGn9&sz=w800",
      duration: "03:05",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/1ZOXHATEgj4MlOgfxc-coYAgNImnGRGn9/view?usp=drivesdk",
      details: "Futuristic architectural contours, sleek workspaces, and commercial corporate interior visual tour.",
      frameRate: "30.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "33",
      title: "Grand Atrium Plaza",
      client: "Vanguard Developers",
      category: "Real Estate & Architectural Showcase",
      filters: ["Real Estate & Architectural Showcase", "Cinematography & Motion graphics", "Commercial Advertisements"],
      thumbnail: "https://drive.google.com/thumbnail?id=1grtJ52V3FFLyBl-m74L8xryEF6NBynEO&sz=w800",
      duration: "01:30",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/1grtJ52V3FFLyBl-m74L8xryEF6NBynEO/view?usp=drivesdk",
      details: "Symmetric visual guides, slow tracking shots, and dynamic architectural sweeps highlighting elite urban planning.",
      frameRate: "60.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "34",
      title: "The Sapphire Lounge",
      client: "Luxe Hospitality",
      category: "Real Estate & Architectural Showcase",
      filters: ["Real Estate & Architectural Showcase", "Hospitality & Luxury Hotels", "DJ Events, Music Festivals & Nightlife", "Commercial Advertisements"],
      thumbnail: "https://drive.google.com/thumbnail?id=1LHUM-wJiZ9dKtIjBSz1hxzaUT3qTjsEr&sz=w800",
      duration: "02:00",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/1LHUM-wJiZ9dKtIjBSz1hxzaUT3qTjsEr/view?usp=drivesdk",
      details: "Sophisticated interior lighting and slow panning shots showcasing an elite hospitality design project.",
      frameRate: "24.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "35",
      title: "Prestige Heights Complex",
      client: "Prime Residency",
      category: "Real Estate & Architectural Showcase",
      filters: ["Real Estate & Architectural Showcase", "Corporate & Brand Promotions"],
      thumbnail: "https://drive.google.com/thumbnail?id=1_DTdHSi14mBUIsaEg3BrOAlULaYYC3av&sz=w800",
      duration: "02:50",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/1_DTdHSi14mBUIsaEg3BrOAlULaYYC3av/view?usp=drivesdk",
      details: "Sweeping aerial transitions and detailed architectural showcases framing elite, sustainable urban residences.",
      frameRate: "30.00 FPS",
      resolution: "4K UHD"
    },
    {
      id: "36",
      title: "The Golden Arch Manor",
      client: "Legacy Estate Group",
      category: "Real Estate & Architectural Showcase",
      filters: ["Real Estate & Architectural Showcase", "Cinematography & Motion graphics", "Corporate & Brand Promotions"],
      thumbnail: "https://drive.google.com/thumbnail?id=1tZRiwJqF_uyHTvBsa1jLLJXfDrklrjn8&sz=w800",
      duration: "03:15",
      year: "2026",
      youtubeId: "",
      videoUrl: "https://drive.google.com/file/d/1tZRiwJqF_uyHTvBsa1jLLJXfDrklrjn8/view?usp=drivesdk",
      details: "An extraordinary visual journey featuring slow tracking, premium lighting, and magnificent architectural angles of a luxury estate.",
      frameRate: "60.00 FPS",
      resolution: "4K UHD"
    }
  ];

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(p => p.filters.includes(activeFilter));

  return (
    <section id="portfolio" className="relative py-24 bg-black text-white overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] bg-gold/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] bg-gold/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono tracking-[0.25em] text-gold uppercase mb-3 block">
            Creative Showcase
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-white mb-4">
            Our <span className="gold-text-gradient bg-clip-text text-transparent">Cinematic Portfolio</span>
          </h2>
          <p className="font-sans font-light text-gray-400 text-sm leading-relaxed">
            A premium selection of post-production masterpieces created for global clients, YouTubers, and luxury brands. Filtering enabled below.
          </p>
        </div>

        {/* Category Filters bar */}
        <div id="portfolio-filters" className="flex flex-wrap justify-center gap-2 mb-12">
          {filters.map((f) => (
            <button
              key={f}
              id={`portfolio-filter-${f.replace(/\s+/g, "-")}`}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2.5 rounded border text-[10px] sm:text-xs uppercase tracking-wider font-accent font-bold transition-all duration-300 ${
                activeFilter === f
                  ? "bg-gold text-black border-gold shadow-gold"
                  : "bg-dark-charcoal text-gray-400 border-white/5 hover:border-gold/30 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Masonry Portfolio Grid */}
        <div id="portfolio-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="relative rounded-xl overflow-hidden bg-dark-charcoal border border-white/5 group aspect-video cursor-pointer"
                onClick={() => setSelectedProject(p)}
              >
                {/* Image Thumbnail */}
                <img
                  src={p.thumbnail}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />

                {/* Hover overlay with cinematic metadata */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                  
                  {/* Category label */}
                  <span className="text-[10px] text-gold font-mono tracking-widest uppercase mb-4">
                    //{p.category}
                  </span>

                  {/* Interactive Button */}
                  <div className="flex items-center justify-end">
                    <button className="flex items-center gap-1.5 text-xs text-black bg-gold font-accent font-bold uppercase px-3 py-1.5 rounded transition-transform group-hover:scale-105 hover:bg-white hover:text-black">
                      <Play className="w-3 h-3 fill-black" />
                      Play project
                    </button>
                  </div>
                </div>

                {/* Static indicator badge for mobile */}
                <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-black/60 backdrop-blur-sm text-[9px] font-mono text-gold border border-gold/25 group-hover:opacity-0 transition-opacity">
                  {p.category}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Cinematic Custom Video Player Modal */}
      {selectedProject && (
        <div
          id="project-player-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 overflow-y-auto"
        >
          <div className="absolute inset-0" onClick={() => setSelectedProject(null)} />

          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-4xl bg-dark-charcoal border border-gold/30 rounded-xl overflow-hidden shadow-gold-strong z-10 my-8"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/80 border border-gold/30 text-white hover:text-gold hover:border-gold transition-all duration-300 z-20"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Video Canvas Section */}
            <div className="relative aspect-video w-full bg-black border-b border-white/5">
              {selectedProject.videoUrl ? (
                <iframe
                  className="w-full h-full"
                  src={selectedProject.videoUrl.replace(/\/view(\?.*)?$/, "/preview")}
                  title={selectedProject.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${selectedProject.youtubeId}?autoplay=1&mute=0&controls=1&modestbranding=1`}
                  title={selectedProject.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>

            {/* Technical Metadata panel */}
            <div className="p-8 space-y-4">
              <div className="flex items-center gap-2">
                <Film className="w-4 h-4 text-gold" />
                <span className="text-[10px] font-mono tracking-widest text-gold uppercase">{selectedProject.category}</span>
              </div>
              
              <p className="font-sans font-light text-sm text-gray-300 leading-relaxed max-w-2xl">
                {selectedProject.details}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
