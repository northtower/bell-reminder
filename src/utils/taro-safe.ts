import Taro from '@tarojs/taro'

/** 吞掉 Taro API 在模拟器上常见的 undefined rejection */
function swallowPromise(p: unknown) {
  if (p && typeof (p as Promise<unknown>).catch === 'function') {
    ;(p as Promise<unknown>).catch(() => {})
  }
}

export function safeNavigateTo(url: string) {
  swallowPromise(Taro.navigateTo({ url }))
}

export function safeNavigateBack() {
  swallowPromise(Taro.navigateBack())
}

export function safeShowToast(opts: Taro.showToast.Option) {
  swallowPromise(Taro.showToast(opts))
}

export function safeShowModal(opts: Taro.showModal.Option) {
  swallowPromise(Taro.showModal(opts))
}

export function safeSetNavigationBarTitle(title: string) {
  swallowPromise(Taro.setNavigationBarTitle({ title }))
}
