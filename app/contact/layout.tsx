import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact One Nine Homes",
  description:
    "Talk with Ray Corado about buying, refinancing or investing. Call +1 (972) 608-3563 or send a message for a free consultation.",
  path: "/contact",
  absoluteTitle: true,
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
