import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";
import {
  benefits,
  bonuses,
  campaignStatus,
  comparison,
  credibilityStats,
  failedMarketing,
  faqs,
  metrics,
  navLinks,
  processSteps,
  proofAngles,
  resultPlaceholders,
  services,
  thoughts,
  trustSignals,
} from "@/data/landing";

const CTA_HREF = "#growth-call-form";
const EMAIL = "digital.alok59@gmail.com";

function CtaButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={CTA_HREF}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/25 ${className}`}
      aria-label="Book your Meta Ads growth call"
    >
      Book Your Growth Call
      <ArrowRight aria-hidden="true" className="h-4 w-4" />
    </a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  children,
  invert = false,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  invert?: boolean;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow ? (
        <p className={`mb-3 text-sm font-semibold uppercase tracking-[0.14em] ${invert ? "text-blue-300" : "text-blue-700"}`}>
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`text-3xl font-semibold tracking-tight sm:text-4xl ${invert ? "text-white" : "text-slate-950"}`}>
        {title}
      </h2>
      {children ? (
        <div className={`mt-5 text-base leading-8 sm:text-lg ${invert ? "text-slate-300" : "text-slate-600"}`}>
          {children}
        </div>
      ) : null}
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <nav className="section-shell flex h-20 items-center justify-between gap-6" aria-label="Main navigation">
        <a href="#" className="flex items-center" aria-label="Meta Growth Partner home">
          <Image
            src="/image1-removebg-preview.png"
            alt="Meta Growth Partner"
            width={300}
            height={88}
            priority
            className="h-16 w-auto object-contain"
          />
        </a>
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-slate-600 hover:text-slate-950">
              {link.label}
            </a>
          ))}
        </div>
        <CtaButton className="hidden min-h-10 px-4 py-2 text-xs sm:inline-flex" />
      </nav>
    </header>
  );
}

function DashboardPreview() {
  return (
    <div className="relative mx-auto max-w-xl lg:ml-auto" aria-label="Campaign performance dashboard preview">
      <div className="absolute -inset-4 rounded-[2rem] bg-blue-500/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-200/70">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <p className="text-sm font-semibold text-slate-950">Growth System Snapshot</p>
            <p className="text-xs text-slate-500">Meta campaigns and lead journey</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            Live learning
          </span>
        </div>
        <div className="grid gap-3 p-5 sm:grid-cols-3">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">{metric.label}</p>
              <p className="mt-2 text-2xl font-semibold text-slate-950">{metric.value}</p>
              <p className="mt-1 text-xs font-semibold text-emerald-700">{metric.change}</p>
            </div>
          ))}
        </div>
        <div className="px-5 pb-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-950 p-5 text-white">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Campaign Quality</p>
              <TrendingUp aria-hidden="true" className="h-5 w-5 text-blue-300" />
            </div>
            <div className="mt-5 space-y-4">
              {[72, 58, 84].map((width, index) => (
                <div key={width}>
                  <div className="mb-2 flex justify-between text-xs text-slate-300">
                    <span>{["Lead intent", "Offer clarity", "Follow-up signal"][index]}</span>
                    <span>{width}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10">
                    <div className="h-2 rounded-full bg-blue-400" style={{ width: `${width}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3 grid gap-3">
            {campaignStatus.map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3">
                <span className="text-sm font-semibold text-slate-800">{item.label}</span>
                <span className="text-right text-xs text-slate-500">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.12),transparent_35%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] py-16 sm:py-20 lg:py-24">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            Meta Ads Growth Systems for lead-driven businesses
          </p>
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            Stop Boosting Random Posts And Hoping For Sales
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">
            Get a Meta Ads Growth System built to bring better leads, serious
            inquiries, and clearer numbers for your business.
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
            For business owners who want qualified leads, bookings, visits, or
            sales without wasting money on weak ads, random targeting, or
            low-quality &quot;price?&quot; messages.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <CtaButton />
            <a href="#system" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 hover:border-slate-400 hover:bg-slate-50">
              See The System
            </a>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {trustSignals.map((signal) => (
              <div key={signal} className="flex gap-2 text-sm font-medium text-slate-600">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                {signal}
              </div>
            ))}
          </div>
        </div>
        <DashboardPreview />
      </div>
    </section>
  );
}

function Hook() {
  return (
    <section className="bg-white py-20">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <div className="space-y-3 text-2xl font-semibold leading-tight text-slate-950 sm:text-3xl">
            <p>You are posting.</p>
            <p>You are getting some reach.</p>
            <p>Maybe people like your content.</p>
            <p>Maybe they even follow your page.</p>
            <p>But sales are still unpredictable.</p>
          </div>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            And when leads do come in, too many of them ask &quot;price?&quot; and disappear.
          </p>
        </div>
        <div>
          <p className="text-lg font-semibold text-slate-950">If you have ever thought:</p>
          <div className="mt-5 grid gap-3">
            {thoughts.map((thought) => (
              <blockquote key={thought} className="rounded-2xl border border-slate-200 bg-white p-5 text-lg font-medium text-slate-800 shadow-sm">
                &quot;{thought}&quot;
              </blockquote>
            ))}
          </div>
          <p className="mt-7 text-2xl font-semibold text-blue-700">Then this page is for you.</p>
        </div>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section id="problem" className="py-20">
      <div className="section-shell">
        <SectionHeading eyebrow="The real problem" title="Your business is not bad. The marketing is random.">
          <p>
            Most business owners are not failing because their business is bad.
            They are failing because their marketing is random.
          </p>
        </SectionHeading>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {failedMarketing.map((item) => (
            <div key={item} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <Sparkles aria-hidden="true" className="mb-4 h-5 w-5 text-blue-600" />
              <p className="text-sm font-semibold leading-6 text-slate-800">{item}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-12 max-w-3xl rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-sm sm:p-10">
          <p className="text-xl font-semibold leading-9 text-slate-950">
            So the business gets attention, but not enough serious inquiries.
            And that is frustrating.
          </p>
          <p className="mt-5 leading-8 text-slate-600">
            Because you are working hard. You know your offer can help people.
            But your competitors look more visible, more established, and more
            trusted online. Meanwhile, you are left wondering where the next
            customer will come from.
          </p>
          <div className="mt-8">
            <CtaButton />
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyAdsFail() {
  return (
    <section className="bg-slate-950 py-20 text-white">
      <div className="section-shell">
        <SectionHeading eyebrow="Why ads failed before" title="Ads are not a traffic button. You need a system." invert>
          <p>
            Meta ads usually fail when they are treated like a button you press
            for traffic. Better leads come from the right message, shown to the
            right people, with the right offer, followed by the right next step.
          </p>
        </SectionHeading>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {comparison.map((group, index) => {
            const Icon = group.icon;
            return (
              <div key={group.label} className={`rounded-3xl border p-7 ${index === 0 ? "border-white/10 bg-white/5" : "border-blue-400/40 bg-blue-500/10"}`}>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-950">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="text-2xl font-semibold">{group.label}</h3>
                </div>
                <ul className="mt-6 space-y-4">
                  {group.points.map((point) => (
                    <li key={point} className="flex gap-3 text-slate-300">
                      <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-blue-300" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <p className="mx-auto mt-10 max-w-3xl text-center text-lg leading-8 text-slate-300">
          Without that, you get clicks, likes, cheap messages, and people who
          were never serious in the first place. That is why boosting posts
          rarely creates predictable sales.
        </p>
      </div>
    </section>
  );
}

function Solution() {
  return (
    <section id="system" className="bg-white py-20">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-blue-700">
            Introducing
          </p>
          <h2 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            The Meta Ads Growth System
          </h2>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-7 sm:p-10">
          <p className="text-2xl font-semibold leading-9 text-slate-950">
            A sales-focused Meta ads system for business owners who need better
            leads, not just more clicks.
          </p>
          <div className="mt-6 space-y-5 leading-8 text-slate-600">
            <p>This is built to help you turn Facebook and Instagram attention into qualified inquiries, bookings, visits, or sales.</p>
            <p>Not with hype. Not with confusing marketing jargon. Not with random campaigns.</p>
            <p>But with a clear system built around your offer, your audience, your numbers, and your follow-up.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="py-20">
      <div className="section-shell">
        <SectionHeading eyebrow="How it works" title="A practical path from attention to better inquiries" />
        <div className="mt-12 grid gap-5">
          {processSteps.map((step, index) => (
            <article key={step.title} className="grid gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-[90px_1fr] sm:p-8">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-xl font-semibold text-white">
                {index + 1}
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-slate-950">Step {index + 1}: {step.title}</h3>
                <div className="mt-4 space-y-3 leading-8 text-slate-600">
                  {step.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="bg-white py-20">
      <div className="section-shell">
        <SectionHeading eyebrow="Outcomes" title="What better lead generation should change" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <div key={benefit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <CheckCircle2 aria-hidden="true" className="mb-5 h-6 w-6 text-blue-600" />
              <p className="font-medium leading-7 text-slate-800">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-20">
      <div className="section-shell">
        <SectionHeading eyebrow="What's included" title="Everything needed to make Meta ads behave like a growth system" />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-slate-950">{service.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{service.body}</p>
              </article>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <CtaButton />
        </div>
      </div>
    </section>
  );
}

function Bonuses() {
  return (
    <section className="bg-slate-950 py-20 text-white">
      <div className="section-shell">
        <SectionHeading eyebrow="Premium bonuses" title="Extra tools that tighten the whole lead journey" invert />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {bonuses.map((bonus, index) => (
            <article key={bonus.title} className="rounded-3xl border border-white/10 bg-white/5 p-7">
              <p className="text-sm font-semibold text-blue-300">Bonus {index + 1}</p>
              <h3 className="mt-3 text-2xl font-semibold">{bonus.title}</h3>
              <p className="mt-4 leading-8 text-slate-300">{bonus.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  return (
    <section id="results" className="bg-white py-20">
      <div className="section-shell">
        <SectionHeading eyebrow="Proof angles" title="Credibility built around better quality, not vanity metrics" />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {proofAngles.map((proof) => (
            <article key={proof} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <CircleDollarSign aria-hidden="true" className="mb-5 h-6 w-6 text-blue-600" />
              <p className="leading-8 text-slate-700">{proof}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {resultPlaceholders.map((result) => (
            <div key={result} className="rounded-2xl border border-dashed border-blue-300 bg-blue-50/60 p-5">
              <p className="text-sm font-semibold leading-6 text-blue-900">{result}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {credibilityStats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-slate-200 p-6 text-center">
              <p className="text-3xl font-semibold text-slate-950">{stat.value}</p>
              <p className="mt-2 text-sm font-medium text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RiskAndUrgency() {
  return (
    <section className="py-20">
      <div className="section-shell grid gap-5 lg:grid-cols-2">
        <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-3xl font-semibold text-slate-950">You will not be left confused.</h2>
          <div className="mt-6 space-y-4 leading-8 text-slate-600">
            <p>You will know what is being done, why it is being done, and what the numbers are showing.</p>
            <p>No confusing reports. No hiding behind clicks and impressions. No pretending bad leads are good results.</p>
            <p>You get a clear system, clear communication, and clear next steps.</p>
          </div>
        </article>
        <article className="rounded-3xl bg-blue-600 p-8 text-white shadow-xl shadow-blue-600/20">
          <h2 className="text-3xl font-semibold">Every quiet month still has a cost.</h2>
          <div className="mt-6 space-y-4 leading-8 text-blue-50">
            <p>Every month you keep relying only on referrals, random posting, and boosted posts is another month of unpredictable growth.</p>
            <p>Your competitors are already showing up online. Your future customers are already comparing options.</p>
            <p>The question is whether your business is appearing with the right message, the right offer, and the right system.</p>
          </div>
        </article>
      </div>
    </section>
  );
}

function GrowthCallForm() {
  return (
    <section
      id="growth-call-form"
      className="scroll-mt-24 bg-[radial-gradient(circle_at_18%_20%,rgba(37,99,235,0.11),transparent_30%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] py-20"
    >
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
            Book your growth call
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Find the gaps holding your leads back.
          </h2>
          <p className="mt-5 leading-8 text-slate-600">
            Tell us where your business is now, what is not working, and what you
            want Meta ads to help you achieve next.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-8 rounded-[2rem] border border-slate-200 bg-white/80 p-3 shadow-2xl shadow-slate-200/70 backdrop-blur lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch">
          <aside className="overflow-hidden rounded-[1.6rem] bg-slate-950 p-7 text-white">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-200">
              <Sparkles aria-hidden="true" className="h-5 w-5" />
            </div>
            <h3 className="mt-8 text-2xl font-semibold tracking-tight">
              A focused review before you spend more.
            </h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              This call is designed to find the weak link in the system, not to
              overwhelm you with marketing jargon.
            </p>
            <div className="mt-7 space-y-4 text-sm leading-6 text-slate-300">
              {[
                "Review your offer, ads, lead journey, and follow-up.",
                "Identify whether the issue is targeting, messaging, tracking, or conversion flow.",
                "Leave with a clearer idea of what kind of system your business needs.",
              ].map((item) => (
                <div key={item} className="flex gap-3">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-blue-300" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-200">
                Best fit
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Business owners who want better inquiries, bookings, visits, or
                sales from Meta ads.
              </p>
            </div>
          </aside>

          <form
            action={`mailto:${EMAIL}`}
            method="post"
            encType="text/plain"
            className="rounded-[1.6rem] bg-white p-5 text-slate-950 sm:p-7"
          >
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <p className="text-lg font-semibold text-slate-950">Growth call request</p>
                <p className="mt-1 text-sm text-slate-500">Share the basics. Keep it simple.</p>
              </div>
              <span className="hidden rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 sm:inline-flex">
                2 min
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Full name
                <input
                  name="Full name"
                  type="text"
                  required
                  autoComplete="name"
                  className="min-h-12 rounded-xl border border-slate-200 bg-white px-4 text-base font-normal text-slate-950 shadow-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  placeholder="Your name"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Email or phone
                <input
                  name="Email or phone"
                  type="text"
                  required
                  autoComplete="email"
                  className="min-h-12 rounded-xl border border-slate-200 bg-white px-4 text-base font-normal text-slate-950 shadow-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  placeholder="Best contact"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Business name
                <input
                  name="Business name"
                  type="text"
                  autoComplete="organization"
                  className="min-h-12 rounded-xl border border-slate-200 bg-white px-4 text-base font-normal text-slate-950 shadow-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  placeholder="Your business"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Monthly ad budget
                <select
                  name="Monthly ad budget"
                  required
                  className="min-h-12 rounded-xl border border-slate-200 bg-white px-4 text-base font-normal text-slate-950 shadow-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select range
                  </option>
                  <option>Under $500</option>
                  <option>$500 - $1,500</option>
                  <option>$1,500 - $5,000</option>
                  <option>$5,000+</option>
                </select>
              </label>
            </div>

            <label className="mt-5 grid gap-2 text-sm font-medium text-slate-700">
              Main goal
              <select
                name="Main goal"
                required
                className="min-h-12 rounded-xl border border-slate-200 bg-white px-4 text-base font-normal text-slate-950 shadow-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                defaultValue=""
              >
                <option value="" disabled>
                  What do you want more of?
                </option>
                <option>Qualified leads</option>
                <option>Bookings or appointments</option>
                <option>Store visits</option>
                <option>Online sales</option>
                <option>Better lead quality</option>
              </select>
            </label>

            <label className="mt-5 grid gap-2 text-sm font-medium text-slate-700">
              What is not working right now?
              <textarea
                name="Current problem"
                required
                rows={5}
                className="resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-base font-normal text-slate-950 shadow-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                placeholder="Example: boosted posts get reach but few serious inquiries..."
              />
            </label>

            <button
              type="submit"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/25"
            >
              Submit Growth Call Request
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
            <p className="mt-4 text-center text-xs leading-6 text-slate-500">
              This opens your email app with the form details ready to send.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="py-20">
      <div className="section-shell max-w-4xl">
        <SectionHeading eyebrow="FAQ" title="Clear answers before you book" />
        <div className="mt-10 space-y-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-semibold text-slate-950">
                {faq.question}
                <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-400 group-open:rotate-180" />
              </summary>
              <p className="mt-4 leading-8 text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="bg-white py-20">
      <div className="section-shell text-center">
        <h2 className="mx-auto max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          If you want more serious inquiries, better leads, and a clearer way to
          grow with Meta ads, book a Growth Call today.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          We will look at where you are now, what is not working, and what kind
          of system your business needs next.
        </p>
        <div className="mt-8">
          <CtaButton />
        </div>
        <p className="mt-6 font-semibold text-slate-950">
          Stop guessing. Start building a Meta ads system that brings better
          leads, not just more clicks.
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 py-12 text-white">
      <div className="section-shell grid gap-8 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="text-xl font-semibold">Meta Growth Partner</p>
          <p className="mt-3 max-w-lg text-sm leading-7 text-slate-300">
            Meta Ads growth systems for business owners who want better leads,
            serious inquiries, bookings, visits, and clearer numbers.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 lg:justify-end">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-slate-300 hover:text-white">
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/message/A7LCZWMZYPQDG1"
            className="text-sm text-slate-300 hover:text-white"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </div>
      <div className="section-shell mt-8 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>Copyright {new Date().getFullYear()} Meta Growth Partner. All rights reserved.</p>
        <a
          href={CTA_HREF}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/25"
        >
          Book Your Growth Call
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Hook />
        <Problem />
        <WhyAdsFail />
        <Solution />
        <Process />
        <Benefits />
        <Services />
        <Bonuses />
        <SocialProof />
        <RiskAndUrgency />
        <GrowthCallForm />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
