"use client"

import { motion } from "framer-motion"
import { Check, X } from "lucide-react"
import type { PasswordAnalysis } from "@/lib/password-utils"

interface SecurityChecksProps {
  checks: PasswordAnalysis['checks']
}

const checkLabels: Record<keyof PasswordAnalysis['checks'], string> = {
  length: '12+ characters',
  uppercase: 'Uppercase letters',
  lowercase: 'Lowercase letters',
  numbers: 'Numbers',
  symbols: 'Special characters',
  noCommonPatterns: 'No common patterns',
  noKeyboardPatterns: 'No keyboard patterns',
  noRepeatingChars: 'No repeating characters'
}

export function SecurityChecks({ checks }: SecurityChecksProps) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-3">
        Security Checklist
      </h3>
      <div className="grid gap-2">
        {Object.entries(checks).map(([key, value], index) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`flex items-center gap-3 p-2 rounded-lg transition-colors ${
              value ? 'bg-strength-strong/10' : 'bg-secondary/50'
            }`}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.05 + 0.1, type: "spring", stiffness: 500 }}
              className={`w-5 h-5 rounded-full flex items-center justify-center ${
                value ? 'bg-strength-strong' : 'bg-muted'
              }`}
            >
              {value ? (
                <Check className="w-3 h-3 text-background" />
              ) : (
                <X className="w-3 h-3 text-muted-foreground" />
              )}
            </motion.div>
            <span className={`text-sm ${value ? 'text-foreground' : 'text-muted-foreground'}`}>
              {checkLabels[key as keyof typeof checkLabels]}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
