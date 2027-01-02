import { DeveloperInfo } from "../components/developer/DeveloperInfo";
import { useAuth } from "../context/auth";
import { usePageMeta } from "../hooks/usePageMeta";

export default function About() {
  usePageMeta();
  const { user } = useAuth();
  return (
    <div className="wrap pt-10">
      <DeveloperInfo sender={user?.name} />
    </div>
  );
}
