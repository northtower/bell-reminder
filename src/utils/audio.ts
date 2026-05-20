import Taro from '@tarojs/taro'

const isH5Env = process.env.TARO_ENV === 'h5'

let audioContext: Taro.InnerAudioContext | null = null

// 用 any 避免小程序环境下 HTMLAudioElement 类型报错
let h5Audio: any = null

/** 小程序模拟器/PC 上震动 API 常 reject(undefined)，需吞掉 Promise */
export function safeVibrate() {
  try {
    const ret = Taro.vibrateShort({ type: 'medium' }) as unknown
    if (ret && typeof (ret as Promise<void>).catch === 'function') {
      ;(ret as Promise<void>).catch(() => {})
    }
  } catch {
    // 同步失败忽略
  }
}

export function playAudio(url: string, onEnded?: () => void, onBlocked?: () => void) {
  if (isH5Env) {
    // H5 环境：用原生 Audio，支持 blob URL 和普通 URL
    if (h5Audio) {
      h5Audio.onended = null
      h5Audio.pause()
      h5Audio.src = ''
    }
    h5Audio = new Audio(url)
    if (onEnded) h5Audio.onended = onEnded
    h5Audio.onerror = (e) => console.error('H5播放失败', e)
    h5Audio.play().catch((e) => {
      if (e && e.name === 'NotAllowedError') {
        // 浏览器 Autoplay Policy 拦截，通知调用方
        if (onBlocked) onBlocked()
      } else {
        console.error('H5播放失败', e)
      }
    })
  } else {
    // 小程序不支持 H5 录制的 base64 Data URL，需用 wxfile:// 或网络地址
    if (!url || url.startsWith('data:') || url.startsWith('blob:')) {
      console.warn('[小铃铛] 小程序无法播放该音频格式，请在小程序内重新录音')
      return
    }
    try {
      if (audioContext) {
        try {
          audioContext.stop()
        } catch { /* ignore */ }
        try {
          audioContext.destroy()
        } catch { /* ignore */ }
        audioContext = null
      }
      audioContext = Taro.createInnerAudioContext()
      audioContext.src = url
      if (onEnded) {
        audioContext.onEnded(onEnded)
      }
      audioContext.onError((e) => {
        console.error('播放失败', e)
      })
      audioContext.play()
    } catch (e) {
      console.error('创建音频上下文失败', e)
    }
  }
}

export function stopAudio() {
  // 停止小程序音频
  if (audioContext) {
    try { audioContext.stop() } catch { /* ignore */ }
  }
  // 停止 H5 音频，并清除 onended 防止触发循环回调
  if (h5Audio) {
    h5Audio.onended = null
    try { h5Audio.pause() } catch { /* ignore */ }
    h5Audio.src = ''
    h5Audio = null
  }
}

// H5 环境使用 Web Audio
export function playAudioH5(url: string, onEnded?: () => void) {
  const audio = new Audio(url)
  audio.onended = onEnded || null
  audio.play().catch((e) => console.error('H5播放失败', e))
}

// 震动提醒
export function vibrate() {
  safeVibrate()
}

// 录音管理 —— H5 用 MediaRecorder，小程序用 RecorderManager
let recorderManager: Taro.RecorderManager | null = null
let mediaRecorder: MediaRecorder | null = null
let mediaChunks: Blob[] = []

export function startRecord(
  onStop: (tempFilePath: string) => void,
  onError?: (msg: string) => void,
) {
  if (isH5Env) {
    // H5：使用浏览器 MediaRecorder
    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((stream) => {
        mediaChunks = []
        // 优先 webm，Safari 用 mp4
        const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
          ? 'audio/webm;codecs=opus'
          : MediaRecorder.isTypeSupported('audio/mp4')
          ? 'audio/mp4'
          : ''
        mediaRecorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined)
        mediaRecorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) mediaChunks.push(e.data)
        }
        mediaRecorder.onstop = () => {
          // 停止所有音轨，释放麦克风
          stream.getTracks().forEach((t) => t.stop())
          const blob = new Blob(mediaChunks, { type: mimeType || 'audio/webm' })
          // 转为 base64 data URL，持久化存储不失效
          const reader = new FileReader()
          reader.onloadend = () => {
            onStop(reader.result as string)
          }
          reader.readAsDataURL(blob)
          mediaRecorder = null
          mediaChunks = []
        }
        mediaRecorder.start()
      })
      .catch((err) => {
        console.error('获取麦克风失败', err)
        if (onError) onError('无法访问麦克风，请检查浏览器权限')
      })
  } else {
    // 小程序：使用 RecorderManager
    recorderManager = Taro.getRecorderManager()
    recorderManager.onStop((res) => {
      onStop(res.tempFilePath)
    })
    recorderManager.onError((err) => {
      console.error('录音失败', err)
      if (onError) onError('录音失败，请检查麦克风权限')
    })
    recorderManager.start({
      duration: 60000,
      sampleRate: 44100,
      numberOfChannels: 1,
      encodeBitRate: 192000,
      format: 'mp3',
    })
  }
}

export function stopRecord() {
  if (isH5Env) {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop()
    }
  } else {
    if (recorderManager) {
      recorderManager.stop()
    }
  }
}
