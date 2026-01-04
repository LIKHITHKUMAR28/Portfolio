import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ChatCircle, X, PaperPlaneTilt, Robot } from 'phosphor-react';

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi — I'm Likhith's assistant. Ask me about his work, skills, or how to get in touch.",
      isBot: true,
      timestamp: new Date()
    }
  ]);

  const chatboxRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    gsap.fromTo(buttonRef.current,
      { scale: 0, rotation: -180 },
      { scale: 1, rotation: 0, duration: 1, delay: 2, ease: "back.out(1.7)" }
    );
  }, []);

  useEffect(() => {
    if (isOpen) {
      gsap.fromTo(chatboxRef.current,
        { opacity: 0, scale: 0.8, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(1.7)" }
      );
    }
  }, [isOpen]);

  const toggleChat = () => {
    if (isOpen) {
      gsap.to(chatboxRef.current, {
        opacity: 0,
        scale: 0.8,
        y: 20,
        duration: 0.2,
        onComplete: () => setIsOpen(false)
      });
    } else {
      setIsOpen(true);
    }
  };

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const newUserMessage = {
      id: messages.length + 1,
      text: message,
      isBot: false,
      timestamp: new Date()
    };

    // append user message
    setMessages(prev => [...prev, newUserMessage]);
    setMessage('');

    // simple simulated response after 900ms
    setTimeout(() => {
      const userInput = (message || '').toLowerCase();

      // default reply
      let reply = "Sorry, I didn't catch that. Could you try asking in another way?";

      // greetings
      if (/(hi|hello|hey|good morning|good evening)/.test(userInput)) {
        reply = "Hello! I'm Likhith's assistant — ask me about his projects, skills, or how to get in touch.";
      }

      // services / offerings
      else if (userInput.includes("services") || userInput.includes("offer") || userInput.includes("what do you do")) {
        reply = "Likhith provides frontend development, UI/UX design, motion animations, and end-to-end web app development. He also has experience deploying apps to Vercel and Railway.";
      }

      // contact
      else if (userInput.includes("contact") || userInput.includes("email") || userInput.includes("phone")) {
        reply = "You can reach Likhith at likhithkumar581@gmail.com or +91 9019624773. For project inquiries, use the contact form on the portfolio.";
      }

      // projects generic
      else if (userInput.includes("project") || userInput.includes("work") || userInput.includes("portfolio")) {
        reply = "Key projects include Monexa (project management dashboard), ZentraFi (personal finance manager), and Penny Pilot (finance UI/UX prototype). I can share details or links if you want.";
      }

      // Monexa specific
      else if (userInput.includes("monexa")) {
        reply = "Monexa is a Jira-like project management app with role-based access, Kanban boards, and modern UI. Built with the MERN stack and enhanced with Framer Motion for smooth interactions.";
      }

      // ZentraFi specific
      else if (userInput.includes("zentrafi") || userInput.includes("zentra")) {
        reply = "ZentraFi is a personal finance tracker featuring dashboards, budgeting tools, and expense visualizations. It's a full-stack app emphasizing clarity and actionable insights.";
      }

      // Penny Pilot specific
      else if (userInput.includes("penny") || userInput.includes("pilot")) {
        reply = "Penny Pilot is a Figma-driven UI/UX concept for a minimalist finance tracker — focused on micro-interactions, accessibility, and mobile-first flows.";
      }

      // tech / skills
      else if (userInput.includes("tech") || userInput.includes("skills") || userInput.includes("stack")) {
        reply = "Primary technologies: React, Tailwind CSS, Framer Motion, Next.js, JavaScript (ES6+). Also experienced with Node.js, Express, MongoDB, and Figma for design.";
      }

      // animation libs
      else if (userInput.includes("gsap") || userInput.includes("framer") || userInput.includes("animation")) {
        reply = "Yes — Likhith uses Framer Motion for UI animation and is familiar with GSAP for more complex timeline animations when needed.";
      }

      // availability / internships / freelance
      else if (userInput.includes("available") || userInput.includes("intern") || userInput.includes("hire") || userInput.includes("freelance")) {
        reply = "Likhith is open to internships and freelance collaborations. Mention your project brief and preferred timeline and he'll respond with availability.";
      }

      // resume
      else if (userInput.includes("resume") || userInput.includes("cv")) {
        reply = "You can download Likhith's resume from the portfolio or ask here and he'll provide a copy via email.";
      }

      // location / timezone
      else if (userInput.includes("where") && userInput.includes("based")) {
        reply = "Likhith is based in Bengaluru, Karnataka (India) and is open to remote collaborations.";
      }

      // fallback when user asks about examples or demos
      else if (userInput.includes("demo") || userInput.includes("live") || userInput.includes("link")) {
        reply = "Live demos and project links are available on the portfolio. Tell me which project and I can point you to its demo or repo.";
      }

      const botResponse = {
        id: messages.length + 2,
        text: reply,
        isBot: true,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botResponse]);
    }, 900);

  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div ref={chatboxRef} className="mb-4 w-80 h-96 glass-card overflow-hidden flex flex-col bg-black border-1 border-gray-200">
          <div className="p-4 border-b border-glass-border ">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-primary rounded-full">
                  <Robot size={20} className="text-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">AI Assistant</h3>
                  <p className="text-xs text-muted-foreground">Online</p>
                </div>
              </div>
              <button onClick={toggleChat} className="p-1 hover:bg-muted/20 rounded-full transition-colors">
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                <div
                  className={`max-w-xs px-3 py-2 rounded-lg text-sm ${msg.isBot
                    ? 'bg-muted/20 text-foreground'
                    : 'bg-gradient-primary text-foreground'
                    }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-glass-border">
            <div className="flex space-x-2">
              <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} onKeyPress={handleKeyPress} placeholder="Type a message..." className="flex-1 px-3 py-2 bg-glass border border-glass-border rounded-lg text-sm focus:outline-none focus:border-primary" />
              <button onClick={handleSendMessage} className="p-2 w-8 h-8 bg-gradient-primary rounded-lg hover:scale-105 transition-transform">
                <PaperPlaneTilt size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      <button ref={buttonRef} onClick={toggleChat} className="chatbot w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center shadow-glow-primary hover:scale-110 transition-transform">
        {isOpen ? (
          <X size={24} className="text-foreground" />
        ) : (
          <ChatCircle size={24} className="text-foreground" />
        )}
      </button>
    </div>
  );
};

export default Chatbot;
