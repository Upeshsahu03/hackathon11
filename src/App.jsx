
import React, { useState, useEffect, useRef } from 'react';
import './styles.css';

// --- MOCK DATA ---
const historyData = [
  { id: 1, title: 'Headache & high fever', summary: 'Reported persistent headache with 103°F fever and body aches for 2 days.', severity: 'medium', advice: 'Rest, hydration, paracetamol. Visit doctor if fever persists >3 days.', time: '2 hours ago', date: '2025-04-27' },
  { id: 2, title: 'Chest pain & shortness of breath', summary: 'Sudden chest pain radiating to left arm with difficulty breathing.', severity: 'high', advice: 'EMERGENCY — Seek immediate medical attention. Called ambulance.', time: 'Yesterday', date: '2025-04-26' },
  { id: 3, title: 'Seasonal allergy symptoms', summary: 'Sneezing, runny nose, watery eyes — worse in mornings.', severity: 'low', advice: 'Antihistamines, avoid allergens, HEPA filter recommended.', time: '3 days ago', date: '2025-04-24' },
  { id: 4, title: 'Lower back pain', summary: 'Mild lower back pain after long sitting hours at desk job.', severity: 'low', advice: 'Stretching exercises, ergonomic chair, warm compress.', time: '5 days ago', date: '2025-04-22' },
  { id: 5, title: 'Stomach pain & vomiting', summary: 'Abdominal cramps with nausea and 3 episodes of vomiting.', severity: 'medium', advice: 'ORS for hydration, bland diet, antacid. Consult if worsens.', time: '1 week ago', date: '2025-04-20' }
];

const langMap = {
  en: 'Responding in English',
  hi: 'हिंदी में जवाब दे रहे हैं',
  bn: 'বাংলায় উত্তর দিচ্ছি',
  ta: 'தமிழில் பதிலளிக்கிறேன்',
  te: 'తెలుగులో జవాబు ఇస్తున్నాను',
  mr: 'मराठीत उत्तर देत आहे'
};

// --- COMPONENTS ---

const Navbar = ({ currentPage, showPage, user }) => {
  return (
    <nav>
      <div className="nav-brand" onClick={() => showPage('home')}>
        <div className="nav-logo">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
          </svg>
        </div>
        <span className="nav-name">VITALIS <span>AI</span></span>
      </div>
      <div className="nav-links">
        <button className={`nav-link ${currentPage === 'home' ? 'active' : ''}`} onClick={() => showPage('home')}>Home</button>
        <button className={`nav-link ${currentPage === 'chat' ? 'active' : ''}`} onClick={() => showPage('chat')}>Consult AI</button>
        <button className={`nav-link ${currentPage === 'history' ? 'active' : ''}`} onClick={() => showPage('history')}>History</button>
        <button className={`nav-link ${currentPage === 'about' ? 'active' : ''}`} onClick={() => showPage('about')}>About</button>
        <button className={`nav-link ${currentPage === 'contact' ? 'active' : ''}`} onClick={() => showPage('contact')}>Contact</button>
        {user ? (
          <button className={`nav-link ${currentPage === 'account' ? 'active' : ''}`} onClick={() => showPage('account')} style={{ fontWeight: 600, color: 'var(--primary)' }}>My Account</button>
        ) : (
          <button className={`nav-link ${currentPage === 'auth' ? 'active' : ''}`} onClick={() => showPage('auth')} style={{ fontWeight: 600, color: 'var(--primary)' }}>Sign In</button>
        )}
      </div>
      <button className="nav-cta" onClick={() => showPage('chat')}>Start Free Consultation →</button>
    </nav>
  );
};

const HomePage = ({ showPage }) => {
  const heroRef = useRef(null);
  const glowRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!heroRef.current || !glowRef.current || !containerRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      glowRef.current.style.left = x + 'px';
      glowRef.current.style.top = y + 'px';
      glowRef.current.style.transform = 'translate(-50%, -50%)';

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((centerY - y) / centerY) * 10;
      const rotateY = ((x - centerX) / centerX) * 10;

      containerRef.current.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const handleMouseLeave = () => {
      if (containerRef.current) {
        containerRef.current.style.transform = `rotateX(0deg) rotateY(0deg)`;
      }
    };

    const hero = heroRef.current;
    if (hero) {
      hero.addEventListener('mousemove', handleMouseMove);
      hero.addEventListener('mouseleave', handleMouseLeave);
    }
    return () => {
      if (hero) {
        hero.removeEventListener('mousemove', handleMouseMove);
        hero.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <div className="page active" id="page-home">
      <div className="hero" ref={heroRef}>
        <div className="hero-bg-glow" ref={glowRef}></div>
        <div className="hero-particles">
          {Array.from({ length: 30 }).map((_, i) => (
            <div 
              key={i} 
              className="particle-dot" 
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${8 + Math.random() * 5}s`
              }} 
            />
          ))}
        </div>
        
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot"></span>
              AI-Powered Healthcare · 12 Languages Supported
            </div>
            <h1>Healthcare <em>for everyone,</em><br/>everywhere</h1>
            <p>Instant AI triage, multilingual symptom assessment, and nearest hospital finder — bringing quality healthcare guidance to 900 million underserved rural citizens.</p>
            <div className="hero-buttons">
              <button className="btn-primary" onClick={() => showPage('chat')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
                Start Symptom Checker
              </button>
              <button className="btn-outline" onClick={() => showPage('about')}>Learn More →</button>
            </div>
          </div>

          <div className="hero-visuals">
            <div className="hologram-container" ref={containerRef}>
              <div className="hologram-avatar">
                <div className="avatar-head"></div>
                <div className="avatar-body"></div>
                
                <div className="ecg-line">
                  <svg preserveAspectRatio="none" viewBox="0 0 400 40">
                     <path d="M0,20 L40,20 L50,0 L60,40 L70,10 L80,20 L200,20 L240,20 L250,0 L260,40 L270,10 L280,20 L400,20" />
                  </svg>
                </div>
                
                <div style={{marginTop: '-5px', fontSize: '12px', color: '#00D9FF', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '2px', textShadow: '0 0 5px #00D9FF'}}>
                   VITALIS AI Core
                </div>
              </div>
            </div>

            <div className="glass-card card-left">
               <div style={{fontSize: '10px', color: '#38BDF8', fontWeight: 'bold', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '4px'}}>
                  <span style={{width: '6px', height: '6px', background: '#00D9FF', borderRadius: '50%', boxShadow: '0 0 5px #00D9FF', display: 'inline-block'}}></span> AI Triage
               </div>
               <div style={{fontSize: '14px', fontWeight: 600}}>Status: Active</div>
               <div className="voice-wave-container" style={{marginTop: '8px'}}>
                   <div className="hero-wave-bar"></div><div className="hero-wave-bar"></div><div className="hero-wave-bar"></div><div className="hero-wave-bar"></div>
               </div>
            </div>

            <div className="glass-card card-right">
               <div style={{fontSize: '10px', color: '#4ade80', fontWeight: 'bold', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '4px'}}>
                  <span style={{width: '6px', height: '6px', background: '#4ade80', borderRadius: '50%', boxShadow: '0 0 5px #4ade80', display: 'inline-block'}}></span> Server Node
               </div>
               <div style={{fontSize: '24px', fontFamily: "'DM Serif Display', serif"}}>99.9%</div>
               <div style={{fontSize: '11px', opacity: 0.7}}>System Uptime</div>
            </div>

            <div className="glass-card card-top">
               <div style={{fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px'}}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                  <span>Encrypted JWT</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      <div className="stats-band">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-num">900M+</div>
            <div className="stat-label">Rural citizens underserved</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">74%</div>
            <div className="stat-label">Lack access to quality care</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">12</div>
            <div className="stat-label">Languages supported</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">&lt;30s</div>
            <div className="stat-label">Average triage time</div>
          </div>
        </div>
      </div>

      <div className="features-section">
        <div className="section-header">
          <h2>Everything you need for better health</h2>
          <p>From symptom input to hospital directions — all in one place</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon" style={{background: '#e8f2fc'}}>🩺</div>
            <h3>AI Triage</h3>
            <p>Advanced symptom analysis using Claude AI to assess severity and recommend next steps instantly.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon" style={{background: '#e6f7f1'}}>🎤</div>
            <h3>Voice Input</h3>
            <p>Describe symptoms in your own language using voice — no typing required, no language barrier.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon" style={{background: '#fff7e6'}}>🗺️</div>
            <h3>Hospital Finder</h3>
            <p>Instantly locate and get directions to the 5 nearest hospitals and clinics when urgent care is needed.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon" style={{background: '#fff5f5'}}>🚨</div>
            <h3>Emergency Alerts</h3>
            <p>Critical severity cases trigger immediate emergency guidance with direct ambulance contact information.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon" style={{background: '#f0fff4'}}>📋</div>
            <h3>Health History</h3>
            <p>All your consultations saved securely. Track symptoms over time and share reports with your doctor.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon" style={{background: '#faf5ff'}}>🔒</div>
            <h3>Privacy First</h3>
            <p>JWT-authenticated sessions, encrypted data storage, and full HIPAA-aligned data handling practices.</p>
          </div>
        </div>
      </div>

      <div className="how-section">
        <div className="section-header">
          <h2>How it works</h2>
          <p>Get a medical assessment in 4 simple steps</p>
        </div>
        <div className="how-steps">
          <div className="how-step">
            <div className="step-circle">1</div>
            <div className="step-title">Describe Symptoms</div>
            <div className="step-desc">Type or speak your symptoms in any language</div>
          </div>
          <div className="how-step">
            <div className="step-circle">2</div>
            <div className="step-title">AI Analysis</div>
            <div className="step-desc">Our AI triage engine assesses your condition</div>
          </div>
          <div className="how-step">
            <div className="step-circle">3</div>
            <div className="step-title">Get Guidance</div>
            <div className="step-desc">Receive personalized advice and precautions</div>
          </div>
          <div className="how-step">
            <div className="step-circle">4</div>
            <div className="step-title">Find Care</div>
            <div className="step-desc">Navigate to the nearest hospital if needed</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ChatPage = ({ showPage, showToast }) => {
  const [currentLang, setCurrentLang] = useState('en');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      type: 'ai',
      time: 'Just now',
      content: (
        <>
          <strong>Hello! I'm VITALIS AI</strong> 👋<br/><br/>
          I'm here to help you assess your health symptoms and guide you toward appropriate care. Please describe what you're experiencing and I'll provide a preliminary assessment.<br/><br/>
          <em style={{color: 'var(--text-muted)', fontSize: '13px'}}>⚠️ This is not a substitute for professional medical advice. Always consult a qualified doctor for diagnosis.</em>
        </>
      )
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [currentSeverity, setCurrentSeverity] = useState(null);
  const [isEmergency, setIsEmergency] = useState(false);
  const [activeTab, setActiveTab] = useState('info');
  const [sidebarHistory, setSidebarHistory] = useState([
    { id: 1, title: 'Current Session', time: 'Just now', severity: 'low', active: true },
    { id: 2, title: 'Headache & fever symptoms', time: '2 hours ago', severity: 'medium' },
    { id: 3, title: 'Chest pain consultation', time: 'Yesterday', severity: 'high' },
    { id: 4, title: 'Seasonal allergy symptoms', time: '3 days ago', severity: 'low' }
  ]);
  const [messageCount, setMessageCount] = useState(0);

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const recognitionRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleInput = (e) => {
    setInputText(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const fillInput = (text) => {
    setInputText(text);
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  const newChat = () => {
    setMessages([
      {
        id: Date.now().toString(),
        type: 'ai',
        time: 'Just now',
        content: (
          <>
            <strong>New consultation started!</strong><br/><br/>
            Hello! I'm ready to help you assess your symptoms. Please describe what you're experiencing today.
            <br/><br/><em style={{color: 'var(--text-muted)', fontSize: '13px'}}>⚠️ Not a substitute for professional medical advice.</em>
          </>
        )
      }
    ]);
    setMessageCount(0);
    setCurrentSeverity(null);
    setIsEmergency(false);
    showToast('New consultation started');
  };

  const sendMessage = async () => {
    const text = inputText.trim();
    if (!text) return;

    setInputText('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    
    const count = messageCount + 1;
    setMessageCount(count);

    const newUserMsg = {
      id: Date.now().toString(),
      type: 'user',
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
      text: text
    };

    setMessages(prev => [...prev, newUserMsg]);
    setIsTyping(true);

    try {
      const data = await mockClaudeAPI(text, currentLang);
      setIsTyping(false);
      processAIResponse(data, text);
    } catch (err) {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        type: 'ai',
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
        text: 'I apologize — I encountered an error processing your request. Please try again or call emergency services if this is urgent.'
      }]);
    }
  };

  // Mock API since we can't really call Claude without key
  const mockClaudeAPI = (symptoms, lang) => {
    return new Promise(resolve => {
      setTimeout(() => {
        let severity = 'low';
        let emergency = false;
        
        const text = symptoms.toLowerCase();
        if (text.includes('chest') || text.includes('breath') || text.includes('heart')) {
          severity = 'high';
          emergency = true;
        } else if (text.includes('fever') || text.includes('stomach') || text.includes('vomit')) {
          severity = 'medium';
        }

        resolve({
          severity,
          emergency,
          initial_response: "I understand you're experiencing these symptoms.",
          assessment: "Based on what you described, this appears to be a " + severity + " severity condition.",
          advice: "Please rest and stay hydrated.",
          precautions: ["Monitor symptoms", "Drink fluids"],
          when_to_seek_help: severity === 'high' ? "Go to the hospital immediately." : "Consult a doctor if symptoms persist.",
          disclaimer: "This is not a medical diagnosis. Please consult a qualified doctor."
        });
      }, 1500);
    });
  };

  const processAIResponse = (data, originalSymptoms) => {
    setCurrentSeverity(data.severity);
    setIsEmergency(data.emergency);

    if (data.emergency) {
      setActiveTab('map');
      setMessages(prev => [...prev, {
        id: Date.now() + '_alert',
        type: 'emergency',
        content: (
          <div className="emergency-alert fade-in">
            <div className="emergency-icon">🚨</div>
            <div className="emergency-text">
              <h4>Emergency Detected</h4>
              <p>Your symptoms may require immediate medical attention. Please call emergency services or go to the nearest hospital immediately.</p>
              <button className="emergency-btn" onClick={() => showToast('Emergency: Calling 108...')}>Call 108 — Emergency</button>
            </div>
          </div>
        )
      }]);
    }

    const aiMsg = {
      id: Date.now().toString(),
      type: 'ai_card',
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
      data: data
    };

    setMessages(prev => [...prev, aiMsg]);

    if (data.severity === 'high') {
      setActiveTab('map');
    }

    setSidebarHistory(prev => [
      { id: Date.now(), title: originalSymptoms.substring(0, 30) + '...', time: 'Just now', severity: data.severity, active: true },
      ...prev.map(h => ({...h, active: false}))
    ]);
  };

  const toggleVoice = () => {
    if (!isRecording) {
      startRecording();
    } else {
      stopRecording();
    }
  };

  const startRecording = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      showToast('Voice input not supported in this browser');
      return;
    }
    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    const langCodes = { en: 'en-IN', hi: 'hi-IN', bn: 'bn-IN', ta: 'ta-IN', te: 'te-IN', mr: 'mr-IN' };
    recognition.lang = langCodes[currentLang] || 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onresult = (e) => {
      const transcript = Array.from(e.results).map(r => r[0].transcript).join('');
      setInputText(transcript);
    };
    recognition.onend = () => setIsRecording(false);
    recognition.onerror = () => { showToast('Voice recognition error. Try again.'); setIsRecording(false); };
    recognition.start();
    setIsRecording(true);
    showToast('Listening... speak now');
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsRecording(false);
  };

  const getSeverityColor = (sev) => {
    if (sev === 'low') return 'var(--secondary)';
    if (sev === 'medium') return 'var(--warning)';
    if (sev === 'high') return 'var(--danger)';
    return 'var(--text-muted)';
  };

  const getSeverityLabel = (sev) => {
    if (sev === 'low') return 'Low Risk';
    if (sev === 'medium') return 'Medium Risk';
    if (sev === 'high') return 'High Risk';
    return '—';
  };

  return (
    <div className="page active" id="page-chat">
      <div className="chat-layout">
        <div className="chat-sidebar">
          <div className="sidebar-header">
            <div className="sidebar-title">Consultations</div>
            <button className="new-chat-btn" onClick={newChat}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
              New Consultation
            </button>
          </div>
          <div className="lang-selector">
            <div className="lang-label">Language</div>
            <div className="lang-grid">
              {['en', 'hi', 'bn', 'ta', 'te', 'mr'].map(lang => (
                <button 
                  key={lang} 
                  className={`lang-btn ${currentLang === lang ? 'active' : ''}`}
                  onClick={() => { setCurrentLang(lang); showToast('Language changed'); }}
                >
                  {lang === 'en' ? 'English' : lang === 'hi' ? 'हिंदी' : lang === 'bn' ? 'বাংলা' : lang === 'ta' ? 'தமிழ்' : lang === 'te' ? 'తెలుగు' : 'मराठी'}
                </button>
              ))}
            </div>
          </div>
          <div className="history-list">
            {sidebarHistory.map((h, i) => (
              <div key={i} className={`history-item ${h.active ? 'active' : ''}`}>
                <div className="history-item-title">{h.title}</div>
                <div className="history-item-meta">
                  <span>{h.time}</span>
                  <span className={`severity-dot ${h.severity}`}></span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chat-main">
          <div className="chat-bg-layer"></div>
          <div className="chat-hologram-particles">
            <div className="chat-dna-particle" style={{top: '20%', left: '30%', animationDelay: '0s'}}></div>
            <div className="chat-dna-particle" style={{top: '50%', left: '70%', animationDelay: '1s'}}></div>
            <div className="chat-dna-particle" style={{top: '70%', left: '40%', animationDelay: '2s'}}></div>
            <div className="chat-dna-particle" style={{top: '80%', left: '80%', animationDelay: '3s'}}></div>
          </div>
          <svg className="chat-ecg" viewBox="0 0 1000 100" preserveAspectRatio="none">
            <path d="M0,50 L200,50 L250,50 L280,20 L320,90 L360,10 L400,60 L450,50 L1000,50" />
          </svg>
          
          <div className="chat-header">
            <div className="chat-header-avatar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
            </div>
            <div className="chat-header-info">
              <h3>VITALIS AI Assistant</h3>
              <p>{langMap[currentLang]}</p>
            </div>
            <div className="chat-header-status"></div>
          </div>

          <div className="messages-area">
            {messages.map((msg, i) => {
              if (msg.type === 'ai') {
                return (
                  <div key={msg.id} className="message ai fade-in">
                    <div className="message-bubble">{msg.content || msg.text}</div>
                    <span className="message-time">{msg.time}</span>
                  </div>
                );
              }
              if (msg.type === 'user') {
                return (
                  <div key={msg.id} className="message user fade-in">
                    <div className="message-bubble">{msg.text}</div>
                    <span className="message-time">{msg.time}</span>
                  </div>
                );
              }
              if (msg.type === 'emergency') {
                return <React.Fragment key={msg.id}>{msg.content}</React.Fragment>;
              }
              if (msg.type === 'ai_card') {
                const { data } = msg;
                return (
                  <div key={msg.id} className="message ai slide-in">
                    <div className="ai-card">
                      <div className="ai-card-section">
                        <p style={{fontSize: '14px', lineHeight: 1.6}}>{data.initial_response}</p>
                      </div>
                      <div style={{display: 'flex', alignItems: 'center', gap: '8px', margin: '8px 0 12px'}}>
                        <span className={`severity-badge ${data.severity}`}>
                          {data.severity === 'low' ? '🟢' : data.severity === 'medium' ? '🟡' : '🔴'} {data.severity.toUpperCase()} SEVERITY
                        </span>
                      </div>
                      <div className="ai-card-section">
                        <h4>Assessment</h4>
                        <p>{data.assessment}</p>
                      </div>
                      <div className="ai-card-section">
                        <h4>Advice</h4>
                        <p>{data.advice}</p>
                      </div>
                      <div className="ai-card-section">
                        <h4>Precautions</h4>
                        <ul className="precautions-list">
                          {data.precautions.map((p, idx) => <li key={idx}>{p}</li>)}
                        </ul>
                      </div>
                      <div className="ai-card-section">
                        <h4>When to Seek Medical Help</h4>
                        <p>{data.when_to_seek_help}</p>
                      </div>
                      <div className="disclaimer">{data.disclaimer}</div>
                    </div>
                    <span className="message-time">{msg.time}</span>
                  </div>
                );
              }
              return null;
            })}
            
            {isTyping && (
              <div className="message ai">
                <div className="typing-indicator">
                  <div className="typing-dot"></div><div className="typing-dot"></div><div className="typing-dot"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="input-area">
            <div className="quick-symptoms">
              <div className="quick-label">Quick symptom shortcuts:</div>
              <div className="symptom-chips">
                <span className="symptom-chip" onClick={() => fillInput('I have a headache and fever')}>🤕 Headache + Fever</span>
                <span className="symptom-chip" onClick={() => fillInput('I have chest pain and shortness of breath')}>💔 Chest Pain</span>
                <span className="symptom-chip" onClick={() => fillInput('I have stomach pain and nausea')}>🤢 Stomach Pain</span>
                <span className="symptom-chip" onClick={() => fillInput('I have a rash on my skin')}>🔴 Skin Rash</span>
                <span className="symptom-chip" onClick={() => fillInput('I have difficulty breathing')}>😮💨 Breathing Issues</span>
              </div>
            </div>
            <div className="input-bar">
              <textarea 
                className="msg-input" 
                ref={textareaRef}
                value={inputText}
                onChange={handleInput}
                onKeyDown={handleKeyDown}
                placeholder="Describe your symptoms..." 
                rows="1" 
              />
              <div className="input-btns">
                <button 
                  className={`icon-btn voice ${isRecording ? 'recording' : ''}`} 
                  onClick={toggleVoice} 
                  title="Voice input"
                >
                  {isRecording ? (
                    <div className="voice-wave">
                      <div className="voice-bar"></div><div className="voice-bar"></div><div className="voice-bar"></div><div className="voice-bar"></div><div className="voice-bar"></div>
                    </div>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
                  )}
                </button>
                <button className="icon-btn send" onClick={sendMessage} title="Send">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="right-panel">
          <div className="panel-tabs">
            <button className={`panel-tab ${activeTab === 'info' ? 'active' : ''}`} onClick={() => setActiveTab('info')}>Analysis</button>
            <button className={`panel-tab ${activeTab === 'map' ? 'active' : ''}`} onClick={() => setActiveTab('map')}>Hospitals</button>
          </div>

          <div className="panel-content" style={{display: activeTab === 'info' ? 'block' : 'none'}}>
            <div style={{marginBottom: '16px'}}>
              <div style={{fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)', marginBottom: '10px'}}>Current Status</div>
              <div style={{textAlign: 'center', padding: '20px', background: 'var(--surface2)', borderRadius: 'var(--radius-sm)'}}>
                {currentSeverity ? (
                  <>
                    <div style={{fontSize: '36px', marginBottom: '8px'}}>
                      {currentSeverity === 'low' ? '🟢' : currentSeverity === 'medium' ? '🟡' : '🔴'}
                    </div>
                    <div style={{fontSize: '16px', fontWeight: 700, color: getSeverityColor(currentSeverity)}}>
                      {getSeverityLabel(currentSeverity)}
                    </div>
                    {isEmergency && <div style={{fontSize: '11px', color: 'var(--danger)', marginTop: '4px', fontWeight: 600}}>⚠️ SEEK IMMEDIATE CARE</div>}
                  </>
                ) : (
                  <>
                    <div style={{fontSize: '32px', marginBottom: '8px'}}>🩺</div>
                    <div style={{fontSize: '13px', color: 'var(--text-muted)'}}>Awaiting consultation</div>
                  </>
                )}
              </div>
            </div>
            <div className="vitals-grid">
              <div className="vital-card">
                <div className="vital-label">Session</div>
                <div className="vital-value">{messageCount}</div>
                <div className="vital-unit">messages</div>
              </div>
              <div className="vital-card">
                <div className="vital-label">Severity</div>
                <div className="vital-value" style={{fontSize: '14px', color: getSeverityColor(currentSeverity), fontWeight: 600}}>
                  {getSeverityLabel(currentSeverity)}
                </div>
              </div>
            </div>
            <div style={{fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)', marginBottom: '8px'}}>Quick Actions</div>
            <div style={{display: 'grid', gap: '8px'}}>
              <button onClick={() => showPage('history')} style={{background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '10px', fontSize: '13px', cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text)'}}>
                📋 View consultation history
              </button>
              <button onClick={() => setActiveTab('map')} style={{background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '10px', fontSize: '13px', cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text)'}}>
                🏥 Find nearby hospitals
              </button>
              <button onClick={() => showToast('Emergency: Calling 108...')} style={{background: 'var(--danger-light)', border: '1px solid rgba(229,62,62,0.2)', borderRadius: 'var(--radius-sm)', padding: '10px', fontSize: '13px', cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--danger)', fontWeight: 600}}>
                🚨 Emergency — Call 108
              </button>
            </div>
          </div>

          <div className="panel-content" style={{display: activeTab === 'map' ? 'block' : 'none'}}>
            <div className="map-placeholder">
              <svg className="map-grid" viewBox="0 0 280 140" xmlns="http://www.w3.org/2000/svg">
                <defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--border)" strokeWidth="0.5"/></pattern></defs>
                <rect width="280" height="140" fill="url(#grid)"/>
                <circle cx="140" cy="70" r="8" fill="var(--danger)" opacity="0.8"/>
                <circle cx="140" cy="70" r="14" fill="none" stroke="var(--danger)" opacity="0.3" strokeWidth="1.5"/>
                <circle cx="140" cy="70" r="20" fill="none" stroke="var(--danger)" opacity="0.15" strokeWidth="1"/>
                <circle cx="80" cy="40" r="5" fill="var(--primary)" opacity="0.7"/>
                <circle cx="200" cy="55" r="5" fill="var(--primary)" opacity="0.7"/>
                <circle cx="170" cy="110" r="5" fill="var(--primary)" opacity="0.7"/>
                <circle cx="60" cy="100" r="5" fill="var(--primary)" opacity="0.7"/>
                <circle cx="240" cy="90" r="5" fill="var(--primary)" opacity="0.7"/>
              </svg>
              <div style={{position: 'relative', zIndex: 1, background: 'var(--surface)', padding: '4px 10px', borderRadius: '6px', border: '1px solid var(--border)'}}>📍 Your Location</div>
            </div>
            <div style={{fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)', marginBottom: '8px'}}>Nearby Hospitals</div>
            
            <div className="hospital-card">
              <div className="hospital-name">City General Hospital</div>
              <div className="hospital-meta"><span>🏥 Multi-specialty</span><span>📍 1.2 km</span></div>
              <div className="hospital-meta" style={{marginBottom: '6px'}}><span>⭐ 4.6</span><span style={{color: 'var(--secondary)'}}>● Open 24/7</span></div>
              <button className="hospital-btn" onClick={() => showToast('Opening directions...')}>Get Directions</button>
            </div>
            <div className="hospital-card">
              <div className="hospital-name">Apollo Clinic</div>
              <div className="hospital-meta"><span>🏥 General</span><span>📍 2.1 km</span></div>
              <div className="hospital-meta" style={{marginBottom: '6px'}}><span>⭐ 4.3</span><span style={{color: 'var(--secondary)'}}>● Open Now</span></div>
              <button className="hospital-btn" onClick={() => showToast('Opening directions...')}>Get Directions</button>
            </div>
            <div className="hospital-card">
              <div className="hospital-name">District Health Centre</div>
              <div className="hospital-meta"><span>🏥 Government</span><span>📍 3.4 km</span></div>
              <div className="hospital-meta" style={{marginBottom: '6px'}}><span>⭐ 4.1</span><span style={{color: 'var(--warning)'}}>● Closes at 8 PM</span></div>
              <button className="hospital-btn" onClick={() => showToast('Opening directions...')}>Get Directions</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const HistoryPage = ({ showToast }) => {
  const [filter, setFilter] = useState('all');
  
  const filtered = filter === 'all' ? historyData : historyData.filter(h => h.severity === filter);

  return (
    <div className="page active" id="page-history">
      <div className="chat-bg-layer"></div>
      <div className="history-page">
        <h1>Consultation History</h1>
        <div className="history-filters">
          <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All</button>
          <button className={`filter-btn ${filter === 'low' ? 'active' : ''}`} onClick={() => setFilter('low')}>🟢 Low Risk</button>
          <button className={`filter-btn ${filter === 'medium' ? 'active' : ''}`} onClick={() => setFilter('medium')}>🟡 Medium Risk</button>
          <button className={`filter-btn ${filter === 'high' ? 'active' : ''}`} onClick={() => setFilter('high')}>🔴 High Risk</button>
        </div>
        
        <div className="history-cards">
          {filtered.length === 0 ? (
            <div className="empty-state"><div className="empty-icon">📋</div><p>No consultations found for this filter.</p></div>
          ) : (
            filtered.map(h => (
              <div key={h.id} className="history-card fade-in" onClick={() => showToast('Opening consultation details...')}>
                <div>
                  <div className="history-card-title">{h.title}</div>
                  <div className="history-card-summary">{h.summary}</div>
                  <div style={{fontSize: '13px', color: 'var(--text-secondary)', marginTop: '10px', lineHeight: 1.5}}>
                    <strong>AI Advice:</strong> {h.advice}
                  </div>
                  <div className="history-card-meta">{h.date} · {h.time}</div>
                </div>
                <div className="history-card-right">
                  <span className={`severity-badge ${h.severity}`}>
                    {h.severity === 'low' ? '🟢 Low Risk' : h.severity === 'medium' ? '🟡 Medium Risk' : '🔴 High Risk'}
                  </span>
                  <button onClick={(e) => { e.stopPropagation(); showToast('Downloading report...'); }} style={{background: 'none', border: '1px solid var(--border)', borderRadius: '6px', padding: '5px 10px', fontSize: '11px', cursor: 'pointer', color: 'var(--text-secondary)'}}>📥 Export</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

const AboutPage = () => (
  <div className="page active" id="page-about">
    <div className="chat-bg-layer"></div>
    <div className="about-page">
      <h1>About VITALIS AI</h1>
      <p className="lead">VITALIS AI is a multilingual, AI-powered healthcare assistant designed to bridge the healthcare gap for 900 million rural and underserved citizens across India and beyond.</p>
      <p style={{color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '15px'}}>We believe that access to quality healthcare guidance should not be limited by geography, language, or economic status. By combining state-of-the-art AI triage with multilingual support and real-time hospital finding, VITALIS AI empowers individuals to make informed health decisions from anywhere.</p>
      <div className="about-grid">
        <div className="about-card">
          <h3>🎯 Our Mission</h3>
          <p>Democratize access to preliminary healthcare guidance through technology — making expert-level triage available to every person regardless of location or language.</p>
        </div>
        <div className="about-card">
          <h3>🔬 How AI Works</h3>
          <p>We use Claude AI with structured medical triage prompts to analyze symptoms, assess severity levels, and generate evidence-based recommendations and precautions.</p>
        </div>
        <div className="about-card">
          <h3>🌍 Multilingual Support</h3>
          <p>Supporting 12 Indian regional languages including Hindi, Bengali, Tamil, Telugu, Kannada, and more — with voice input for those who prefer speaking.</p>
        </div>
        <div className="about-card">
          <h3>🔐 Privacy & Security</h3>
          <p>JWT-based authentication, encrypted data storage on MongoDB Atlas, and strict data handling policies ensure your health data remains private and secure.</p>
        </div>
      </div>
      <div className="tech-stack">
        <h3>Technology Stack</h3>
        <div className="tech-tags">
          {["React + Vite", "Tailwind CSS", "Node.js + Express", "MongoDB Atlas", "Claude AI API", "Google Maps API", "Web Speech API", "JWT Auth", "Bhashini API", "Vercel", "Render", "REST APIs"].map(tech => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const ContactPage = ({ showToast }) => (
  <div className="page active" id="page-contact">
    <div className="chat-bg-layer"></div>
    <div className="contact-page">
      <h1>Contact Us</h1>
      <p>Have questions, feedback, or need support? We're here to help make VITALIS AI better for everyone.</p>
      <div>
        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input type="text" className="form-input" placeholder="Your full name" />
        </div>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input type="email" className="form-input" placeholder="your@email.com" />
        </div>
        <div className="form-group">
          <label className="form-label">Subject</label>
          <select className="form-input">
            <option>General Inquiry</option>
            <option>Technical Support</option>
            <option>Partnership</option>
            <option>Report an Issue</option>
            <option>Feature Request</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Message</label>
          <textarea className="form-input" placeholder="Tell us how we can help..."></textarea>
        </div>
        <button className="submit-btn" onClick={() => showToast("Message sent! We'll respond within 24 hours.")}>Send Message →</button>
      </div>
      <div className="contact-grid">
        <div className="contact-card">
          <div className="contact-icon">📧</div>
          <h4>Email</h4>
          <p>support@vitalis.ai</p>
        </div>
        <div className="contact-card">
          <div className="contact-icon">📞</div>
          <h4>Helpline</h4>
          <p>1800-VITALIS (Free)</p>
        </div>
        <div className="contact-card">
          <div className="contact-icon">🚨</div>
          <h4>Emergency</h4>
          <p>Dial 108 or 112</p>
        </div>
      </div>
    </div>
  </div>
);

const AuthPage = ({ setUser, showToast, showPage }) => {
  const [view, setView] = useState('register');
  const [showPassword, setShowPassword] = useState(false);
  
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});

  const handleRegister = () => {
    let errs = {};
    if (!formData.name.trim()) errs.name = true;
    if (!formData.email.includes('@')) errs.email = true;
    if (formData.password.length < 8) errs.password = true;
    if (formData.password !== formData.confirm || formData.confirm.length === 0) errs.confirm = true;
    
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setUser({ name: formData.name, email: formData.email });
      showToast(`Welcome, ${formData.name}!`);
      showPage('account');
    }
  };

  const handleLogin = () => {
    if (!formData.email || !formData.password) {
      showToast('Please enter email and password');
      return;
    }
    setUser({ name: 'User', email: formData.email });
    showToast('Signed in successfully!');
    showPage('account');
  };

  return (
    <div className="page active" id="page-auth">
      <div className="chat-bg-layer"></div>
      
      {view === 'register' ? (
        <div className="auth-page">
          <div className="auth-card">
            <div className="auth-welcome">
              <h2>Join VITALIS</h2>
              <p>Register securely to save your medical history, get personalized AI triage, and manage your health journey in one place.</p>
            </div>
            <div className="auth-forms-container">
              <div className="auth-form">
                <h2>Create Account</h2>
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-name">Full Name</label>
                  <div className="input-with-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    <input type="text" className="form-input" placeholder="e.g. John Doe" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                  {errors.name && <div className="validation-message show">Please enter your full name.</div>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-email">Email Address</label>
                  <div className="input-with-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                    <input type="email" className="form-input" placeholder="you@example.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                  </div>
                  {errors.email && <div className="validation-message show">Please enter a valid email address.</div>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-password">Password</label>
                  <div className="input-with-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    <input type={showPassword ? "text" : "password"} className="form-input" placeholder="Create a strong password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
                    <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    </button>
                  </div>
                  {errors.password && <div className="validation-message show">Password must be at least 8 characters.</div>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-confirm">Confirm Password</label>
                  <div className="input-with-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    <input type={showPassword ? "text" : "password"} className="form-input" placeholder="Confirm your password" value={formData.confirm} onChange={e => setFormData({...formData, confirm: e.target.value})} />
                  </div>
                  {errors.confirm && <div className="validation-message show">Passwords do not match.</div>}
                </div>
                <button className="submit-btn" onClick={handleRegister}>Create Account →</button>
              </div>
              <div className="auth-divider">Or sign up with</div>
              <div className="social-login">
                <button className="social-btn" onClick={() => showToast('Connecting to Google...')}>
                  <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#EA4335" d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032 s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2 C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/></svg>
                  Google
                </button>
                <button className="social-btn" onClick={() => showToast('Connecting to Apple...')}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12c0-5.523-4.477-10-10-10z"/></svg>
                  Apple
                </button>
              </div>
              <div style={{textAlign: 'center', marginTop: '24px', fontSize: '14px', color: '#94a3b8'}}>
                Already have an account? <span style={{color: '#00D9FF', cursor: 'pointer', fontWeight: 600}} onClick={() => setView('login')}>Sign In</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="auth-page">
          <div className="auth-card">
            <div className="auth-welcome">
              <h2>Welcome Back</h2>
              <p>Sign in to access your consultation history, pick up where you left off, and manage your personal health records.</p>
            </div>
            <div className="auth-forms-container">
              <div className="auth-form">
                <h2>Sign In</h2>
                <div className="form-group">
                  <label className="form-label" htmlFor="login-email">Email Address</label>
                  <div className="input-with-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                    <input type="email" className="form-input" placeholder="you@example.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                  </div>
                </div>
                <div className="form-group">
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <label className="form-label">Password</label>
                    <span style={{fontSize: '12px', color: '#00D9FF', cursor: 'pointer', marginBottom: '6px'}} onClick={() => showToast('Reset password link sent.')}>Forgot password?</span>
                  </div>
                  <div className="input-with-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    <input type={showPassword ? "text" : "password"} className="form-input" placeholder="Enter your password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
                    <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    </button>
                  </div>
                </div>
                <button className="submit-btn" onClick={handleLogin}>Sign In →</button>
              </div>
              <div className="auth-divider">Or continue with</div>
              <div className="social-login">
                <button className="social-btn" onClick={() => showToast('Connecting to Google...')}>
                  <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#EA4335" d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032 s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2 C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/></svg>
                  Google
                </button>
                <button className="social-btn" onClick={() => showToast('Connecting to Apple...')}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12c0-5.523-4.477-10-10-10z"/></svg>
                  Apple
                </button>
              </div>
              <div style={{textAlign: 'center', marginTop: '24px', fontSize: '14px', color: '#94a3b8'}}>
                Don't have an account? <span style={{color: '#00D9FF', cursor: 'pointer', fontWeight: 600}} onClick={() => setView('register')}>Sign Up</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const AccountPage = ({ user, setUser, showPage, showToast }) => {
  const avatar = user?.name ? user.name.substring(0, 2).toUpperCase() : 'US';
  
  const handleLogout = () => {
    setUser(null);
    showToast('Signed out successfully.');
    showPage('home');
  };

  return (
    <div className="page active" id="page-account">
      <div className="chat-bg-layer"></div>
      <div className="account-page">
        <h1>My Account</h1>
        <div className="account-grid">
          <div className="account-menu">
            <button className="account-menu-item active">👤 Profile Details</button>
            <button className="account-menu-item" onClick={() => showPage('history')}>📋 Medical History</button>
            <button className="account-menu-item">⚙️ Settings</button>
            <button className="account-menu-item" style={{color: 'var(--danger)', marginTop: '24px'}} onClick={handleLogout}>🚪 Sign Out</button>
          </div>
          <div className="account-content">
            <h3>Profile Details</h3>
            <div style={{display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '32px'}}>
              <div className="profile-avatar">{avatar}</div>
              <div>
                <div style={{fontSize: '20px', fontWeight: 600, color: 'var(--text)'}}>{user?.name || 'User'}</div>
                <div style={{fontSize: '14px', color: 'var(--text-secondary)'}}>{user?.email || 'user@example.com'}</div>
              </div>
            </div>
            
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px'}}>
              <div className="form-group">
                <label className="form-label">Age</label>
                <input type="number" className="form-input" defaultValue="30" />
              </div>
              <div className="form-group">
                <label className="form-label">Gender</label>
                <select className="form-input" defaultValue="Male">
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Blood Group</label>
                <select className="form-input" defaultValue="O+">
                  <option>O+</option>
                  <option>O-</option>
                  <option>A+</option>
                  <option>A-</option>
                  <option>B+</option>
                  <option>B-</option>
                  <option>AB+</option>
                  <option>AB-</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Emergency Contact</label>
                <input type="tel" className="form-input" placeholder="+91 xxxxx xxxxx" />
              </div>
            </div>
            <button className="submit-btn" style={{marginTop: '16px', width: 'auto'}} onClick={() => showToast('Profile updated successfully!')}>Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
};


// --- MAIN APP ---
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [user, setUser] = useState(null);

  const showToast = (msg) => {
    setToastMsg(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 3000);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage showPage={setCurrentPage} />;
      case 'chat': return <ChatPage showPage={setCurrentPage} showToast={showToast} />;
      case 'history': return <HistoryPage showToast={showToast} />;
      case 'about': return <AboutPage />;
      case 'contact': return <ContactPage showToast={showToast} />;
      case 'auth': return <AuthPage setUser={setUser} showPage={setCurrentPage} showToast={showToast} />;
      case 'account': return <AccountPage user={user} setUser={setUser} showPage={setCurrentPage} showToast={showToast} />;
      default: return <HomePage showPage={setCurrentPage} />;
    }
  };

  return (
    <>
      <Navbar currentPage={currentPage} showPage={setCurrentPage} user={user} />
      {renderPage()}
      
      {/* Toast Notification */}
      <div className={`toast ${toastVisible ? 'show' : ''}`}>
        {toastMsg}
      </div>
    </>
  );
}