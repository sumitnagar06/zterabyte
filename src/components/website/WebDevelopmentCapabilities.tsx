import {
  FiActivity,
  FiCode,
  FiCreditCard,
  FiDatabase,
  FiEdit3,
  FiLayers,
  FiServer,
  FiSettings,
  FiShield,
  FiShoppingCart,
  FiSmartphone,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";

const capabilities = [
  {
    number: "01",
    icon: FiEdit3,
    title: "Design Shaped Around Your Brand",
    description:
      "Thoughtful page layouts and polished visual concepts that make your business feel unmistakably yours.",
  },
  {
    number: "02",
    icon: FiSmartphone,
    title: "A Smooth Experience on Every Screen",
    description:
      "Flexible layouts keep your content clear and easy to use on phones, tablets, laptops and desktops.",
  },
  {
    number: "03",
    icon: FiZap,
    title: "Made to Load Quickly",
    description:
      "Lean code and optimized media help pages feel responsive and keep visitors moving through your site.",
  },
  {
    number: "04",
    icon: FiTrendingUp,
    title: "A Clear Foundation for Search",
    description:
      "Organized page structure, descriptive metadata and schema markup make your content easier for search engines to understand.",
  },
  {
    number: "05",
    icon: FiShoppingCart,
    title: "Online Stores That Fit Your Workflow",
    description:
      "Product pages, cart experiences and payment integrations planned around how your customers shop.",
  },
  {
    number: "06",
    icon: FiSettings,
    title: "Manage Site Content with Ease",
    description:
      "Practical content tools help your team maintain pages and keep important information up to date.",
  },
];

const technologyGroups = [
  {
    label: "Frontend & Styling",
    icon: FiCode,
    technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Bootstrap 5"],
  },
  {
    label: "Backend & APIs",
    icon: FiServer,
    technologies: ["Node.js", "PHP 8+", "REST APIs", "MySQL / MongoDB"],
  },
  {
    label: "Performance & Architecture",
    icon: FiActivity,
    technologies: [
      "Core Web Vitals Optimization",
      "Schema.org JSON-LD",
      "SSL & DDoS Protection",
    ],
  },
];

const technologyIcons = [
  FiCode,
  FiLayers,
  FiCode,
  FiLayers,
  FiLayers,
  FiServer,
  FiCode,
  FiDatabase,
  FiDatabase,
  FiActivity,
  FiShield,
  FiCreditCard,
];

export default function WebDevelopmentCapabilities() {
  let technologyIndex = 0;

  return (
    <section className="bg-[#f6fafd] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full bg-[#eaf6ff] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#006cb5]">
            Web development services
          </span>
          <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#071827] sm:text-4xl">
            Your next website should work as hard as your business
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">
            ZTERABYTE turns your ideas into useful, polished web experiences.
            From the first page layout to launch, we bring design, development
            and dependable integrations together around your goals.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability) => {
            const Icon = capability.icon;
            return (
              <article
                key={capability.number}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 border-t-2 border-t-[#38a9f5] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#b9def5] hover:shadow-lg sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf6ff] text-[#006cb5] transition-colors group-hover:bg-[#006cb5] group-hover:text-white">
                    <Icon aria-hidden="true" className="text-lg" />
                  </span>
                  <span className="text-xs font-black tracking-widest text-[#b8dff7]">
                    {capability.number}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-bold leading-6 text-[#071827]">
                  {capability.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {capability.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-6 grid overflow-hidden rounded-3xl border border-[#d9e3f0] bg-white shadow-[0_18px_50px_rgba(7,24,39,0.10)] lg:grid-cols-[0.78fr_1.5fr]">
          <div className="relative isolate overflow-hidden bg-[#071827] px-6 py-8 text-white sm:px-8 sm:py-10">
            <div className="absolute -right-14 -top-16 -z-10 h-48 w-48 rounded-full border-[28px] border-[#006cb5]/30" />
            <div className="absolute -bottom-16 -left-10 -z-10 h-44 w-44 rounded-full bg-[#006cb5]/20 blur-2xl" />
            <span className="inline-flex items-center gap-2 rounded-full border border-[#38a9f5]/25 bg-[#006cb5]/20 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#70c8fa]">
              <FiLayers aria-hidden="true" /> Our toolkit
            </span>
            <h3 className="mt-5 max-w-xs text-2xl font-black leading-tight sm:text-3xl">
              The right tools for every layer
            </h3>
            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">
              We select dependable technologies to support the way your website
              looks, works and grows.
            </p>
            <div className="mt-7 flex flex-wrap gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-300">
              <span className="rounded-md bg-white/10 px-2.5 py-2">Design</span>
              <span className="text-[#38a9f5]">→</span>
              <span className="rounded-md bg-white/10 px-2.5 py-2">Build</span>
              <span className="text-[#38a9f5]">→</span>
              <span className="rounded-md bg-white/10 px-2.5 py-2">Optimize</span>
            </div>
          </div>

          <div className="divide-y divide-slate-100 px-5 py-2 sm:px-8">
            {technologyGroups.map((group) => {
              const GroupIcon = group.icon;
              return (
                <div key={group.label} className="grid gap-3 py-5 sm:grid-cols-[190px_1fr] sm:items-center sm:gap-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf6ff] text-[#006cb5]">
                      <GroupIcon aria-hidden="true" className="text-lg" />
                    </span>
                    <p className="text-xs font-bold leading-5 text-[#071827]">
                      {group.label}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.technologies.map((technology) => {
                      const Icon = technologyIcons[technologyIndex++];
                      return (
                        <span
                          key={technology}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#d9e3f0] bg-[#f6fafd] px-2.5 py-2 text-[11px] font-semibold text-slate-700 transition hover:border-[#8bcaf0] hover:bg-[#eaf6ff]"
                        >
                          <Icon aria-hidden="true" className="text-[#006cb5]" />
                          {technology}
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
