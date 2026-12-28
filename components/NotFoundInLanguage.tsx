"use client";

import { useParams } from "next/navigation";
import type { ReactNode } from "react";

export function NotFoundInLanguage({ messages }: { messages: Record<string, ReactNode> }) {
  const { lang } = useParams<{ lang: string }>();
  return messages[lang] ?? messages.en;
}
