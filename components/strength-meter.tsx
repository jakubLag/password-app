"use client"

import { motion } from "framer-motion"
import type { PasswordAnalysis } from "@/lib/password-utils"

interface StrengthMeterProps {
  analysis: PasswordAnalysis
}

export function StrengthMeter({ analysis }: StrengthMeterProps) {
  const { score, level, entropy, timeToCrack } = analysis

  const getColorClass = () => {
    switch (level) {
      case 'weak': return 'bg-strength-weak'
      case 'fair': return 'bg-strength-fair'
      case 'good': return 'bg-strength-good'
      case 'strong': return 'bg-strength-strong'
    }
  }

  const getTextColorClass = () => {
    switch (level) {
      case 'weak': return 'text-strength-weak'
      case 'fair': return 'text-strength-fair'
      case 'good': return 'text-strength-good'
      case 'strong': return 'text-strength-strong'
    }
  }

  return (
    <div className="space-y-4">
      {/* Score display */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            key={score}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`text-4xl font-mono font-bold ${getTextColorClass()}`}
          >
            {score}
          </motion.div>
          <div className="text-sm text-muted-foreground">
            <div>out of 100</div>
          </div>
        </div>
        <motion.div
          key={level}
          initial={{ x: 10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${getColorClass()} text-background`}
        >
          {level}
        </motion.div>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={`h-full ${getColorClass()} rounded-full`}
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 pt-2">
        <div className="bg-secondary/50 rounded-lg p-3">
          <div className="text-xs text-muted-foreground uppercase tracking-wide">Entropy</div>
          <motion.div
            key={entropy}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-lg font-mono font-semibold text-foreground"
          >
            {entropy} bits
          </motion.div>
        </div>
        <div className="bg-secondary/50 rounded-lg p-3">
          <div className="text-xs text-muted-foreground uppercase tracking-wide">Time to Crack</div>
          <motion.div
            key={timeToCrack}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`text-lg font-semibold ${getTextColorClass()}`}
          >
            {timeToCrack}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
