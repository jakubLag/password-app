"use client"

import { useState, useCallback } from "react"
import { motion } from "framer-motion"
import { RefreshCw, Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { generatePassword, type GeneratorOptions } from "@/lib/password-utils"

interface PasswordGeneratorProps {
  onGenerate: (password: string) => void
}

export function PasswordGenerator({ onGenerate }: PasswordGeneratorProps) {
  const [options, setOptions] = useState<GeneratorOptions>({
    length: 16,
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true
  })
  const [generatedPassword, setGeneratedPassword] = useState("")
  const [copied, setCopied] = useState(false)

  const handleGenerate = useCallback(() => {
    const password = generatePassword(options)
    setGeneratedPassword(password)
    onGenerate(password)
    setCopied(false)
  }, [options, onGenerate])

  const handleCopy = async () => {
    if (generatedPassword) {
      await navigator.clipboard.writeText(generatedPassword)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const updateOption = <K extends keyof GeneratorOptions>(
    key: K,
    value: GeneratorOptions[K]
  ) => {
    setOptions(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Password Generator</h3>
        <Button
          onClick={handleGenerate}
          size="sm"
          className="gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Generate
        </Button>
      </div>

      {/* Generated password display */}
      {generatedPassword && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative"
        >
          <div className="bg-secondary/50 rounded-lg p-4 font-mono text-sm break-all border border-border/50">
            {generatedPassword}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleCopy}
            className="absolute top-2 right-2"
          >
            {copied ? (
              <Check className="w-4 h-4 text-strength-strong" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </Button>
        </motion.div>
      )}

      {/* Length slider */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-sm text-muted-foreground">Length</Label>
          <span className="text-sm font-mono text-foreground bg-secondary px-2 py-1 rounded">
            {options.length}
          </span>
        </div>
        <Slider
          value={[options.length]}
          onValueChange={([value]) => updateOption('length', value)}
          min={8}
          max={64}
          step={1}
          className="cursor-pointer"
        />
      </div>

      {/* Character options */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center justify-between">
          <Label className="text-sm text-muted-foreground">Uppercase</Label>
          <Switch
            checked={options.uppercase}
            onCheckedChange={(checked) => updateOption('uppercase', checked)}
          />
        </div>
        <div className="flex items-center justify-between">
          <Label className="text-sm text-muted-foreground">Lowercase</Label>
          <Switch
            checked={options.lowercase}
            onCheckedChange={(checked) => updateOption('lowercase', checked)}
          />
        </div>
        <div className="flex items-center justify-between">
          <Label className="text-sm text-muted-foreground">Numbers</Label>
          <Switch
            checked={options.numbers}
            onCheckedChange={(checked) => updateOption('numbers', checked)}
          />
        </div>
        <div className="flex items-center justify-between">
          <Label className="text-sm text-muted-foreground">Symbols</Label>
          <Switch
            checked={options.symbols}
            onCheckedChange={(checked) => updateOption('symbols', checked)}
          />
        </div>
      </div>
    </div>
  )
}
