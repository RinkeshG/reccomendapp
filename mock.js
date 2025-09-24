// Mock data for waitlist functionality

export const mockWaitlistData = {
  submissions: [],
  
  // Mock function to simulate email submission
  submitEmail: async (email) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        mockWaitlistData.submissions.push({
          email,
          timestamp: new Date().toISOString(),
          id: Math.random().toString(36).substr(2, 9)
        });
        resolve({
          success: true,
          message: "Email successfully added to waitlist"
        });
      }, 1000);
    });
  },
  
  // Mock function to get submission count
  getSubmissionCount: () => {
    return mockWaitlistData.submissions.length;
  },
  
  // Mock function to check if email exists
  emailExists: (email) => {
    return mockWaitlistData.submissions.some(sub => sub.email === email);
  }
};