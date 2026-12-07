import { useState } from "react";
import { useAuthStore } from "./useAuthStore";

export function Auth() {
  const signIn = useAuthStore((state) => state.signIn);
  const signUp = useAuthStore((state) => state.signUp);
  const authError = useAuthStore((state) => state.authError);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    if (isSignUp) {
      const result = await signUp(email, password);
      if (result.success && result.confirmationRequired) {
        setMessage("Check your email to confirm your account, then sign in.");
      }
    } else {
      await signIn(email, password);
    }

    setIsSubmitting(false);
  };

  return (
    <section className="h95 bg72 p2">
      <div style={{ maxWidth: "420px", margin: "2rem auto" }}>
        <h2>{isSignUp ? "Create your account" : "Sign in to Notes"}</h2>
        <form className="fy mt2" onSubmit={handleSubmit}>
          <label htmlFor="auth-email">Email</label>
          <input
            id="auth-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <label htmlFor="auth-password">Password</label>
          <input
            id="auth-password"
            type="password"
            autoComplete={isSignUp ? "new-password" : "current-password"}
            minLength={6}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <button className="bg51 mt1" type="submit" disabled={isSubmitting}>
            {isSubmitting
              ? "Please wait..."
              : isSignUp
                ? "Create account"
                : "Sign in"}
          </button>
        </form>
        {authError && <p role="alert">{authError}</p>}
        {message && <p role="status">{message}</p>}
        <p className="mt2">
          {isSignUp ? "Already registered?" : "Need an account?"}{" "}
          <button
            className="bg51"
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setMessage("");
            }}
          >
            {isSignUp ? "Sign in" : "Sign up"}
          </button>
        </p>
      </div>
    </section>
  );
}
