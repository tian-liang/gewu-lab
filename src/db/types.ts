export type Subject = 'math' | 'physics' | 'chemistry'

export interface KnowledgePoint {
  id: string
  subject: Subject
  grade: string
  chapter: string
  name: string
  definition: string
  intuition: string
  formulas: string[]
  examples: Example[]
  mistakes: string[]
  prerequisites: string[]
  nexts: string[]
  demoId?: string
  mastery?: number
  /** 概念示意图：SVG 内层标记（定理/概念速览图） */
  figure?: string
}

export interface Example {
  title: string
  problem: string
  steps: string[]
  answer: string
  /** 例题配图：SVG 内层标记，规约同 question.figure */
  figure?: string
}

export type ErrorType = 'concept' | 'calculation' | 'reading' | 'method'

export interface Question {
  id: string
  knowledgePointId: string
  subject: Subject
  difficulty: 'basic' | 'advanced' | 'challenge'
  stem: string
  options: string[]
  answerIndex: number
  explanation: string
  errorTypeHint: ErrorType
  /** 几何配图：SVG 内层标记（不含 <svg> 根标签），风格规约见 scripts/figure-spec.md */
  figure?: string
}

export interface PracticeRecord {
  id: string
  questionId: string
  answer: number
  correct: boolean
  errorType?: ErrorType
  ts: number
}

export interface MistakeEntry {
  id: string
  questionId: string
  errorType: ErrorType
  addedAt: number
  reviewAt: number
  timesWrong: number
  timesReviewed: number
  stubborn: boolean
}

export interface MasteryEntry {
  knowledgePointId: string
  score: number
  updatedAt: number
}

export interface DemoConfig {
  id: string
  subject: Subject
  name: string
  description: string
  knowledgePointId: string
}
