import { DeveloperInfo } from "../components/developer/DeveloperInfo";
import { usePageMeta } from "../hooks/usePageMeta";

export default function About() {
  usePageMeta();
  return (
    <div className="wrap pt-10">
      <DeveloperInfo />
    </div>
  );
}
