"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { PasswordInput } from "@/components/password-input"
import { StrengthMeter } from "@/components/strength-meter"
import { SecurityChecks } from "@/components/security-checks"
import { Suggestions } from "@/components/suggestions"
import { PasswordGenerator } from "@/components/password-generator"
import { analyzePassword } from "@/lib/password-utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"

export default function Home() {
  const [password, setPassword] = useState("")
  
  const analysis = useMemo(() => analyzePassword(password), [password])

  const handleGeneratedPassword = (generatedPassword: string) => {
    setPassword(generatedPassword)
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <Header />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-card border-border/50">
            <CardContent className="p-6">
              <Tabs defaultValue="analyze" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="analyze">Analyze Password</TabsTrigger>
                  <TabsTrigger value="generate">Generate Password</TabsTrigger>
                </TabsList>
                
                <TabsContent value="analyze" className="space-y-6 mt-0">
                  <PasswordInput value={password} onChange={setPassword} />
                  
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    <StrengthMeter analysis={analysis} />
                  </motion.div>
                </TabsContent>
                
                <TabsContent value="generate" className="mt-0">
                  <PasswordGenerator onGenerate={handleGeneratedPassword} />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>

        {/* Analysis details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid md:grid-cols-2 gap-6 mt-6"
        >
          <Card className="bg-card border-border/50">
            <CardContent className="p-6">
              <SecurityChecks checks={analysis.checks} />
            </CardContent>
          </Card>
          
          <Card className="bg-card border-border/50">
            <CardContent className="p-6">
              <Suggestions suggestions={analysis.suggestions} />
            </CardContent>
          </Card>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center text-xs text-muted-foreground"
        >
          <p>
            All password analysis is performed locally in your browser.
            <br />
            No data is ever transmitted or stored.
          </p>
        </motion.footer>
      </div>
    </main>
  )
}
