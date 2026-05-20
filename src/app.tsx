import { Component } from 'react'
import { hydrateStore } from './store'
import './app.scss'

class App extends Component {
  constructor(props: Record<string, unknown>) {
    super(props)
    // 在首屏渲染前完成本地数据恢复
    hydrateStore()
  }

  componentDidMount() {
    // 捕获未处理的 Promise，避免开发者工具红屏（多为模拟器/框架兼容）
    if (process.env.TARO_ENV === 'weapp') {
      const wxAny = (globalThis as { wx?: { onUnhandledRejection?: (cb: (res: { reason?: unknown }) => void) => void } }).wx
      wxAny?.onUnhandledRejection?.((res) => {
        const reason = res?.reason
        if (reason === undefined || reason === null) {
          // 已知：PC 模拟器震动/部分 API 会 reject(undefined)
          return
        }
        console.warn('[小铃铛] unhandled rejection:', reason)
      })
    }
  }

  componentDidShow() {}
  componentDidHide() {}

  render() {
    return this.props.children
  }
}

export default App
