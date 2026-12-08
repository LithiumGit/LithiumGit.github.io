export {}

declare global {
  namespace NodeJS {
    interface ProcessEnv {      
    }
  }

  interface Window {
    Paddle?: {
      Environment: { set: (environment: "sandbox" | "production") => void };
      Initialize: (options: { token: string }) => void;
      Checkout: {
        open: (options: {
          transactionId: string;
          customer?: { email: string };
          settings?: { successUrl: string };
        }) => void;
      };
    };
    lithiumGitPaddleInitializedToken?: string;
  }
}
