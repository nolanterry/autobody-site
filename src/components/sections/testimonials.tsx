"use client";

import { motion } from "framer-motion";
import { Star, Shield, Clock, Download, CreditCard } from "lucide-react";

const testimonials = [
  {
    quote:
      "Reduced our estimating time by 80%. AutoBody AI paid for itself in the first week.",
    author: "Mike Johnson",
    role: "Owner, Johnson's Collision Center",
    rating: 5,
  },
  {
    quote:
      "Finally independent from CCC's ridiculous pricing. Our estimators love the mobile workflow.",
    author: "Sarah Chen",
    role: "Owner, Premium Auto Body",
    rating: 5,
  },
  {
    quote:
      "The AI catches details we used to miss. Revenue is up 15% just from more accurate estimates.",
    author: "Tony Rodriguez",
    role: "Owner, Rodriguez Body Shop",
    rating: 5,
  },
];

const trustIndicators = [
  { icon: Clock, text: "14-day free trial, no credit card required" },
  { icon: CreditCard, text: "Cancel anytime, no long-term contracts" },
  { icon: Download, text: "Export your data anytime" },
  { icon: Shield, text: "SOC 2 compliant, bank-level security" },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Join Shops Already Saving Thousands
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Hear from shop owners who made the switch to AutoBody AI.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="rounded-2xl border border-border/50 bg-card p-6"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-primary text-primary"
                  />
                ))}
              </div>
              <p className="mt-4 text-muted-foreground">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {testimonial.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold">{testimonial.author}</p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {trustIndicators.map((item) => (
            <div
              key={item.text}
              className="flex items-center gap-3 rounded-xl border border-border/50 bg-card p-4"
            >
              <div className="rounded-lg bg-green-500/10 p-2">
                <item.icon className="h-4 w-4 text-green-400" />
              </div>
              <span className="text-sm">{item.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
