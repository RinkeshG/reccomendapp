import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ChevronRight, Shield, Heart, Zap } from "lucide-react";

const LandingPage = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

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

  return (
    <div className="landing-page">
      {/* Logo */}
      <div className="logo">
        RECOMMEND
      </div>

      {/* Main Container */}
      <div className="main-container">
        {/* Centered Content */}
        <div className="centered-content">
          <h1 className="main-headline">
            Real food recommendations.
            <br />
            <span className="gradient-text">From real people.</span>
          </h1>
          
          <p className="main-subline">
            Discover restaurants, dishes, and hidden food gems you'll actually love — 
            curated by friends who share your taste, not served by algorithms.
          </p>

          {/* Email Form */}
          <div className="form-container">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="waitlist-form">
                <div className="input-group">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="email-input"
                    required
                  />
                  <Button 
                    type="submit" 
                    className="submit-button"
                    disabled={isLoading}
                  >
                    {isLoading ? "Joining..." : "Join Waitlist"}
                    {!isLoading && <ChevronRight className="chevron" size={16} />}
                  </Button>
                </div>
                <p className="form-microcopy">
                  First access to taste worth trusting ✨
                </p>
              </form>
            ) : (
              <div className="success-message">
                Thanks — you're on the list. 🍽️
              </div>
            )}
          </div>
        </div>

        {/* Horizontal Web Preview */}
        <div className="web-preview-container">
          <div className="browser-mockup">
            <div className="browser-header">
              <div className="browser-controls">
                <div className="control red"></div>
                <div className="control yellow"></div>
                <div className="control green"></div>
              </div>
              <div className="address-bar">recommend.app</div>
              <div className="browser-spacer"></div>
            </div>
            
            <div className="browser-content">
              <div className="app-header">
                <div className="app-logo">
                  <div className="app-logo-circle">R</div>
                  <span>Recommend</span>
                </div>
                <div className="location-badge">📍 Bengaluru</div>
              </div>

              <div className="food-grid">
                <div className="food-card featured">
                  <div className="card-header">
                    <span className="card-emoji">🍕</span>
                    <span className="card-category">Italian</span>
                  </div>
                  <h4 className="card-title">Toit Brewpub — Wood fired pizza + craft beer combo</h4>
                  <p className="card-quote">"Perfect thin crust, amazing IPAs. Go for the Margherita and Toit Weiss."</p>
                  <div className="card-footer">
                    <span className="card-author">by Priya</span>
                    <span className="card-location">Indiranagar</span>
                  </div>
                </div>

                <div className="food-card">
                  <div className="card-header">
                    <span className="card-emoji">🥘</span>
                    <span className="card-category">South Indian</span>
                  </div>
                  <h4 className="card-title">CTR — Legendary benne dosa that melts in your mouth</h4>
                  <p className="card-quote">"Get there early, ask for extra butter. Worth the queue every time."</p>
                  <div className="card-footer">
                    <span className="card-author">by Arjun</span>
                    <span className="card-location">Malleshwaram</span>
                  </div>
                </div>

                <div className="food-card">
                  <div className="card-header">
                    <span className="card-emoji">☕</span>
                    <span className="card-category">Coffee</span>
                  </div>
                  <h4 className="card-title">Third Wave Coffee — Single origin pour-over perfection</h4>
                  <p className="card-quote">"Try the Coorg blend. Great for work, even better for conversation."</p>
                  <div className="card-footer">
                    <span className="card-author">by Neha</span>
                    <span className="card-location">Koramangala</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Features */}
        <div className="features-section">
          <h2 className="features-title">No Ads. No Algorithms.</h2>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-container">
                <Shield className="feature-icon" size={24} />
              </div>
              <div className="feature-text">
                <h4>Trust over sponsored posts</h4>
                <p>Every food rec comes from real people. No paid restaurant partnerships, no hidden agendas.</p>
              </div>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon-container">
                <Heart className="feature-icon" size={24} />
              </div>
              <div className="feature-text">
                <h4>Curated for your palate</h4>
                <p>Follow foodies whose taste you trust. Build your own public food guide that actually matters.</p>
              </div>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon-container">
                <Zap className="feature-icon" size={24} />
              </div>
              <div className="feature-text">
                <h4>Less scroll, more taste</h4>
                <p>Short, honest food reviews you can act on immediately. No endless feeds of food porn.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Corner Cues */}
      <div className="corner-left">
        Bengaluru · Coming soon
      </div>
      
      <div className="corner-right">
        <div className="rotated-text">
          FOOD • TASTE • RECOMMEND
        </div>
      </div>
    </div>
  );
};

export default LandingPage;