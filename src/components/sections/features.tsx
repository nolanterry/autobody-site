"use client";

import { motion } from "framer-motion";
import {
  Camera,
  Mic,
  Search,
  Settings,
  Palette,
  FileText,
  Database,
  Users,
} from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "Damage Photo Analysis",
    description:
      "AI identifies parts, damage severity, and recommends repair vs replace decisions from your photos.",
  },
  {
    icon: Mic,
    title: "Voice Transcription",
    description:
      "Describe damage naturally in your own words. AI converts your voice notes into detailed line items.",
  },
  {
    icon: Search,
    title: "VIN Recognition",
    description:
      "Auto-populate vehicle specs, trim packages, and OEM part numbers from a single VIN scan.",
  },
  {
    icon: Settings,
    title: "Labor Time Database",
    description:
      "I-CAR standard procedures with accurate hour calculations for every repair operation.",
  },
  {
    icon: Palette,
    title: "Paint Code Matching",
    description:
      "Automatic color identification and material calculations for a perfect match every time.",
  },
  {
    icon: FileText,
    title: "Professional PDFs",
    description:
      "Customer-ready estimates with embedded photos, itemized breakdowns, and your shop branding.",
  },
  {
    icon: Database,
    title: "Data Export",
    description:
      "CSV and JSON formats compatible with CCC and Mitchell for seamless import into existing systems.",
  },
  {
    icon: Users,
    title: "Team Access",
    description:
      "Multiple estimators with role-based permissions and review workflows for quality control.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything You Need, Nothing You Don&apos;t
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Purpose-built for collision repair shops. Every feature designed to
            save you time and money.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group rounded-xl border border-border/50 bg-card p-6 transition-colors hover:border-primary/30 hover:bg-primary/5"
            >
              <div className="inline-flex rounded-lg bg-primary/10 p-2.5 transition-colors group-hover:bg-primary/20">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-4 font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
