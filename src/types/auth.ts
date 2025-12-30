export type User = string | null

export interface AuthContext {
  user: User
  login: (payload: string) => void
  logout: () => void
}
