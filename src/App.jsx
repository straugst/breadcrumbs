import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  ShieldCheck,
  Lock,
  HeartHandshake,
  FileText,
  UserPlus,
  KeyRound,
  Mail,
  MapPin,
  CalendarHeart,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  Globe2,
  Fingerprint,
  BadgeCheck,
  Link2,
  Eye,
  Sparkles,
  QrCode,
  Tags,
  History,
  SlidersHorizontal,
  DatabaseZap,
  MessageSquareHeart,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

const sampleProfiles = [
  {
    name: "Stephen T. Straughan",
    location: "Gold Coast, Queensland",
    children: "Charlie and Jackson",
    headline:
      "I have never stopped loving you. This page is here in case you ever come looking.",
    updated: "18 May 2026",
  },
  {
    name: "A parent waiting",
    location: "Australia",
    children: "My children",
    headline: "A safe, permanent place to find my words when you are ready.",
    updated: "18 May 2026",
  },
];

const suggestedAnchors = [
  "family nickname",
  "old suburb",
  "shared song",
  "pet name",
  "holiday memory",
  "sport or team",
  "school-era memory",
  "phrase you used to say",
];

const indexingChecklist = [
  "Dedicated public URL created",
  "Full name and name variants included",
  "Safe memory anchors added",
  "Public message is calm and non-inflammatory",
  "Private vault is locked and noindex",
  "Structured data generated",
  "Sitemap ready for submission",
  "Profile reviewed for legal/privacy risk",
];

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

function splitList(value) {
  return value
    .split(/[\n,]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function BreadcrumbsPage() {
  const [form, setForm] = useState({
    parentName: "Stephen Talbot Straughan",
    knownAs: "Steve, Stephen, Dad, Stephen Straughan, Stephen T. Straughan",
    childrenNames: "Charlie and Jackson",
    location: "Gold Coast, Queensland",
    formerLocations: "Burleigh Heads, Miami, South-East Queensland",
    memoryAnchors:
      "our old Gold Coast life, music, bikes, family holidays, Dad always waiting",
    publicMessage:
      "I have never stopped loving you. This page exists so that, if you ever come looking, you know there is a safe path back to me.",
    privateMessage:
      "This is where the deeper private letter, photos, videos, birthday messages, and memories would be preserved for my children behind a protected vault.",
    contactEmail: "",
    agree: false,
  });

  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState("seo");

  const nameVariants = useMemo(() => splitList(form.knownAs), [form.knownAs]);
  const memoryAnchorList = useMemo(
    () => splitList(form.memoryAnchors),
    [form.memoryAnchors]
  );
  const formerLocationList = useMemo(
    () => splitList(form.formerLocations),
    [form.formerLocations]
  );

  const slug = useMemo(
    () => slugify(form.parentName || "parent-profile"),
    [form.parentName]
  );
  const publicUrl = `https://breadcrumbs.org/parents/${slug}`;

  const seoTitle = useMemo(() => {
    const name = form.parentName || "Parent profile";
    const children = form.childrenNames
      ? ` — A message for ${form.childrenNames}`
      : " — A message for my children";
    return `${name}${children}`.slice(0, 68);
  }, [form.parentName, form.childrenNames]);

  const metaDescription = useMemo(() => {
    const name = form.parentName || "This parent";
    const location = form.location ? ` from ${form.location}` : "";
    const children = form.childrenNames ? ` for ${form.childrenNames}` : " for their children";
    return `${name}${location} has left a public breadcrumb and protected private messages${children}.`.slice(
      0,
      158
    );
  }, [form.parentName, form.location, form.childrenNames]);

  const searchPhrases = useMemo(() => {
    const name = form.parentName || "parent";
    const children = form.childrenNames || "my children";
    const location = form.location || "Australia";
    const variants = nameVariants.slice(0, 5);
    const anchors = memoryAnchorList.slice(0, 5);

    return [
      `${name}`,
      `${name} ${location}`,
      `message from ${name}`,
      `looking for my father ${name}`,
      `looking for my mother ${name}`,
      `${name} message for ${children}`,
      ...variants.map((variant) => `${variant} ${location}`),
      ...anchors.map((anchor) => `${name} ${anchor}`),
    ].filter(Boolean);
  }, [
    form.parentName,
    form.childrenNames,
    form.location,
    nameVariants,
    memoryAnchorList,
  ]);

  const structuredData = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      name: seoTitle,
      url: publicUrl,
      description: metaDescription,
      mainEntity: {
        "@type": "Person",
        name: form.parentName || "Parent",
        alternateName: nameVariants,
        homeLocation: form.location || "Australia",
        description: form.publicMessage,
      },
    }),
    [
      seoTitle,
      publicUrl,
      metaDescription,
      form.parentName,
      form.location,
      form.publicMessage,
      nameVariants,
    ]
  );

  const completion = useMemo(() => {
    const required = [
      form.parentName,
      form.knownAs,
      form.childrenNames,
      form.location,
      form.formerLocations,
      form.memoryAnchors,
      form.publicMessage,
      form.privateMessage,
      form.contactEmail,
    ];
    const filled = required.filter(Boolean).length + (form.agree ? 1 : 0);
    return Math.round((filled / 10) * 100);
  }, [form]);

  const indexScore = useMemo(() => {
    let score = 0;
    if (form.parentName.length > 5) score += 15;
    if (nameVariants.length >= 3) score += 15;
    if (form.location.length > 4) score += 10;
    if (formerLocationList.length >= 2) score += 10;
    if (memoryAnchorList.length >= 4) score += 15;
    if (form.publicMessage.length >= 80) score += 15;
    if (form.publicMessage.length <= 450) score += 5;
    if (form.privateMessage.length >= 80) score += 5;
    if (form.agree) score += 10;
    return Math.min(score, 100);
  }, [form, nameVariants.length, formerLocationList.length, memoryAnchorList.length]);

  useEffect(() => {
    document.title =
      "Breadcrumbs | A private message repository for alienated parents and children";

    const description =
      document.querySelector('meta[name="description"]') ||
      document.createElement("meta");
    description.setAttribute("name", "description");
    description.setAttribute(
      "content",
      "Breadcrumbs helps alienated parents create searchable public profile pages while preserving private messages for their children in a protected vault."
    );
    document.head.appendChild(description);

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Breadcrumbs",
      description:
        "A secure repository where alienated parents can leave discoverable breadcrumbs and private messages for their children.",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://breadcrumbs.org/search?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    });
    document.head.appendChild(script);

    return () => {
      if (script.parentNode) script.parentNode.removeChild(script);
    };
  }, []);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <main className="min-h-screen bg-[#f7f1e8] text-stone-950">
      <section className="relative overflow-hidden border-b border-stone-300 bg-[radial-gradient(circle_at_top_left,_#fff7ed,_#f7f1e8_42%,_#e7dccb)]">
        <div className="absolute inset-0 opacity-[0.08]" aria-hidden="true">
          <div className="absolute left-10 top-20 h-48 w-48 rounded-full border-[24px] border-stone-900" />
          <div className="absolute right-20 top-28 h-64 w-64 rounded-full border-[28px] border-stone-900" />
          <div className="absolute bottom-8 left-1/2 h-72 w-72 rounded-full border-[32px] border-stone-900" />
        </div>

        <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-stone-950 text-white shadow-lg">
              <ChevronRight className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xl font-black tracking-tight">Breadcrumbs</p>
              <p className="text-xs uppercase tracking-[0.25em] text-stone-600">
                Leave a path home
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-7 text-sm font-semibold text-stone-700 md:flex">
            <a href="#how" className="hover:text-stone-950">
              How it works
            </a>
            <a href="#discoverability" className="hover:text-stone-950">
              Discoverability
            </a>
            <a href="#register" className="hover:text-stone-950">
              Register
            </a>
            <a href="#safety" className="hover:text-stone-950">
              Safeguards
            </a>
          </div>
          <a href="#register">
            <Button className="rounded-full bg-stone-950 px-5 text-white hover:bg-stone-800">
              Create breadcrumb
            </Button>
          </a>
        </nav>

        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-6 pb-20 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-28 lg:pt-20">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-center"
          >
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-stone-300 bg-white/70 px-4 py-2 text-sm font-bold shadow-sm backdrop-blur">
              <Search className="h-4 w-4" />
              Searchable public profile. Protected private vault.
            </div>
            <h1 className="max-w-4xl text-5xl font-black leading-[0.94] tracking-tight text-stone-950 md:text-7xl">
              For the child who searches one day.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-stone-700 md:text-xl">
              Breadcrumbs helps alienated parents create a highly specific,
              indexable public profile page so their children can find them,
              while keeping the deeper letters, photos, memories and messages
              protected until the child is ready.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#register">
                <Button className="h-12 rounded-full bg-orange-600 px-7 text-base font-extrabold text-white shadow-xl shadow-orange-900/15 hover:bg-orange-700">
                  Start a parent profile
                </Button>
              </a>
              <a href="#child-finder">
                <Button
                  variant="outline"
                  className="h-12 rounded-full border-stone-400 bg-white/60 px-7 text-base font-extrabold text-stone-950 hover:bg-white"
                >
                  Find a parent
                </Button>
              </a>
            </div>
            <div className="mt-8 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                [Globe2, "Indexable parent page"],
                [Tags, "Name variants + anchors"],
                [Lock, "Private vault stays locked"],
              ].map(([Icon, label]) => (
                <div
                  key={label}
                  className="flex items-center gap-2 rounded-2xl bg-white/65 px-4 py-3 text-sm font-bold text-stone-800 shadow-sm backdrop-blur"
                >
                  <Icon className="h-4 w-4 text-orange-700" />
                  {label}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.55, delay: 0.12 }}
            className="relative"
          >
            <Card className="overflow-hidden rounded-[2rem] border-stone-300 bg-white/80 shadow-2xl backdrop-blur">
              <CardContent className="p-0">
                <div className="border-b border-stone-200 bg-stone-950 px-6 py-5 text-white">
                  <p className="text-sm font-bold uppercase tracking-[0.28em] text-orange-300">
                    Public breadcrumb preview
                  </p>
                  <h2 className="mt-2 text-3xl font-black">
                    When they search your name
                  </h2>
                </div>
                <div className="space-y-5 p-6">
                  <div className="rounded-3xl border border-stone-200 bg-[#fbf7ef] p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-bold uppercase tracking-[0.22em] text-stone-500">
                          Parent profile
                        </p>
                        <h3 className="mt-1 text-2xl font-black">
                          {form.parentName || "Parent name"}
                        </h3>
                        <p className="mt-1 flex items-center gap-2 text-sm text-stone-600">
                          <MapPin className="h-4 w-4" />{" "}
                          {form.location || "General location"}
                        </p>
                      </div>
                      <div className="rounded-full bg-orange-100 px-3 py-1 text-xs font-black uppercase tracking-widest text-orange-800">
                        Indexed
                      </div>
                    </div>
                    <p className="mt-5 text-lg font-bold leading-7 text-stone-850">
                      “{form.publicMessage || "A short public message appears here."}”
                    </p>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl bg-white p-4 shadow-sm">
                        <p className="text-xs font-bold uppercase tracking-widest text-stone-500">
                          Name variants
                        </p>
                        <p className="mt-1 text-sm font-semibold">
                          {nameVariants.slice(0, 4).join(" · ") ||
                            "Add nicknames and variants"}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-white p-4 shadow-sm">
                        <p className="text-xs font-bold uppercase tracking-widest text-stone-500">
                          Memory anchors
                        </p>
                        <p className="mt-1 text-sm font-semibold">
                          {memoryAnchorList.slice(0, 4).join(" · ") ||
                            "Add safe recognisable memories"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-3xl border border-orange-200 bg-orange-50 p-5">
                    <div className="flex gap-3">
                      <AlertTriangle className="mt-1 h-5 w-5 flex-none text-orange-700" />
                      <div>
                        <p className="font-black text-stone-950">
                          Important privacy rule
                        </p>
                        <p className="mt-1 text-sm leading-6 text-stone-700">
                          Public search pages should contain only safe,
                          consented, non-inflammatory information. Private
                          messages are protected and are not published for
                          search engines to crawl.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.28em] text-orange-700">
            How Breadcrumbs works
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
            A public trail. A private message. A safe return point.
          </h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {[
            [
              UserPlus,
              "Register",
              "Create a parent profile with your name, location, and safe public identifiers your child may search for.",
            ],
            [
              DatabaseZap,
              "Build discoverability",
              "Add name variants, former locations, memory anchors and child-search phrases.",
            ],
            [
              Lock,
              "Store the private vault",
              "Keep letters, photos, videos, timelines and memories behind a verification layer.",
            ],
            [
              HeartHandshake,
              "Let them arrive gently",
              "A child who finds the page can request access, send a message, or simply read at their own pace.",
            ],
          ].map(([Icon, title, copy], index) => (
            <motion.div
              key={title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <Card className="h-full rounded-[1.75rem] border-stone-300 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-950 text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-black">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-stone-650">{copy}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section
        id="discoverability"
        className="border-y border-stone-300 bg-[#efe4d1] px-6 py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-orange-700">
              Discoverability engine
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
              Improve the chance that the right child finds the right parent.
            </h2>
            <p className="mt-5 text-lg leading-8 text-stone-700">
              The strongest search model is not keyword stuffing. It is a
              carefully structured public page that matches the real phrases,
              names, memories and places a child may search later.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <Card className="rounded-[2rem] border-stone-300 bg-white shadow-xl">
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2">
                  {[
                    ["seo", "SEO Builder", SlidersHorizontal],
                    ["phrases", "Search Phrases", Search],
                    ["schema", "Structured Data", FileText],
                  ].map(([key, label, Icon]) => (
                    <button
                      key={key}
                      onClick={() => setActiveTab(key)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-black transition ${
                        activeTab === key
                          ? "bg-stone-950 text-white"
                          : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {label}
                    </button>
                  ))}
                </div>

                {activeTab === "seo" && (
                  <div className="mt-6 space-y-4">
                    <SeoRow icon={Link2} label="Public URL" value={publicUrl} />
                    <SeoRow icon={FileText} label="Title tag" value={seoTitle} />
                    <SeoRow
                      icon={Eye}
                      label="Meta description"
                      value={metaDescription}
                    />
                    <SeoRow
                      icon={Tags}
                      label="Name variants"
                      value={nameVariants.join(", ") || "Not added"}
                    />
                    <SeoRow
                      icon={History}
                      label="Former locations"
                      value={formerLocationList.join(", ") || "Not added"}
                    />
                  </div>
                )}

                {activeTab === "phrases" && (
                  <div className="mt-6 space-y-3">
                    {searchPhrases.slice(0, 12).map((phrase) => (
                      <div
                        key={phrase}
                        className="rounded-2xl border border-stone-200 bg-[#fbf7ef] px-4 py-3 text-sm font-bold text-stone-800"
                      >
                        {phrase}
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "schema" && (
                  <pre className="mt-6 max-h-[430px] overflow-auto rounded-3xl bg-stone-950 p-5 text-xs leading-6 text-orange-100">
                    {JSON.stringify(structuredData, null, 2)}
                  </pre>
                )}
              </CardContent>
            </Card>

            <div className="grid gap-6">
              <Card className="rounded-[2rem] border-stone-300 bg-white shadow-xl">
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-black uppercase tracking-[0.22em] text-stone-500">
                        Indexability score
                      </p>
                      <h3 className="mt-1 text-3xl font-black">
                        {indexScore}% search-ready
                      </h3>
                    </div>
                    <div className="relative h-24 w-24 rounded-full bg-stone-100">
                      <div className="absolute inset-3 flex items-center justify-center rounded-full bg-white text-xl font-black text-orange-700 shadow-inner">
                        {indexScore}
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 h-3 overflow-hidden rounded-full bg-stone-200">
                    <div
                      className="h-full rounded-full bg-orange-600 transition-all"
                      style={{ width: `${indexScore}%` }}
                    />
                  </div>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {indexingChecklist.map((item, index) => {
                      const complete =
                        index <
                        Math.round((indexScore / 100) * indexingChecklist.length);
                      return (
                        <div
                          key={item}
                          className={`flex gap-2 rounded-2xl p-3 text-sm font-bold ${
                            complete
                              ? "bg-orange-50 text-stone-800"
                              : "bg-stone-100 text-stone-500"
                          }`}
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 flex-none ${
                              complete ? "text-orange-700" : "text-stone-400"
                            }`}
                          />
                          {item}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-6 md:grid-cols-2">
                <Card className="rounded-[2rem] border-stone-300 bg-stone-950 text-white shadow-xl">
                  <CardContent className="p-6">
                    <BadgeCheck className="h-8 w-8 text-orange-300" />
                    <h3 className="mt-4 text-2xl font-black">
                      Verification layer
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-stone-300">
                      Add identity checks, manual review, court-order warnings,
                      and impersonation prevention before public pages go live.
                    </p>
                  </CardContent>
                </Card>
                <Card className="rounded-[2rem] border-stone-300 bg-white shadow-xl">
                  <CardContent className="p-6">
                    <QrCode className="h-8 w-8 text-orange-700" />
                    <h3 className="mt-4 text-2xl font-black">
                      Offline breadcrumb
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-stone-700">
                      Generate a printable QR card for memory boxes, letters,
                      photo albums, trusted relatives and legacy records.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="child-finder"
        className="border-b border-stone-300 bg-stone-950 px-6 py-20 text-white lg:px-8"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-orange-300">
              Child finder
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
              Search by the details you remember.
            </h2>
            <p className="mt-5 text-lg leading-8 text-stone-300">
              The child-facing search is designed for fragments: a parent’s
              name, a suburb, a school memory, a nickname, a date, or a phrase
              they may remember from childhood.
            </p>
          </div>
          <Card className="rounded-[2rem] border-white/10 bg-white/10 text-white shadow-2xl backdrop-blur">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-stone-950">
                <Search className="h-5 w-5 text-stone-500" />
                <input
                  className="w-full bg-transparent text-base font-semibold outline-none placeholder:text-stone-400"
                  placeholder="Search parent name, location, nickname or memory..."
                />
              </div>
              <div className="mt-5 space-y-3">
                {sampleProfiles.map((profile) => (
                  <div
                    key={profile.name}
                    className="rounded-3xl border border-white/10 bg-white/10 p-5"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-xl font-black">{profile.name}</h3>
                        <p className="mt-1 text-sm text-stone-300">
                          {profile.location} · For {profile.children}
                        </p>
                      </div>
                      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-orange-300">
                        <CalendarHeart className="h-4 w-4" /> Updated{" "}
                        {profile.updated}
                      </p>
                    </div>
                    <p className="mt-4 text-stone-100">{profile.headline}</p>
                    <Button className="mt-5 rounded-full bg-white text-stone-950 hover:bg-orange-100">
                      Open breadcrumb
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section
        id="register"
        className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[0.88fr_1.12fr] lg:px-8"
      >
        <div className="lg:sticky lg:top-8 lg:h-fit">
          <p className="text-sm font-black uppercase tracking-[0.28em] text-orange-700">
            Register a parent profile
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
            Create the breadcrumb your child can find.
          </h2>
          <p className="mt-5 text-lg leading-8 text-stone-700">
            This prototype captures the improved data model: public searchable
            details, name variants, memory anchors, a careful public message, a
            protected vault message, and basic contact details.
          </p>

          <Card className="mt-7 rounded-[1.75rem] border-stone-300 bg-white shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <p className="font-black">Profile readiness</p>
                <p className="font-black text-orange-700">{completion}%</p>
              </div>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-stone-200">
                <div
                  className="h-full rounded-full bg-orange-600 transition-all"
                  style={{ width: `${completion}%` }}
                />
              </div>
              <div className="mt-5 space-y-3 text-sm text-stone-700">
                <p className="flex gap-2">
                  <CheckCircle2 className="h-5 w-5 text-orange-700" /> Public
                  page should be factual, loving and non-defamatory.
                </p>
                <p className="flex gap-2">
                  <CheckCircle2 className="h-5 w-5 text-orange-700" /> Private
                  vault can hold the fuller emotional record.
                </p>
                <p className="flex gap-2">
                  <CheckCircle2 className="h-5 w-5 text-orange-700" /> Search
                  fields should match what a child may actually type.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-5 rounded-[1.75rem] border-orange-200 bg-orange-50 shadow-sm">
            <CardContent className="p-6">
              <Sparkles className="h-7 w-7 text-orange-700" />
              <h3 className="mt-3 text-xl font-black">Memory anchor prompts</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {suggestedAnchors.map((anchor) => (
                  <span
                    key={anchor}
                    className="rounded-full bg-white px-3 py-2 text-xs font-black uppercase tracking-wider text-stone-700 shadow-sm"
                  >
                    {anchor}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="rounded-[2rem] border-stone-300 bg-white shadow-xl">
          <CardContent className="p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <Field
                  label="Parent full name"
                  value={form.parentName}
                  onChange={(v) => handleChange("parentName", v)}
                  placeholder="e.g. Stephen Talbot Straughan"
                />
                <Field
                  label="Known as / name variants"
                  value={form.knownAs}
                  onChange={(v) => handleChange("knownAs", v)}
                  placeholder="Steve, Dad, former surname, initials"
                />
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                <Field
                  label="Children’s names or initials"
                  value={form.childrenNames}
                  onChange={(v) => handleChange("childrenNames", v)}
                  placeholder="Use only what is safe to publish"
                />
                <Field
                  label="Contact email"
                  type="email"
                  value={form.contactEmail}
                  onChange={(v) => handleChange("contactEmail", v)}
                  placeholder="Used for account and access requests"
                />
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                <Field
                  label="General current location"
                  value={form.location}
                  onChange={(v) => handleChange("location", v)}
                  placeholder="e.g. Gold Coast, Queensland"
                />
                <Field
                  label="Former locations / suburbs"
                  value={form.formerLocations}
                  onChange={(v) => handleChange("formerLocations", v)}
                  placeholder="Places your child may search"
                />
              </div>
              <TextArea
                label="Safe memory anchors"
                value={form.memoryAnchors}
                onChange={(v) => handleChange("memoryAnchors", v)}
                placeholder="Nicknames, songs, pets, suburbs, holidays, teams, phrases or memories only your child may recognise."
                helper="These improve recognition and search matching. Avoid precise addresses, schools, live locations or sensitive child details."
              />
              <TextArea
                label="Public breadcrumb message"
                value={form.publicMessage}
                onChange={(v) => handleChange("publicMessage", v)}
                placeholder="A short, calm, searchable message your child can safely read if they find your page."
                helper="This appears on the public profile and may be indexed by search engines."
              />
              <TextArea
                label="Private vault message"
                value={form.privateMessage}
                onChange={(v) => handleChange("privateMessage", v)}
                placeholder="The deeper letter you want preserved for your child, protected from search engines and the public."
                helper="This stays locked behind verification and should not be included in SEO metadata."
              />

              <div className="rounded-3xl border border-stone-200 bg-[#fbf7ef] p-5">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={form.agree}
                    onChange={(e) => handleChange("agree", e.target.checked)}
                    className="mt-1 h-5 w-5 accent-orange-600"
                  />
                  <span className="text-sm leading-6 text-stone-700">
                    I confirm that the public content is truthful, non-abusive,
                    court-aware, privacy-safe, and not intended to harass, shame,
                    track or pressure any child or other parent.
                  </span>
                </label>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  type="submit"
                  className="h-12 rounded-full bg-orange-600 px-7 text-base font-extrabold text-white hover:bg-orange-700"
                >
                  Save prototype profile
                </Button>
                {saved && (
                  <p className="flex items-center gap-2 text-sm font-bold text-green-700">
                    <CheckCircle2 className="h-5 w-5" /> Prototype profile saved
                    in this session.
                  </p>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </section>

      <section id="safety" className="bg-white px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-orange-700">
              Safeguards
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
              Designed for contact, not conflict.
            </h2>
            <p className="mt-5 text-lg leading-8 text-stone-700">
              Breadcrumbs should be built around dignity, privacy and lawful
              use. The system should never become a pressure tool, surveillance
              tool, or public litigation platform.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              [
                ShieldCheck,
                "Moderated public pages",
                "Public profiles are screened for defamatory, abusive, identifying or legally risky content before indexing.",
              ],
              [
                Fingerprint,
                "Identity-aware access",
                "Private vault access is gated through verification, consent settings, and an audit trail.",
              ],
              [
                KeyRound,
                "Encryption-ready vault",
                "Letters, media and timelines are designed to sit behind protected storage rather than public search.",
              ],
              [
                Mail,
                "Low-pressure contact",
                "Children can read first, save the page, request access, or send a message without being forced into contact.",
              ],
              [
                Lock,
                "Minor privacy controls",
                "Precise addresses, school details, live locations and sensitive child information should be blocked from public pages.",
              ],
              [
                AlertTriangle,
                "Order-aware warnings",
                "Users are warned not to breach court orders, protection orders, parenting orders or communication restrictions.",
              ],
              [
                MessageSquareHeart,
                "Milestone messages",
                "Parents can store birthday, graduation and future-life messages without making them public.",
              ],
              [
                Globe2,
                "Search-safe publishing",
                "The public page is crawlable while the private vault is noindex, locked and excluded from metadata.",
              ],
            ].map(([Icon, title, copy]) => (
              <Card
                key={title}
                className="rounded-[1.75rem] border-stone-200 bg-[#fbf7ef] shadow-sm"
              >
                <CardContent className="p-6">
                  <Icon className="h-7 w-7 text-orange-700" />
                  <h3 className="mt-4 text-xl font-black">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-stone-650">{copy}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        id="seo"
        className="mx-auto grid max-w-7xl gap-8 px-6 py-20 lg:grid-cols-[1fr_1fr] lg:px-8"
      >
        <div>
          <p className="text-sm font-black uppercase tracking-[0.28em] text-orange-700">
            Search strategy
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
            Make the public page findable without exposing the private message.
          </h2>
          <p className="mt-5 text-lg leading-8 text-stone-700">
            The goal is not to manipulate search results. The goal is to publish
            useful, accurate, indexable public profile pages that search engines
            can understand.
          </p>
        </div>
        <div className="space-y-4">
          {[
            "One public profile page per parent with a clean URL, e.g. /parents/stephen-talbot-straughan.",
            "Unique title tag and meta description including the parent’s full name and general location.",
            "ProfilePage and Person structured data on each public parent profile.",
            "Name variants, old suburbs, safe memories and recognisable phrases embedded naturally.",
            "A private vault marked noindex, password-protected, and excluded from public metadata.",
            "Sitemap submission, Search Console verification, HTTPS, fast loading and accessible HTML content.",
          ].map((item) => (
            <div
              key={item}
              className="flex gap-3 rounded-3xl border border-stone-300 bg-white p-5 shadow-sm"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-orange-700" />
              <p className="font-semibold leading-6 text-stone-750">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-stone-300 bg-stone-950 px-6 py-10 text-white lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-2xl font-black">Breadcrumbs</p>
            <p className="mt-1 text-sm text-stone-400">
              A path home, preserved carefully.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm font-semibold text-stone-300">
            <a href="#how" className="hover:text-white">
              How it works
            </a>
            <span>·</span>
            <a href="#discoverability" className="hover:text-white">
              Discoverability
            </a>
            <span>·</span>
            <a href="#register" className="hover:text-white">
              Register
            </a>
            <span>·</span>
            <a href="#safety" className="hover:text-white">
              Safeguards
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <label className="block">
      <span className="text-sm font-black uppercase tracking-widest text-stone-600">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 h-12 w-full rounded-2xl border border-stone-300 bg-[#fbf7ef] px-4 font-semibold outline-none ring-orange-600 transition placeholder:text-stone-400 focus:ring-2"
      />
    </label>
  );
}

function TextArea({ label, value, onChange, placeholder, helper }) {
  return (
    <label className="block">
      <span className="text-sm font-black uppercase tracking-widest text-stone-600">
        {label}
      </span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={5}
        className="mt-2 w-full rounded-2xl border border-stone-300 bg-[#fbf7ef] px-4 py-3 font-semibold leading-6 outline-none ring-orange-600 transition placeholder:text-stone-400 focus:ring-2"
      />
      {helper && (
        <span className="mt-2 block text-xs font-semibold leading-5 text-stone-500">
          {helper}
        </span>
      )}
    </label>
  );
}

function SeoRow({ icon: Icon, label, value }) {
  return (
    <div className="rounded-3xl border border-stone-200 bg-[#fbf7ef] p-4">
      <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-stone-500">
        <Icon className="h-4 w-4 text-orange-700" />
        {label}
      </div>
      <p className="mt-2 break-words text-sm font-bold leading-6 text-stone-800">
        {value}
      </p>
    </div>
  );
}
