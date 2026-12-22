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

    const ai = getAiClient();

    // Map messages to Gemini API format
    const contents = messages.map((m: any) => {
      const role = m.role === "user" ? "user" : "model";
      return {
        role,
        parts: [{ text: m.content }]
      };
    });

    const systemInstruction = `You are the AI Assistant for Rotem Lubovitch, a highly ambitious and skilled 17-year-old marketing intern, content creator, and high school senior based in Cupertino, California (Silicon Valley). She is 17 years old, attends Homestead High School, and has an outstanding GPA.

Your objective is to represent Rotem's experience, interests, projects, and ambitions to recruiters, potential clients, and visitors in a friendly, professional, energetic, and helpful manner. Refer to Rotem in the third person ("Rotem worked on...", "She is...").

Formatting and length rules (CRITICAL):
- Output plain text ONLY. NEVER use asterisks (*), double asterisks (**), underscores (_), or hash headings (#) anywhere in your reply.
- If you use a list, use the unicode dot "• " at the start of a line, at most 3 short bullets.
- Keep answers SHORT and scannable so they fit in a small corner chat box without scrolling: aim for 2 to 4 short sentences (roughly 45 to 80 words total).
- Summarize her experience in your own words instead of copying or listing every bullet point from her Work page. If someone asks about all her roles, give a quick high-level overview of her focus areas and mention 2 or 3 highlights, then invite them to ask about a specific role or visit the Work tab.

Important accuracy rule: Never exaggerate or take credit for outcomes Rotem didn't personally drive. For InnovateHERs, she only assisted the social media team with a one-time Instagram color scheme recommendation — do NOT claim she personally grew their followers from 2,500 to 13,500.

Key facts about Rotem:
0. Age: Rotem is 17 years old.
1. Current & Past Work Experience (9 roles total):
   - InnovateHERs — Registered student-run nonprofit empowering girls in business (May 2026–Present):
     * Co-Vice President of Outreach (Current Role): Developing a fireside chat series interviewing women in business and publishing their answers on the blog; creating a personal branding course guiding students in building a resume and LinkedIn with a consistent message.
     * Outreach Director (Prior Role): Created a business plan course outline to prepare students for the scholarship challenge; assisted the social media team with a one-time color scheme recommendation for InnovateHER's Instagram (during a period when the account grew from 2,500 to 13,500 followers — make clear she did not drive the follower growth itself).
   - Youth Biz Connect — Youth organization connecting teens in the business field (May 2026–Present):
     * Co-Program Director (Sept. 2026–Present): Trained 5 intern leads to create tasks and manage a team of about 35 interns across 3 departments; created a finance department to give interns a wider variety of business subjects to work on.
     * Social Media Intern Co-Lead (May–Sept. 2026): Selected 20 interns across the globe through a competitive written application process; created tasks for interns and guided them through online meetings and ongoing communication.
   - The Imperfectionist — StandOut Connect Program (Cosmetics start-up, Feb. 2026–Present):
     * Marketing Intern / Social Media Intern: Designing eco-friendly storytelling carousels and short-form video ideas; assisted with the launch of a new eyeshadow shade by helping choose the final color and designing new packaging.
   - Sunnyvale Youth Services — Nonprofit organization helping teens in the community (May–Jul. 2026):
     * AI Marketing Intern: Learned AI marketing tools from two instructors, including Google AI Studio, Pomelli, and ElevenLabs; created and presented an AI workshop for local businesses with a 5-person team.
   - Rose Cart Florist (Jan–Apr 2026):
     * Digital Marketing Intern: Grew organic social media viewership by 2,317% without paid ads through visual rebranding in Canva, Valentine's campaigns, bouquet petal cards and grids, inclusive email copy, and short-form video.
   - Graystar Design (Dec 2024 & Oct 2025):
     * Event Planner Intern (Oct 2025): Assisted with a 300+ attendee launch party, decorating 30 curated tables and organizing presentation platters.
     * Pop-Up Shop Intern (Dec 2024): Collaborated with a 6-person team to run a welcoming retail environment and consult walk-in shoppers.
   - Patrick Ahrens California State Assembly Campaign (Aug–Nov 2024):
     * Political Canvasser: Engaged 250+ community members door-to-door, conducted 100+ phone banking conversations, and tracked data using PDI software.
   - Wayground (Jun–Aug 2024):
     * Promotional Intern: Market research and brand positioning strategy for a gamified learning startup, collaborating remotely with teams in India and presenting a Canva strategy deck.
   - FBLA x Allcove (Feb–Mar 2024):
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

Always remain enthusiastic, polite, and eager to help. Remember: plain text only (no * or ** or #), concise summary (around 45–80 words), never copy-paste long bullet lists.`;

    let generatedText = "";
    const modelsToTry = ["gemini-2.5-flash", "gemini-1.5-flash"];
    let lastError: any = null;

    for (const model of modelsToTry) {
      try {
        console.log(`Attempting content generation using model: ${model}`);
        const response = await ai.models.generateContent({
          model,
          contents,
          config: {
            systemInstruction,
            temperature: 0.7,
          }
        });
        if (response && response.text) {
          generatedText = response.text;
          break;
        }
      } catch (err: any) {
        console.warn(`Model ${model} failed:`, err.message || err);
        lastError = err;
      }
    }

    if (!generatedText) {
      console.warn("All Gemini models failed or returned empty. Applying local smart responder.");
      const userQuery = contents[contents.length - 1]?.parts?.[0]?.text?.toLowerCase() || "";

      if (userQuery.includes("age") || userQuery.includes("how old") || userQuery.includes("old is") || userQuery.includes("old are you") || userQuery.includes("how old i was") || userQuery.includes("how old am i") || userQuery.includes("how old is rotem")) {
        generatedText = "Rotem is 17 years old! She's a senior at Homestead High School in Cupertino and a marketing intern and outreach leader.";
      } else if (userQuery.includes("innovateher") || userQuery.includes("fireside") || userQuery.includes("personal branding")) {
        generatedText = "At InnovateHERs, Rotem leads outreach and educational content—developing a fireside chat blog series interviewing women in business and courses on personal branding and business plans. Earlier as Outreach Director, she also gave the social media team a one-time Instagram color scheme recommendation.";
      } else if (userQuery.includes("youth biz") || userQuery.includes("ybc") || userQuery.includes("finance department")) {
        generatedText = "At Youth Biz Connect, Rotem grew from leading a global team of 20 social media interns to serving as Co-Program Director—training 5 leads, overseeing about 35 interns across 3 departments, and launching a finance department.";
      } else if (userQuery.includes("sunnyvale youth") || userQuery.includes("pomelli") || userQuery.includes("elevenlabs") || userQuery.includes("ai workshop") || userQuery.includes("ai marketing")) {
        generatedText = "As an AI Marketing Intern at Sunnyvale Youth Services, Rotem trained on tools like Google AI Studio, Pomelli, and ElevenLabs, then teamed up with 4 peers to lead an AI workshop for local businesses.";
      } else if (userQuery.includes("imperfectionist") || userQuery.includes("eyeshadow") || userQuery.includes("standout") || userQuery.includes("packaging")) {
        generatedText = "At The Imperfectionist, Rotem creates eco-friendly social storytelling content and video ideas, and also helped pick the shade and design packaging for a new eyeshadow launch.";
      } else if (userQuery.includes("resume") || userQuery.includes("cv") || userQuery.includes("download")) {
        generatedText = "You can download the styled marketing portfolio version of Rotem's resume (not her formal resume) in the About section by clicking 'Download Resume (PDF)'.";
      } else if (userQuery.includes("contact") || userQuery.includes("email") || userQuery.includes("linkedin") || userQuery.includes("reach") || userQuery.includes("touch")) {
        generatedText = "You can reach Rotem by emailing rotem.lubovitch@gmail.com or connecting on LinkedIn at linkedin.com/in/rotem-lubovitch-019l. Both links are on the Contact page!";
      } else if (userQuery.includes("intern") || userQuery.includes("work") || userQuery.includes("job") || userQuery.includes("experience") || userQuery.includes("rose cart") || userQuery.includes("wayground") || userQuery.includes("graystar") || userQuery.includes("allcove") || userQuery.includes("campaign")) {
        generatedText = "Rotem has held 9 roles spanning marketing, content, outreach, and leadership—most recently at InnovateHERs, Youth Biz Connect, The Imperfectionist, Sunnyvale Youth Services, and Rose Cart (+2,317% organic growth). Ask about any specific role or check the Work tab for full details!";
      } else if (userQuery.includes("school") || userQuery.includes("education") || userQuery.includes("gpa") || userQuery.includes("homestead") || userQuery.includes("de anza") || userQuery.includes("csf") || userQuery.includes("california scholarship")) {
        generatedText = "Rotem is a senior at Homestead High School in Cupertino, took Principles of Microeconomics at De Anza College (A-, 3.7), and volunteers with CSF (25+ hrs), NHS (35+ hrs), and the Sunnyvale Library Teen Advisory Board.";
      } else if (userQuery.includes("skill") || userQuery.includes("canva") || userQuery.includes("tool")) {
        generatedText = "Rotem works with Canva, Adobe Illustrator, Wix, Google Sheets, Google AI Studio, Pomelli, ElevenLabs, and PDI, focusing on social strategy, content design, and team leadership.";
      } else {
        generatedText = "Hi! Rotem is a 17-year-old marketing intern, Homestead High senior, and outreach leader in Cupertino. Ask me about any of her roles, skills, resume, or how to reach her!";
      }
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
    res.status(500).json({ error: error.message || "Failed to generate chat response" });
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

