export type RepeatType = 'once' | 'everyday' | 'weekdays' | 'weekends' | 'custom'
export type VoiceType = 'record'
export type ToneStyle = 'gentle'

export interface Reminder {
  id: string
  title: string
  time: string          // "HH:mm"
  repeatType: RepeatType
  repeatDays: number[]  // 0=周日…6=周六（repeatType=custom 时用）
  voiceUrl?: string     // 录音 base64 Data URL
  enabled: boolean
  previewEnabled: boolean
  previewMinutes: number
  createdAt: number
  updatedAt: number
}

export interface CompletionLog {
  id: string
  reminderId: string
  scheduledTime: string
  completedAt: number
}

export interface AppState {
  reminders: Reminder[]
  logs: CompletionLog[]
  addReminder: (r: Reminder) => void
  updateReminder: (id: string, patch: Partial<Reminder>) => void
  deleteReminder: (id: string) => void
  toggleReminder: (id: string) => void
  addLog: (log: CompletionLog) => void
}
