import type { Paginated, User } from '../types'

let idCounter = 0

export function createId(prefix = 'id'): string {
  idCounter += 1
  return `${prefix}-${idCounter}`
}

export function createMockUser(overrides: Partial<User> = {}): User {
  const id = createId('user')
  return { id, name: `User ${id}`, ...overrides }
}

export function createMockList<T>(count: number, factory: (index: number) => T): T[] {
  return Array.from({ length: count }, (_, index) => factory(index))
}

export function paginate<T>(items: T[], pageSize: number, cursor: string | null = null): Paginated<T> {
  const start = cursor ? Number(cursor) : 0
  const end = start + pageSize
  return {
    items: items.slice(start, end),
    nextCursor: end < items.length ? String(end) : null,
    total: items.length,
  }
}

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function mockFetch<T>(data: T, { latency = 300, failRate = 0 } = {}): Promise<T> {
  await delay(latency)
  if (Math.random() < failRate) throw new Error('Mock network error')
  return data
}
