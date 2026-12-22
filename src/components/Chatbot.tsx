import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, User, ArrowUpRight } from "lucide-react";
import rotemImg from "../assets/images/rotem_profile.jpg";

interface Message {
  role: "user" | "model";
  content: string;
}

function getLocalAssistantReply(rawQuery: string): string {
  const q = rawQuery.toLowerCase();

  if (q.includes("age") || q.includes("how old") || q.includes("old is") || q.includes("old are you")) {
    return "Rotem is 17 years old and is a senior at Homestead High School in Cupertino, California. Would you like to hear about her marketing internships or her leadership roles next?";
  }
  if (q.includes("innovateher") || q.includes("fireside") || q.includes("personal branding") || q.includes("13,500") || q.includes("follower")) {
    return "At InnovateHERs, Rotem serves as Co-VP of Outreach, building a fireside chat blog series and a personal branding course. The social media team grew Instagram from 2,500 to 13,500 followers; Rotem's part was advising them on the color scheme, which they adopted. Want to hear about her leadership at Youth Biz Connect next?";
  }
  if (q.includes("youth biz") || q.includes("ybc") || q.includes("finance department") || q.includes("certificate") || q.includes("runner up")) {
    return "At Youth Biz Connect, Rotem started as Social Media Intern Co-Lead, selecting 20 global interns, and now serves as Co-Program Director training 5 leads across ~35 interns and 3 departments. She also received the Runner Up Best Lead certificate. Would you like to explore her marketing internships too?";
  }
  if (q.includes("rose cart") || q.includes("florist") || q.includes("2,317")) {
    return "As a Digital Marketing Intern at Rose Cart Florist, overall Instagram page engagement (viewership, likes, comments, and interactions) grew by 2,317% after Rotem's posts went live — with no paid ads. Would you like to hear about her cosmetics startup internship at The Imperfectionist?";
  }
  if (q.includes("imperfectionist") || q.includes("eyeshadow") || q.includes("standout") || q.includes("packaging")) {
    return "At The Imperfectionist through StandOut Connect, Rotem creates eco-friendly carousel posts and short-form video ideas, and helped pick the shade and design packaging for a new eyeshadow launch. Want to hear about her AI marketing work at Sunnyvale Youth Services next?";
  }
  if (q.includes("sunnyvale youth") || q.includes("pomelli") || q.includes("elevenlabs") || q.includes("ai workshop") || q.includes("ai marketing")) {
    return "At Sunnyvale Youth Services, Rotem trained on Google AI Studio, Pomelli, and ElevenLabs, then teamed up with 4 peers to run an AI workshop for local businesses. A sample Pomelli graphic is right on her Work page — would you like to hear about her other projects or skills?";
  }
  if (q.includes("graystar") || q.includes("pop-up") || q.includes("popup") || q.includes("300")) {
    return "At Graystar Design, Rotem supported event and retail operations: she helped set up 30 tables and platters for 300+ guests, and helped customers choose products at a 6-person pop-up shop. Would you like to hear about her core marketing internships next?";
  }
  if (q.includes("wayground") || q.includes("quizizz") || q.includes("india")) {
    return "At Wayground (previously Quizizz), Rotem was a remote Promotional Student Ambassador collaborating with teams in India on market research, brand positioning, and Back-to-School Instagram posts showcased on her Work page. Would you like to hear about her Rose Cart Florist results next?";
  }
  if (q.includes("allcove") || q.includes("fbla")) {
    return "With FBLA x Allcove, Rotem designed 2 Instagram posts in Canva for teen mental health outreach while following strict brand guidelines. Which of her recent internships would you like to explore next?";
  }
  if (q.includes("campaign") || q.includes("canvass") || q.includes("patrick") || q.includes("ahrens") || q.includes("political")) {
    return "As a Political Canvasser for Patrick Ahrens, Rotem engaged 250+ residents door-to-door, completed 100+ phone banking calls, and tracked outreach in PDI. Want to hear how those communication skills tie into her marketing work?";
  }
  if (q.includes("resume") || q.includes("cv") || q.includes("download")) {
    return "You can download the styled marketing portfolio version of Rotem's resume (not her formal resume) in the About section by clicking 'Download Resume (PDF)'. Would you like a quick overview of her education or skills too?";
  }
  if (q.includes("contact") || q.includes("email") || q.includes("linkedin") || q.includes("reach") || q.includes("touch") || q.includes("hire")) {
    return "You can reach Rotem at rotem.lubovitch@gmail.com or connect on LinkedIn at linkedin.com/in/rotem-lubovitch-019l. Before you reach out, is there a specific internship or project you'd like to ask about?";
  }
  if (q.includes("school") || q.includes("education") || q.includes("gpa") || q.includes("homestead") || q.includes("de anza") || q.includes("csf") || q.includes("nhs") || q.includes("volunteer")) {
    return "Rotem is a senior at Homestead High School, earned an A- (3.7) in Microeconomics at De Anza College, and volunteers with CSF (25+ hrs), NHS (35+ hrs), and the Sunnyvale Library Teen Advisory Board. Want to hear about her marketing experience or hobbies next?";
  }
  if (q.includes("skill") || q.includes("canva") || q.includes("tool") || q.includes("software")) {
    return "Rotem works with Canva, Adobe Illustrator, Wix, Google Sheets, Google AI Studio, Pomelli, ElevenLabs, and PDI, focusing on social strategy, carousel design, short-form video, and team leadership. Would you like to hear which projects use those tools?";
  }
  if (q.includes("hobb") || q.includes("fun") || q.includes("free time") || q.includes("like")) {
    return "Outside of marketing, Rotem loves fantasy novels, Formula 1 racing, trying new food, meticulously planning family trips, and learning French. Would you like to hear about any of her internships or leadership roles?";
  }
  if (q.includes("intern") || q.includes("work") || q.includes("job") || q.includes("experience") || q.includes("project")) {
    return "Rotem has 9 experiences across marketing and leadership: Rose Cart (+2,317% organic engagement), The Imperfectionist, InnovateHERs, Sunnyvale Youth Services, Wayground (Quizizz), FBLA x Allcove, plus leadership and event roles at Youth Biz Connect, Graystar, and a local campaign. Which one would you like to hear more about?";
  }

  return "Rotem is a 17-year-old marketing intern, high school senior, and outreach leader in Cupertino, California. What would you like to know first — her internships, leadership roles, skills, or how to contact her?";
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content: "Hi! I'm Rotem's AI Assistant. I can tell you about her marketing internships, leadership roles, skills, or portfolio resume. What would you like to explore first?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const suggestionChips = [
    "Tell me about Rotem",
    "What internships has she done?",
    "Where can I find her resume?",
    "How can I contact her?",
  ];

  const scrollToBottom = () => {
    const container = messagesContainerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  };

  useEffect(() => {
    if (isOpen) {
      const id = window.setTimeout(scrollToBottom, 50);
      return () => window.clearTimeout(id);
    }
  }, [messages, isOpen, isLoading]);

  const handleSend = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const newMessages: Message[] = [...messages, { role: "user", content: trimmed }];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: newMessages }),
      });

      const contentType = response.headers.get("content-type") || "";
      if (response.status === 404 || !contentType.includes("application/json")) {
        // Static hosts (e.g., Vercel) without the Express backend return 404/HTML
        setMessages((prev) => [
          ...prev,
          { role: "model", content: getLocalAssistantReply(trimmed) },
        ]);
        return;
      }

      const data = await response.json();
      if (!response.ok) {
        const errMsg =
          typeof data?.error === "string" && data.error.trim()
            ? data.error.trim()
            : "Something went wrong reaching the assistant.";
        setMessages((prev) => [...prev, { role: "model", content: errMsg }]);
        return;
      }

      const replyText =
        typeof data?.text === "string" && data.text.trim()
          ? data.text.trim()
          : "I couldn't generate a response just now. Would you like to try asking again?";
      setMessages((prev) => [...prev, { role: "model", content: replyText }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          content: getLocalAssistantReply(trimmed),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="chatbot-container" className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[60] font-sans">
      {/* Chat Window Panel — compact corner card on mobile and desktop */}
      {isOpen && (
        <div
          id="chatbot-panel"
          className="fixed inset-x-3 bottom-20 sm:inset-auto sm:fixed sm:bottom-24 sm:right-6 sm:w-[360px] h-[min(380px,54dvh)] sm:h-[min(460px,calc(100dvh-7rem))] max-h-[calc(100dvh-6.5rem)] bg-white border border-brand-navy/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-scale-up z-[60]"
        >
          {/* Header */}
          <div className="bg-brand-navy p-3 sm:p-3.5 flex items-center justify-between border-b border-white/5 relative overflow-hidden flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-navy-dark to-brand-navy-light opacity-50 pointer-events-none" />
            <div className="flex items-center gap-2.5 relative z-10 min-w-0">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border border-brand-cream/20 bg-brand-cream flex-shrink-0">
                <img
                  src={rotemImg}
                  alt="Rotem avatar"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <h3 className="font-serif font-bold text-sm text-brand-cream flex items-center gap-1.5 truncate">
                  Rotem's AI Assistant
                  <Sparkles className="w-3.5 h-3.5 text-brand-gold animate-pulse flex-shrink-0" />
                </h3>
                <p className="font-mono text-[9px] tracking-wider text-brand-sage uppercase font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-brand-sage rounded-full animate-ping" />
                  Online &amp; Active
                </p>
              </div>
            </div>
            <button
              type="button"
              id="chatbot-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="text-brand-cream/70 hover:text-brand-cream p-1.5 hover:bg-white/10 rounded-full transition-colors cursor-pointer relative z-10 touch-manipulation flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div
            ref={messagesContainerRef}
            id="chatbot-messages"
            className="flex-1 min-h-0 p-3 sm:p-3.5 overflow-y-auto overscroll-contain space-y-3 bg-brand-cream/40"
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2 max-w-[88%] ${
                  msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                {/* Avatar Icon */}
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0 select-none overflow-hidden ${
                    msg.role === "user"
                      ? "bg-brand-coral text-white"
                      : "bg-brand-navy text-brand-cream"
                  }`}
                >
                  {msg.role === "user" ? (
                    <User className="w-3.5 h-3.5" />
                  ) : (
                    <img
                      src={rotemImg}
                      alt="Rotem tiny"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                {/* Message Bubble */}
                <div
                  className={`p-3 rounded-2xl font-sans text-[13px] sm:text-sm leading-relaxed shadow-sm break-words ${
                    msg.role === "user"
                      ? "bg-brand-coral text-white rounded-tr-none"
                      : "bg-white text-brand-navy border border-brand-navy/5 rounded-tl-none"
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.content}</p>
                </div>
              </div>
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex gap-2 max-w-[88%] mr-auto">
                <div className="w-6 h-6 rounded-full bg-brand-navy text-brand-cream flex items-center justify-center text-xs flex-shrink-0 overflow-hidden">
                  <img
                    src={rotemImg}
                    alt="Rotem loading"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3 bg-white text-brand-navy border border-brand-navy/5 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-brand-navy/40 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 bg-brand-navy/40 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 bg-brand-navy/40 rounded-full animate-bounce" />
                </div>
              </div>
            )}
          </div>

          {/* Suggestion Chips */}
          <div
            id="chatbot-suggestions"
            className="px-3 py-2 border-t border-brand-navy/5 flex gap-1.5 overflow-x-auto bg-white whitespace-nowrap select-none flex-shrink-0 min-w-0"
          >
            {suggestionChips.map((chip, index) => (
              <button
                type="button"
                key={index}
                onClick={() => handleSend(chip)}
                className="inline-flex items-center gap-0.5 px-3 py-1.5 bg-brand-cream hover:bg-brand-coral/10 hover:text-brand-coral border border-brand-navy/5 hover:border-brand-coral/20 rounded-full text-[11px] font-sans font-medium text-brand-navy/70 transition-all cursor-pointer whitespace-nowrap touch-manipulation flex-shrink-0"
              >
                <span>{chip}</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </button>
            ))}
          </div>

          {/* Input Footer (16px text on mobile prevents iOS Safari auto-zoom) */}
          <form
            id="chatbot-form"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="p-3 border-t border-brand-navy/5 bg-white flex items-center gap-2 flex-shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              enterKeyHint="send"
              className="flex-1 min-w-0 px-3 py-2 border border-brand-navy/10 rounded-xl font-sans text-base sm:text-sm focus:outline-none focus:border-brand-coral focus:ring-1 focus:ring-brand-coral placeholder-brand-navy/35 bg-white text-brand-navy"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="p-2.5 bg-brand-coral hover:bg-brand-coral-hover disabled:bg-brand-navy/15 text-white rounded-xl transition-all cursor-pointer flex-shrink-0 disabled:cursor-not-allowed select-none touch-manipulation"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Action Button (FAB) */}
      <button
        type="button"
        id="chatbot-fab"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl cursor-pointer transition-all duration-300 transform select-none hover:scale-105 active:scale-95 touch-manipulation ${
          isOpen
            ? "bg-brand-navy hover:bg-brand-navy-dark"
            : "bg-brand-coral hover:bg-brand-coral-hover sm:animate-float"
        }`}
        aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <div className="relative">
            <MessageSquare className="w-6 h-6" />
            <span className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-brand-sage rounded-full border-2 border-white animate-pulse" />
          </div>
        )}
      </button>
    </div>
  );
}
