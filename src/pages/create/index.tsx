import { useState, useEffect } from 'react'
import { View, Text, Input, ScrollView, Switch } from '@tarojs/components'
import { useRouter } from '@tarojs/taro'
import { useAppStore } from '../../store'
import { generateId } from '../../utils/reminder'
import { startRecord, stopRecord, playAudio, unlockAudioContext } from '../../utils/audio'
import { safeNavigateBack, safeSetNavigationBarTitle, safeShowToast } from '../../utils/taro-safe'
import type { Reminder, RepeatType } from '../../store/types'
import './index.scss'

const WEEK_DAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

const DEFAULT_FORM: Omit<Reminder, 'id' | 'createdAt' | 'updatedAt'> = {
  title: '',
  time: '07:30',
  repeatType: 'once',
  repeatDays: [],
  voiceUrl: undefined,
  enabled: true,
  previewEnabled: false,
  previewMinutes: 5,
}

export default function CreateReminder() {
  const router = useRouter()
  const { reminders, addReminder, updateReminder } = useAppStore()
  const editId = router.params?.id

  const [form, setForm] = useState({ ...DEFAULT_FORM })
  const [isRecording, setIsRecording] = useState(false)
  const [timeHour, setTimeHour] = useState('07')
  const [timeMinute, setTimeMinute] = useState('30')
  const [repeatOn, setRepeatOn] = useState(false)

  useEffect(() => {
    if (editId) {
      const r = reminders.find((r) => r.id === editId)
      if (r) {
        setForm({
          title: r.title,
          time: r.time,
          repeatType: r.repeatType,
          repeatDays: r.repeatDays,
          voiceUrl: r.voiceUrl,
          enabled: r.enabled,
          previewEnabled: r.previewEnabled,
          previewMinutes: r.previewMinutes,
        })
        const [h, m] = r.time.split(':')
        setTimeHour(h)
        setTimeMinute(m)
        setRepeatOn(r.repeatType !== 'once')
        safeSetNavigationBarTitle('编辑提醒')
      }
    }
  }, [editId])

  function patch<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  function handleHourInput(val: string) {
    const clean = val.replace(/[^0-9]/g, '').slice(0, 2)
    setTimeHour(clean)
    const n = parseInt(clean, 10)
    if (!isNaN(n)) {
      const h = String(Math.min(23, Math.max(0, n))).padStart(2, '0')
      setForm((f) => ({ ...f, time: `${h}:${f.time.split(':')[1] ?? '00'}` }))
    }
  }

  function handleMinuteInput(val: string) {
    const clean = val.replace(/[^0-9]/g, '').slice(0, 2)
    setTimeMinute(clean)
    const n = parseInt(clean, 10)
    if (!isNaN(n)) {
      const m = String(Math.min(59, Math.max(0, n))).padStart(2, '0')
      setForm((f) => ({ ...f, time: `${f.time.split(':')[0] ?? '07'}:${m}` }))
    }
  }

  function handleRepeatToggle(val: boolean) {
    setRepeatOn(val)
    patch('repeatType', val ? 'everyday' : 'once')
  }

  function toggleCustomDay(day: number) {
    const days = form.repeatDays.includes(day)
      ? form.repeatDays.filter((d) => d !== day)
      : [...form.repeatDays, day]
    patch('repeatDays', days)
  }

  function handleRecord() {
    if (isRecording) {
      stopRecord()
      setIsRecording(false)
    } else {
      setIsRecording(true)
      startRecord(
        (url) => {
          setIsRecording(false)
          patch('voiceUrl', url)
        },
        (errMsg) => {
          setIsRecording(false)
          safeShowToast({ title: errMsg, icon: 'none', duration: 3000 })
        },
      )
    }
  }

  function handleSave() {
    // 保存时顺便解锁 AudioContext，确保后续自动播放不被拦截
    unlockAudioContext()
    if (!form.title.trim()) {
      safeShowToast({ title: '请填写提醒名称', icon: 'none' })
      return
    }
    if (!form.voiceUrl) {
      safeShowToast({ title: '请先录制一段声音', icon: 'none' })
      return
    }
    if (form.repeatType === 'custom' && form.repeatDays.length === 0) {
      safeShowToast({ title: '请选择重复日期', icon: 'none' })
      return
    }
    const now = Date.now()
    if (editId) {
      updateReminder(editId, { ...form, updatedAt: now })
    } else {
      addReminder({ ...form, id: generateId(), createdAt: now, updatedAt: now })
    }
    safeShowToast({ title: '保存成功', icon: 'success' })
    setTimeout(() => safeNavigateBack(), 800)
  }

  const repeatLabels: Record<string, string> = { everyday: '每天', weekdays: '工作日', weekends: '周末', custom: '自定义' }

  return (
    <ScrollView scrollY className='create-container'>

      <View className='section'>
        <Text className='section-label'>提醒名称</Text>
        <Input
          className='input-field'
          placeholder='如：喝水、吃饭、收玩具'
          value={form.title}
          onInput={(e) => patch('title', e.detail.value)}
          maxlength={20}
        />
      </View>

      <View className='section'>
        <Text className='section-label'>提醒时间</Text>
        <View className='time-picker'>
          <Input
            className='time-field-input'
            type='number'
            value={timeHour}
            maxlength={2}
            placeholder='00'
            onInput={(e) => handleHourInput(e.detail.value)}
          />
          <Text className='time-colon'>:</Text>
          <Input
            className='time-field-input'
            type='number'
            value={timeMinute}
            maxlength={2}
            placeholder='00'
            onInput={(e) => handleMinuteInput(e.detail.value)}
          />
        </View>
      </View>

      <View className='section'>
        <View className='row-between'>
          <View>
            <Text className='section-label no-mb'>重复</Text>
            <Text className='row-desc'>
              {repeatOn
                ? (form.repeatType === 'custom' ? '自定义' : repeatLabels[form.repeatType])
                : '不重复（仅一次）'}
            </Text>
          </View>
          <Switch checked={repeatOn} color='#639922' onChange={(e) => handleRepeatToggle(e.detail.value)} />
        </View>

        {repeatOn && (
          <View className='repeat-options'>
            {(['everyday', 'weekdays', 'weekends', 'custom'] as RepeatType[]).map((t) => (
              <View
                key={t}
                className={`option-chip ${form.repeatType === t ? 'chip-active' : ''}`}
                onClick={() => patch('repeatType', t)}
              >
                <Text>{repeatLabels[t]}</Text>
              </View>
            ))}
          </View>
        )}

        {repeatOn && form.repeatType === 'custom' && (
          <View className='week-selector'>
            {WEEK_DAYS.map((name, idx) => (
              <View
                key={idx}
                className={`week-item ${form.repeatDays.includes(idx) ? 'week-active' : ''}`}
                onClick={() => toggleCustomDay(idx)}
              >
                <Text>{name}</Text>
              </View>
            ))}
          </View>
        )}
      </View>

      <View className='section'>
        <Text className='section-label'>语音内容</Text>
        <View className='record-area'>
          <View className={`record-btn ${isRecording ? 'recording' : ''}`} onClick={handleRecord}>
            <Text className='record-icon'>{isRecording ? '⏹' : '🎙️'}</Text>
            <Text className='record-label'>
              {isRecording ? '点击停止录音' : (form.voiceUrl ? '重新录音' : '点击开始录音')}
            </Text>
          </View>
          {form.voiceUrl && !isRecording && (
            <View className='record-done-row'>
              <Text className='record-done'>✓ 录音已完成</Text>
              <View className='play-btn' onClick={() => playAudio(form.voiceUrl!)}>
                <Text>▶ 试听</Text>
              </View>
            </View>
          )}
        </View>
      </View>

      <View className='section'>
        <View className='row-between'>
          <View>
            <Text className='section-label no-mb'>预告提醒</Text>
            <Text className='row-desc'>提前几分钟预告</Text>
          </View>
          <Switch checked={form.previewEnabled} color='#639922' onChange={(e) => patch('previewEnabled', e.detail.value)} />
        </View>

        {form.previewEnabled && (
          <View className='setting-sub'>
            <Text className='sub-label'>提前时间</Text>
            <View className='num-selector'>
              {[3, 5, 10, 15].map((n) => (
                <View
                  key={n}
                  className={`num-chip ${form.previewMinutes === n ? 'chip-active' : ''}`}
                  onClick={() => patch('previewMinutes', n)}
                >
                  <Text>{n}分钟</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </View>

      <View className='save-btn' onClick={handleSave}>
        <Text className='save-btn-text'>保 存 提 醒</Text>
      </View>

    </ScrollView>
  )
}
