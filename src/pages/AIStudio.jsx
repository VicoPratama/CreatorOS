import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Copy, Plus, RefreshCw } from 'lucide-react';
import { geminiClient } from '../lib/gemini';
import './AIStudio.css';

const initialMessages = [
  {
    id: 1,
    role: 'user',
    content: 'Can you give me 3 strong hooks for a TikTok video about why mechanical keyboards are better than membrane ones?'
  },
  {
    id: 2,
    role: 'ai',
    content: (
      <>
        <p>Absolutely! Here are 3 high-retention hooks targeting different psychological triggers:</p>
        
        <div className="hook-suggestion">
          <strong>1. The Contrarian (Curiosity)</strong><br />
          "Stop typing on that mushy laptop keyboard right now. You are literally ruining your productivity, and here's why..."
        </div>
        
        <div className="hook-suggestion">
          <strong>2. The Sound ASMR (Sensory)</strong><br />
          *[Loud, satisfying typing sounds for 2 seconds]* "If your keyboard doesn't sound like this, you're missing out on the best part of working from home."
        </div>

        <div className="hook-suggestion">
          <strong>3. The Value/Pain (Relatable)</strong><br />
          "Do your fingers ever get tired after typing for hours? It's not you, it's that $10 membrane keyboard. Here is the upgrade you actually need."
        </div>
        
        <div className="ai-actions">
           <button className="icon-btn"><Copy size={14} /> Copy</button>
           <button className="icon-btn"><Plus size={14} /> Add to Plan</button>
        </div>
      </>
    )
  }
];

const AIStudio = () => {
  const [input, setInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const chatEndRef = useRef(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input;
    const newUserMsg = { id: Date.now(), role: 'user', content: userText };
    setMessages(prev => [...prev, newUserMsg]);
    setInput('');
    setIsGenerating(true);

    try {
      const prompt = `[INSTRUKSI SISTEM: Kamu adalah asisten kreatif dan social media strategist yang gaul, asyik, dan tidak kaku. Jawablah dengan nada bicara seperti manusia biasa yang kasual (seperti gaya Gen-Z atau milenial Indonesia). Hindari bahasa robotik, baku, atau terlalu formal seperti ChatGPT pada umumnya. Gunakan emoji secukupnya. PENTING: JANGAN PERNAH menggunakan format markdown seperti bintang (**) untuk menebalkan teks.]

PERTANYAAN USER:
${userText}`;

      const response = await geminiClient.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: prompt,
      });

      const newAIMsg = {
        id: Date.now() + 1,
        role: 'ai',
        content: <p style={{ whiteSpace: 'pre-wrap' }}>{response.text}</p>
      };
      setMessages(prev => [...prev, newAIMsg]);
    } catch (error) {
      console.error("Gemini Error:", error);
      const errorMsg = {
        id: Date.now() + 1,
        role: 'ai',
        content: <p className="text-danger">Error: Could not generate response. Please check your API key or try again.</p>
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleQuickAction = (actionText) => {
    setInput(actionText);
  };

  return (
    <div className="ai-studio-page">
      <header className="page-header">
        <div>
          <h1 className="serif-title">AI Brainstorming Studio</h1>
          <p className="text-small" style={{marginTop: '8px'}}>Your creative assistant for hooks, scripts, and content ideas.</p>
        </div>
      </header>

      <div className="ai-layout">
        <div className="ai-sidebar card">
          <h4 className="card-title">Quick Actions</h4>
          <div className="action-list">
            <button className="action-btn" onClick={() => handleQuickAction("Generate 5 viral hooks for my next video about ")}>
              <Sparkles size={16} className="text-secondary" /> Generate Viral Hooks
            </button>
            <button className="action-btn" onClick={() => handleQuickAction("Brainstorm 3 catchy titles for a video about ")}>
              <RefreshCw size={16} className="text-secondary" /> Brainstorm Titles
            </button>
            <button className="action-btn" onClick={() => handleQuickAction("Write a short video outline for ")}>
              <Plus size={16} className="text-secondary" /> Write Video Outline
            </button>
            <button className="action-btn" onClick={() => handleQuickAction("Draft a 30-second TikTok script about ")}>
              <Copy size={16} className="text-secondary" /> Draft TikTok Script
            </button>
          </div>

          <h4 className="card-title" style={{marginTop: '2rem'}}>Recent Ideas</h4>
          <ul className="recent-ideas-list">
             <li>"Top 5 VSCode Extensions" Hooks</li>
             <li>Desk Setup Script Outline</li>
             <li>Tech Review Title Ideas</li>
          </ul>
        </div>

        <div className="ai-main-chat card">
           <div className="chat-history">
              {messages.map((msg) => (
                <div key={msg.id} className={`chat-bubble ${msg.role === 'user' ? 'user-bubble' : 'ai-bubble'}`}>
                  {msg.role === 'ai' && (
                    <div className="ai-avatar"><Sparkles size={16} /></div>
                  )}
                  <div className={msg.role === 'ai' ? 'ai-response' : ''}>
                    {typeof msg.content === 'string' ? <p>{msg.content}</p> : msg.content}
                  </div>
                </div>
              ))}
              {isGenerating && (
                <div className="chat-bubble ai-bubble">
                  <div className="ai-avatar"><Sparkles size={16} className="spin" /></div>
                  <div className="ai-response">
                    <p className="text-tertiary">Thinking...</p>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
           </div>

           <form className="chat-input-area" onSubmit={handleGenerate}>
              <input 
                type="text" 
                placeholder="Ask AI to brainstorm ideas, write a script, or generate hooks..." 
                className="chat-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button 
                type="submit" 
                className="chat-submit-btn" 
                disabled={!input.trim() || isGenerating}
              >
                {isGenerating ? <RefreshCw size={18} className="spin" /> : <Send size={18} />}
              </button>
           </form>
        </div>
      </div>
    </div>
  );
};

export default AIStudio;
