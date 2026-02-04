"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Lightbulb } from "lucide-react"

interface SuggestionsProps {
  suggestions: string[]
}

export function Suggestions({ suggestions }: SuggestionsProps) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-3 flex items-center gap-2">
        <Lightbulb className="w-4 h-4" />
        Suggestions
      </h3>
      <AnimatePresence mode="popLayout">
        <div className="space-y-2">
          {suggestions.map((suggestion, index) => (
            <motion.div
              key={suggestion}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: index * 0.1 }}
              className="text-sm text-muted-foreground bg-secondary/50 p-3 rounded-lg border border-border/50"
            >
              {suggestion}
            </motion.div>
          ))}
        </div>
      </AnimatePresence>
    </div>
  )
}
