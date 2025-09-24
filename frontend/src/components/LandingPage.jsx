import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ChevronRight, Shield, Heart, Zap, Star } from "lucide-react";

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
    <div className="landing-container">
      {/* Header */}
      <header className="header">
        <div className="header-logo">
          <div className="logo-circle">R</div>
          <span>Recommend</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="content-grid">
          {/* Left Content */}
          <div className="left-content">
            <h1 className="main-title">
              Real food recommendations.
              <br />
              <span className="gradient-text">From real people.</span>
            </h1>
            
            <p className="main-subtitle">
              Discover restaurants, dishes, and hidden food gems you'll actually love — 
              shared by friends who know good taste, not served by algorithms.
            </p>

            {/* Email Form */}
            <div className="email-section">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="email-form">
                  <div className="form-row">
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="email-input"
                      required
                    />
                    <Button 
                      type="submit" 
                      className="join-button"
                      disabled={isLoading}
                    >
                      {isLoading ? "Joining..." : "Join the waitlist"}
                    </Button>
                  </div>
                </form>
              ) : (
                <div className="success-message">
                  <div className="success-content">
                    <span className="success-emoji">🍽️</span>
                    <p>Thanks — you're on the list!</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Content - Food Recommendations */}
          <div className="right-content">
            <div className="recommendations-container">
              <div className="rec-header">
                <div className="rec-logo">
                  <div className="rec-logo-circle">R</div>
                  <span>Recommend</span>
                </div>
                <div className="location-badge">📍 Bengaluru</div>
              </div>

              {/* Food Recommendation Cards */}
              <div className="food-cards">
                <div className="food-card featured">
                  <div className="card-header">
                    <span className="card-emoji">🍕</span>
                    <span className="card-category">Italian</span>
                  </div>
                  <h3 className="card-title">
                    Toit Brewpub — Wood fired pizza + craft beer combo
                  </h3>
                  <p className="card-description">
                    "Perfect thin crust, amazing IPAs. Go for the Margherita and Toit Weiss."
                  </p>
                  <div className="card-footer">
                    <span className="card-author">Recommended by Priya</span>
                    <div className="card-tags">
                      <span className="tag">Indiranagar</span>
                      <span className="tag">₹₹</span>
                    </div>
                  </div>
                </div>

                <div className="food-card">
                  <div className="card-header">
                    <span className="card-emoji">🥘</span>
                    <span className="card-category">South Indian</span>
                  </div>
                  <h3 className="card-title">
                    CTR — Legendary benne dosa that melts in your mouth
                  </h3>
                  <p className="card-description">
                    "Get there early, ask for extra butter. Worth the queue every single time."
                  </p>
                  <div className="card-footer">
                    <span className="card-author">Recommended by Arjun</span>
                    <div className="card-tags">
                      <span className="tag">Malleshwaram</span>
                      <span className="tag">₹</span>
                    </div>
                  </div>
                </div>

                <div className="food-card">
                  <div className="card-header">
                    <span className="card-emoji">☕</span>
                    <span className="card-category">Coffee</span>
                  </div>
                  <h3 className="card-title">
                    Third Wave Coffee — Single origin pour-over perfection
                  </h3>
                  <p className="card-description">
                    "Try the Coorg blend. Great for work, even better for conversation."
                  </p>
                  <div className="card-footer">
                    <span className="card-author">Recommended by Neha</span>
                    <div class="card-tags">
                      <span className="tag">Koramangala</span>
                      <span className="tag">₹₹</span>
                    </div>
                  </div>
                </div>

                {/* Partial card to show more content */}
                <div className="food-card partial">
                  <div className="card-header">
                    <span className="card-emoji">🍜</span>
                    <span className="card-category">Ramen</span>
                  </div>
                  <h3 className="card-title">
                    Yauatcha — Authentic tonkotsu that rivals Tokyo...
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="bottom-section">
          <h2 className="bottom-title">No Ads. No Algorithms. No Food Noise.</h2>
          
          <div className="features-row">
            <div className="feature-item">
              <Shield className="feature-icon" size={20} />
              <div className="feature-content">
                <h4>Trust over sponsored posts</h4>
                <p>Every food rec comes from real people. No paid promotions, no hidden restaurant partnerships.</p>
              </div>
            </div>
            
            <div className="feature-item">
              <Heart className="feature-icon" size={20} />
              <div className="feature-content">
                <h4>Curated for your palate</h4>
                <p>Follow foodies whose taste you trust. Build your own public food guide that actually matters.</p>
              </div>
            </div>
            
            <div className="feature-item">
              <Zap className="feature-icon" size={20} />
              <div className="feature-content">
                <h4>Less scroll, more taste</h4>
                <p>Short, honest food reviews you can act on immediately. No endless feeds of food porn.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p className="footer-left">Built with taste & curation.</p>
          <div className="footer-right">
            <a href="#" className="footer-link">Twitter</a>
            <a href="#" className="footer-link">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;