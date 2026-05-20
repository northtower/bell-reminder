"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["common"],{

/***/ "./src/store/index.ts":
/*!****************************!*\
  !*** ./src/store/index.ts ***!
  \****************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useAppStore: function() { return /* binding */ useAppStore; }
/* harmony export */ });
/* harmony import */ var D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var zustand__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! zustand */ "webpack/container/remote/zustand");
/* harmony import */ var zustand__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(zustand__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);



const STORAGE_KEY = 'bell_reminder_state';
function loadFromStorage() {
  try {
    const raw = _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().getStorageSync(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_unused) {}
  return {
    reminders: [],
    logs: []
  };
}
function saveToStorage(reminders, logs) {
  try {
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().setStorageSync(STORAGE_KEY, JSON.stringify({
      reminders,
      logs
    }));
  } catch (_unused2) {}
}
const stored = loadFromStorage();
const useAppStore = (0,zustand__WEBPACK_IMPORTED_MODULE_0__.create)((set, get) => ({
  reminders: stored.reminders,
  logs: stored.logs,
  addReminder: r => {
    const reminders = [...get().reminders, r];
    set({
      reminders
    });
    saveToStorage(reminders, get().logs);
  },
  updateReminder: (id, patch) => {
    const reminders = get().reminders.map(r => r.id === id ? (0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__["default"])((0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__["default"])((0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__["default"])({}, r), patch), {}, {
      updatedAt: Date.now()
    }) : r);
    set({
      reminders
    });
    saveToStorage(reminders, get().logs);
  },
  deleteReminder: id => {
    const reminders = get().reminders.filter(r => r.id !== id);
    set({
      reminders
    });
    saveToStorage(reminders, get().logs);
  },
  toggleReminder: id => {
    const reminders = get().reminders.map(r => r.id === id ? (0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__["default"])((0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__["default"])({}, r), {}, {
      enabled: !r.enabled,
      updatedAt: Date.now()
    }) : r);
    set({
      reminders
    });
    saveToStorage(reminders, get().logs);
  },
  addLog: log => {
    const logs = [...get().logs, log];
    set({
      logs
    });
    saveToStorage(get().reminders, logs);
  }
}));

/***/ }),

/***/ "./src/utils/audio.ts":
/*!****************************!*\
  !*** ./src/utils/audio.ts ***!
  \****************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   playAudio: function() { return /* binding */ playAudio; },
/* harmony export */   startRecord: function() { return /* binding */ startRecord; },
/* harmony export */   stopAudio: function() { return /* binding */ stopAudio; },
/* harmony export */   stopRecord: function() { return /* binding */ stopRecord; }
/* harmony export */ });
/* unused harmony exports playAudioH5, vibrate */
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* provided dependency */ var window = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime")["window"];
/* provided dependency */ var navigator = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime")["navigator"];

let audioContext = null;

// 用 any 避免小程序环境下 HTMLAudioElement 类型报错
let h5Audio = null;
function playAudio(url, onEnded) {
  if (typeof window !== 'undefined') {
    // H5 环境：用原生 Audio，支持 blob URL 和普通 URL
    if (h5Audio) {
      h5Audio.pause();
      h5Audio.src = '';
    }
    h5Audio = new Audio(url);
    if (onEnded) h5Audio.onended = onEnded;
    h5Audio.onerror = e => console.error('H5播放失败', e);
    h5Audio.play().catch(e => console.error('H5播放失败', e));
  } else {
    // 小程序环境
    if (audioContext) {
      audioContext.stop();
      audioContext.destroy();
    }
    audioContext = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().createInnerAudioContext();
    audioContext.src = url;
    audioContext.autoplay = true;
    if (onEnded) {
      audioContext.onEnded(onEnded);
    }
    audioContext.onError(e => {
      console.error('播放失败', e);
    });
    audioContext.play();
  }
}
function stopAudio() {
  if (audioContext) {
    audioContext.stop();
  }
}

// H5 环境使用 Web Audio
function playAudioH5(url, onEnded) {
  const audio = new Audio(url);
  audio.onended = onEnded || null;
  audio.play().catch(e => console.error('H5播放失败', e));
}

// 震动提醒
function vibrate() {
  try {
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().vibrateShort({
      type: 'medium'
    });
  } catch (_unused) {}
}

// 录音管理 —— H5 用 MediaRecorder，小程序用 RecorderManager
let recorderManager = null;
let mediaRecorder = null;
let mediaChunks = [];
const isH5 = typeof window !== 'undefined' && typeof window.MediaRecorder !== 'undefined';
function startRecord(onStop, onError) {
  if (isH5) {
    // H5：使用浏览器 MediaRecorder
    navigator.mediaDevices.getUserMedia({
      audio: true
    }).then(stream => {
      mediaChunks = [];
      // 优先 webm，Safari 用 mp4
      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4' : '';
      mediaRecorder = new MediaRecorder(stream, mimeType ? {
        mimeType
      } : undefined);
      mediaRecorder.ondataavailable = e => {
        if (e.data && e.data.size > 0) mediaChunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        // 停止所有音轨，释放麦克风
        stream.getTracks().forEach(t => t.stop());
        const blob = new Blob(mediaChunks, {
          type: mimeType || 'audio/webm'
        });
        // 转为 base64 data URL，持久化存储不失效
        const reader = new FileReader();
        reader.onloadend = () => {
          onStop(reader.result);
        };
        reader.readAsDataURL(blob);
        mediaRecorder = null;
        mediaChunks = [];
      };
      mediaRecorder.start();
    }).catch(err => {
      console.error('获取麦克风失败', err);
      if (onError) onError('无法访问麦克风，请检查浏览器权限');
    });
  } else {
    // 小程序：使用 RecorderManager
    recorderManager = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getRecorderManager();
    recorderManager.onStop(res => {
      onStop(res.tempFilePath);
    });
    recorderManager.start({
      duration: 60000,
      sampleRate: 44100,
      numberOfChannels: 1,
      encodeBitRate: 192000,
      format: 'mp3'
    });
  }
}
function stopRecord() {
  if (isH5) {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
    }
  } else {
    if (recorderManager) {
      recorderManager.stop();
    }
  }
}

/***/ }),

/***/ "./src/utils/reminder.ts":
/*!*******************************!*\
  !*** ./src/utils/reminder.ts ***!
  \*******************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   customDaysLabel: function() { return /* binding */ customDaysLabel; },
/* harmony export */   generateId: function() { return /* binding */ generateId; },
/* harmony export */   getTodayReminders: function() { return /* binding */ getTodayReminders; },
/* harmony export */   matchesNow: function() { return /* binding */ matchesNow; },
/* harmony export */   matchesPreview: function() { return /* binding */ matchesPreview; },
/* harmony export */   repeatTypeLabel: function() { return /* binding */ repeatTypeLabel; }
/* harmony export */ });
/* unused harmony export isReminderActiveToday */
/* harmony import */ var D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/@babel/runtime/helpers/esm/slicedToArray.js");

function generateId() {
  return "".concat(Date.now(), "_").concat(Math.random().toString(36).slice(2, 8));
}
function getTodayReminders(reminders) {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0=周日, 1=周一, ..., 6=周六
  return reminders.filter(r => {
    if (!r.enabled) return false;
    return isReminderActiveToday(r.repeatType, r.repeatDays, dayOfWeek);
  });
}
function isReminderActiveToday(repeatType, repeatDays, dayOfWeek) {
  switch (repeatType) {
    case 'once':
      return true;
    // 不重复：当天仍显示，触发后由上层逻辑禁用
    case 'everyday':
      return true;
    case 'weekdays':
      return dayOfWeek >= 1 && dayOfWeek <= 5;
    case 'weekends':
      return dayOfWeek === 0 || dayOfWeek === 6;
    case 'custom':
      return repeatDays.includes(dayOfWeek);
    default:
      return false;
  }
}
function repeatTypeLabel(type) {
  const map = {
    once: '不重复',
    everyday: '每天',
    weekdays: '工作日',
    weekends: '周末',
    custom: '自定义'
  };
  return map[type];
}
function customDaysLabel(days) {
  const names = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return days.slice().sort().map(d => names[d]).join('、');
}

// 检查当前时间是否匹配提醒时间（精确到分钟）
function matchesNow(reminder) {
  const now = new Date();
  const _reminder$time$split$ = reminder.time.split(':').map(Number),
    _reminder$time$split$2 = (0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_0__["default"])(_reminder$time$split$, 2),
    h = _reminder$time$split$2[0],
    m = _reminder$time$split$2[1];
  return now.getHours() === h && now.getMinutes() === m;
}

// 检查是否匹配预告时间
function matchesPreview(reminder) {
  if (!reminder.previewEnabled) return false;
  const now = new Date();
  const _reminder$time$split$3 = reminder.time.split(':').map(Number),
    _reminder$time$split$4 = (0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_0__["default"])(_reminder$time$split$3, 2),
    h = _reminder$time$split$4[0],
    m = _reminder$time$split$4[1];
  const targetMs = h * 60 + m;
  const nowMs = now.getHours() * 60 + now.getMinutes();
  return nowMs === targetMs - reminder.previewMinutes;
}

/***/ })

}]);
//# sourceMappingURL=common.js.map