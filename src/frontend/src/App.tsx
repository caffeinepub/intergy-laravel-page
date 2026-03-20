import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  Facebook,
  GitMerge,
  Globe,
  Layers,
  LayoutTemplate,
  Linkedin,
  Loader2,
  Lock,
  Mail,
  Menu,
  Phone,
  RefreshCw,
  Rocket,
  Server,
  Shield,
  ShoppingCart,
  Star,
  TrendingUp,
  Twitter,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

/* ──────────────────────────────────────────────────────────
   DATA
────────────────────────────────────────────────────────── */
const SERVICES = [
  {
    icon: Globe,
    title: "Custom Web Applications",
    description:
      "Bespoke Laravel applications built to your exact specifications. From complex business logic to pixel-perfect interfaces, we craft scalable solutions that grow with you.",
  },
  {
    icon: Zap,
    title: "API Development & Integration",
    description:
      "RESTful and GraphQL APIs that connect your systems seamlessly. We design robust, well-documented APIs that developers love to work with.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Solutions",
    description:
      "High-performance online stores built on Laravel with Stripe, PayPal, and local payment gateway integrations. Optimised for conversion and scale.",
  },
  {
    icon: GitMerge,
    title: "System Integrations",
    description:
      "Connect your ERP, CRM, and third-party platforms with Laravel middleware that handles data transformation, scheduling, and error recovery gracefully.",
  },
  {
    icon: Cloud,
    title: "SaaS Platform Development",
    description:
      "Multi-tenant SaaS platforms with subscription billing, role-based access, analytics dashboards, and the scalability to serve thousands of users.",
  },
  {
    icon: RefreshCw,
    title: "Legacy System Modernisation",
    description:
      "Transform aging PHP or .NET codebases into clean, maintainable Laravel applications—without disrupting your operations. We migrate safely, progressively.",
  },
];

const BENEFITS = [
  {
    icon: Code2,
    title: "Elegant Syntax",
    desc: "Expressive, readable code that reduces development time and maintenance overhead.",
  },
  {
    icon: Zap,
    title: "Robust APIs",
    desc: "First-class API support with rate limiting, versioning, and authentication built in.",
  },
  {
    icon: Database,
    title: "Eloquent ORM",
    desc: "Powerful database abstraction with relationships, scopes, and query optimisation.",
  },
  {
    icon: LayoutTemplate,
    title: "Blade Templates",
    desc: "Lightweight, fast-rendering templates with components, directives, and inheritance.",
  },
  {
    icon: Lock,
    title: "Built-in Auth",
    desc: "Authentication and authorisation scaffolding—secure by default, customisable by design.",
  },
  {
    icon: TrendingUp,
    title: "Highly Scalable",
    desc: "Queue workers, caching layers, and horizontal scaling make Laravel production-ready.",
  },
  {
    icon: Shield,
    title: "Battle-Tested",
    desc: "Used by companies like GitHub, Twitch, and thousands of enterprises worldwide.",
  },
  {
    icon: Layers,
    title: "Modern MVC",
    desc: "Clean separation of concerns keeps your codebase organised and easy to onboard.",
  },
];

const CASE_STUDIES = [
  {
    image: "/assets/generated/case-study-medical.dim_600x400.jpg",
    title: "HealthTrack Patient Portal",
    tags: ["Laravel", "REST API", "MySQL"],
    description:
      "A secure patient management portal handling 50,000+ records with real-time appointment scheduling, telehealth integration, and HIPAA-compliant data handling.",
  },
  {
    image: "/assets/generated/case-study-retail.dim_600x400.jpg",
    title: "RetailMax E-Commerce Platform",
    tags: ["Laravel", "Stripe", "Vue.js"],
    description:
      "A full-featured e-commerce platform processing $2M+ monthly with multi-store management, automated inventory sync, and a custom loyalty rewards engine.",
  },
  {
    image: "/assets/generated/case-study-logistics.dim_600x400.jpg",
    title: "LogiTrack Fleet Management",
    tags: ["Laravel", "Real-time", "API"],
    description:
      "End-to-end fleet tracking system with live GPS integration, automated dispatch scheduling, driver behaviour reporting, and fuel cost analytics.",
  },
];

const TESTIMONIALS = [
  {
    photo: "/assets/generated/testimonial-1.dim_150x150.jpg",
    name: "Sarah Chen",
    role: "CTO, HealthTrack",
    quote:
      "The Laravel application Intergy built transformed our operations completely. The API integration alone saved us 10+ hours per week. I'd recommend them without hesitation.",
  },
  {
    photo: "/assets/generated/testimonial-2.dim_150x150.jpg",
    name: "Marcus Williams",
    role: "CEO, RetailMax",
    quote:
      "Their team delivered our e-commerce platform on time and on budget. The codebase is clean, well-documented, and genuinely a joy to work with. Exceptional quality.",
  },
  {
    photo: "/assets/generated/testimonial-3.dim_150x150.jpg",
    name: "Priya Sharma",
    role: "Product Manager, LogiTrack",
    quote:
      "Intergy's Laravel expertise rescued our failing project. They diagnosed the issues in days and rebuilt it properly within 6 weeks. Absolutely outstanding work.",
  },
];

const STATS = [
  { value: "20+", label: "Years Experience" },
  { value: "150+", label: "Laravel Projects" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "24/7", label: "Support Available" },
];

const PROCESS_STEPS = [
  {
    number: "01",
    icon: Compass,
    title: "Discovery",
    description:
      "We dive deep into your business goals, constraints, and user needs to map out exactly what needs to be built—and why.",
  },
  {
    number: "02",
    icon: Server,
    title: "Architecture",
    description:
      "Our senior engineers design a scalable, maintainable system architecture tailored to your workload and future growth.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Development",
    description:
      "We build iteratively in two-week sprints with full transparency—daily updates, clean code, and thorough test coverage throughout.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch",
    description:
      "Zero-downtime deployment, thorough QA, and ongoing support to ensure your application performs flawlessly in production.",
  },
];

const FOOTER_QUICK_LINKS = [
  { label: "About Us", href: "https://www.intergy.com.au/about/" },
  { label: "Our Work", href: "#case-studies" },
  { label: "Blog", href: "https://www.intergy.com.au/blog/" },
  { label: "Careers", href: "https://www.intergy.com.au/careers/" },
  { label: "Contact", href: "#contact" },
];

const FOOTER_SERVICE_LINKS = [
  { label: "Laravel Development", href: "#services" },
  { label: "API Development", href: "#services" },
  { label: "E-Commerce", href: "#services" },
  { label: "SaaS Platforms", href: "#services" },
  { label: "System Integration", href: "#services" },
];

/* ──────────────────────────────────────────────────────────
   APP
────────────────────────────────────────────────────────── */
export default function App() {
  const { actor } = useActor();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(false);
    try {
      if (!actor) throw new Error("Not connected");
      await actor.submitContactForm(
        formData.name,
        formData.email,
        formData.phone,
        formData.company,
        formData.message,
      );
      setSubmitted(true);
      toast.success("Message sent! We'll be in touch within one business day.");
    } catch {
      setSubmitError(true);
      toast.error(
        "Something went wrong. Please try again or call us directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Benefits", href: "#benefits" },
    { label: "Case Studies", href: "#case-studies" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-background font-sans">
      <Toaster richColors position="top-right" />

      {/* ── NAVIGATION ── */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="/" className="flex items-center shrink-0">
              <img
                src="/assets/generated/intergy-logo-transparent.dim_300x80.png"
                alt="Intergy"
                className="h-10 w-auto"
              />
            </a>

            {/* Desktop nav */}
            <nav
              className="hidden md:flex items-center gap-6"
              aria-label="Main navigation"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid={`nav.${link.label.toLowerCase().replace(" ", "-")}.link`}
                  className="text-sm font-medium text-muted-foreground hover:text-brand-600 transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-brand-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full" />
                </a>
              ))}
            </nav>

            {/* CTA cluster */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href="tel:1300739117"
                className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-brand-600 transition-colors"
              >
                <Phone size={15} />
                1300 739 117
              </a>
              <Button
                data-ocid="nav.get_quote.primary_button"
                asChild
                className="rounded-full bg-brand-600 hover:bg-brand-700 text-white px-5 h-9 text-sm shadow-sm hover:shadow-md transition-all"
              >
                <a href="#contact">Get a Quote</a>
              </Button>
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              data-ocid="nav.mobile_menu.toggle"
              className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-brand-50 transition-colors"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-white px-4 pb-5">
            <nav className="flex flex-col gap-1 pt-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid={`nav.mobile.${link.label.toLowerCase()}.link`}
                  className="text-sm font-medium text-foreground hover:text-brand-600 hover:bg-brand-50 transition-colors py-2.5 px-3 rounded-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 pt-4 border-t border-border flex flex-col gap-3">
              <a
                href="tel:1300739117"
                className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-brand-600 transition-colors px-3"
              >
                <Phone size={15} className="text-brand-500" />
                1300 739 117
              </a>
              <Button
                type="button"
                data-ocid="nav.mobile.get_quote.primary_button"
                className="rounded-xl bg-brand-600 hover:bg-brand-700 text-white w-full shadow-sm"
                onClick={() => {
                  setMobileMenuOpen(false);
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Get a Quote
              </Button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ── HERO ── */}
        <section className="relative overflow-hidden bg-hero-gradient">
          {/* Dot pattern overlay */}
          <div className="absolute inset-0 bg-dot-pattern opacity-60" />

          {/* Decorative orb */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-brand-400/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-brand-300/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left copy */}
              <div className="animate-fade-up">
                {/* Shimmer badge */}
                <div className="inline-flex items-center gap-2 bg-white border border-brand-200 text-brand-700 text-sm font-semibold px-4 py-2 rounded-full mb-7 shadow-sm shimmer">
                  <Star
                    size={14}
                    className="fill-brand-500 text-brand-500 shrink-0"
                  />
                  Expert Laravel Developers · Sydney, Australia
                </div>

                <h1
                  className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-navy mb-6"
                  style={{ letterSpacing: "-0.03em" }}
                >
                  Build Powerful
                  <span className="block text-brand-600">Laravel Apps</span>
                  That Scale.
                </h1>

                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-9 max-w-xl">
                  Intergy is a Sydney-based technology company with 20+ years of
                  experience crafting high-performance Laravel applications for
                  Australian businesses. From startup MVPs to enterprise-grade
                  platforms, we build software that scales.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    data-ocid="hero.consultation.primary_button"
                    asChild
                    size="lg"
                    className="bg-brand-600 hover:bg-brand-700 text-white rounded-xl px-8 h-13 text-base font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <a href="#contact">
                      Get a Free Consultation
                      <ArrowRight size={18} className="ml-2" />
                    </a>
                  </Button>
                  <Button
                    data-ocid="hero.view_work.secondary_button"
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-2 border-brand-300 text-brand-700 hover:bg-brand-50 hover:border-brand-500 rounded-xl px-8 h-13 text-base font-semibold transition-all duration-200"
                  >
                    <a href="#case-studies">View Our Work</a>
                  </Button>
                </div>

                {/* Social proof strip */}
                <div className="flex items-center gap-4 mt-10 pt-8 border-t border-brand-200/60">
                  <div className="flex -space-x-2">
                    {[
                      "/assets/generated/testimonial-1.dim_150x150.jpg",
                      "/assets/generated/testimonial-2.dim_150x150.jpg",
                      "/assets/generated/testimonial-3.dim_150x150.jpg",
                    ].map((src) => (
                      <img
                        key={src}
                        src={src}
                        alt=""
                        className="w-9 h-9 rounded-full ring-2 ring-white object-cover"
                      />
                    ))}
                  </div>
                  <div>
                    <div className="flex gap-0.5 mb-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          size={13}
                          className="fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      <span className="font-semibold text-navy">
                        150+ projects
                      </span>{" "}
                      delivered for Australian businesses
                    </p>
                  </div>
                </div>
              </div>

              {/* Right image */}
              <div
                className="relative flex justify-center lg:justify-end animate-fade-up"
                style={{ animationDelay: "150ms" }}
              >
                {/* Background orb behind image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-80 h-80 bg-brand-400/20 rounded-full blur-3xl" />
                </div>

                <div className="relative rounded-2xl overflow-hidden shadow-2xl w-full max-w-[520px] aspect-[4/3]">
                  <img
                    src="/assets/generated/team-collaboration.dim_700x467.jpg"
                    alt="Team of developers collaborating on a Laravel project"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent" />
                </div>

                {/* Floating badge */}
                <div className="absolute -bottom-5 left-4 bg-white rounded-2xl shadow-card-hover px-5 py-3.5 flex items-center gap-3 border border-brand-100">
                  <div className="w-11 h-11 rounded-xl bg-brand-100 flex items-center justify-center">
                    <CheckCircle2 size={22} className="text-brand-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">
                      Projects Delivered
                    </p>
                    <p className="font-display font-bold text-navy text-xl leading-tight">
                      150+
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section
          id="services"
          className="bg-white py-16 md:py-24 section-wave-top"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <Badge className="bg-brand-100 text-brand-700 border-brand-200 mb-4 font-semibold">
                What We Build
              </Badge>
              <h2
                className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-navy mb-5"
                style={{ letterSpacing: "-0.02em" }}
              >
                Our Laravel Services
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
                From greenfield projects to complex legacy migrations, our
                Laravel specialists deliver solutions that work—and last.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service, i) => (
                <div
                  key={service.title}
                  data-ocid={`services.item.${i + 1}`}
                  className="group bg-white border border-border border-l-4 border-l-transparent hover:border-l-brand-500 rounded-2xl p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-250"
                >
                  <div className="w-14 h-14 rounded-xl bg-brand-100 flex items-center justify-center mb-5 group-hover:bg-gradient-to-br group-hover:from-brand-500 group-hover:to-brand-700 transition-all duration-200">
                    <service.icon
                      size={26}
                      className="text-brand-600 group-hover:text-white transition-colors"
                    />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-navy mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── BENEFITS ── */}
        <section id="benefits" className="bg-muted py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <Badge className="bg-brand-100 text-brand-700 border-brand-200 mb-4 font-semibold">
                Framework Advantages
              </Badge>
              <h2
                className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-navy mb-5"
                style={{ letterSpacing: "-0.02em" }}
              >
                Why Laravel?
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
                Laravel is the world's most popular PHP framework for good
                reason. Here's why we recommend it for your project.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {BENEFITS.map((b, i) => (
                <div
                  key={b.title}
                  data-ocid={`benefits.item.${i + 1}`}
                  className="group bg-white rounded-2xl p-5 shadow-card border border-border hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="w-11 h-11 rounded-xl bg-brand-100 flex items-center justify-center mb-3.5 group-hover:bg-brand-600 transition-colors duration-200">
                    <b.icon
                      size={22}
                      className="text-brand-600 group-hover:text-white transition-colors"
                    />
                  </div>
                  <h3 className="font-display font-semibold text-base text-navy mb-1.5">
                    {b.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CASE STUDIES ── */}
        <section id="case-studies" className="bg-white py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <Badge className="bg-brand-100 text-brand-700 border-brand-200 mb-4 font-semibold">
                Our Work
              </Badge>
              <h2
                className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-navy mb-5"
                style={{ letterSpacing: "-0.02em" }}
              >
                Featured Laravel Projects
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
                Real projects. Real results. See how we've helped Australian
                businesses build software that makes a difference.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CASE_STUDIES.map((cs, i) => (
                <article
                  key={cs.title}
                  data-ocid={`case-studies.item.${i + 1}`}
                  className="group bg-white border border-border rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-250"
                >
                  <div className="aspect-[16/9] overflow-hidden relative">
                    <img
                      src={cs.image}
                      alt={cs.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Hover overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-navy/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                      <div className="flex flex-wrap gap-1.5">
                        {cs.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-semibold bg-white/20 backdrop-blur-sm text-white px-2.5 py-0.5 rounded-full border border-white/30"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {cs.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium bg-brand-100 text-brand-700 px-2.5 py-0.5 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-display font-semibold text-lg text-navy mb-2">
                      {cs.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {cs.description}
                    </p>
                    <a
                      href="#contact"
                      data-ocid={`case-studies.view.${i + 1}.link`}
                      className="inline-flex items-center gap-1.5 text-brand-600 font-semibold text-sm hover:text-brand-700 hover:gap-2.5 transition-all group/link"
                    >
                      View Case Study
                      <ChevronRight
                        size={16}
                        className="group-hover/link:translate-x-0.5 transition-transform"
                      />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section
          id="testimonials"
          className="bg-testimonials-gradient py-16 md:py-24"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <Badge className="bg-white text-brand-700 border-brand-200 mb-4 font-semibold">
                Client Stories
              </Badge>
              <h2
                className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-navy mb-5"
                style={{ letterSpacing: "-0.02em" }}
              >
                What Our Clients Say
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                We measure success by the outcomes we create for our clients.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t, i) => (
                <div
                  key={t.name}
                  data-ocid={`testimonials.item.${i + 1}`}
                  className="bg-white rounded-2xl shadow-card p-6 flex flex-col gap-4 relative overflow-hidden border-t-4 border-t-brand-500"
                >
                  {/* Decorative quote mark */}
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-4 font-display text-8xl leading-none text-brand-100 select-none pointer-events-none"
                  >
                    &ldquo;
                  </span>

                  <div className="flex gap-0.5 relative">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        size={16}
                        className="fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>

                  <blockquote className="text-sm text-muted-foreground leading-relaxed flex-1 relative z-10">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>

                  <div className="flex items-center gap-3 pt-3 border-t border-border">
                    <img
                      src={t.photo}
                      alt={t.name}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-brand-200"
                    />
                    <div>
                      <p className="font-semibold text-navy text-sm">
                        {t.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── STATS BAR ── */}
        <section className="relative bg-brand-600 py-14 overflow-hidden">
          {/* Inner dot pattern */}
          <div className="absolute inset-0 bg-stats-overlay" />
          {/* Inner glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-700/50 via-transparent to-brand-700/50 pointer-events-none" />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  data-ocid={`stats.item.${i + 1}`}
                  className="text-center animate-fade-up"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <p
                    className="font-display font-extrabold text-5xl text-white mb-1.5"
                    style={{ letterSpacing: "-0.02em" }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-brand-100 text-sm font-medium tracking-wide uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROCESS ── */}
        <section id="process" className="bg-white py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <Badge className="bg-brand-100 text-brand-700 border-brand-200 mb-4 font-semibold">
                How We Work
              </Badge>
              <h2
                className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-navy mb-5"
                style={{ letterSpacing: "-0.02em" }}
              >
                Our Process
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
                Four focused phases from initial conversation to production
                launch—engineered for clarity, speed, and quality.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
              {/* Connector line (desktop) */}
              <div className="hidden lg:block absolute top-14 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-brand-200 to-transparent" />

              {PROCESS_STEPS.map((step, i) => (
                <div
                  key={step.number}
                  data-ocid={`process.item.${i + 1}`}
                  className="flex flex-col items-center text-center relative animate-fade-up"
                  style={{ animationDelay: `${i * 120}ms` }}
                >
                  {/* Large step number */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-2 left-1/2 -translate-x-1/2 font-display font-extrabold text-7xl text-brand-100 leading-none select-none pointer-events-none"
                    style={{ letterSpacing: "-0.04em" }}
                  >
                    {step.number}
                  </span>

                  {/* Icon circle */}
                  <div className="relative z-10 w-14 h-14 rounded-2xl bg-brand-600 flex items-center justify-center mb-5 shadow-lg ring-4 ring-brand-100">
                    <step.icon size={26} className="text-white" />
                  </div>

                  <h3 className="font-display font-bold text-xl text-navy mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed max-w-[220px]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button
                asChild
                data-ocid="process.start.primary_button"
                className="bg-brand-600 hover:bg-brand-700 text-white rounded-xl px-8 h-12 font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <a href="#contact">Start Your Project</a>
              </Button>
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="bg-muted py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              {/* Left: info */}
              <div>
                <Badge className="bg-brand-100 text-brand-700 border-brand-200 mb-4 font-semibold">
                  Get Started
                </Badge>
                <h2
                  className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-navy mb-5"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  Start Your Laravel Project
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  Book a free consultation with our senior Laravel engineers.
                  We'll scope your project, provide an honest assessment, and
                  recommend the right approach—no sales pressure.
                </p>
                <div className="space-y-4 mb-8">
                  <a
                    href="tel:1300739117"
                    data-ocid="contact.phone.link"
                    className="flex items-center gap-3 text-foreground hover:text-brand-600 transition-colors group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-white shadow-xs flex items-center justify-center group-hover:bg-brand-600 transition-colors border border-border">
                      <Phone
                        size={18}
                        className="text-brand-600 group-hover:text-white transition-colors"
                      />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Call us</p>
                      <p className="font-semibold">1300 739 117</p>
                    </div>
                  </a>
                  <a
                    href="mailto:hello@intergy.com.au"
                    data-ocid="contact.email.link"
                    className="flex items-center gap-3 text-foreground hover:text-brand-600 transition-colors group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-white shadow-xs flex items-center justify-center group-hover:bg-brand-600 transition-colors border border-border">
                      <Mail
                        size={18}
                        className="text-brand-600 group-hover:text-white transition-colors"
                      />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Email us</p>
                      <p className="font-semibold">hello@intergy.com.au</p>
                    </div>
                  </a>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-card border border-border">
                  <p className="font-semibold text-navy mb-4">
                    What you'll get:
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Free project scoping & technical assessment",
                      "No lock-in contracts — work on your terms",
                      "Expert advice from senior engineers",
                      "Transparent, itemised project estimate",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-muted-foreground"
                      >
                        <CheckCircle2
                          size={17}
                          className="text-brand-600 mt-0.5 shrink-0"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right: form */}
              <div
                className="bg-white border border-border rounded-2xl shadow-card p-6 md:p-8"
                data-ocid="contact.form.panel"
              >
                {submitted ? (
                  <div
                    data-ocid="contact.success_state"
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-brand-100 flex items-center justify-center mx-auto mb-5">
                      <CheckCircle2 size={32} className="text-brand-600" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-navy mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-muted-foreground">
                      Thanks for reaching out. A member of our team will be in
                      touch within one business day.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="name"
                          className="text-sm font-semibold text-navy"
                        >
                          Full Name *
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          data-ocid="contact.name.input"
                          placeholder="Jane Smith"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="h-11 rounded-xl border-border focus:ring-2 focus:ring-brand-500/30"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="email"
                          className="text-sm font-semibold text-navy"
                        >
                          Email Address *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          data-ocid="contact.email.input"
                          placeholder="jane@company.com.au"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="h-11 rounded-xl border-border focus:ring-2 focus:ring-brand-500/30"
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="phone"
                          className="text-sm font-semibold text-navy"
                        >
                          Phone Number
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          data-ocid="contact.phone.input"
                          placeholder="0400 000 000"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="h-11 rounded-xl border-border"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="company"
                          className="text-sm font-semibold text-navy"
                        >
                          Company
                        </Label>
                        <Input
                          id="company"
                          name="company"
                          data-ocid="contact.company.input"
                          placeholder="Acme Corp"
                          value={formData.company}
                          onChange={handleInputChange}
                          className="h-11 rounded-xl border-border"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="message"
                        className="text-sm font-semibold text-navy"
                      >
                        Tell us about your project *
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        data-ocid="contact.message.textarea"
                        placeholder="Describe your project goals, timeline, and any technical requirements..."
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={4}
                        className="rounded-xl border-border resize-none focus:ring-2 focus:ring-brand-500/30"
                      />
                    </div>
                    {submitError && (
                      <div
                        data-ocid="contact.error_state"
                        className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
                      >
                        Something went wrong. Please try again or call us on
                        1300 739 117.
                      </div>
                    )}
                    <Button
                      type="submit"
                      data-ocid="contact.submit_button"
                      disabled={submitting}
                      className="w-full h-12 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-base shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                    >
                      {submitting ? (
                        <>
                          <Loader2 size={18} className="animate-spin mr-2" />{" "}
                          Sending...
                        </>
                      ) : (
                        <>
                          <ArrowRight size={18} className="mr-2" /> Send Message
                        </>
                      )}
                    </Button>
                    <p className="text-center text-xs text-muted-foreground">
                      By submitting, you agree to our Privacy Policy. We'll
                      respond within 1 business day.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer
        className="text-white"
        style={{
          background:
            "linear-gradient(160deg, oklch(0.28 0.04 237) 0%, oklch(0.22 0.045 237) 50%, oklch(0.16 0.035 237) 100%)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-9 h-9 rounded-lg bg-brand-600 flex items-center justify-center shadow-sm">
                  <Cpu size={18} className="text-white" />
                </div>
                <span className="font-display font-bold text-xl">Intergy</span>
              </div>
              <p className="text-sm text-white/50 leading-relaxed mb-6">
                Sydney-based technology specialists delivering Laravel solutions
                for Australian businesses since 2004.
              </p>
              <div className="flex gap-2.5">
                <a
                  data-ocid="footer.linkedin.link"
                  href="https://www.linkedin.com/company/intergy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/8 hover:bg-brand-600 flex items-center justify-center transition-colors border border-white/10"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={15} />
                </a>
                <a
                  data-ocid="footer.twitter.link"
                  href="https://twitter.com/intergy_au"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/8 hover:bg-brand-600 flex items-center justify-center transition-colors border border-white/10"
                  aria-label="Twitter"
                >
                  <Twitter size={15} />
                </a>
                <a
                  data-ocid="footer.facebook.link"
                  href="https://www.facebook.com/intergy.com.au"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/8 hover:bg-brand-600 flex items-center justify-center transition-colors border border-white/10"
                  aria-label="Facebook"
                >
                  <Facebook size={15} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-sm mb-5 text-white/70 uppercase tracking-wider">
                Quick Links
              </h4>
              <ul className="space-y-2.5">
                {FOOTER_QUICK_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold text-sm mb-5 text-white/70 uppercase tracking-wider">
                Services
              </h4>
              <ul className="space-y-2.5">
                {FOOTER_SERVICE_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-sm mb-5 text-white/70 uppercase tracking-wider">
                Contact
              </h4>
              <ul className="space-y-3.5">
                <li>
                  <a
                    href="tel:1300739117"
                    className="flex items-center gap-2.5 text-sm text-white/50 hover:text-white transition-colors group"
                  >
                    <Phone
                      size={14}
                      className="text-brand-400 group-hover:text-brand-300 shrink-0"
                    />
                    1300 739 117
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:hello@intergy.com.au"
                    className="flex items-center gap-2.5 text-sm text-white/50 hover:text-white transition-colors group"
                  >
                    <Mail
                      size={14}
                      className="text-brand-400 group-hover:text-brand-300 shrink-0"
                    />
                    hello@intergy.com.au
                  </a>
                </li>
              </ul>

              <div className="mt-6">
                <Button
                  asChild
                  data-ocid="footer.contact.primary_button"
                  className="bg-brand-600 hover:bg-brand-700 text-white rounded-xl w-full h-10 text-sm font-semibold shadow-sm"
                >
                  <a href="#contact">Start a Project</a>
                </Button>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-white/30">
              &copy; {new Date().getFullYear()} Intergy Consulting. All rights
              reserved.
            </p>
            <div className="flex items-center gap-4 flex-wrap justify-center">
              <a
                href="https://www.intergy.com.au/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/30 hover:text-white/60 transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="https://www.intergy.com.au/terms-of-service/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/30 hover:text-white/60 transition-colors"
              >
                Terms of Service
              </a>
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/30 hover:text-white/60 transition-colors"
              >
                Built with ❤️ using caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
