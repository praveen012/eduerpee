import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import RootLayout from "@/components/layout/RootLayout";
import { RootRedirect } from "@/i18n/RootRedirect";

const HomePage = lazy(() => import("@/pages/HomePage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const TeamPage = lazy(() => import("@/pages/TeamPage"));
const SolutionsPage = lazy(() => import("@/pages/SolutionsPage"));
const SolutionDetailPage = lazy(() => import("@/pages/SolutionDetailPage"));
const ServiceHubPage = lazy(() => import("@/pages/ServiceHubPage"));
const ServicesPage = lazy(() => import("@/pages/ServicesPage"));
const ServiceDetailPage = lazy(() => import("@/pages/ServiceDetailPage"));
const IndustriesPage = lazy(() => import("@/pages/IndustriesPage"));
const LocationsPage = lazy(() => import("@/pages/LocationsPage"));
const CityLandingPage = lazy(() => import("@/pages/CityLandingPage"));
const SchoolErpCityPage = lazy(() => import("@/pages/SchoolErpCityPage"));
const ServiceCityPage = lazy(() => import("@/pages/ServiceCityPage"));
const TechnologiesPage = lazy(() => import("@/pages/TechnologiesPage"));
const CaseStudiesPage = lazy(() => import("@/pages/CaseStudiesPage"));
const BlogPage = lazy(() => import("@/pages/BlogPage"));
const BlogPostPage = lazy(() => import("@/pages/BlogPostPage"));
const CareersPage = lazy(() => import("@/pages/CareersPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));
const PrivacyPolicyPage = lazy(() => import("@/pages/legal/PrivacyPolicyPage"));
const TermsPage = lazy(() => import("@/pages/legal/TermsPage"));
const CookiePolicyPage = lazy(() => import("@/pages/legal/CookiePolicyPage"));
const DisclaimerPage = lazy(() => import("@/pages/legal/DisclaimerPage"));
const RefundPolicyPage = lazy(() => import("@/pages/legal/RefundPolicyPage"));

function PageFallback() {
  return <div className="min-h-[50vh]" aria-hidden="true" />;
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<RootRedirect />} />
            <Route path="/:lang" element={<RootLayout />}>
              <Route index element={<HomePage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="team" element={<TeamPage />} />
              <Route path="solutions" element={<SolutionsPage />} />
              <Route path="solutions/:slug" element={<SolutionDetailPage />} />
              <Route path="services" element={<ServicesPage />} />
              <Route path="services/:slug" element={<ServiceDetailPage />} />
              <Route path="industries" element={<IndustriesPage />} />
              <Route path="locations" element={<LocationsPage />} />
              <Route path="locations/:citySlug" element={<CityLandingPage />} />
              <Route path="school-erp-software" element={<ServiceHubPage hub="school" />} />
              <Route path="school-erp-software/:citySlug" element={<SchoolErpCityPage />} />
              <Route path="hospital-management-software" element={<ServiceHubPage hub="hospital" />} />
              <Route path="hospital-management-software/:citySlug" element={<ServiceCityPage service="hospital" />} />
              <Route path="institute-management-software" element={<ServiceHubPage hub="institute" />} />
              <Route path="institute-management-software/:citySlug" element={<ServiceCityPage service="institute" />} />
              <Route path="website-development-company" element={<ServiceHubPage hub="website" />} />
              <Route path="website-development-company/:citySlug" element={<ServiceCityPage service="website" />} />
              <Route path="custom-erp-development/:citySlug" element={<ServiceCityPage service="erp" />} />
              <Route path="pharmacy-website-development" element={<ServiceHubPage hub="pharmacy" />} />
              <Route path="pharmacy-website-development/:citySlug" element={<ServiceCityPage service="pharmacy" />} />
              <Route path="technologies" element={<TechnologiesPage />} />
              <Route path="case-studies" element={<CaseStudiesPage />} />
              <Route path="clients" element={<CaseStudiesPage />} />
              <Route path="products" element={<SolutionsPage />} />
              <Route path="blog" element={<BlogPage />} />
              <Route path="blog/:slug" element={<BlogPostPage />} />
              <Route path="careers" element={<CareersPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="terms-and-conditions" element={<TermsPage />} />
              <Route path="cookie-policy" element={<CookiePolicyPage />} />
              <Route path="disclaimer" element={<DisclaimerPage />} />
              <Route path="refund-policy" element={<RefundPolicyPage />} />
              <Route path="404" element={<NotFoundPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/en/404" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  );
}
