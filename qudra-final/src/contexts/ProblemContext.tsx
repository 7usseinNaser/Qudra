import { useState, useCallback, type ReactNode } from 'react'
import {
  type CapabilityItem,
<<<<<<< HEAD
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
=======
  DEFAULT_CAPABILITIES,
  DEFAULT_PROBLEM_TEXT,
  ProblemContext,
} from './problem-context-types'

export function ProblemProvider({ children }: { children: ReactNode }) {
  const [problemText, setProblemTextState] = useState<string>(DEFAULT_PROBLEM_TEXT)
  const [summary, setSummaryState] = useState<string>(DEFAULT_PROBLEM_TEXT)
  const [category, setCategoryState] = useState<string>('تعليم')
  const [capabilities, setCapabilitiesState] = useState<CapabilityItem[]>(DEFAULT_CAPABILITIES)
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
  const [simulationAnswers, setSimulationAnswersState] = useState<string[]>(['', '', ''])
  const [isAnalyzing, setIsAnalyzingState] = useState<boolean>(false)

  const setProblemText = useCallback((text: string) => {
    setProblemTextState(text)
  }, [])

<<<<<<< HEAD
  const setProblemId = useCallback((id: string | null) => {
    setProblemIdState(id)
  }, [])

=======
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
  const setSummary = useCallback((sum: string) => {
    setSummaryState(sum)
  }, [])

  const setCategory = useCallback((cat: string) => {
    setCategoryState(cat)
  }, [])

  const setCapabilities = useCallback((caps: CapabilityItem[]) => {
    setCapabilitiesState(caps)
  }, [])

<<<<<<< HEAD
  const setAnalysis = useCallback((result: RemoteProblemAnalysis | null) => {
    setAnalysisState(result)
  }, [])

=======
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
  const setSimulationAnswers = useCallback((answers: string[]) => {
    setSimulationAnswersState(answers)
  }, [])

  const setIsAnalyzing = useCallback((analyzing: boolean) => {
    setIsAnalyzingState(analyzing)
  }, [])

  return (
    <ProblemContext.Provider
      value={{
<<<<<<< HEAD
        problemId,
        setProblemId,
=======
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
        problemText,
        setProblemText,
        summary,
        setSummary,
        category,
        setCategory,
        capabilities,
        setCapabilities,
<<<<<<< HEAD
        analysis,
        setAnalysis,
=======
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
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
