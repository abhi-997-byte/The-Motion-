import express, { Request, Response } from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header as required
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey || "MOCK_KEY_IF_ABSENT",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

function calculateEstimatedDays(concept: string): number {
  const text = (concept || "").trim().toLowerCase();
  if (!text) return 1;
  
  if (text.includes("1 day") || text.includes("one day") || text.includes("1 editing day")) {
    return 1;
  }
  if (text.includes("2 days") || text.includes("two days") || text.includes("2 editing days")) {
    return 2;
  }
  if (text.includes("3 days") || text.includes("three days") || text.includes("3 editing days") || text.includes("max days")) {
    return 3;
  }

  const wordCount = text.split(/\s+/).length;
  if (wordCount < 10) {
    return 1;
  } else if (wordCount <= 25) {
    return 2;
  } else {
    return 3;
  }
}

function getFallbackPitch(genre: string, projectDescription: string, computedDays: number, isError: boolean = false) {
  const note = isError 
    ? " (Note: Gemini API is currently experiencing extremely high demand. We have safely generated a custom premium fallback treatment matching your inputs so your creative exploration remains uninterrupted!)"
    : " (Preview mode - Setup GEMINI_API_KEY to generate personalized AI treatments!)";

  return {
    title: `${genre || "Cinematic"} Masterpiece: ${projectDescription?.slice(0, 20) || "The Motion"}`,
    conceptSummary: `A high-impact visual representation. Our founder, Mr. Chandra Sekhar Sahoo, would design a high-contrast style guide focusing heavily on dramatic lighting, gold particles, and rapid match-cuts to keep the audience hooked.${note}`,
    colorPalette: ["#000000", "#111111", "#D4AF37", "#FFFFFF"],
    visualStyleNotes: "A luxury aesthetic combining pitch blacks with vibrant golden glow outlines and cinematic film grain. Pacing is snappy with custom transition impacts.",
    timelineDraft: [
      {
        timestamp: "0:00 - 0:05",
        shotType: "Cinematic Hook",
        visuals: `Stunning transition showing ${projectDescription || "your concept"} with an elegant golden glow and slow-motion reveal.`,
        audioEffects: "Heavy sub bass drop with an airy riser leading into a crisp cinematic soundscape.",
        transitionEffect: "Smooth glow dissolve"
      },
      {
        timestamp: "0:05 - 0:15",
        shotType: "Body Narrative / Dynamic Grid",
        visuals: "Showcasing core message using clean, fast bento-grid panels moving in flawless 3D parallax.",
        audioEffects: "Energetic drums, synced transitions with sound design elements like whooshes and keyboard clacks.",
        transitionEffect: "Fast zoom and whip pan"
      },
      {
        timestamp: "0:15 - 0:20",
        shotType: "High-Energy Climax & CTA",
        visuals: "A stunning logo resolution of your brand surrounded by gold particles and lens flare.",
        audioEffects: "Impact smash sound effect, fading out into a sophisticated background melody.",
        transitionEffect: "Glitch transition to black"
      }
    ],
    postProductionAdvice: "Use DaVinci Resolve for custom golden color-grading nodes. Use After Effects for custom particle-emitter layers matching the pace of the music.",
    estimatedEffortDays: computedDays
  };
}

// API Routes
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "healthy", agency: "The Motion", founder: "Mr. Chandra Sekhar Sahoo", apiConfigured: !!apiKey });
});

app.post("/api/concept-pitch", async (req: Request, res: Response) => {
  const { genre, projectDescription, visualTone, soundStyle } = req.body;
  const computedDays = calculateEstimatedDays(projectDescription);
  try {

    if (!apiKey) {
      // Graceful fallback with high-quality mock data if API key is not present during early stages
      return res.status(200).json(getFallbackPitch(genre, projectDescription, computedDays, false));
    }

    const userPrompt = `Generate a creative post-production concept and shot-by-shot timeline for:
- Genre: ${genre}
- Project Description: ${projectDescription}
- Desired Visual Tone: ${visualTone}
- Sound/Music Style: ${soundStyle}

Include a compelling title, a summary of how Chandra Sekhar Sahoo (with 5+ years editing experience) would direct/edit this, a visual color scheme palette of 4 hex codes, shot timeline draft with timestamps, transition effects, sound design notes, and specific editing recommendations. Provide estimatedEffortDays as a value strictly representing the complexity of this description (1, 2, or 3).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: `You are the AI Creative Director Assistant of 'The Motion', a premier cinematic video editing agency. Your founder is Mr. Chandra Sekhar Sahoo, a master video editor, motion graphics artist, and AI enthusiast with more than 5 years of industry experience. 
Generate a professional, detailed, highly creative, and technical post-production treatment. Ensure the timeline is cinematic and technical, utilizing professional video terminology (e.g., whip pan, match cut, frame rate ramping, masking, rotoscoping, DaVinci color grading, After Effects particle systems). Return the response strictly matching the specified JSON schema.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: "A premium, dramatic, or professional title for this cinematic visual edit concept.",
            },
            conceptSummary: {
              type: Type.STRING,
              description: "An evocative, high-end visual concept statement detailing how The Motion would bring this to life.",
            },
            colorPalette: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "An array of exactly 4 color hex codes representing the cinematic look (e.g., ['#000000', '#D4AF37', ...]).",
            },
            visualStyleNotes: {
              type: Type.STRING,
              description: "Technical editing notes regarding color grading, frame rates, pacing, typography style, and resolution guidelines.",
            },
            timelineDraft: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  timestamp: { type: Type.STRING, description: "Video timestamp range (e.g., '0:00 - 0:04')" },
                  shotType: { type: Type.STRING, description: "Professional shot classification (e.g., 'Hero Intro', 'Macro Details', 'Dynamic Montage')" },
                  visuals: { type: Type.STRING, description: "Rich details of what appears on screen, including on-screen text, graphics, and effects." },
                  audioEffects: { type: Type.STRING, description: "Specific sound design, SFX, voiceover treatment, and music sync details." },
                  transitionEffect: { type: Type.STRING, description: "Transition type (e.g., 'L-cut', 'Whip pan with gold blur', 'Mask transition')" }
                },
                required: ["timestamp", "shotType", "visuals", "audioEffects", "transitionEffect"]
              },
              description: "A chronological timeline split of key video landmarks."
            },
            postProductionAdvice: {
              type: Type.STRING,
              description: "Pro editing tips, specific tool suggestions (Premiere, After Effects, DaVinci, AI generative tools) to perfect the edit.",
            },
            estimatedEffortDays: {
              type: Type.INTEGER,
              description: "The estimated number of days of intensive elite editing and graphics composition required to deliver this standard.",
            }
          },
          required: [
            "title",
            "conceptSummary",
            "colorPalette",
            "visualStyleNotes",
            "timelineDraft",
            "postProductionAdvice",
            "estimatedEffortDays"
          ]
        }
      }
    });

    const jsonStr = response.text?.trim() || "{}";
    const parsedData = JSON.parse(jsonStr);
    
    // Always override estimatedEffortDays based strictly on Project Core Concept for guaranteed consistency
    parsedData.estimatedEffortDays = computedDays;

    res.json(parsedData);
  } catch (err: any) {
    console.error("Error generating concept pitch:", err);
    // Graceful fallback to high fidelity mock model if Gemini API is unavailable (e.g. 503 overloaded status)
    const fallback = getFallbackPitch(genre, projectDescription, computedDays, true);
    res.json(fallback);
  }
});

// Vite server integration
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[The Motion] Server successfully booted and listening at http://0.0.0.0:${PORT}`);
  });
};

startServer();
