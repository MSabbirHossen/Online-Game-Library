import { useState } from "react";
import { authErrorMessage } from "../lib/auth-errors";

/** Runs an account action, tracking progress and turning failures into readable text. */
export function useAuthAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  const run = async (action) => {
    setBusy(true);
    setError(null);
    try {
      await action();
      return true;
    } catch (failure) {
      setError(authErrorMessage(failure));
      return false;
    } finally {
      setBusy(false);
    }
  };

  return { busy, error, setError, run };
}
