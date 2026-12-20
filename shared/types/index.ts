export type ID = string

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error'

export interface AsyncState<T, E = Error> {
  status: AsyncStatus
  data?: T
  error?: E
}

export interface Paginated<T> {
  items: T[]
  nextCursor: string | null
  total?: number
}

export interface User {
  id: ID
  name: string
  avatarUrl?: string
}

export type Difficulty = 'medium' | 'hard' | 'very-hard'

export type SeniorityLevel = 'Senior+' | 'Lead+' | 'Staff+'

export interface ProblemMeta {
  id: number
  slug: string
  title: string
  difficulty: Difficulty
  tags: string[]
}
