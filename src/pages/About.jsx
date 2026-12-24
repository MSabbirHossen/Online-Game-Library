import { useState } from "react";
import { FaEnvelope, FaWhatsapp } from "react-icons/fa";
import { useToast } from "../context/toast";
import { email, socialLinks, whatsappUrl } from "../data/contact";
import { usePageMeta } from "../hooks/usePageMeta";

const TOPICS = ["Suggest a game", "Report a problem", "Talk about a project"];

export default function About() {
  usePageMeta();
  const toast = useToast();
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const text = `${topic}: ${message.trim()}`;

  const send = (event) => {
    event.preventDefault();
    if (event.nativeEvent.submitter?.value === "whatsapp") {
      window.open(`${whatsappUrl}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(`GameHub: ${topic}`)}&body=${encodeURIComponent(message.trim())}`;
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      toast("Email address copied");
    } catch {
      toast(`Couldn't copy. The address is ${email}`);
    }
  };

  return (
    <div className="wrap pt-10">
      <div className="grid gap-8 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-12">
        <img
          src="/developer-portrait.webp"
          alt="MS Hossen"
          width="640"
          height="640"
          className="aspect-square w-full max-w-64 rounded-lg object-cover md:max-w-none"
        />
        <div>
          <h1 className="display text-4xl sm:text-5xl">Made by MS Hossen</h1>
          <div className="prose-block mt-5 max-w-prose text-lg">
            <p>
              I'm a web developer, and I share what I learn as Part-Time Coder. GameHub is a place
              to look a mobile game over before giving it space on your phone.
            </p>
            <p>
              The descriptions are written for this site. Ratings and sizes come from the App Store,
              and the covers are the publishers' own artwork. No publisher pays to be listed.
            </p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-6">
            <li>
              <a
                className="link inline-flex min-h-11 items-center"
                href="https://msabbirhossen.github.io/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Portfolio
              </a>
            </li>
            {socialLinks.map(({ name, url }) => (
              <li key={name}>
                <a
                  className="link inline-flex min-h-11 items-center"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="mt-16 max-w-2xl" aria-labelledby="contact">
        <h2 id="contact" className="heading text-3xl">
          Get in touch
        </h2>
        <p className="mt-2 text-muted">
          Write your message here, then send it from your own email or WhatsApp.
        </p>
        <form onSubmit={send} className="mt-6 space-y-5">
          <div>
            <label htmlFor="topic" className="font-semibold">
              What is it about?
            </label>
            <select
              id="topic"
              className="field mt-1"
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
            >
              {TOPICS.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="message" className="font-semibold">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              required
              maxLength={1000}
              className="field mt-1"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="submit" value="email" className="btn btn-primary">
              <FaEnvelope aria-hidden="true" /> Open in email
            </button>
            <button type="submit" value="whatsapp" className="btn btn-outline">
              <FaWhatsapp aria-hidden="true" /> Open in WhatsApp
            </button>
          </div>
        </form>
        <p className="mt-6">
          Or write to{" "}
          <a className="link break-all" href={`mailto:${email}`}>
            {email}
          </a>{" "}
          <button type="button" className="link min-h-11 px-1" onClick={copyEmail}>
            Copy address
          </button>
        </p>
      </section>
    </div>
  );
}
