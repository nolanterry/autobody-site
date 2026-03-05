"use client";

import { motion } from "framer-motion";
import { Camera, Bot, ClipboardCheck, Zap, DollarSign, Target, Link2, Smartphone } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Camera,
    title: "Photo + Voice",
    description:
      "Take 10-20 photos of the damage and record a 60-second voice description. That's it.",
  },
  {
    number: "02",
    icon: Bot,
    title: "AI Generates Estimate",
    description:
      "Computer vision + voice AI produces detailed line items with OEM parts, labor times, and paint codes.",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Review & Export",
    description:
      "Edit as needed, approve, and export to CCC/Mitchell-compatible formats or professional PDF.",
  },
];

const benefits = [
  {
    icon: Zap,
    title: "10 min vs 3 hours",
    description: "95% time reduction per estimate",
  },
  {
    icon: DollarSign,
    title: "$299 vs $3,000",
    description: "90% cost savings on software",
  },
  {
    icon: Target,
    title: "AI accuracy",
    description: "Catches line items estimators miss",
  },
  {
    icon: Link2,
    title: "Works with existing workflow",
    description: "Export to CCC/Mitchell formats",
  },
  {
    icon: Smartphone,
    title: "Mobile-first",
    description: "Estimate from anywhere on your phone",
  },
];

export function SolutionSection() {
  return (
    <section id="solution" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Estimate Smarter, Not Harder
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Three simple steps to a complete, accurate estimate. No complex
            software training needed.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
              className="relative rounded-2xl border border-border/50 bg-card p-8"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="text-3xl font-bold text-primary/30">{step.number}</span>
                <div className="rounded-lg bg-primary/10 p-2">
                  <step.icon className="h-5 w-5 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-muted-foreground">{step.description}</p>

              {/* Phone mockup */}
              <div className="mt-6 rounded-xl border border-border/30 bg-secondary/30 p-4">
                <div className="mx-auto h-40 w-24 rounded-xl border-2 border-border/50 bg-background p-2">
                  <div className="flex h-full flex-col items-center justify-center gap-2">
                    <step.icon className="h-6 w-6 text-primary/60" />
                    <div className="h-1.5 w-12 rounded bg-primary/20" />
                    <div className="h-1.5 w-8 rounded bg-primary/10" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Benefits */}
        <div className="mt-20">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center text-2xl font-bold"
          >
            Key Benefits
          </motion.h3>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="rounded-xl border border-border/50 bg-card p-5 text-center"
              >
                <div className="mx-auto inline-flex rounded-lg bg-primary/10 p-2.5">
                  <benefit.icon className="h-5 w-5 text-primary" />
                </div>
                <h4 className="mt-3 text-sm font-semibold">{benefit.title}</h4>
                <p className="mt-1 text-xs text-muted-foreground">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
