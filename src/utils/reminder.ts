import type { Reminder, RepeatType } from '../store/types'

export function generateId(): string {
  return `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
}


export function getTodayReminders(reminders: Reminder[]): Reminder[] {
  const now = new Date()
  const dayOfWeek = now.getDay() // 0=周日, 1=周一, ..., 6=周六
  return reminders.filter((r) => {
    if (!r.enabled) return false
    return isReminderActiveToday(r.repeatType, r.repeatDays, dayOfWeek)
  })
}

export function isReminderActiveToday(
  repeatType: RepeatType,
  repeatDays: number[],
  dayOfWeek: number
): boolean {
  switch (repeatType) {
    case 'once':
      return true   // 不重复：当天仍显示，触发后由上层逻辑禁用
    case 'everyday':
      return true
    case 'weekdays':
      return dayOfWeek >= 1 && dayOfWeek <= 5
    case 'weekends':
      return dayOfWeek === 0 || dayOfWeek === 6
    case 'custom':
      return repeatDays.includes(dayOfWeek)
    default:
      return false
  }
}

export function repeatTypeLabel(type: RepeatType): string {
  const map: Record<RepeatType, string> = {
    once: '不重复',
    everyday: '每天',
    weekdays: '工作日',
    weekends: '周末',
    custom: '自定义',
  }
  return map[type]
}

export function customDaysLabel(days: number[]): string {
  const names = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return days
    .slice()
    .sort()
    .map((d) => names[d])
    .join('、')
}

// 检查当前时间是否匹配提醒时间（精确到分钟）
export function matchesNow(reminder: Reminder): boolean {
  const now = new Date()
  const [h, m] = reminder.time.split(':').map(Number)
  return now.getHours() === h && now.getMinutes() === m
}

// 检查是否匹配预告时间
export function matchesPreview(reminder: Reminder): boolean {
  if (!reminder.previewEnabled) return false
  const now = new Date()
  const [h, m] = reminder.time.split(':').map(Number)
  const targetMs = h * 60 + m
  const nowMs = now.getHours() * 60 + now.getMinutes()
  return nowMs === targetMs - reminder.previewMinutes
}
