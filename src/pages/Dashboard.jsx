import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { Sparkles, RefreshCw } from 'lucide-react';
import { geminiClient } from '../lib/gemini';
import './Dashboard.css';

const PlatformStat = ({ platform, icon, mainValue, subText, subText2 }) => (
  <div className="card stat-card">
    <div className="platform-header">
      <span className="platform-icon">{icon}</span>
      <span className="platform-name">{platform}</span>
    </div>
    <div className="stat-main">{mainValue}</div>
    <div className="stat-sub">{subText}</div>
    {subText2 && <div className="stat-sub2">{subText2}</div>}
  </div>
);

const PipelineStat = ({ label, count, color }) => (
  <div className="card stat-card" style={{ borderTop: `4px solid ${color}` }}>
    <div className="platform-header">
      <span className="platform-name">{label}</span>
    </div>
    <div className="stat-main" style={{ fontSize: '2rem' }}>{count}</div>
    <div className="stat-sub">Active tasks</div>
  </div>
);

const TopPostItem = ({ type, title, views, percentage }) => (
  <div className="top-post-item">
    <div className="post-info">
      <span className={`badge ${type.toLowerCase()}`}>{type}</span>
      <span className="post-title">{title}</span>
    </div>
    <div className="post-bar-container">
      <div className="post-bar" style={{ width: `${percentage}%` }}></div>
      <span className="post-views">{views.toLocaleString()}</span>
    </div>
  </div>
);

const HealthScore = ({ label, score }) => (
  <div className="health-score-item">
    <span className="health-label">{label}</span>
    <div className="health-bar-bg">
      <div className="health-bar-fill" style={{ width: `${score}%`, backgroundColor: score > 70 ? 'var(--success)' : score > 40 ? 'var(--warning)' : 'var(--danger)' }}></div>
    </div>
    <span className="health-value">{score}</span>
  </div>
);

const HookBox = ({ number, title, quote, desc, type = 'green' }) => (
  <div className={`hook-box hook-${type}`}>
    <h5 className="hook-title">HOOK #{number} — {title}</h5>
    <p className="hook-quote">"{quote}"</p>
    <p className="hook-desc">{desc}</p>
  </div>
);

const Dashboard = () => {
  const { tasks } = useAppContext();
  const [currentTime, setCurrentTime] = useState(new Date());

  // Dynamic Hooks State
  const [trendingHooks, setTrendingHooks] = useState([
    {
      title: "The 'I love it so much' personal testimony",
      quote: "My ride or die holy grail mechanical keyboard is this Keychron Q1!!!",
      desc: "Appears in 4 of 18 TikTok top videos. First-person obsession framing triggers curiosity without clickbait. High trust signal.",
      type: "green"
    }
  ]);
  const [isGeneratingHooks, setIsGeneratingHooks] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  const getTaskCount = (colId) => tasks.filter(t => t.columnId === colId).length;

  const formattedTime = currentTime.toLocaleDateString(undefined, { 
    weekday: 'long', 
    month: 'short', 
    day: 'numeric' 
  }) + ', ' + currentTime.toLocaleTimeString(undefined, { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  const generateAIHooks = async () => {
    setIsGeneratingHooks(true);
    try {
      const prompt = `You are an expert social media strategist. Generate exactly 3 highly engaging, viral video hooks tailored for a content creator (niche: Tech, Developer, Productivity).
Return ONLY a valid JSON array of objects. No markdown formatting, no backticks, no explanations. 
Each object must have these exact keys:
"title" (string, short pattern name),
"quote" (string, the actual spoken hook),
"desc" (string, brief explanation why it works),
"type" (string, either "green" or "orange")`;

      const response = await geminiClient.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: prompt,
      });

      const rawText = response.text.trim();
      // Try to extract JSON if AI wrapped it in markdown anyway
      const jsonMatch = rawText.match(/\[[\s\S]*\]/);
      const jsonStr = jsonMatch ? jsonMatch[0] : rawText;
      
      const newHooks = JSON.parse(jsonStr);
      setTrendingHooks(newHooks);
    } catch (error) {
      console.error("Failed to generate hooks:", error);
      alert("Failed to generate AI hooks. Please try again.");
    } finally {
      setIsGeneratingHooks(false);
    }
  };

  return (
    <div className="dashboard-page">
      <header className="page-header">
        <h1 className="serif-title">Creator Analytics at a Glance</h1>
        <div className="header-actions">
          <span className="text-small">Last updated: {formattedTime}</span>
        </div>
      </header>
      
      <section className="platform-stats-grid" style={{ marginBottom: 'var(--space-xl)' }}>
        <PipelineStat label="Brainstorm & Ideas" count={getTaskCount('ideas')} color="var(--accent-secondary)" />
        <PipelineStat label="In Production" count={getTaskCount('scripting') + getTaskCount('filming') + getTaskCount('editing')} color="var(--accent-primary)" />
        <PipelineStat label="Ready to Post" count={getTaskCount('ready')} color="var(--accent-tertiary)" />
      </section>

      <section className="platform-stats-grid">
        <PlatformStat platform="INSTAGRAM" icon="📸" mainValue="49.9K" subText="Followers" subText2="16 posts tracked" />
        <PlatformStat platform="TIKTOK" icon="🎵" mainValue="142.1K" subText="Followers" subText2="14.3M hearts • 42 videos" />
        <PlatformStat platform="YOUTUBE SHORTS" icon="▶️" mainValue="8.4K" subText="Subscribers" subText2="Avg 15.4K views" />
      </section>

      <div className="dashboard-grid-2">
        <div className="card top-posts-card">
          <h4 className="card-title">TOP 5 POSTS BY VIEWS — ALL PLATFORMS</h4>
          <div className="top-posts-list">
             <TopPostItem type="TT" title="My complete desk setup 2026" views={174700} percentage={100} />
             <TopPostItem type="TT" title="Vite vs NextJS comparison" views={58700} percentage={33} />
             <TopPostItem type="TT" title="Mechanical keyboard sounds" views={37300} percentage={21} />
             <TopPostItem type="IG" title="Desk aesthetic reel" views={6421} percentage={4} />
             <TopPostItem type="YT" title="Don't buy the wrong monitor" views={2642} percentage={2} />
          </div>
        </div>

        <div className="card winning-types-card">
           <h4 className="card-title">WINNING CONTENT TYPES</h4>
           <ul className="winning-list">
             <li>Product comparison / guide</li>
             <li>Desk setup specific content</li>
             <li>Coding tutorials (any format)</li>
             <li>Short under 20 seconds</li>
             <li>Day in the life vlog</li>
             <li>Long-form (5Mins+)</li>
           </ul>
        </div>
      </div>

      <div className="dashboard-grid-2">
         <div className="card health-card">
            <h4 className="card-title">INSTAGRAM — HEALTH SCORES</h4>
            <div className="health-list">
              <HealthScore label="Compare format strength" score={88} />
              <HealthScore label="Aesthetic content" score={82} />
              <HealthScore label="Posting consistency" score={58} />
              <HealthScore label="CTA presence" score={38} />
              <HealthScore label="Short-form (under 20s)" score={79} />
            </div>
         </div>
         <div className="card health-card">
            <h4 className="card-title">TIKTOK — HEALTH SCORES</h4>
            <div className="health-list">
              <HealthScore label="Viral breakout potential" score={91} />
              <HealthScore label="Saves / collect rate" score={85} />
              <HealthScore label="Comment engagement" score={28} />
              <HealthScore label="Share rate" score={80} />
              <HealthScore label="Follower conversion" score={52} />
            </div>
         </div>
      </div>

      <header className="page-header" style={{marginTop: '2rem'}}>
        <div>
          <h1 className="serif-title">Trending Now — What's Working</h1>
          <p className="text-small" style={{marginTop: '8px'}}>AI-generated hooks based on your niche and current trends.</p>
        </div>
        <button className="btn-primary-small" onClick={generateAIHooks} disabled={isGeneratingHooks}>
          {isGeneratingHooks ? <><RefreshCw size={16} className="spin" /> Thinking...</> : <><Sparkles size={16} /> Generate New Hooks</>}
        </button>
      </header>

      <div className="card hooks-card">
         <h4 className="card-title">AI GENERATED HOOKS</h4>
         <div className="hooks-list">
            {trendingHooks.map((hook, index) => (
              <HookBox 
                key={index}
                number={index + 1} 
                title={hook.title} 
                quote={hook.quote} 
                desc={hook.desc}
                type={hook.type}
              />
            ))}
         </div>
      </div>
    </div>
  );
};

export default Dashboard;
