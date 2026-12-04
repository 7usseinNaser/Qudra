import { createContext } from 'react'
import type { RemoteProblemAnalysis } from '../services/api'

export interface CapabilityItem {
  id: string
  name: string
  priority: 'أساسية' | 'مساندة'
  reason: string
  iconKey: 'layout' | 'phone' | 'server' | 'db' | 'bulb'
  importance: number
  requiredLevel: string
}

export interface ProblemContextValue {
  problemId: string | null
  setProblemId: (id: string | null) => void
  problemText: string
  setProblemText: (text: string) => void
  summary: string
  setSummary: (summary: string) => void
  category: string
  setCategory: (cat: string) => void
  capabilities: CapabilityItem[]
  setCapabilities: (caps: CapabilityItem[]) => void
  analysis: RemoteProblemAnalysis | null
  setAnalysis: (analysis: RemoteProblemAnalysis | null) => void
  simulationAnswers: string[]
  setSimulationAnswers: (answers: string[]) => void
  isAnalyzing: boolean
  setIsAnalyzing: (analyzing: boolean) => void
}

export const ProblemContext = createContext<ProblemContextValue | undefined>(undefined)
