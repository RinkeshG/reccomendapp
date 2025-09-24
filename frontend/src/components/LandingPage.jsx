import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ChevronRight, Shield, Heart, Zap, Star, Users, ArrowDown } from "lucide-react";

const LandingPage = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    
    setIsLoading(true);
    
    // Mock API call
    setTimeout(() => {
      setIsSubmitted(true);
      setIsLoading(false);
    }, 1000);
  };

  const features = [
    {
      icon: Shield,
      title: "Trust Over Tricks",
      description: "Every recommendation comes from real people. Zero sponsored content, hidden ads, or algorithmic manipulation.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Heart,
      title: "Curated For Taste",
      description: "Follow people who share your vibe. Build your own taste profile that actually reflects who you are.",
      color: "from-pink-500 to-rose-600"
    },
    {
      icon: Zap,
      title: "Less Scroll, More Life",
      description: "Short, actionable recommendations you can act on immediately. No endless scrolling through noise.",
      color: "from-orange-500 to-amber-600"
    }
  ];

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo-text">
              RECOMMEND
            </div>
            <div className="header-cta">
              <span className="coming-soon-badge">Coming Soon</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="announcement-badge">
                <Star className="star-icon" size={12} />
                <span>The future of food discovery</span>
              </div>
              
              <h1 className="hero-title">
                Real recommendations.
                <span className="gradient-text"> From real people.</span>
              </h1>
              
              <p className="hero-subtitle">
                Discover food, experiences, and hidden gems you'll actually love — 
                curated by humans who share your taste, not served by algorithms 
                designed to keep you scrolling.
              </p>

              <div className="email-capture">
                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="email-form">
                    <div className="input-group">
                      <Input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="email-input-modern"
                        required
                      />
                      <Button 
                        type="submit" 
                        className="cta-button"
                        disabled={isLoading}
                      >
                        {isLoading ? "Joining..." : "Join Waitlist"}
                        {!isLoading && <ChevronRight size={16} />}
                      </Button>
                    </div>
                    <p className="form-help">
                      Be first to discover taste worth trusting ✨
                    </p>
                  </form>
                ) : (
                  <div className="success-state">
                    <div className="success-icon">🎉</div>
                    <h3>Welcome to the waitlist!</h3>
                    <p>We'll send you early access when we launch in Bengaluru.</p>
                  </div>
                )}
              </div>
            </div>
            
            <div className="hero-visual">
              <div className="phone-mockup">
                <div className="phone-screen">
                  <div className="app-preview">
                    <div className="app-header">
                      <div className="app-title">Recommend</div>
                      <Users size={16} className="app-icon" />
                    </div>
                    <div className="recommendation-card active">
                      <div className="rec-category">🍕 Food</div>
                      <div className="rec-title">Gokarna — Kudle sunrise + Shack #3 breakfast</div>
                      <div className="rec-by">Recommended by Neha</div>
                    </div>
                    <div className="recommendation-card">
                      <div className="rec-category">🎬 Movies</div>
                      <div className="rec-title">"Past Lives — tender, slow, unforgettable"</div>
                      <div className="rec-by">Recommended by Raj</div>
                    </div>
                    <div className="recommendation-card">
                      <div className="rec-category">☕ Cafes</div>
                      <div className="rec-title">Third Wave Coffee — perfect for deep work</div>
                      <div className="rec-by">Recommended by Priya</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props Section */}
      <section className="value-props">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">No Ads. No Algorithms. No Noise.</h2>
            <p className="section-subtitle">
              Everything that's wrong with current discovery platforms, fixed.
            </p>
          </div>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className={`feature-card ${index === activeFeature ? 'active' : ''}`}
                onMouseEnter={() => setActiveFeature(index)}
              >
                <div className={`feature-icon bg-gradient-to-r ${feature.color}`}>
                  <feature.icon size={24} />
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="social-proof">
        <div className="container">
          <div className="proof-content">
            <div className="proof-stat">
              <div className="stat-number">2,400+</div>
              <div className="stat-label">People waiting</div>
            </div>
            <div className="proof-divider">·</div>
            <div className="proof-stat">
              <div className="stat-number">Bengaluru</div>
              <div className="stat-label">Launching first</div>
            </div>
            <div className="proof-divider">·</div>
            <div className="proof-stat">
              <div className="stat-number">2025</div>
              <div className="stat-label">Early access</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-left">
              <div className="footer-logo">RECOMMEND</div>
              <p className="footer-tagline">Built from taste, not algorithms.</p>
            </div>
            <div className="footer-right">
              <div className="footer-links">
                <a href="#" className="footer-link">Twitter</a>
                <a href="#" className="footer-link">Instagram</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>Made with care & curation in Bengaluru</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;