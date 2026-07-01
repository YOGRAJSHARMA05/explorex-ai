"use client";

import Link from "next/link";
import { Compass } from "lucide-react";
import { motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link href="/" className="flex items-center gap-2">
            <Compass className="size-5 text-primary" />
            <span className="text-xl font-bold tracking-tight">
              Explore<span className="text-primary">X</span> AI
            </span>
          </Link>
        </motion.div>

        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Badge variant="secondary" className="hidden sm:inline-flex">
            v0.2.0 — UI Ready
          </Badge>
          <Button variant="ghost" size="sm" render={<Link href="#features" />}>
            Features
          </Button>
          <Button size="sm" render={<Link href="#get-started" />}>
            Get Started
          </Button>
        </motion.div>
      </div>
    </header>
  );
}
