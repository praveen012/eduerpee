import { LegalPage } from "./LegalPage";
import { useI18n } from "@/i18n/I18nProvider";

export default function CookiePolicyPage() {
  const { t } = useI18n();
  return (
    <LegalPage title={t.legal.cookie} path="/cookie-policy">
      <p>This site uses four categories of cookies:</p>
      <ul className="list-disc pl-5 space-y-1.5">
        <li><strong>Necessary</strong> — required for the site to function; always on.</li>
        <li><strong>Analytics</strong> — usage statistics (e.g. GA4, Microsoft Clarity), loaded only after consent.</li>
        <li><strong>Marketing</strong> — ad measurement (e.g. Meta Pixel), loaded only after consent.</li>
        <li><strong>Preferences</strong> — remembers settings such as language and theme.</li>
      </ul>
      <p>
        Cookies are small text files stored in your browser. Necessary cookies keep the site working, for example by remembering
        that you have seen the cookie banner. Analytics and marketing cookies are loaded only after you accept them, and they
        help us understand which pages are useful and whether our campaigns reach the right people.
      </p>
      <p>
        You can block or delete cookies in your browser settings. Blocking necessary cookies may stop parts of the site from
        working. Third-party services such as Google Analytics, Microsoft Clarity and Meta have their own privacy policies.
      </p>
      <p>
        We do not sell personal information collected through cookies. Analytics data is used in aggregate to improve page
        speed, content and navigation. Preference cookies store choices such as language and light or dark theme so you do
        not need to select them on every visit.
      </p>
      <p>Questions about cookies can be sent to support@eduerpee.com.</p>
      <p>Consent can be changed at any time by clearing site data or via the cookie banner on first visit.</p>
    </LegalPage>
  );
}
