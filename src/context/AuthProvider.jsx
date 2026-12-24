import { useCallback, useEffect, useMemo, useState } from "react";
import { AuthContext } from "./auth";

// Firebase mutates its user object in place, so keep a plain copy React can compare.
const snapshot = (user) =>
  user && {
    uid: user.uid,
    name: user.displayName ?? "",
    email: user.email ?? "",
    photoURL: user.photoURL ?? "",
    emailVerified: user.emailVerified,
    createdAt: user.metadata.creationTime,
    hasPassword: user.providerData.some((provider) => provider.providerId === "password"),
  };

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    let unsubscribe;

    Promise.all([import("../lib/firebase"), import("firebase/auth")])
      .then(([{ auth }, { onAuthStateChanged }]) => {
        if (!active) return;
        unsubscribe = onAuthStateChanged(auth, (current) => {
          setUser(snapshot(current));
          setLoading(false);
        });
      })
      .catch((error) => {
        // The library still works without accounts, so carry on logged out.
        console.error("Accounts are unavailable:", error);
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  const refreshUser = useCallback(async () => {
    const { auth } = await import("../lib/firebase");
    await auth.currentUser?.reload();
    setUser(snapshot(auth.currentUser));
  }, []);

  const logout = useCallback(async () => {
    const [{ auth }, { signOut }] = await Promise.all([
      import("../lib/firebase"),
      import("firebase/auth"),
    ]);
    await signOut(auth);
  }, []);

  const value = useMemo(
    () => ({ user, loading, refreshUser, logout }),
    [user, loading, refreshUser, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
