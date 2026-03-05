"use client";

import { motion } from "framer-motion";
import { DollarSign, Clock, Building2, Snail, TrendingDown } from "lucide-react";

const painPoints = [
  {
    icon: DollarSign,
    title: "$3,000-5,000/month",
    description: "CCC, Mitchell, Audatex pricing bleeds your profit margins dry.",
    color: "text-red-400",
    bgColor: "bg-red-400/10",
  },
  {
    icon: Clock,
    title: "3+ hours per estimate",
    description: "Manual data entry and complex interfaces waste your team's time.",
    color: "text-red-400",
    bgColor: "bg-red-400/10",
  },
  {
    icon: Building2,
    title: "Insurance-owned platforms",
    description: "Designed for their profits, not yours. You're funding your competition.",
    color: "text-red-400",
    bgColor: "bg-red-400/10",
  },
  {
    icon: Snail,
    title: "Legacy software",
    description: "Built in the 90s with clunky workflows that haven't changed in decades.",
    color: "text-red-400",
    bgColor: "bg-red-400/10",
  },
  {
    icon: TrendingDown,
    title: "15-20% revenue leakage",
    description: "Missed line items on every estimate cost you thousands per month.",
    color: "text-red-400",
    bgColor: "bg-red-400/10",
  },
];

export function ProblemSection() {
  return (
    <section id="problem" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Trapped by Insurance-Owned Software?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            You&apos;re paying thousands to software owned by the same companies
            that fight your estimates. There&apos;s a better way.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {painPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="rounded-xl border border-border/50 bg-card p-6"
            >
              <div className={`inline-flex rounded-lg p-2.5 ${point.bgColor}`}>
                <point.icon className={`h-5 w-5 ${point.color}`} />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{point.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{point.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Reddit testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mx-auto mt-12 max-w-2xl"
        >
          <blockquote className="rounded-xl border border-border/50 bg-card p-6">
            <p className="text-lg italic text-muted-foreground">
              &ldquo;Most shops pay $2000+ for CCC management system. I hate
              the price but love everything it has to offer.&rdquo;
            </p>
            <footer className="mt-4 text-sm text-muted-foreground">
              &mdash; Auto Body Shop Owner, Reddit
            </footer>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
