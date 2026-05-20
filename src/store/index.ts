import { create } from 'zustand'
import Taro from '@tarojs/taro'
import type { AppState, Reminder, CompletionLog } from './types'

const STORAGE_KEY = 'bell_reminder_state'

function loadFromStorage(): { reminders: Reminder[]; logs: CompletionLog[] } {
  try {
    const raw = Taro.getStorageSync(STORAGE_KEY)
    if (raw) {
      const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw
      return {
        reminders: Array.isArray(parsed.reminders) ? parsed.reminders : [],
        logs: Array.isArray(parsed.logs) ? parsed.logs : [],
      }
    }
  } catch (e) {
    console.warn('[小铃铛] 读取本地存储失败', e)
  }
  return { reminders: [], logs: [] }
}

function saveToStorage(reminders: Reminder[], logs: CompletionLog[]) {
  try {
    Taro.setStorageSync(STORAGE_KEY, JSON.stringify({ reminders, logs }))
  } catch (e) {
    console.warn('[小铃铛] 写入本地存储失败', e)
  }
}

let hydrated = false

/** 在 App 启动时调用，避免模块加载阶段过早访问 Storage */
export function hydrateStore() {
  if (hydrated) return
  hydrated = true
  const stored = loadFromStorage()
  useAppStore.setState({ reminders: stored.reminders, logs: stored.logs })
}

export const useAppStore = create<AppState>((set, get) => ({
  reminders: [],
  logs: [],

  addReminder: (r) => {
    const reminders = [...get().reminders, r]
    set({ reminders })
    saveToStorage(reminders, get().logs)
  },

  updateReminder: (id, patch) => {
    const reminders = get().reminders.map((r) =>
      r.id === id ? { ...r, ...patch, updatedAt: Date.now() } : r
    )
    set({ reminders })
    saveToStorage(reminders, get().logs)
  },

  deleteReminder: (id) => {
    const reminders = get().reminders.filter((r) => r.id !== id)
    set({ reminders })
    saveToStorage(reminders, get().logs)
  },

  toggleReminder: (id) => {
    const reminders = get().reminders.map((r) =>
      r.id === id ? { ...r, enabled: !r.enabled, updatedAt: Date.now() } : r
    )
    set({ reminders })
    saveToStorage(reminders, get().logs)
  },

  addLog: (log) => {
    const logs = [...get().logs, log]
    set({ logs })
    saveToStorage(get().reminders, logs)
  },
}))
