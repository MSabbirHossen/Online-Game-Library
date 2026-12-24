import { FaGoogle } from "react-icons/fa";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../lib/firebase";

export default function GoogleButton({ disabled, run }) {
  return (
    <button
      type="button"
      className="btn btn-outline w-full"
      disabled={disabled}
      onClick={() => run(() => signInWithPopup(auth, new GoogleAuthProvider()))}
    >
      <FaGoogle aria-hidden="true" /> Continue with Google
    </button>
  );
}
