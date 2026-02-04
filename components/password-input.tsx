"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Eye, EyeOff, Shield } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface PasswordInputProps {
  value: string
  onChange: (value: string) => void
}

export function PasswordInput({ value, onChange }: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
        <Shield className="w-4 h-4" />
        Enter your password
      </label>
      <div className="relative">
        <Input
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Type or paste a password..."
          className="pr-12 h-12 text-lg font-mono bg-secondary/50 border-border/50 focus:border-primary transition-all"
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
        >
          {showPassword ? (
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              key="hide"
            >
              <EyeOff className="w-4 h-4 text-muted-foreground" />
            </motion.div>
          ) : (
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              key="show"
            >
              <Eye className="w-4 h-4 text-muted-foreground" />
            </motion.div>
          )}
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">
        Your password is analyzed locally and never transmitted
      </p>
    </div>
  )
}
