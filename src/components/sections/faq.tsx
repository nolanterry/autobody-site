"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Will this work with our existing CCC/Mitchell workflow?",
    answer:
      "Yes! AutoBody AI exports estimates in CCC/Mitchell-compatible formats. Use our AI to generate estimates 10x faster, then import into your existing systems. We're designed to enhance your current workflow, not replace it entirely.",
  },
  {
    question: "How accurate is the AI compared to manual estimating?",
    answer:
      "Independent testing shows 90%+ accuracy on part identification and 85%+ on damage assessment. Plus, AI catches line items human estimators often miss, which means your estimates are typically more complete than manual ones. Every estimate includes confidence scores so you know where to double-check.",
  },
  {
    question: "What if we need to supplement the estimate later?",
    answer:
      "AutoBody AI estimates include confidence scores for each line item, making it easy to identify areas that may need supplemental review. You can add supplemental items through our interface or your existing platform after export.",
  },
  {
    question: "Do we need to train our staff on new software?",
    answer:
      "If your staff can take photos and record voice memos, they can use AutoBody AI. Most shops are generating their first AI-powered estimate within 30 minutes of signing up. We also provide free onboarding calls if you want a walkthrough.",
  },
  {
    question: "What happens to our historical estimate data?",
    answer:
      "You keep all your data, always. AutoBody AI integrates with existing workflows and can import historical data to improve AI accuracy for your specific repair patterns and common vehicle types in your area.",
  },
  {
    question: "Is my shop's data secure?",
    answer:
      "Absolutely. We're SOC 2 compliant with bank-level encryption for all data in transit and at rest. Your estimate data is never shared with insurance companies or competitors. You own your data, period.",
  },
  {
    question: "What if AI can't identify a part or damage type?",
    answer:
      "The AI flags uncertain items with low confidence scores so you can manually verify. Our system learns from corrections, getting more accurate for your shop's specific vehicle mix over time. You always have final approval on every line item.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. No long-term contracts, no cancellation fees. You can export all your data at any time. We also offer a 30-day money-back guarantee on top of the 14-day free trial.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Got questions? We&apos;ve got answers from real shop owners who asked
            the same things.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-12"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-xl border border-border/50 bg-card px-6"
              >
                <AccordionTrigger className="text-left text-sm font-medium hover:no-underline sm:text-base">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
