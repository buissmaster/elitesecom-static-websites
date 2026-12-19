import { useEffect, type MouseEvent, type ReactNode } from "react";
import { AppLink } from "@/components/AppLink";
import { getPathForPage } from "@/lib/routes";
import {
  AlertTriangle,
  ArrowUp,
  Ban,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  Database,
  FileText,
  Globe,
  Info,
  KeyRound,
  Link2,
  LogOut,
  Mail,
  MapPin,
  RefreshCw,
  Scale,
  ScrollText,
  ShieldCheck,
  Store,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

interface TermsPageProps {
  onNavigate?: (page: string) => void;
}

const tocSections = [
  { id: "about", label: "About these Terms" },
  { id: "definitions", label: "Definitions" },
  { id: "eligibility", label: "Eligibility & Registration" },
  { id: "account-security", label: "Account Security" },
  { id: "service", label: "The Service" },
  { id: "marketplace-connections", label: "Marketplace Connections" },
  { id: "fees", label: "Fees & Payment" },
  { id: "your-data", label: "Your Data" },
  { id: "buyer-information", label: "Buyer Personal Information" },
  { id: "data-protection", label: "Data Protection & Security" },
  { id: "acceptable-use", label: "Acceptable Use" },
  { id: "intellectual-property", label: "Intellectual Property" },
  { id: "termination", label: "Suspension & Termination" },
  { id: "third-party-services", label: "Third-Party Services" },
  { id: "disclaimers", label: "Disclaimers" },
  { id: "liability", label: "Limitation of Liability" },
  { id: "indemnity", label: "Indemnity" },
  { id: "changes", label: "Changes to Terms" },
  { id: "governing-law", label: "Governing Law" },
  { id: "contact", label: "Contact" },
];

const definitions = [
  {
    term: "Marketplace",
    definition:
      "An online sales channel you connect to the Service, such as an online marketplace, a web store platform or your own website.",
  },
  {
    term: "Marketplace Agreements",
    definition:
      "The agreements and policies that apply to you on each Marketplace, including its seller or business solutions agreement, its program policies, and any API acceptable use and data protection policies.",
  },
  {
    term: "Marketplace Data",
    definition:
      "Any data the Service receives from a Marketplace on your behalf, including orders, listings, inventory, settlements and returns.",
  },
  {
    term: "Buyer Personal Information",
    definition:
      "Personal information about a Marketplace buyer, such as name, shipping address and phone number.",
  },
  {
    term: "Your Data",
    definition:
      "All data you or your Marketplaces provide to the Service, including Marketplace Data.",
  },
];

const prohibitedUses = [
  {
    title: "Brushing and fake orders",
    description:
      "Create, place, fulfil or ship fake, fictitious or unsolicited orders (“brushing”), or ship items to people who did not order them, in order to generate reviews, sales history or rankings.",
  },
  {
    title: "Counterfeit and infringing products",
    description:
      "Sell, list or fulfil counterfeit goods, or products that infringe any trademark, copyright, design, patent or other intellectual property right, or that you are not authorised to sell.",
  },
  {
    title: "Manipulation",
    description:
      "Manipulate reviews, ratings, rankings, prices, inventory or sales metrics on any Marketplace, including through incentivised or fake reviews.",
  },
  {
    title: "Marketplace violations",
    description:
      "Breach any of your Marketplace Agreements, including a Marketplace’s seller or business solutions agreement, its program policies, or its API acceptable use and data protection policies.",
  },
  {
    title: "Misuse of Marketplace Data",
    description:
      "Use Marketplace Data or Buyer Personal Information for any purpose other than fulfilling your own orders and managing your own business; contact or market to buyers outside permitted channels; or disclose Marketplace Data to any third party except as needed to fulfil the order.",
  },
  {
    title: "Prohibited goods",
    description:
      "Sell or fulfil goods that are illegal, restricted without the required approvals, or prohibited by the Marketplace.",
  },
  {
    title: "Abuse of the Service",
    description:
      "Share accounts, attempt to access other Sellers’ data, probe or attack the Service, scrape or copy it, reverse engineer it, or overload it with automated requests.",
  },
];

function InternalLink({
  page,
  onNavigate,
  children,
}: {
  page: string;
  onNavigate?: (page: string) => void;
  children: ReactNode;
}) {
  const className = "text-gold-600 hover:text-gold-700 underline";
  return onNavigate ? (
    <AppLink page={page} onNavigate={onNavigate} className={className}>
      {children}
    </AppLink>
  ) : (
    <a href={getPathForPage(page)} className={className}>
      {children}
    </a>
  );
}

function SectionHeading({
  icon: Icon,
  title,
}: {
  icon: LucideIcon;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3 sm:gap-4 mb-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold-200 bg-gold-50 text-gold-600">
        <Icon className="h-5 w-5" />
      </span>
      <h2 className="text-xl sm:text-2xl font-bold">{title}</h2>
    </div>
  );
}

function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-gold-200 bg-gold-50 p-4 sm:p-5">
      <div className="flex gap-3">
        <Info className="h-5 w-5 shrink-0 text-gold-600 mt-0.5" />
        <div className="space-y-3 text-slate-700">{children}</div>
      </div>
    </div>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
  external = false,
}: {
  icon: LucideIcon;
  label: string;
  value: ReactNode;
  href?: string;
  external?: boolean;
}) {
  const inner = (
    <>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-gold-600">
        <Icon className="h-4 w-4" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-slate-800">
          {label}
        </span>
        <span className="block break-words text-sm text-slate-600">
          {value}
        </span>
      </span>
    </>
  );

  const base =
    "flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4";

  return href ? (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`${base} transition-colors hover:border-gold-300 hover:bg-gold-50`}
    >
      {inner}
    </a>
  ) : (
    <div className={base}>{inner}</div>
  );
}

const listClass = "list-disc pl-5 text-slate-600 space-y-2 marker:text-gold-400";
const sectionClass = "scroll-mt-28";

export function TermsPage({ onNavigate }: TermsPageProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleTocClick = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    event.preventDefault();
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 sm:py-20 bg-gradient-to-br from-slate-50 via-white to-gold-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto animate-fade-in-up">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-gold-200 bg-gold-50 text-gold-600 shadow-sm">
              <ScrollText className="h-7 w-7" />
            </div>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl mb-6">
              Terms & <span className="text-gold-500">Conditions</span>
            </h1>
            <p className="text-lg text-slate-600 mb-6">
              The terms governing your use of ElitesEcom OMS &amp; RECO
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <p className="inline-flex items-center gap-2 rounded-full bg-gold-50 border border-gold-200 px-4 py-1.5 text-sm font-medium text-gold-700">
                <CalendarDays className="w-4 h-4" />
                Last updated: December 18, 2026
              </p>
              <p className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-4 py-1.5 text-sm font-medium text-slate-600">
                <FileText className="w-4 h-4 text-gold-500" />
                OMSVISION SOLUTIONS LLP
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-16 sm:pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <nav
              aria-label="Table of contents"
              className="bg-slate-50 rounded-2xl p-6 sm:p-8 mb-8"
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-4">
                On this page
              </p>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                {tocSections.map((item, index) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleTocClick(e, item.id)}
                      className="flex items-baseline gap-2 text-sm text-slate-600 hover:text-gold-600 transition-colors"
                    >
                      <span className="text-gold-500 font-semibold shrink-0">
                        {index + 1}.
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm space-y-10">
              <section id="about" className={sectionClass}>
                <SectionHeading icon={BookOpen} title="1. About these Terms" />
                <p className="text-slate-600 mb-4">
                  These Terms and Conditions (“Terms”) govern your use of
                  ElitesEcom OMS &amp; RECO, the order management and
                  reconciliation service operated by OMSVISION SOLUTIONS LLP, a
                  limited liability partnership registered in India with its
                  registered office at No. 507-508, Pragati IT Park, Building B,
                  Mota Varachha, Surat, Gujarat 394105, India (“ElitesEcom”,
                  “we”, “us”). They apply to the web application at
                  my.elitesecom.ai, our mobile applications, our APIs and any
                  related services (together, the “Service”).
                </p>
                <Callout>
                  <p>
                    By creating an account, connecting a sales channel or using
                    the Service, you (“Seller”, “you”) agree to these Terms on
                    behalf of yourself and the business you represent. If you do
                    not agree, do not use the Service.
                  </p>
                </Callout>
              </section>

              <section id="definitions" className={sectionClass}>
                <SectionHeading icon={FileText} title="2. Definitions" />
                <div className="grid gap-4">
                  {definitions.map((item) => (
                    <div
                      key={item.term}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5"
                    >
                      <h3 className="font-semibold text-slate-800 mb-1">
                        {item.term}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600">
                        {item.definition}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section id="eligibility" className={sectionClass}>
                <SectionHeading
                  icon={Users}
                  title="3. Eligibility and account registration"
                />
                <p className="text-slate-600">
                  You must be at least 18 years old and authorised to act for
                  the business you register. You must give accurate and complete
                  registration information and keep it up to date. Each account
                  is for one Seller business; you may create additional user
                  logins for your own staff, and you are responsible for
                  everything done through your account and those logins.
                </p>
              </section>

              <section id="account-security" className={sectionClass}>
                <SectionHeading icon={KeyRound} title="4. Account security" />
                <p className="text-slate-600 mb-4">
                  You must keep your passwords and one-time passwords (OTP)
                  confidential and must not share logins between people. We
                  strongly recommend that you enable OTP sign-in for every user
                  on your account. You must tell us immediately at{" "}
                  <a
                    href="mailto:support@elitesecom.ai"
                    className="text-gold-600 hover:text-gold-700 underline"
                  >
                    support@elitesecom.ai
                  </a>{" "}
                  if you suspect unauthorised access to your account.
                </p>
                <p className="text-slate-600">
                  We may require additional verification, limit sign-in attempts
                  or temporarily lock an account to protect it.
                </p>
              </section>

              <section id="service" className={sectionClass}>
                <SectionHeading icon={Store} title="5. The Service" />
                <p className="text-slate-600 mb-4">
                  The Service lets you import orders and related data from your
                  connected Marketplaces, manage inventory, warehouse
                  operations, fulfilment and shipping across your sales
                  channels, and reconcile payments, settlements and returns.
                  Features differ by Marketplace and plan.
                </p>
                <ul className={`${listClass} mb-4`}>
                  <li>
                    We aim to keep the Service available 99.9% of the time. If
                    the Service is interrupted, we will make reasonable efforts
                    to restore it promptly.
                  </li>
                  <li>
                    Where a Marketplace requires it, orders imported through
                    that Marketplace’s API are read-only in the Service,
                    including Buyer Personal Information: you cannot create,
                    edit or bulk-upload those orders. Manual and bulk order
                    creation is available only for sales channels that permit
                    it.
                  </li>
                  <li>
                    We may improve, change or discontinue features. If we remove
                    a feature that is material to your plan, we will give you
                    reasonable notice.
                  </li>
                </ul>
              </section>

              <section id="marketplace-connections" className={sectionClass}>
                <SectionHeading
                  icon={Link2}
                  title="6. Marketplace connections and authorisations"
                />
                <p className="text-slate-600 mb-4">
                  When you connect a Marketplace you authorise us to access your
                  Marketplace account through that Marketplace’s official
                  interfaces for the sole purpose of providing the Service to
                  you. You can revoke an authorisation at any time from the
                  Marketplace or from the Service; we will then stop retrieving
                  data from that Marketplace.
                </p>
                <p className="text-slate-600">
                  You remain solely responsible for your relationship with each
                  Marketplace and for complying with your Marketplace
                  Agreements. Connecting a Marketplace to the Service does not
                  change your obligations to that Marketplace.
                </p>
              </section>

              <section id="fees" className={sectionClass}>
                <SectionHeading icon={CreditCard} title="7. Fees and payment" />
                <p className="text-slate-600">
                  You agree to pay the fees for your plan as shown on your order
                  form or in the Service, plus applicable taxes. Unless your
                  plan states otherwise, fees are billed in advance and are
                  non-refundable except as set out in our Refund Policy. If
                  payment is overdue, we may suspend the Service after giving
                  you notice.
                </p>
              </section>

              <section id="your-data" className={sectionClass}>
                <SectionHeading icon={Database} title="8. Your Data" />
                <ul className={listClass}>
                  <li>
                    You own Your Data. You grant us a limited right to host,
                    process and display Your Data only to provide, secure and
                    support the Service for you, and as required by law.
                  </li>
                  <li>
                    We use Marketplace Data only to provide the Service to you.
                    We do not sell Your Data, we do not use Marketplace Data to
                    build products or insights for anyone else, and we do not
                    share it with other Sellers.
                  </li>
                  <li>
                    You can export Your Data while your account is active. After
                    your account ends, we delete Your Data in line with section
                    13.
                  </li>
                </ul>
              </section>

              <section id="buyer-information" className={sectionClass}>
                <SectionHeading
                  icon={UserCheck}
                  title="9. Buyer Personal Information"
                />
                <p className="text-slate-600 mb-4">
                  Buyer Personal Information is used only to fulfil and ship the
                  order it belongs to, to issue invoices and to meet legal
                  obligations. You must not use Buyer Personal Information for
                  any other purpose, including marketing, advertising, building
                  customer lists or contacting buyers outside the Marketplace’s
                  permitted channels.
                </p>
                <Callout>
                  <p>
                    Buyer Personal Information is kept in the Service only as
                    long as the relevant Marketplace’s rules allow and no longer
                    than needed to fulfil the order; where a Marketplace
                    requires it, it is deleted or anonymised 30 days after the
                    order is delivered. Records the law requires us to keep,
                    such as tax invoices, are kept for the statutory period.
                  </p>
                </Callout>
              </section>

              <section id="data-protection" className={sectionClass}>
                <SectionHeading
                  icon={ShieldCheck}
                  title="10. Data protection and security"
                />
                <p className="text-slate-600 mb-4">
                  We host the Service on secure cloud infrastructure in India
                  (Mumbai region). We protect Your Data with encryption in
                  transit and at rest, access controls with multi-factor
                  authentication for our staff, firewalls, monitoring, backups
                  and regular security testing, as described in our{" "}
                  <InternalLink page="security" onNavigate={onNavigate}>
                    security policies
                  </InternalLink>
                  . Our staff may access Your Data only where needed to provide
                  support or operate the Service, and are bound by
                  confidentiality obligations.
                </p>
                <p className="text-slate-600">
                  If we become aware of a security incident affecting Your Data,
                  we will notify you without undue delay and, where required by
                  a Marketplace Agreement or by law, the relevant Marketplace
                  and authorities.
                </p>
              </section>

              <section id="acceptable-use" className={sectionClass}>
                <SectionHeading
                  icon={Ban}
                  title="11. Acceptable Use and Marketplace Compliance"
                />
                <p className="text-slate-600 mb-5">
                  You must use the Service only for lawful purposes and in
                  compliance with your Marketplace Agreements. In particular,
                  you must not use the Service, directly or indirectly, to:
                </p>
                <div className="grid gap-4 mb-5">
                  {prohibitedUses.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5"
                    >
                      <div className="flex gap-3">
                        <AlertTriangle className="h-5 w-5 shrink-0 text-gold-600 mt-0.5" />
                        <div>
                          <h3 className="font-semibold text-slate-800 mb-1">
                            {item.title}
                          </h3>
                          <p className="text-sm sm:text-base text-slate-600">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Callout>
                  <p>
                    If we reasonably believe that you have breached this
                    section, or a Marketplace notifies us of a breach, we may
                    without prior notice suspend your account or any Marketplace
                    connection, remove access to the affected data, and
                    terminate your account under section 13. Where a Marketplace
                    Agreement or the law requires, we may report the activity to
                    the Marketplace or the authorities and cooperate with their
                    investigation. You are responsible for any losses that
                    result from your breach.
                  </p>
                </Callout>
              </section>

              <section id="intellectual-property" className={sectionClass}>
                <SectionHeading
                  icon={FileText}
                  title="12. Intellectual property"
                />
                <p className="text-slate-600">
                  The Service, including its software, design and content,
                  belongs to ElitesEcom and its licensors. We grant you a
                  limited, non-exclusive, non-transferable right to use the
                  Service for your internal business purposes during your
                  subscription. All Marketplace names and trademarks belong to
                  their owners; their use does not mean the Marketplace endorses
                  the Service.
                </p>
              </section>

              <section id="termination" className={sectionClass}>
                <SectionHeading
                  icon={LogOut}
                  title="13. Suspension and termination"
                />
                <p className="text-slate-600 mb-4">
                  Either party may terminate on 30 days’ written notice; you can
                  give notice from the Service or by writing to{" "}
                  <a
                    href="mailto:support@elitesecom.ai"
                    className="text-gold-600 hover:text-gold-700 underline"
                  >
                    support@elitesecom.ai
                  </a>
                  . We may also suspend or terminate your account immediately if
                  you breach section 11, if required by a Marketplace or by law,
                  or if continued access would create a security risk.
                </p>
                <p className="text-slate-600">
                  When your account ends, your access and all Marketplace
                  connections are revoked, and we delete Your Data from the live
                  Service within 30 days, except data we must keep by law.
                  Deleted data is removed from our backups when those backups
                  expire.
                </p>
              </section>

              <section id="third-party-services" className={sectionClass}>
                <SectionHeading
                  icon={Globe}
                  title="14. Third-party services"
                />
                <p className="text-slate-600">
                  The Service connects to Marketplaces, shipping providers and
                  other third-party services that you choose to use. Those
                  services are governed by their own terms, and we are not
                  responsible for them. Data you send to a third-party service
                  through the Service is sent on your instruction.
                </p>
              </section>

              <section id="disclaimers" className={sectionClass}>
                <SectionHeading icon={Info} title="15. Disclaimers" />
                <p className="text-slate-600">
                  We provide the Service with reasonable skill and care, but on
                  an “as is” and “as available” basis. We do not guarantee that
                  the Service will be uninterrupted or error-free, or that data
                  received from Marketplaces is complete or accurate. You are
                  responsible for checking reconciliations and decisions you
                  make using the Service.
                </p>
              </section>

              <section id="liability" className={sectionClass}>
                <SectionHeading
                  icon={Scale}
                  title="16. Limitation of liability"
                />
                <p className="text-slate-600">
                  To the extent permitted by law, we are not liable for indirect
                  or consequential losses, loss of profits, revenue or data, or
                  for losses caused by a Marketplace or other third party. Our
                  total liability arising from the Service in any 12-month
                  period is limited to the fees you paid us in that period.
                  Nothing in these Terms limits liability that cannot be limited
                  by law.
                </p>
              </section>

              <section id="indemnity" className={sectionClass}>
                <SectionHeading icon={ShieldCheck} title="17. Indemnity" />
                <p className="text-slate-600">
                  You will indemnify ElitesEcom against claims, penalties and
                  losses arising from your breach of these Terms, of section 11
                  in particular, or of your Marketplace Agreements, or from
                  products you sell.
                </p>
              </section>

              <section id="changes" className={sectionClass}>
                <SectionHeading
                  icon={RefreshCw}
                  title="18. Changes to the Service and these Terms"
                />
                <p className="text-slate-600">
                  We may update these Terms. We will notify you of material
                  changes by email or in the Service at least 15 days before
                  they take effect. If you continue to use the Service after
                  that date, you accept the updated Terms.
                </p>
              </section>

              <section id="governing-law" className={sectionClass}>
                <SectionHeading
                  icon={Scale}
                  title="19. Governing law and disputes"
                />
                <p className="text-slate-600">
                  These Terms are governed by the laws of India. The courts at
                  Surat, Gujarat, India have exclusive jurisdiction over any
                  dispute arising from them.
                </p>
              </section>

              <section id="contact" className={sectionClass}>
                <SectionHeading icon={Mail} title="20. Contact" />
                <p className="text-slate-600 mb-5">
                  For questions about these Terms, account notices, or
                  termination requests, contact us using the details below:
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <ContactCard
                    icon={Mail}
                    label="Support Email"
                    value="support@elitesecom.ai"
                    href="mailto:support@elitesecom.ai"
                  />
                  <ContactCard
                    icon={Globe}
                    label="Website"
                    value="elitesecom.ai"
                    href="https://www.elitesecom.ai"
                    external
                  />
                  <div className="sm:col-span-2">
                    <ContactCard
                      icon={MapPin}
                      label="Registered Office"
                      value="OMSVISION SOLUTIONS LLP, No. 507-508, Pragati IT Park, Building B, Mota Varachha, Surat, Gujarat 394105, India"
                    />
                  </div>
                </div>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <div className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-600 mt-0.5" />
                  <div>
                    <h2 className="text-base sm:text-lg font-semibold text-slate-800 mb-2">
                      Version history
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600">
                      Previous version dated 1 January 2026. This version, dated
                      18 December 2026, adds sections on account security,
                      marketplace connections, buyer personal information, data
                      protection and security, and acceptable use and
                      marketplace compliance.
                    </p>
                  </div>
                </div>
              </section>

              <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-sm text-slate-500">
                  Last updated: December 18, 2026
                </p>
                <button
                  type="button"
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-gold-600"
                >
                  <ArrowUp className="h-4 w-4" />
                  Back to top
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
