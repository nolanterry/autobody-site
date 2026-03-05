"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Play, Clock, DollarSign, Smartphone, Monitor } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="outline" className="mb-6 border-primary/40 text-primary">
              Trusted by 500+ auto body shops
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Break Free From{" "}
            <span className="text-primary">$3,000/Month</span>{" "}
            Insurance Software
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl"
          >
            AI-powered collision estimates in 10 minutes. Photos + voice = complete
            estimate. <strong className="text-foreground">$299/month</strong>, not $3,000.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link href="#cta">
                Start 14-Day Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
              asChild
              id="demo"
            >
              <Link href="#demo">
                <Play className="mr-2 h-4 w-4" />
                See 2-Minute Demo
              </Link>
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-4 text-sm text-muted-foreground"
          >
            No credit card required. Cancel anytime.
          </motion.p>
        </div>

        {/* Hero Visual: Split comparison */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mx-auto mt-16 max-w-5xl"
        >
          <div className="grid gap-4 md:grid-cols-2">
            {/* Old Way */}
            <div className="relative rounded-2xl border border-red-500/20 bg-red-500/5 p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-2">
                <div className="rounded-full bg-red-500/10 p-2">
                  <Monitor className="h-5 w-5 text-red-400" />
                </div>
                <span className="text-sm font-medium text-red-400">The Old Way</span>
              </div>
              <h3 className="text-lg font-semibold">CCC / Mitchell / Audatex</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 flex-shrink-0 text-red-400" />
                  $3,000-5,000/month
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 flex-shrink-0 text-red-400" />
                  3+ hours per estimate
                </li>
                <li className="flex items-center gap-2">
                  <Monitor className="h-4 w-4 flex-shrink-0 text-red-400" />
                  Complex desktop software
                </li>
              </ul>
              <div className="mt-6 rounded-lg bg-secondary/50 p-4">
                <div className="space-y-2">
                  <div className="h-3 w-3/4 rounded bg-red-500/10" />
                  <div className="h-3 w-1/2 rounded bg-red-500/10" />
                  <div className="h-3 w-5/6 rounded bg-red-500/10" />
                  <div className="h-3 w-2/3 rounded bg-red-500/10" />
                  <div className="h-3 w-3/5 rounded bg-red-500/10" />
                </div>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Clunky interface built in the 90s
                </p>
              </div>
            </div>

            {/* New Way */}
            <div className="relative rounded-2xl border border-primary/30 bg-primary/5 p-6 sm:p-8">
              <div className="absolute -top-3 right-4">
                <Badge className="bg-primary text-primary-foreground">90% Cheaper</Badge>
              </div>
              <div className="mb-4 flex items-center gap-2">
                <div className="rounded-full bg-primary/10 p-2">
                  <Smartphone className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-primary">The New Way</span>
              </div>
              <h3 className="text-lg font-semibold">AutoBody AI</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 flex-shrink-0 text-green-400" />
                  <span className="text-green-400 font-medium">$299/month</span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 flex-shrink-0 text-green-400" />
                  <span className="text-green-400 font-medium">10 minutes per estimate</span>
                </li>
                <li className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4 flex-shrink-0 text-green-400" />
                  <span className="text-green-400 font-medium">Simple mobile app</span>
                </li>
              </ul>
              <div className="mt-6 rounded-lg bg-secondary/50 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/20">
                    <Smartphone className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-2.5 w-24 rounded bg-primary/20" />
                    <div className="h-2 w-32 rounded bg-primary/10" />
                  </div>
                </div>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Photos + voice = done
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
