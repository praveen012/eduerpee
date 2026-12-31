import { LegalPage } from "./LegalPage";
import { useI18n } from "@/i18n/I18nProvider";

export default function DisclaimerPage() {
  const { t } = useI18n();
  return (
    <LegalPage title={t.legal.disclaimer} path="/disclaimer">
      <p>
        Information on this website is provided for general informational purposes. While EduErpee
        Technology Private Limited works to keep content accurate and current, no warranty is made
        about completeness or reliability of any information, product description or case study
        result presented.
      </p>
      <p>
        Case studies, product descriptions and feature lists describe what our software can do in a typical set-up. Results
        depend on the size of your organisation, how your staff use the software and the scope agreed in writing. Nothing on
        this site is a guarantee of a particular outcome, ranking, saving or timeline.
      </p>
      <p>
        Content about government rules, such as pharmacy website requirements, is a general explanation and not legal advice.
        Please read the official notice or consult a qualified professional before acting on it.
      </p>
      <p>
        Software features, supported modules and delivery timelines may change as products are updated. The scope, price and
        schedule for your project are those stated in the written quotation or agreement, not those on a web page. Names of
        technologies and platforms mentioned here belong to their respective owners and are used only to describe what we
        work with.
      </p>
      <p>
        Links to other websites are provided for convenience. We are not responsible for the content or practices of external
        sites. For questions about this page, write to support@eduerpee.com.
      </p>
    </LegalPage>
  );
}
