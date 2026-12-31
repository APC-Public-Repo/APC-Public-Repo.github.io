import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import type { PageType } from "../types/navigation";

interface WhatsNewSectionProps {
  onNavigate: (page: PageType) => void;
}

interface Post {
  id: number;
  title: string;
  date: string;
  description: string;
  image: string;
  link: string;
}

type FeedState =
  | { status: "loading" }
  | { status: "ready"; posts: Post[] }
  | { status: "error" };

const FEED_URL =
  "https://api.rss2json.com/v1/api.json?rss_url=https://apcresearch.substack.com/feed";

const BLOG_URL = "https://apcresearch.substack.com";

// Feed titles arrive HTML-escaped, so "&amp;" has to become "&" before render.
const decodeEntities = (text: string) =>
  new DOMParser().parseFromString(text, "text/html").documentElement
    .textContent ?? text;

function toPost(item: any, index: number): Post {
  const html = item.content || item.description || "";
  const imageMatch = html.match(/<img[^>]+src=["']([^"']+)["']/i);

  // Only http(s) links go into the href, so a malformed feed cannot inject
  // javascript: URLs into the page.
  const link =
    typeof item.link === "string" && /^https?:\/\//i.test(item.link)
      ? item.link
      : BLOG_URL;

  const published = new Date(item.pubDate);

  return {
    id: index,
    title: decodeEntities(item.title ?? ""),
    date: Number.isNaN(published.getTime())
      ? ""
      : published.toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
    description:
      decodeEntities(html.replace(/<[^>]+>/g, ""))
        .replace(/\s+/g, " ")
        .substring(0, 170) + "...",
    image: imageMatch?.[1] || item.thumbnail || "",
    link,
  };
}

export function WhatsNewSection({
  onNavigate,
}: WhatsNewSectionProps) {
  const [feed, setFeed] = useState<FeedState>({ status: "loading" });

  useEffect(() => {
    let active = true;

    async function loadPosts() {
      try {
        const response = await fetch(FEED_URL);

        if (!response.ok) {
          throw new Error(`feed responded ${response.status}`);
        }

        const data = await response.json();
        const items = Array.isArray(data.items) ? data.items : [];

        if (items.length === 0) {
          throw new Error("feed returned no items");
        }

        if (active) {
          setFeed({
            status: "ready",
            posts: items.slice(0, 3).map(toPost),
          });
        }
      } catch (error) {
        console.error("Substack feed unavailable:", error);
        if (active) setFeed({ status: "error" });
      }
    }

    loadPosts();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section>
      <div className="page-container pt-16">

        <h2 className="mb-6">What's New</h2>

        {feed.status === "loading" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[0, 1, 2].map((slot) => (
              <div
                key={slot}
                className="bg-white border rounded-lg overflow-hidden"
              >
                <div className="h-48 bg-gray-100 animate-pulse" />
                <div className="p-6 space-y-3">
                  <div className="h-6 bg-gray-100 rounded animate-pulse" />
                  <div className="h-4 w-1/3 bg-gray-100 rounded animate-pulse" />
                  <div className="h-16 bg-gray-100 rounded animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        )}

        {feed.status === "error" && (
          <div className="mb-8 max-w-prose">
            <p className="text-primary font-semibold mb-2">
              The post feed is not reachable right now.
            </p>

            <p className="text-gray-600 mb-5">
              Our writing lives on Substack and stays available there.
            </p>

            <a
              href={BLOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Read on Substack
              <ArrowRight size={16} />
            </a>
          </div>
        )}

        {feed.status === "ready" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

            {feed.posts.map((post) => (

              <a
                key={post.id}
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col bg-white border rounded-lg overflow-hidden transition-colors hover:border-secondary"
              >

                {post.image && (
                  <img
                    src={post.image}
                    alt=""
                    className="h-48 w-full object-cover"
                  />
                )}

                <div className="flex flex-1 flex-col p-6">

                  <h3 className="mb-2 group-hover:text-secondary">
                    {post.title}
                  </h3>

                  <p className="mb-4 text-sm text-gray-600">{post.date}</p>

                  <p className="text-gray-600 line-clamp-4">
                    {post.description}
                  </p>

                </div>

              </a>

            ))}

          </div>
        )}

        <button type="button" onClick={() => onNavigate("news")} className="btn">
          View all news
          <ArrowRight size={18} />
        </button>

      </div>
    </section>
  );
}
