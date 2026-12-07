import { useEffect } from "react";
import { Auth } from "./Auth";
import { Notes } from "./Notes";
import { useAuthStore } from "./useAuthStore";

export default function App() {
  const user = useAuthStore((state) => state.user);
  const isLoading = useAuthStore((state) => state.isLoading);
  const authError = useAuthStore((state) => state.authError);
  const initialize = useAuthStore((state) => state.initialize);
  const signOut = useAuthStore((state) => state.signOut);

  useEffect(() => initialize(), [initialize]);

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="hf fy" style={{ gap: "0px" }}>
      <header className="h5 bg50 fxc jsb p2">
        <strong>Notes</strong>
        {user && (
          <div className="fxc">
            <span>{user.email}</span>
            <button className="bg50" type="button" onClick={handleSignOut}>
              Sign out
            </button>
          </div>
        )}
      </header>
      <main className="f1 bg71 p2" style={{ overflowY: "auto" }}>
        {authError && user && <p role="alert">{authError}</p>}
        {isLoading ? <p className="p2">Loading...</p> : user ? <Notes /> : <Auth />}
      </main>
    </div>
  );
}
