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

      {/* Main Content */}
      <div className="main-container">
        <div className="content-grid">
          {/* Left Content */}
          <div className="left-content">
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

          {/* Right Content - Food Recommendations */}
          <div className="right-content">
            <div className="recommendations-panel">
              <div className="panel-header">
                <h3>Bengaluru Food Recommendations</h3>
                <span className="live-indicator">Live</span>
              </div>
              
              <div className="food-recommendations">
                <div className="food-rec featured">
                  <div className="rec-category">🍕 Italian</div>
                  <h4 className="rec-title">Toit Brewpub — Wood fired pizza + craft beer combo</h4>
                  <p className="rec-quote">"Perfect thin crust, amazing IPAs. Go for the Margherita and Toit Weiss."</p>
                  <div className="rec-meta">
                    <span className="rec-author">by Priya</span>
                    <div className="rec-tags">
                      <span className="tag">Indiranagar</span>
                      <span className="tag">₹₹</span>
                    </div>
                  </div>
                </div>

                <div className="food-rec">
                  <div className="rec-category">🥘 South Indian</div>
                  <h4 className="rec-title">CTR — Legendary benne dosa that melts in your mouth</h4>
                  <p className="rec-quote">"Get there early, ask for extra butter. Worth the queue every time."</p>
                  <div className="rec-meta">
                    <span className="rec-author">by Arjun</span>
                    <div className="rec-tags">
                      <span className="tag">Malleshwaram</span>
                      <span className="tag">₹</span>
                    </div>
                  </div>
                </div>

                <div className="food-rec">
                  <div className="rec-category">☕ Coffee</div>
                  <h4 className="rec-title">Third Wave Coffee — Single origin pour-over perfection</h4>
                  <p className="rec-quote">"Try the Coorg blend. Great for work, even better for conversation."</p>
                  <div className="rec-meta">
                    <span className="rec-author">by Neha</span>
                    <div className="rec-tags">
                      <span className="tag">Koramangala</span>
                      <span className="tag">₹₹</span>
                    </div>
                  </div>
                </div>

                <div className="food-rec partial">
                  <div className="rec-category">🍜 Ramen</div>
                  <h4 className="rec-title">Yauatcha — Authentic tonkotsu that rivals Tokyo...</h4>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Features */}
        <div className="features-section">
          <h2 className="features-title">No Ads. No Algorithms. No Food Noise.</h2>
          
          <div className="features-grid">
            <div className="feature-card">
              <Shield className="feature-icon" size={24} />
              <h4>Trust over sponsored posts</h4>
              <p>Every food rec comes from real people. No paid restaurant partnerships, no hidden agendas.</p>
            </div>
            
            <div className="feature-card">
              <Heart className="feature-icon" size={24} />
              <h4>Curated for your palate</h4>
              <p>Follow foodies whose taste you trust. Build your own public food guide that actually matters.</p>
            </div>
            
            <div className="feature-card">
              <Zap className="feature-icon" size={24} />
              <h4>Less scroll, more taste</h4>
              <p>Short, honest food reviews you can act on immediately. No endless feeds of food porn.</p>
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