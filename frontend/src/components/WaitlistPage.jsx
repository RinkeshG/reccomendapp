import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ChevronRight } from "lucide-react";

const WaitlistPage = () => {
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
    <div className="waitlist-page">
      {/* Logo */}
      <div className="logo">
        RECOMMEND
      </div>

      {/* Main Content */}
      <div className="hero-content">
        <h1 className="hero-headline">
          Recommendations That Actually Matter
        </h1>
        
        <p className="hero-subline">
          Curated by real people, from friends you trust, organized beautifully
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
                  aria-label="Email address"
                  aria-invalid={false}
                  aria-describedby="email-help"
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
              <p id="email-help" className="form-microcopy">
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

      {/* Corner Cues */}
      <div className="corner-left">
        Bengaluru · Coming soon
      </div>
      
      <div className="corner-right">
        <div className="rotated-text">
          COMING • SOON • RECOMMEND
        </div>
      </div>
    </div>
  );
};

export default WaitlistPage;