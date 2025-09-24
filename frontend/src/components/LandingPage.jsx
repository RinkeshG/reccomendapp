import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ChevronRight, Shield, Heart, Zap, Users } from "lucide-react";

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
              Real recommendations.
              <br />
              <span className="gradient-text">From real people.</span>
            </h1>
            
            <p className="main-subtitle">
              Discover food, movies, and travel you'll actually love — 
              shared by humans, not served by algorithms.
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
                    <span className="success-emoji">🎉</span>
                    <p>Thanks — you're on the list!</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Content - Phone Mockup */}
          <div className="right-content">
            <div className="phone-container">
              <div className="phone-frame">
                <div className="phone-notch"></div>
                <div className="phone-screen">
                  {/* App Interface */}
                  <div className="app-interface">
                    <div className="app-header">
                      <div className="app-logo">
                        <div className="app-logo-circle">R</div>
                        <span>Recommend</span>
                      </div>
                      <Users size={20} className="profile-icon" />
                    </div>

                    {/* Travel Card */}
                    <div className="rec-card travel-card">
                      <div className="card-header">
                        <span className="card-category">✈️ Travel</span>
                      </div>
                      <h3 className="card-title">
                        Gokarna — Kudle sunrise + Shack #3 breakfast
                      </h3>
                      <p className="card-author">Recommended by Neha</p>
                    </div>

                    {/* Movies Card */}
                    <div className="rec-card movies-card">
                      <div className="card-header">
                        <span className="card-category">📱 Movies</span>
                      </div>
                      <h3 className="card-title">
                        "Past Lives — tender, slow, unforgettable"
                      </h3>
                      <p className="card-author">Recommended by Raj</p>
                    </div>

                    {/* Partial Card */}
                    <div className="rec-card partial-card">
                      <div className="card-header">
                        <span className="card-category">☕ Cafes</span>
                      </div>
                      <h3 className="card-title">
                        Blue Tokai Coffee — perfect for...
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="bottom-section">
          <h2 className="bottom-title">No Ads. No Algorithms. No Noise.</h2>
          
          <div className="features-row">
            <div className="feature-item">
              <Shield className="feature-icon" size={20} />
              <div className="feature-content">
                <h4>Trust over tricks</h4>
                <p>Every rec is from a real person. No sponsored stuff, no hidden agendas.</p>
              </div>
            </div>
            
            <div className="feature-item">
              <Heart className="feature-icon" size={20} />
              <div className="feature-content">
                <h4>Designed for taste</h4>
                <p>Follow people you vibe with. Build your own public page in a tap.</p>
              </div>
            </div>
            
            <div className="feature-item">
              <Zap className="feature-icon" size={20} />
              <div className="feature-content">
                <h4>Less scroll, more life</h4>
                <p>Short, punchy cards you can act on immediately.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p className="footer-left">Built with care & curation.</p>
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