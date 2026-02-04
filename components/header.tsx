"use client"

import { motion } from "framer-motion"
import { Shield, Lock } from "lucide-react"

export function Header() {
  return (
    <header className="py-8 px-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center text-center"
      >
        <div className="flex items-center gap-3 mb-4">
          <motion.div
            initial={{ rotate: -10, scale: 0.9 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center"
          >
            <Shield className="w-6 h-6 text-primary" />
          </motion.div>
          <h1 className="text-3xl font-bold text-foreground">
            PassGuard
          </h1>
        </div>
        <p className="text-muted-foreground max-w-md text-balance">
          Evaluate, improve, and generate secure passwords with real-time strength analysis
        </p>
        <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground bg-secondary/50 px-3 py-1.5 rounded-full">
          <Lock className="w-3 h-3" />
          <span>100% client-side processing</span>
        </div>
      </motion.div>
    </header>
  )
}
