"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Pro",
    price: "$299",
    period: "/month",
    description: "For individual shops ready to modernize",
    features: [
      "100 estimates/month",
      "3 user accounts",
      "AI photo analysis",
      "Voice transcription",
      "VIN recognition",
      "Professional PDF exports",
      "CCC/Mitchell data export",
      "Email support",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$499",
    period: "/month",
    description: "For multi-location shops and MSOs",
    features: [
      "Unlimited estimates",
      "10 user accounts",
      "Everything in Pro",
      "Priority phone support",
      "Custom branding on PDFs",
      "Advanced analytics",
      "API access",
      "Dedicated account manager",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Volume",
    price: "Custom",
    period: "",
    description: "500+ estimates/month, white-label options",
    features: [
      "Unlimited everything",
      "Unlimited users",
      "Everything in Enterprise",
      "White-label options",
      "Custom integrations",
      "On-site training",
      "SLA guarantee",
      "Bulk pricing discounts",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export function PricingSection() {
  const [estimates, setEstimates] = useState(50);

  const monthlySavings = estimates * 45; // avg $45 saved per estimate in time + software
  const annualSavings = monthlySavings * 12;

  return (
    <section id="pricing" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Transparent Pricing That Actually Makes Sense
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Stop overpaying for software that was built for insurance companies,
            not your shop.
          </p>
        </motion.div>

        {/* Comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-xl border border-border/50"
        >
          <div className="grid grid-cols-3 bg-secondary/50">
            <div className="p-4 text-center text-sm font-medium text-muted-foreground">
              CCC/Mitchell
            </div>
            <div className="border-x border-border/50 bg-primary/5 p-4 text-center text-sm font-medium text-primary">
              AutoBody AI Pro
            </div>
            <div className="p-4 text-center text-sm font-medium text-green-400">
              You Save
            </div>
          </div>
          <div className="grid grid-cols-3 border-t border-border/50">
            <div className="p-4 text-center text-sm">$3,000-5,000/mo</div>
            <div className="border-x border-border/50 bg-primary/5 p-4 text-center text-sm font-semibold text-primary">
              $299/mo
            </div>
            <div className="p-4 text-center text-sm font-semibold text-green-400">
              $2,700+/mo
            </div>
          </div>
          <div className="grid grid-cols-3 border-t border-border/50">
            <div className="p-4 text-center text-sm">3 hrs/estimate</div>
            <div className="border-x border-border/50 bg-primary/5 p-4 text-center text-sm font-semibold text-primary">
              10 min/estimate
            </div>
            <div className="p-4 text-center text-sm font-semibold text-green-400">
              2.8 hrs saved
            </div>
          </div>
          <div className="grid grid-cols-3 border-t border-border/50">
            <div className="p-4 text-center text-sm">Complex desktop</div>
            <div className="border-x border-border/50 bg-primary/5 p-4 text-center text-sm font-semibold text-primary">
              Simple mobile app
            </div>
            <div className="p-4 text-center text-sm font-semibold text-green-400">
              Priceless
            </div>
          </div>
        </motion.div>

        {/* Plans */}
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`relative rounded-2xl border p-8 ${
                plan.popular
                  ? "border-primary/50 bg-primary/5"
                  : "border-border/50 bg-card"
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                  Most Popular
                </Badge>
              )}
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 flex-shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                className="mt-8 w-full"
                variant={plan.popular ? "default" : "outline"}
                asChild
              >
                <Link href="#cta">
                  {plan.cta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          ))}
        </div>

        {/* ROI Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-20 max-w-2xl rounded-2xl border border-primary/30 bg-primary/5 p-8"
        >
          <h3 className="text-center text-2xl font-bold">ROI Calculator</h3>
          <p className="mt-2 text-center text-muted-foreground">
            Enter your monthly estimates to see your savings
          </p>

          <div className="mt-8">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Monthly Estimates</label>
              <span className="text-2xl font-bold text-primary">{estimates}</span>
            </div>
            <input
              type="range"
              min={10}
              max={200}
              value={estimates}
              onChange={(e) => setEstimates(Number(e.target.value))}
              className="mt-3 w-full accent-[hsl(33,100%,50%)]"
            />
            <div className="mt-1 flex justify-between text-xs text-muted-foreground">
              <span>10</span>
              <span>200</span>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border/50 bg-card p-4 text-center">
              <p className="text-sm text-muted-foreground">Monthly Savings</p>
              <p className="mt-1 text-3xl font-bold text-green-400">
                ${monthlySavings.toLocaleString()}
              </p>
            </div>
            <div className="rounded-xl border border-border/50 bg-card p-4 text-center">
              <p className="text-sm text-muted-foreground">Annual Savings</p>
              <p className="mt-1 text-3xl font-bold text-green-400">
                ${annualSavings.toLocaleString()}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
