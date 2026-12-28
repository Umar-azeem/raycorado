import { pageLang, pageMetadata } from "@/lib/i18n";
import ContactView from "./ContactView";

type Params = { params: Promise<{ lang: string }> };

export const generateMetadata = ({ params }: Params) =>
  pageMetadata(params, "contact", "/contact", true);

export default async function ContactPage({ params }: Params) {
  const { lang, t } = await pageLang(params);
  return <ContactView lang={lang} t={t.contact} common={t.common} />;
}
