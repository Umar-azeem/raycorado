import { notFound } from "next/navigation";
import { notFoundMetadata } from "@/lib/i18n";

export const generateMetadata = ({ params }: { params: Promise<{ lang: string }> }) =>
  notFoundMetadata(params);

// Any address that isn't a page: show not-found.tsx in the right language.
export default function UnknownPage() {
  notFound();
}
