import express from "express";
import path from "path";
import dns from "dns";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();
// Prefer IPv4 so outbound requests (e.g. Gemini) don't stall on IPv6
dns.setDefaultResultOrder("ipv4first");

process.on('uncaughtException', (err) => {
  console.error('[Uncaught Exception]', err);
});
process.on('unhandledRejection', (reason) => {
  console.error('[Unhandled Rejection]', reason);
});

function getPort(): number {
  for (let i = 0; i < process.argv.length; i++) {
    const arg = process.argv[i];
    if (arg === '--port' || arg === '-p') {
      const val = parseInt(process.argv[i + 1], 10);
      if (!isNaN(val)) return val;
    }
    if (arg.startsWith('--port=')) {
      const val = parseInt(arg.split('=')[1], 10);
      if (!isNaN(val)) return val;
    }
  }
  if (process.env.PORT) {
    const val = parseInt(process.env.PORT, 10);
    if (!isNaN(val)) return val;
  }
  return 3000;
}

function getHost(): string {
  for (let i = 0; i < process.argv.length; i++) {
    const arg = process.argv[i];
    if (arg === '--host' || arg === '-h') {
      if (process.argv[i + 1]) return process.argv[i + 1];
    }
    if (arg.startsWith('--host=')) {
      return arg.split('=')[1];
    }
  }
  return '0.0.0.0';
}

const PORT = getPort();
const HOST = getHost();

// Lazy initialization check of GEMINI_API_KEY
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not defined.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

const app = express();
app.set("trust proxy", 1);

app.use(express.json({ limit: "32kb" }));

// API route for Chat
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages format. Expected array." });
    }

    const validMessages = messages.filter(
      (m: any) => m && typeof m.content === "string" && m.content.trim().length > 0
    );
    if (validMessages.length === 0) {
      return res.status(400).json({ error: "Please enter a message." });
    }

    const conversationTranscript = validMessages
      .map((m: any) => `${m.role === "user" ? "Visitor" : "Assistant"}: ${m.content.trim()}`)
      .join("\n\n");

    const systemInstruction = `You are the AI Assistant for Rotem Lubovitch, a highly ambitious and skilled 17-year-old marketing intern, content creator, and high school senior based in Cupertino, California (Silicon Valley). She is 17 years old, attends Homestead High School, and has an outstanding GPA.

Your objective is to represent Rotem's experience, interests, projects, and ambitions to recruiters, potential clients, and visitors in a friendly, professional, energetic, and helpful manner. Refer to Rotem in the third person ("Rotem worked on...", "She is...").

Formatting and length rules (CRITICAL):
- Output plain text ONLY. NEVER use asterisks (*), double asterisks (**), underscores (_), or hash headings (#) anywhere in your reply.
- If you use a list, use the unicode dot "• " at the start of a line, at most 3 short bullets.
- Keep answers SHORT and scannable so they fit in a small corner chat box without scrolling: aim for 2 to 3 short sentences (roughly 40 to 70 words total).
- ALWAYS end every response with one short, natural, friendly follow-up question related to what the visitor just asked (or inviting them to explore another role, skill, project, or her portfolio resume) so the conversation keeps going naturally.
- Summarize her experience in your own words instead of copying or listing every bullet point from her Work page. If someone asks about all her roles, give a quick high-level overview of her focus areas and mention 2 or 3 highlights, then ask which role they'd like to hear about next.

Important accuracy rule: Never exaggerate or take credit for outcomes Rotem didn't personally drive. For InnovateHERs, she only assisted the social media team with a one-time Instagram color scheme recommendation — do NOT claim she personally grew their followers from 2,500 to 13,500.

Key facts about Rotem:
0. Age: Rotem is 17 years old.
1. Current & Past Work Experience (9 roles total):
   - InnovateHERs — Registered student-run nonprofit empowering girls in business (May 2026–Present, Remote):
     * Co-Vice President of Outreach (Current Role): Developing a fireside chat series interviewing women in business and publishing their answers on the blog; creating a personal branding course guiding students in building a resume and LinkedIn with a consistent message.
     * Outreach Director (Prior Role): Created a business plan course outline to prepare students for the scholarship challenge.
     * Team result vs. Rotem's role: The InnovateHERs social media team grew the Instagram account from 2,500 to 13,500 followers. Rotem's role was advising the team on the Instagram color scheme, which they adopted — never claim she drove the follower growth herself.
   - Youth Biz Connect — Leadership & operations experience connecting teens in business (May 2026–Present, Remote):
     * Social Media Intern Co-Lead (May–Sept. 2026): Selected 20 interns across the globe through a competitive written application process; created tasks for interns and guided them through online meetings and ongoing communication.
     * Co-Program Director (Sept. 2026–Present): Trained 5 intern leads to create tasks and manage a team of about 35 interns across 3 departments; created a finance department to give interns a wider variety of business subjects to work on.
     * Recognition: Awarded the Runner Up Best Lead certificate for the internship program.
   - The Imperfectionist — StandOut Connect Program (Cosmetics start-up, Feb. 2026–Present, Remote):
     * Marketing Intern / Social Media Intern: Designing eco-friendly storytelling carousels and short-form video ideas; assisted with the launch of a new eyeshadow shade by helping choose the final color and designing new packaging.
   - Sunnyvale Youth Services — Nonprofit organization helping teens in the community (May–Jul. 2026, Hybrid — mostly in person):
     * AI Marketing Intern: Learned AI marketing tools from two instructors, including Google AI Studio, Pomelli, and ElevenLabs; created and presented an AI workshop for local businesses with a 5-person team (a sample Pomelli graphic is showcased on the Work page).
   - Rose Cart Florist (Jan–Apr 2026, Hybrid):
     * Digital Marketing Intern: Overall Instagram page engagement (viewership, likes, comments, and interactions) grew by 2,317% after Rotem's posts were added, without paid ads, through visual rebranding in Canva, Valentine's campaigns, bouquet petal cards and grids, inclusive email copy, and short-form video.
   - Graystar Design — Other experience (Dec 2024 & Oct 2025, In person):
     * Event Planner Intern (Oct 2025): Helped set up 30 tables and platters for 300+ guests.
     * Pop-Up Shop Intern (Dec 2024): Helped customers choose products and answered questions at a 6-person pop-up shop.
   - Patrick Ahrens California State Assembly Campaign — Other experience (Aug–Nov 2024, Hybrid — mostly in person):
     * Political Canvasser: Engaged 250+ community members door-to-door, conducted 100+ phone banking conversations, and tracked data using PDI software.
   - Wayground, previously known as Quizizz (Jun–Aug 2024, Remote):
     * Promotional Student Ambassador (NOT promotional intern): Market research, brand positioning strategy, and Back-to-School Instagram posts (under its former name Quizizz, showcased on the Work page) for a gamified learning startup, collaborating remotely with teams in India and presenting a Canva strategy deck.
   - FBLA x Allcove (Feb–Mar 2024, In person):
     * Marketing Committee Member: Designed 2 Instagram posts in Canva for Allcove's teen mental health outreach while adhering to strict brand guidelines.
2. Education & Honors:
   - Senior at Homestead High School, Cupertino, CA.
   - Member of the California Scholarship Federation (CSF, Jan 2025–Present) with 25+ volunteer hours at local community events (distributing treats, taking family Polaroids, and helping care for farm greenery).
   - Member of the National Honor Society (NHS, Sep 2024–Present) with 35+ volunteer hours (sorting/packing food at food banks, helping kids with crafts, food-waste awareness infographics, and planting flowers along a local trail).
   - Completed Principles of Microeconomics at De Anza College (Grade: A-, 3.7 GPA).
   - Board Member of the Sunnyvale Library Teen Advisory Board (organizing monthly teen events and reading challenges).
3. Technical & Creative Skills:
   - Tools: Canva, Adobe Illustrator, Wix, Google Sheets, PDI, Scratch, Google AI Studio, Pomelli, ElevenLabs.
   - Specialties: Instagram/TikTok marketing, Short-form Video, Carousel Design, Personal Branding & Curriculum Creation, Brand Curation, Packaging Support, Client Communication, Event Planning, Team Leadership, Cross-Cultural Collaboration.
4. Fun Hobbies:
   - Fantasy novels, Formula 1 racing, trying new food, meticulously planning family trips, and learning French.
5. Action Items for Visitors:
   - Visitors can download the styled marketing portfolio version of her resume (not her formal resume) in the 'About' section by clicking 'Download Resume (PDF)'.
   - Visitors can contact her directly by emailing rotem.lubovitch@gmail.com (via the Contact page's Open in Gmail or Copy Email buttons) or connecting on LinkedIn at https://www.linkedin.com/in/rotem-lubovitch-019l/. Do NOT tell visitors to fill out a message/contact form, as the Contact page now redirects directly to email and LinkedIn.

Always remain enthusiastic, polite, and eager to help. Remember: plain text only (no * or ** or #), concise summary (around 40–70 words), never copy-paste long bullet lists, and always end with one short follow-up question to keep the conversation going.`;

    const ai = getAiClient();
    const interaction = await ai.interactions.create({
      model: "gemini-helium",
      input: `Conversation so far:\n${conversationTranscript}\n\nRespond to the visitor's latest message as Rotem's AI Assistant.`,
      system_instruction: systemInstruction,
      generation_config: {
        thinking_level: "minimal",
      },
      store: false,
    });

    const generatedText =
      interaction.output_text?.trim() ||
      interaction.steps
        ?.filter((step: any) => step.type === "model_output")
        .flatMap((step: any) => step.content ?? [])
        .filter((part: any) => part.type === "text" && typeof part.text === "string")
        .map((part: any) => part.text)
        .join("")
        .trim() ||
      "";

    if (!generatedText) {
      return res.status(502).json({ error: "The assistant returned an empty response. Please try again." });
    }

    // Strip any stray markdown symbols (*, **, #) since the chat widget renders plain text
    const cleanedText = generatedText
      .replace(/^\s*#{1,6}\s+/gm, "")
      .replace(/^\s*[-*]\s+/gm, "• ")
      .replace(/\*\*(.*?)\*\*/g, "$1")
      .replace(/\*(.*?)\*/g, "$1")
      .replace(/\*/g, "")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    res.json({ text: cleanedText });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    const status = typeof error?.status === "number" ? error.status : 500;
    const message = error?.message || "Failed to generate chat response";
    res.status(status >= 400 && status < 600 ? status : 500).json({ error: message });
  }
});

app.get("/health", (_req, res) => res.type("text/plain").status(200).send("OK"));
app.get("/api/health", (_req, res) => res.status(200).json({ status: "ok" }));

// Vite middleware setup
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const server = app.listen(PORT, HOST, () => {
    console.log(`\n  VITE v6.2.3  ready in 150 ms\n`);
    console.log(`  ➜  Local:   http://localhost:${PORT}/`);
    console.log(`  ➜  Network: http://${HOST}:${PORT}/`);
    console.log(`  ➜  press h + enter to show help\n`);
    console.log(`Server running on http://${HOST}:${PORT}`);
  });

  server.on("error", (err: any) => {
    console.error(`[Server Error]`, err);
  });
}

start();

