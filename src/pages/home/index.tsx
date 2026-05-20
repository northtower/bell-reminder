import { useState, useEffect, useRef, useCallback } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import { useAppStore } from '../../store'
import { getTodayReminders, repeatTypeLabel, customDaysLabel, matchesNow, matchesPreview } from '../../utils/reminder'
import { generateId } from '../../utils/reminder'
import { playAudio, stopAudio, safeVibrate } from '../../utils/audio'
import { safeNavigateTo, safeShowModal } from '../../utils/taro-safe'
import type { Reminder } from '../../store/types'
import './index.scss'

type FilterTab = 'today' | 'all'

export default function Home() {
  const { reminders, deleteReminder, toggleReminder, addLog } = useAppStore()
  const [activeTab, setActiveTab] = useState<FilterTab>('today')
  const [activeRemind, setActiveRemind] = useState<Reminder | null>(null)
  // 浏览器 Autoplay 被拦截时为 true，提示用户点击解锁
  const [audioBlocked, setAudioBlocked] = useState(false)
  const firedRef = useRef<Set<string>>(new Set())
  // 循环播放的 timer ref
  const loopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  // 标记当前循环是否仍然活跃，stopLoop 时置 false，防止 onEnded 回调继续调度
  const loopActiveRef = useRef<boolean>(false)
  // 待解锁后执行的播放动作
  const pendingPlayRef = useRef<Reminder | null>(null)

  const todayList = getTodayReminders(reminders)
  const displayList = activeTab === 'today' ? todayList : reminders

  useEffect(() => {
    function tick() {
      const now = new Date()
      const minuteKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}-${now.getHours()}-${now.getMinutes()}`

      getTodayReminders(reminders).forEach((r) => {
        const previewKey = `preview-${r.id}-${minuteKey}`
        if (matchesPreview(r) && !firedRef.current.has(previewKey)) {
          firedRef.current.add(previewKey)
          speakTTS(`再过${r.previewMinutes}分钟，${r.title}的时间就到了哦`)
        }

        const mainKey = `main-${r.id}-${minuteKey}`
        if (matchesNow(r) && !firedRef.current.has(mainKey)) {
          firedRef.current.add(mainKey)
          triggerRemind(r)
        }
      })
    }

    const bootDelay = process.env.TARO_ENV === 'weapp' ? 1200 : 0
    const bootTimer = setTimeout(() => tick(), bootDelay)
    const timer = setInterval(tick, 10 * 1000)
    return () => {
      clearTimeout(bootTimer)
      clearInterval(timer)
    }
  }, [reminders])

  // 停止循环：清 timer + 停音频 + 标记 loopActiveRef=false
  const stopLoop = useCallback(() => {
    loopActiveRef.current = false
    if (loopTimerRef.current) {
      clearTimeout(loopTimerRef.current)
      loopTimerRef.current = null
    }
    stopAudio()
    if (process.env.TARO_ENV === 'h5' && typeof window !== 'undefined') {
      window.speechSynthesis?.cancel()
    }
  }, [])

  // 开始循环播放：播完后等 1.5 秒再播，每轮先检查 loopActiveRef
  const startLoop = useCallback((r: Reminder) => {
    loopActiveRef.current = true
    pendingPlayRef.current = null

    function playOnce() {
      if (!loopActiveRef.current) return
      if (r.voiceUrl) {
        playAudio(
          r.voiceUrl,
          () => {
            // 播放结束回调：继续下一轮
            if (!loopActiveRef.current) return
            loopTimerRef.current = setTimeout(playOnce, 1500)
          },
          () => {
            // 被浏览器 Autoplay Policy 拦截：提示用户点击解锁
            pendingPlayRef.current = r
            setAudioBlocked(true)
          },
        )
      } else {
        speakTTS(r.title)
        loopTimerRef.current = setTimeout(() => {
          if (!loopActiveRef.current) return
          playOnce()
        }, 4000)
      }
    }
    playOnce()
  }, [])

  // 用户点击浮层解锁音频（解决 Autoplay Policy 拦截）
  function handleUnlockPlay() {
    if (!pendingPlayRef.current) return
    setAudioBlocked(false)
    const r = pendingPlayRef.current
    pendingPlayRef.current = null
    startLoop(r)
  }

  function triggerRemind(r: Reminder) {
    setActiveRemind(r)
    safeVibrate()
    stopLoop()
    startLoop(r)
  }

  function speakTTS(text: string) {
    if (process.env.TARO_ENV === 'h5' && typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel()
      const utter = new SpeechSynthesisUtterance(text)
      utter.lang = 'zh-CN'
      utter.rate = 0.88
      utter.pitch = 1.1
      window.speechSynthesis.speak(utter)
    }
  }

  function handleDone() {
    if (!activeRemind) return
    stopLoop()
    setAudioBlocked(false)
    pendingPlayRef.current = null
    addLog({
      id: generateId(),
      reminderId: activeRemind.id,
      scheduledTime: new Date().toLocaleString(),
      completedAt: Date.now(),
    })
    setActiveRemind(null)
  }

  function getRepeatLabel(r: Reminder) {
    if (r.repeatType === 'custom') return customDaysLabel(r.repeatDays)
    return repeatTypeLabel(r.repeatType)
  }

  return (
    <View className='home-container'>
      <View className='home-header'>
        <View className='header-left'>
          <Text className='header-title'>🔔 小铃铛</Text>
          <Text className='header-sub'>让提醒更温柔</Text>
        </View>
        <View className='header-badge'>
          <Text className='badge-num'>{todayList.length}</Text>
          <Text className='badge-label'>今日提醒</Text>
        </View>
      </View>

      <View className='tab-bar'>
        {(['today', 'all'] as FilterTab[]).map((tab) => (
          <View
            key={tab}
            className={`tab-item ${activeTab === tab ? 'tab-active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            <Text>{tab === 'today' ? '今天' : '全部'}</Text>
          </View>
        ))}
      </View>

      <ScrollView scrollY className='reminder-list'>
        {displayList.length === 0 ? (
          <View className='empty-state'>
            <View className='empty-icon-wrap'>
              <Text className='empty-icon'>♪</Text>
            </View>
            <Text className='empty-text'>还没有提醒</Text>
            <Text className='empty-sub'>点击下方按钮添加第一条提醒吧</Text>
          </View>
        ) : (
          displayList.map((r) => (
            <View key={r.id} className='reminder-card'>
              <View className='card-left'>
                <Text className='card-time'>{r.time}</Text>
                <View className='card-meta'>
                  <Text className='card-title'>{r.title}</Text>
                  <View className='card-tags'>
                    <Text className='tag tag-repeat'>{getRepeatLabel(r)}</Text>
                    {r.previewEnabled && <Text className='tag tag-preview'>提前{r.previewMinutes}分钟</Text>}
                    {r.voiceUrl && <Text className='tag tag-record'>🎙 已录音</Text>}
                  </View>
                </View>
              </View>
              <View className='card-right'>
                <View
                  className={`toggle-switch ${r.enabled ? 'toggle-on' : ''}`}
                  onClick={() => toggleReminder(r.id)}
                >
                  <View className='toggle-thumb' />
                </View>
                <View className='card-actions'>
                  <Text className='action-btn' onClick={() => safeNavigateTo(`/pages/create/index?id=${r.id}`)}>编辑</Text>
                  <Text className='action-btn action-delete' onClick={() => safeShowModal({
                    title: '删除提醒',
                    content: `确定删除"${r.title}"吗？`,
                    success: (res) => { if (res.confirm) deleteReminder(r.id) },
                  })}>删除</Text>
                </View>
              </View>
            </View>
          ))
        )}
        <View className='list-bottom-space' />
      </ScrollView>

      <View className='create-btn' onClick={() => safeNavigateTo('/pages/create/index')}>
        <Text className='create-btn-text'>＋ 新建提醒</Text>
      </View>

      {activeRemind && (
        <View className='remind-overlay' onClick={audioBlocked ? handleUnlockPlay : undefined}>
          <View className='overlay-content'>
            <View className='overlay-info'>
              <Text className='overlay-time'>{activeRemind.time}</Text>
              <Text className='overlay-title'>{activeRemind.title}</Text>
            </View>
            {audioBlocked && (
              <Text className='overlay-tap-hint'>点击屏幕开始播放</Text>
            )}
            <View className='overlay-done-btn' onClick={audioBlocked ? undefined : handleDone}>
              <Text className='overlay-done-label'>好的</Text>
            </View>
          </View>
        </View>
      )}
    </View>
  )
}
