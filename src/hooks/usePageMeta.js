import { useEffect } from "react";
import { useLocation } from "react-router";
import pages from "../data/pages.json";

const setMeta = (name, content) => {
  let tag = document.head.querySelector(`meta[name="${name}"]`);
  if (!content) return tag?.remove();
  if (!tag) {
    tag = document.createElement("meta");
    tag.name = name;
    document.head.append(tag);
  }
  tag.content = content;
};

/** Sets the tab title and description. Uses pages.json unless given a page. */
export function usePageMeta(page) {
  const { pathname } = useLocation();
  const { title, description, noindex } = page ?? pages[pathname.replace(/(.)\/$/, "$1")] ?? pages["/"];

  useEffect(() => {
    document.title = title;
    setMeta("description", description);
    setMeta("robots", noindex ? "noindex" : "");
  }, [title, description, noindex]);
}
