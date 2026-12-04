import { useState, useCallback, type ReactNode } from 'react'
import {
  type CapabilityItem,
  ProblemContext,
} from './problem-context-types'
import type { RemoteProblemAnalysis } from '../services/api'

export function ProblemProvider({ children }: { children: ReactNode }) {
  const [problemId, setProblemIdState] = useState<string | null>(null)
  const [problemText, setProblemTextState] = useState<string>('')
  const [summary, setSummaryState] = useState<string>('')
  const [category, setCategoryState] = useState<string>('')
  const [capabilities, setCapabilitiesState] = useState<CapabilityItem[]>([])
  const [analysis, setAnalysisState] = useState<RemoteProblemAnalysis | null>(null)
  const [simulationAnswers, setSimulationAnswersState] = useState<string[]>(['', '', ''])
  const [isAnalyzing, setIsAnalyzingState] = useState<boolean>(false)

  const setProblemText = useCallback((text: string) => {
    setProblemTextState(text)
  }, [])

  const setProblemId = useCallback((id: string | null) => {
    setProblemIdState(id)
  }, [])

  const setSummary = useCallback((sum: string) => {
    setSummaryState(sum)
  }, [])

  const setCategory = useCallback((cat: string) => {
    setCategoryState(cat)
  }, [])

  const setCapabilities = useCallback((caps: CapabilityItem[]) => {
    setCapabilitiesState(caps)
  }, [])

  const setAnalysis = useCallback((result: RemoteProblemAnalysis | null) => {
    setAnalysisState(result)
  }, [])

  const setSimulationAnswers = useCallback((answers: string[]) => {
    setSimulationAnswersState(answers)
  }, [])

  const setIsAnalyzing = useCallback((analyzing: boolean) => {
    setIsAnalyzingState(analyzing)
  }, [])

  return (
    <ProblemContext.Provider
      value={{
        problemId,
        setProblemId,
        problemText,
        setProblemText,
        summary,
        setSummary,
        category,
        setCategory,
        capabilities,
        setCapabilities,
        analysis,
        setAnalysis,
        simulationAnswers,
        setSimulationAnswers,
        isAnalyzing,
        setIsAnalyzing,
      }}
    >
      {children}
    </ProblemContext.Provider>
  )
}
