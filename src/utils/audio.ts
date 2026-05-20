import Taro from '@tarojs/taro'

const isH5Env = process.env.TARO_ENV === 'h5'

// ===== 小程序音频上下文 =====
let audioContext: Taro.InnerAudioContext | null = null

// ===== H5 Web Audio API =====
// 用 any 避免小程序环境下类型报错
let webAudioCtx: any = null
let currentSource: any = null  // AudioBufferSourceNode，用于停止当前播放

/**
 * 获取（或创建）Web Audio Context。
 * 浏览器要求首次创建必须在用户手势内，后续可以在任意时机 resume()。
 */
function getWebAudioCtx(): any {
  if (!webAudioCtx) {
    const Ctor = (window as any).AudioContext || (window as any).webkitAudioContext
    if (!Ctor) return null
    webAudioCtx = new Ctor()
  }
  return webAudioCtx
}

/**
 * 在用户手势中调用，解锁 AudioContext（resume suspended state）。
 * 在录音开始、试听、保存等任何用户点击时调用即可。
 */
export function unlockAudioContext() {
  if (!isH5Env) return
  const ctx = getWebAudioCtx()
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {})
  }
}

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

export function playAudio(url: string, onEnded?: () => void) {
  if (isH5Env) {
    _playH5(url, onEnded)
  } else {
    _playWeapp(url, onEnded)
  }
}

/** H5 播放：优先走 Web Audio API（不受 Autoplay Policy 限制），降级走 HTMLAudio */
function _playH5(url: string, onEnded?: () => void) {
  // 停掉上一个
  if (currentSource) {
    try { currentSource.stop() } catch { /* ignore */ }
    currentSource = null
  }

  const ctx = getWebAudioCtx()
  if (!ctx) {
    // 极少数不支持 Web Audio 的环境，降级 HTMLAudio
    _playH5Fallback(url, onEnded)
    return
  }

  // 确保 AudioContext 处于运行状态（已由用户交互解锁过）
  const doPlay = () => {
    fetch(url)
      .then((r) => r.arrayBuffer())
      .catch(() => {
        // fetch 失败（如 data: URL），转 base64 → ArrayBuffer
        return _dataUrlToArrayBuffer(url)
      })
      .then((buf) => ctx.decodeAudioData(buf))
      .then((decoded: any) => {
        // 再次检查是否已被 stopAudio 取消
        const source = ctx.createBufferSource()
        source.buffer = decoded
        source.connect(ctx.destination)
        if (onEnded) source.onended = onEnded
        source.start(0)
        currentSource = source
      })
      .catch((e: any) => {
        console.error('Web Audio 播放失败，降级 HTMLAudio', e)
        _playH5Fallback(url, onEnded)
      })
  }

  if (ctx.state === 'suspended') {
    ctx.resume().then(doPlay).catch(doPlay)
  } else {
    doPlay()
  }
}

/** 把 base64 data URL 转为 ArrayBuffer */
function _dataUrlToArrayBuffer(dataUrl: string): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    try {
      const base64 = dataUrl.split(',')[1]
      const binary = atob(base64)
      const buf = new ArrayBuffer(binary.length)
      const view = new Uint8Array(buf)
      for (let i = 0; i < binary.length; i++) view[i] = binary.charCodeAt(i)
      resolve(buf)
    } catch (e) {
      reject(e)
    }
  })
}

/** HTMLAudio 降级播放（仅在 Web Audio 不可用时使用） */
let h5AudioFallback: any = null
function _playH5Fallback(url: string, onEnded?: () => void) {
  if (h5AudioFallback) {
    h5AudioFallback.onended = null
    try { h5AudioFallback.pause() } catch { /* ignore */ }
    h5AudioFallback.src = ''
  }
  h5AudioFallback = new Audio(url)
  if (onEnded) h5AudioFallback.onended = onEnded
  h5AudioFallback.onerror = (e: any) => console.error('HTMLAudio 播放失败', e)
  h5AudioFallback.play().catch((e: any) => console.error('HTMLAudio 播放失败', e))
}

/** 小程序播放 */
function _playWeapp(url: string, onEnded?: () => void) {
  if (!url || url.startsWith('data:') || url.startsWith('blob:')) {
    console.warn('[小铃铛] 小程序无法播放该音频格式，请在小程序内重新录音')
    return
  }
  try {
    if (audioContext) {
      try { audioContext.stop() } catch { /* ignore */ }
      try { audioContext.destroy() } catch { /* ignore */ }
      audioContext = null
    }
    audioContext = Taro.createInnerAudioContext()
    audioContext.src = url
    if (onEnded) audioContext.onEnded(onEnded)
    audioContext.onError((e) => console.error('播放失败', e))
    audioContext.play()
  } catch (e) {
    console.error('创建音频上下文失败', e)
  }
}

export function stopAudio() {
  // 停止 Web Audio 播放
  if (currentSource) {
    try { currentSource.stop() } catch { /* ignore */ }
    currentSource = null
  }
  // 停止降级 HTMLAudio
  if (h5AudioFallback) {
    h5AudioFallback.onended = null
    try { h5AudioFallback.pause() } catch { /* ignore */ }
    h5AudioFallback.src = ''
    h5AudioFallback = null
  }
  // 停止小程序音频
  if (audioContext) {
    try { audioContext.stop() } catch { /* ignore */ }
  }
}

// 震动提醒
export function vibrate() {
  safeVibrate()
}

// ===== 录音管理 —— H5 用 MediaRecorder，小程序用 RecorderManager =====
let recorderManager: Taro.RecorderManager | null = null
let mediaRecorder: MediaRecorder | null = null
let mediaChunks: Blob[] = []

export function startRecord(
  onStop: (tempFilePath: string) => void,
  onError?: (msg: string) => void,
) {
  // 录音开始时顺便解锁 AudioContext（用户手势）
  unlockAudioContext()

  if (isH5Env) {
    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((stream) => {
        mediaChunks = []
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
          stream.getTracks().forEach((t) => t.stop())
          const blob = new Blob(mediaChunks, { type: mimeType || 'audio/webm' })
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
