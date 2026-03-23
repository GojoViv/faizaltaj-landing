"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Globe,
  TrendingUp,
  Package,
  Users,
  Star,
  Heart,
  Zap,
  MapPin,
  ExternalLink,
  Mail,
} from "lucide-react";

// --- Animation helpers ---
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function FadeSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function FadeItem({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={fadeUp} className={className}>
      {children}
    </motion.div>
  );
}

// --- Data ---
const services = [
  {
    icon: Users,
    title: "Advisory Consulting & Coaching",
    desc: "Decades of cross-industry experience distilled into strategic guidance for leaders, enterprises, and emerging ventures navigating complex markets.",
  },
  {
    icon: TrendingUp,
    title: "Fund Management & Investments",
    desc: "Disciplined capital allocation across asset classes and geographies — with a long-horizon philosophy rooted in generational stewardship.",
  },
  {
    icon: Globe,
    title: "International Logistics & Trading",
    desc: "End-to-end trade corridors spanning Arab & Asia, built on trust-driven relationships and three generations of operational expertise.",
  },
  {
    icon: Package,
    title: "Products, Projects & Properties",
    desc: "Curated portfolio of real assets, development projects, and branded products crafted for lasting value across regional markets.",
  },
];

const traits = [
  {
    icon: Globe,
    title: "Global Coach & Consultant",
    desc: "A passionate traveller and advisor who brings cross-cultural wisdom to every engagement.",
  },
  {
    icon: Heart,
    title: "Highly Human Conscious",
    desc: "Developing personality with integrated engagement across interpersonal dimensions — Body, Mind & Soul.",
  },
  {
    icon: Star,
    title: "Positive Influencer",
    desc: "Motivating through perception and perspective, inspiring meaningful change in people and organisations alike.",
  },
  {
    icon: Zap,
    title: "Intensive Intention Specialist",
    desc: "Every action is purpose-driven. Clarity of intention is the compass for every venture and every conversation.",
  },
];

const ventures = [
  {
    name: "AABCD",
    full: "Al Ayan Business Consulting & Development",
    location: "Malaysia",
    desc: "A premier consulting and business development firm bridging the Arab world and Southeast Asia, built on trust, strategy, and sustainable growth.",
  },
  {
    name: "Chennai Dubai",
    full: "Chennai Dubai",
    location: "India · UAE",
    desc: "A cross-border brand fostering trade, commerce, and cultural exchange between South India and the Gulf — connecting two thriving economic corridors.",
  },
  {
    name: "TAJ Business HUB",
    full: "TAJ Business HUB",
    location: "Arab & Asia",
    desc: "An integrated business ecosystem and networking platform connecting entrepreneurs, investors, and industry leaders across the Arab and Asian markets.",
  },
];

// --- Page ---
export default function Home() {
  return (
    <main className="min-h-screen" style={{ background: "#0c0a08", color: "#f5f0e8" }}>

      {/* ====== HERO ====== */}
      <section
        className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center overflow-hidden"
        style={{
          background: "radial-gradient(ellipse at 20% 50%, rgba(201,168,76,0.06) 0%, transparent 55%), radial-gradient(ellipse at 80% 30%, rgba(201,168,76,0.04) 0%, transparent 55%), linear-gradient(180deg, #0f0d0a 0%, #0c0a08 60%, #080605 100%)",
        }}
      >
        {/* Decorative top border */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, #c9a84c, transparent)" }}
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          {/* Overline */}
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            animate={{ opacity: 1, letterSpacing: "0.35em" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-xs sm:text-sm uppercase tracking-[0.3em] mb-8"
            style={{ color: "#c9a84c" }}
          >
            TAJ Group of Companies
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-playfair text-5xl sm:text-7xl lg:text-8xl font-semibold leading-none mb-6"
            style={{ color: "#f5f0e8" }}
          >
            Faizal{" "}
            <span className="gold-shimmer">Taj</span>
          </motion.h1>

          {/* Title */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-lg sm:text-xl font-light tracking-wide mb-4"
            style={{ color: "#7a7065" }}
          >
            Director — TAJ Group of Companies
          </motion.p>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="text-sm sm:text-base tracking-widest uppercase mb-12"
            style={{ color: "#7a7065", letterSpacing: "0.15em" }}
          >
            Third Generational Family Business &nbsp;·&nbsp; Entrepreneurial Journey For Many Decades
          </motion.p>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="gold-divider mb-12"
          />

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a
              href="https://tajgroup.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 text-sm font-medium tracking-widest uppercase transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, #c9a84c, #a07830)",
                color: "#0c0a08",
                letterSpacing: "0.15em",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.opacity = "0.85";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.opacity = "1";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              <ExternalLink size={14} />
              Visit tajgroup.in
            </a>
            <a
              href="mailto:connect@tajgroup.in"
              className="inline-flex items-center gap-2 px-8 py-3 text-sm font-medium tracking-widest uppercase border transition-all duration-300"
              style={{
                borderColor: "rgba(201,168,76,0.4)",
                color: "#c9a84c",
                letterSpacing: "0.15em",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "#c9a84c";
                (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,0.06)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.4)";
                (e.currentTarget as HTMLElement).style.background = "transparent";
              }}
            >
              <Mail size={14} />
              Connect
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest" style={{ color: "#7a7065" }}>Scroll</span>
          <div
            className="w-px h-12"
            style={{ background: "linear-gradient(180deg, #c9a84c, transparent)" }}
          />
        </motion.div>
      </section>

      {/* ====== ABOUT ====== */}
      <section className="py-28 px-6" style={{ background: "#0f0d0a" }}>
        <div className="max-w-5xl mx-auto">
          <FadeSection>
            <FadeItem className="text-center mb-16">
              <p className="text-xs uppercase tracking-[0.3em] mb-4" style={{ color: "#c9a84c" }}>
                The Person
              </p>
              <h2 className="font-playfair text-3xl sm:text-4xl font-semibold mb-4" style={{ color: "#f5f0e8" }}>
                About Faizal
              </h2>
              <div className="gold-divider" />
            </FadeItem>

            <div className="grid sm:grid-cols-2 gap-6 mt-12">
              {traits.map((trait) => (
                <FadeItem key={trait.title}>
                  <div
                    className="card-hover rounded-none p-7 flex gap-5 items-start"
                    style={{ borderLeft: "2px solid rgba(201,168,76,0.3)" }}
                  >
                    <div className="mt-0.5 flex-shrink-0">
                      <trait.icon size={20} color="#c9a84c" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-base mb-2" style={{ color: "#f5f0e8" }}>
                        {trait.title}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: "#7a7065" }}>
                        {trait.desc}
                      </p>
                    </div>
                  </div>
                </FadeItem>
              ))}
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ====== SERVICES ====== */}
      <section className="py-28 px-6" style={{ background: "#0c0a08" }}>
        <div className="max-w-6xl mx-auto">
          <FadeSection>
            <FadeItem className="text-center mb-16">
              <p className="text-xs uppercase tracking-[0.3em] mb-4" style={{ color: "#c9a84c" }}>
                What We Do
              </p>
              <h2 className="font-playfair text-3xl sm:text-4xl font-semibold mb-4" style={{ color: "#f5f0e8" }}>
                The Four Pillars
              </h2>
              <div className="gold-divider" />
            </FadeItem>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
              {services.map((service, i) => (
                <FadeItem key={service.title}>
                  <div className="card-hover p-7 h-full flex flex-col gap-5 cursor-default">
                    <div
                      className="w-10 h-10 flex items-center justify-center rounded-none"
                      style={{ border: "1px solid rgba(201,168,76,0.25)", background: "rgba(201,168,76,0.05)" }}
                    >
                      <service.icon size={18} color="#c9a84c" />
                    </div>
                    <div>
                      <div
                        className="text-xs uppercase tracking-widest mb-3"
                        style={{ color: "#c9a84c" }}
                      >
                        0{i + 1}
                      </div>
                      <h3 className="font-semibold text-sm leading-snug mb-3" style={{ color: "#f5f0e8" }}>
                        {service.title}
                      </h3>
                      <p className="text-xs leading-relaxed" style={{ color: "#7a7065" }}>
                        {service.desc}
                      </p>
                    </div>
                  </div>
                </FadeItem>
              ))}
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ====== VENTURES ====== */}
      <section className="py-28 px-6" style={{ background: "#0f0d0a" }}>
        <div className="max-w-5xl mx-auto">
          <FadeSection>
            <FadeItem className="text-center mb-16">
              <p className="text-xs uppercase tracking-[0.3em] mb-4" style={{ color: "#c9a84c" }}>
                Founded By Faizal
              </p>
              <h2 className="font-playfair text-3xl sm:text-4xl font-semibold mb-4" style={{ color: "#f5f0e8" }}>
                Ventures & Brands
              </h2>
              <div className="gold-divider" />
            </FadeItem>

            <div className="flex flex-col gap-5 mt-12">
              {ventures.map((v) => (
                <FadeItem key={v.name}>
                  <div
                    className="card-hover p-8 flex flex-col sm:flex-row sm:items-start gap-6"
                  >
                    <div className="sm:w-56 flex-shrink-0">
                      <h3 className="font-playfair text-xl font-semibold mb-1" style={{ color: "#c9a84c" }}>
                        {v.name}
                      </h3>
                      {v.full !== v.name && (
                        <p className="text-xs mb-2" style={{ color: "#f5f0e8" }}>{v.full}</p>
                      )}
                      <div className="flex items-center gap-1.5">
                        <MapPin size={11} color="#7a7065" />
                        <span className="text-xs tracking-wide" style={{ color: "#7a7065" }}>
                          {v.location}
                        </span>
                      </div>
                    </div>
                    <div
                      className="hidden sm:block w-px self-stretch"
                      style={{ background: "rgba(201,168,76,0.15)" }}
                    />
                    <p className="text-sm leading-relaxed" style={{ color: "#7a7065" }}>
                      {v.desc}
                    </p>
                  </div>
                </FadeItem>
              ))}
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ====== GLOBAL PRESENCE ====== */}
      <section className="py-28 px-6" style={{ background: "#0c0a08" }}>
        <div className="max-w-4xl mx-auto text-center">
          <FadeSection>
            <FadeItem>
              <p className="text-xs uppercase tracking-[0.3em] mb-4" style={{ color: "#c9a84c" }}>
                Operating Globally
              </p>
              <h2 className="font-playfair text-3xl sm:text-4xl font-semibold mb-6" style={{ color: "#f5f0e8" }}>
                Global Presence
              </h2>
              <div className="gold-divider mb-12" />
            </FadeItem>

            <FadeItem>
              <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-12">
                {["Malaysia", "Singapore", "Arab", "Asia"].map((region, i) => (
                  <div key={region} className="flex items-center gap-4">
                    <span
                      className="font-playfair text-lg sm:text-xl font-medium tracking-wide"
                      style={{ color: "#f5f0e8" }}
                    >
                      {region}
                    </span>
                    {i < 3 && (
                      <span style={{ color: "#c9a84c", fontSize: "10px" }}>◆</span>
                    )}
                  </div>
                ))}
              </div>
            </FadeItem>

            <FadeItem>
              <div
                className="mx-auto max-w-2xl p-8 border"
                style={{ borderColor: "rgba(201,168,76,0.2)", background: "rgba(201,168,76,0.02)" }}
              >
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: "#7a7065" }}>
                  Based in <span style={{ color: "#f5f0e8" }}>Malaysia & Singapore</span>, with deep roots and active operations across the{" "}
                  <span style={{ color: "#f5f0e8" }}>Arab & Asian</span> corridors. TAJ Group brands span borders — built on relationships that transcend geography.
                </p>
              </div>
            </FadeItem>
          </FadeSection>
        </div>
      </section>

      {/* ====== FOOTER / CONNECT ====== */}
      <footer
        className="py-20 px-6 text-center"
        style={{
          background: "#080605",
          borderTop: "1px solid rgba(201,168,76,0.15)",
        }}
      >
        <FadeSection>
          <FadeItem>
            <p className="text-xs uppercase tracking-[0.3em] mb-4" style={{ color: "#c9a84c" }}>
              Let&apos;s Talk
            </p>
            <h2 className="font-playfair text-3xl sm:text-4xl font-semibold mb-3" style={{ color: "#f5f0e8" }}>
              Faizal Taj
            </h2>
            <p className="text-sm mb-2" style={{ color: "#7a7065" }}>
              Director — TAJ Group of Companies
            </p>
            <p className="text-xs mb-10 tracking-wider uppercase" style={{ color: "#7a7065" }}>
              Third Generational Family Business · Entrepreneurial Journey For Many Decades
            </p>
            <div className="gold-divider mb-10" />
          </FadeItem>

          <FadeItem>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <a
                href="https://tajgroup.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm transition-all duration-300 hover:opacity-70"
                style={{ color: "#c9a84c" }}
              >
                <Globe size={14} />
                tajgroup.in
                <ExternalLink size={12} />
              </a>
              <span style={{ color: "#2a241e" }}>|</span>
              <a
                href="mailto:connect@tajgroup.in"
                className="inline-flex items-center gap-2 text-sm transition-all duration-300 hover:opacity-70"
                style={{ color: "#c9a84c" }}
              >
                <Mail size={14} />
                connect@tajgroup.in
              </a>
            </div>
          </FadeItem>

          <FadeItem>
            <p className="text-xs" style={{ color: "#2a241e" }}>
              © {new Date().getFullYear()} TAJ Group of Companies. All rights reserved.
            </p>
          </FadeItem>
        </FadeSection>
      </footer>
    </main>
  );
}
