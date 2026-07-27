import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { 
  Send, 
  Sparkles, 
  Check, 
  Copy, 
  Lightbulb, 
  MessageSquare, 
  Terminal, 
  Zap, 
  Trash2, 
  ThumbsUp, 
  ThumbsDown 
} from 'lucide-react';
import { COACH_PERSONAS } from '../data/mockInitialState';
import { CoachPersona, ChatMessage, UserCareerProfile } from '../types';

interface ChatViewProps {
  userProfile: UserCareerProfile;
}

// Custom Code Block component with Copy button and Language Header
const CodeBlock: React.FC<{ language: string; value: string }> = ({ language, value }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-3 rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden shadow-md text-left">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-950 border-b border-slate-800 text-[11px] font-mono text-slate-400">
        <div className="flex items-center space-x-2">
          <Terminal className="w-3.5 h-3.5 text-[#4F46E5]" />
          <span className="uppercase text-slate-300 font-bold">{language || 'code'}</span>
        </div>
        <button
          onClick={handleCopyCode}
          className="flex items-center space-x-1 hover:text-white transition px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              <span className="text-emerald-400 font-sans">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span className="font-sans">Copy code</span>
            </>
          )}
        </button>
      </div>
      <div className="p-4 overflow-x-auto text-xs font-mono leading-relaxed text-slate-100 custom-scrollbar">
        <pre>{value}</pre>
      </div>
    </div>
  );
};

const STARTER_PROMPTS = [
  {
    title: 'Resume & ATS Optimization',
    prompt: 'How do I bypass ATS filters and position my resume for senior software engineer roles?',
    icon: Sparkles
  },
  {
    title: 'STAR Interview Coaching',
    prompt: 'Help me refine my STAR story for a tough behavioral interview question about leadership.',
    icon: MessageSquare
  },
  {
    title: 'Salary & Compensation',
    prompt: 'What strategy should I use to negotiate a $150k+ base salary counter-offer?',
    icon: Zap
  },
  {
    title: 'System Design Drills',
    prompt: 'Walk me through designing a high-throughput rate limiter service step-by-step.',
    icon: Terminal
  }
];

export const ChatView: React.FC<ChatViewProps> = ({ userProfile }) => {
  const [selectedPersona, setSelectedPersona] = useState<CoachPersona>('recruiter');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'coach',
      personaId: 'recruiter',
      text: `Hello **${userProfile.name}**! I'm **Maya Vance**, former Google & Sequoia executive recruiter. 

I'm here to help you accelerate your career toward **${userProfile.targetRole || 'Software Engineering'}**.

### Key Areas We Can Tackle:
1. **Resume & ATS Pass Rate:** Eliminate candidate screen flags.
2. **Technical & Behavioral Drills:** Master high-impact STAR responses.
3. **Compensation Strategy:** Position your scope for tier-1 salary bands.

Select a suggested prompt below or type your question to start!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedActions: [
        'How do I make my resume stand out to executive recruiters?',
        'What are the top red flags on technical resumes in 2026?',
        'How should I explain a 6-month employment gap?',
        'Can you review my answer for "Tell me about yourself"?'
      ]
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [feedbackState, setFeedbackState] = useState<Record<string, 'up' | 'down'>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentCoach = COACH_PERSONAS[selectedPersona];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handlePersonaChange = (personaId: CoachPersona) => {
    setSelectedPersona(personaId);
    const coach = COACH_PERSONAS[personaId];
    
    const introMessage: ChatMessage = {
      id: `persona-switch-${Date.now()}`,
      sender: 'coach',
      personaId,
      text: `Switched to **${coach.name}** (${coach.badge}).\n\n_${coach.tagline}_\n\nHow can I assist you with your target role as **${userProfile.targetRole}**?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedActions: [
        `What is your #1 advice for ${userProfile.targetRole}?`,
        'How do I prepare for a tough technical scenario?',
        'What portfolio projects impress hiring managers most?'
      ]
    };

    setMessages(prev => [...prev, introMessage]);
  };

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customText) setInput('');
    setLoading(true);

    try {
      const response = await fetch('https://careerpilot-ai-production-287b.up.railway.app/api/career/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          history: messages.slice(-6),
          personaId: selectedPersona,
          userProfile
        })
      });

      const data = await response.json();

      if (data.responseText) {
        const coachMsg: ChatMessage = {
          id: `coach-${Date.now()}`,
          sender: 'coach',
          personaId: selectedPersona,
          text: data.responseText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, coachMsg]);
      } else {
        throw new Error(data.error || 'No response from server');
      }
    } catch (err: any) {
      console.error('Chat error:', err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'coach',
        personaId: selectedPersona,
        text: `I encountered an issue connecting to the AI model. Please try again in a moment. (${err.message})`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: `fresh-${Date.now()}`,
        sender: 'coach',
        personaId: selectedPersona,
        text: `Chat reset. I'm **${currentCoach.name}**. How can I help you today?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: [
          'Review my resume summary statement',
          'Give me a system design question',
          'How to negotiate base salary?'
        ]
      }
    ]);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-fadeIn pb-12">
      
      {/* ChatGPT Style Top Header Banner */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-4 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#4F46E5]/10 border border-[#4F46E5]/20 text-[#4F46E5] text-xs font-bold mb-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>ChatGPT Style Executive Career Assistant</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              AI Career Studio Chat
            </h2>
            <p className="text-xs text-slate-500">
              Interactive 1:1 career coaching with markdown, syntax-highlighted code blocks, and real-time guidance.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleClearChat}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 hover:text-slate-900 text-xs font-bold transition flex items-center space-x-1.5"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-500" />
              <span>Reset Chat</span>
            </button>
          </div>
        </div>

        {/* Persona Switcher Buttons */}
        <div className="flex items-center space-x-2 overflow-x-auto custom-scrollbar pt-2 border-t border-slate-200 pb-1">
          <span className="text-xs text-slate-500 font-bold whitespace-nowrap">Coach Persona:</span>
          {Object.values(COACH_PERSONAS).map((persona) => {
            const isSelected = selectedPersona === persona.id;
            return (
              <button
                key={persona.id}
                id={`persona-select-${persona.id}`}
                onClick={() => handlePersonaChange(persona.id as CoachPersona)}
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition whitespace-nowrap ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white shadow-md'
                    : 'bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <img 
                  src={persona.avatar} 
                  alt={persona.name} 
                  className="w-4 h-4 rounded-full object-cover"
                />
                <span>{persona.name} ({persona.badge})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Suggested Starter Prompts Grid (ChatGPT style) */}
      {messages.length <= 2 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 animate-fadeIn">
          {STARTER_PROMPTS.map((sp, i) => {
            const Icon = sp.icon;
            return (
              <button
                key={i}
                onClick={() => handleSendMessage(sp.prompt)}
                className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#4F46E5]/60 text-left transition space-y-2 group shadow-sm hover:shadow-md"
              >
                <div className="p-2 rounded-xl bg-[#4F46E5]/10 text-[#4F46E5] w-fit group-hover:bg-[#4F46E5] group-hover:text-white transition">
                  <Icon className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 group-hover:text-[#4F46E5] transition">{sp.title}</h4>
                <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">{sp.prompt}</p>
              </button>
            );
          })}
        </div>
      )}

      {/* Chat Messages Container */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-4 sm:p-6 shadow-sm flex flex-col h-[560px]">
        
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto space-y-6 pr-2 custom-scrollbar">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            const coach = msg.personaId ? COACH_PERSONAS[msg.personaId] : currentCoach;

            return (
              <div 
                key={msg.id} 
                className={`flex gap-3.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {/* Avatar */}
                {!isUser ? (
                  <img 
                    src={coach.avatar} 
                    alt={coach.name} 
                    className="w-9 h-9 rounded-2xl object-cover ring-2 ring-[#4F46E5]/20 flex-shrink-0 shadow-sm"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#4F46E5] via-[#7C3AED] to-[#EC4899] flex items-center justify-center text-white text-xs font-extrabold flex-shrink-0 shadow-sm">
                    {userProfile.name ? userProfile.name[0].toUpperCase() : 'U'}
                  </div>
                )}

                {/* Message Bubble Container */}
                <div className={`max-w-[88%] space-y-2 ${isUser ? 'items-end text-right' : 'items-start text-left'}`}>
                  
                  {/* Sender Header */}
                  <div className={`flex items-center space-x-2 text-[11px] text-slate-400 px-1 ${isUser ? 'justify-end' : 'justify-start'}`}>
                    <span className="font-bold text-slate-700">{isUser ? userProfile.name : coach.name}</span>
                    <span>• {msg.timestamp}</span>
                  </div>

                  {/* Bubble Content */}
                  <div className={`p-4 sm:p-5 rounded-3xl text-xs sm:text-sm leading-relaxed shadow-sm ${
                    isUser 
                      ? 'bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white rounded-tr-none' 
                      : 'bg-slate-50 border border-slate-200 text-slate-800 rounded-tl-none'
                  }`}>
                    
                    {/* Markdown Renderer with Custom Code Block & Elements */}
                    <div className="markdown-body space-y-2">
                      <ReactMarkdown
                        components={{
                          code({ node, inline, className, children, ...props }: any) {
                            const match = /language-(\w+)/.exec(className || '');
                            const codeString = String(children).replace(/\n$/, '');
                            if (!inline && (match || codeString.includes('\n'))) {
                              return <CodeBlock language={match ? match[1] : 'code'} value={codeString} />;
                            }
                            return (
                              <code className="bg-slate-200/80 text-[#4F46E5] px-1.5 py-0.5 rounded font-mono text-[11px]" {...props}>
                                {children}
                              </code>
                            );
                          },
                          h1: ({ children }) => <h1 className="text-base font-extrabold text-slate-900 mt-2 mb-1">{children}</h1>,
                          h2: ({ children }) => <h2 className="text-sm font-bold text-slate-900 mt-2 mb-1">{children}</h2>,
                          h3: ({ children }) => <h3 className="text-xs font-bold text-[#4F46E5] mt-2 mb-1">{children}</h3>,
                          ul: ({ children }) => <ul className="list-disc list-inside space-y-1 my-1 text-slate-700">{children}</ul>,
                          ol: ({ children }) => <ol className="list-decimal list-inside space-y-1 my-1 text-slate-700">{children}</ol>,
                          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                          p: ({ children }) => <p className="leading-relaxed my-1">{children}</p>,
                          strong: ({ children }) => <strong className="font-extrabold text-slate-900">{children}</strong>
                        }}
                      >
                        {msg.text}
                      </ReactMarkdown>
                    </div>

                    {/* Action Toolbar for AI responses */}
                    {!isUser && (
                      <div className="mt-3 pt-2.5 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setFeedbackState(p => ({ ...p, [msg.id]: 'up' }))}
                            className={`p-1 rounded hover:bg-slate-200 transition ${feedbackState[msg.id] === 'up' ? 'text-emerald-600' : 'hover:text-slate-700'}`}
                            title="Helpful"
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setFeedbackState(p => ({ ...p, [msg.id]: 'down' }))}
                            className={`p-1 rounded hover:bg-slate-200 transition ${feedbackState[msg.id] === 'down' ? 'text-rose-500' : 'hover:text-slate-700'}`}
                            title="Not helpful"
                          >
                            <ThumbsDown className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          onClick={() => handleCopy(msg.text, msg.id)}
                          className="text-[11px] text-slate-500 hover:text-[#4F46E5] flex items-center space-x-1 font-semibold transition"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              <span className="text-emerald-600">Copied text!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy response</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Suggested Follow-up Prompt Chips */}
                  {msg.suggestedActions && (
                    <div className="pt-2 flex flex-wrap gap-2">
                      {msg.suggestedActions.map((action, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSendMessage(action)}
                          className="text-xs bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-[#4F46E5]/40 text-[#4F46E5] px-3 py-1.5 rounded-xl transition text-left flex items-center space-x-1.5 shadow-sm"
                        >
                          <Lightbulb className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                          <span>{action}</span>
                        </button>
                      ))}
                    </div>
                  )}

                </div>
              </div>
            );
          })}

          {/* Typing Animation Indicator */}
          {loading && (
            <div className="flex items-center space-x-3 text-slate-500 text-xs py-2 animate-fadeIn">
              <img 
                src={currentCoach.avatar} 
                alt="Coach typing" 
                className="w-8 h-8 rounded-2xl object-cover ring-2 ring-[#4F46E5]/40 animate-pulse"
              />
              <div className="flex items-center space-x-3 bg-slate-50 px-4 py-3 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center space-x-1.5">
                  <div className="w-2 h-2 rounded-full bg-[#4F46E5] animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-2 h-2 rounded-full bg-[#4F46E5] animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 rounded-full bg-[#4F46E5] animate-bounce"></div>
                </div>
                <span className="text-slate-700 font-medium">{currentCoach.name} is formulating career advice...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* ChatGPT Style Input Bar */}
        <div className="pt-4 border-t border-slate-200 space-y-2">
          <div className="relative flex items-center">
            <textarea
              id="chat-input-textarea"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder={`Ask ${currentCoach.name} about your resume, interview strategy, target salary...`}
              rows={2}
              className="w-full bg-slate-50 border border-slate-200 focus:border-[#4F46E5] rounded-2xl pl-4 pr-12 py-3 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#4F46E5] resize-none transition shadow-inner"
            />
            
            <button
              id="send-message-btn"
              onClick={() => handleSendMessage()}
              disabled={!input.trim() || loading}
              className={`absolute right-2.5 bottom-3.5 p-2.5 rounded-xl transition ${
                input.trim() && !loading
                  ? 'bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:from-[#4338CA] hover:to-[#6D28D9] text-white shadow-md'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
            <span>Press <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded text-[10px] text-slate-600">Enter</kbd> to send, <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded text-[10px] text-slate-600">Shift+Enter</kbd> for new line</span>
            <span>Active Goal: <strong className="text-slate-700">{userProfile.targetRole || 'Software Engineer'}</strong></span>
          </div>
        </div>

      </div>

    </div>
  );
};
