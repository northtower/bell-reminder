"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["pages/create/index"],{

/***/ "./node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/create/index!./src/pages/create/index.tsx":
/*!******************************************************************************************************************!*\
  !*** ./node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/create/index!./src/pages/create/index.tsx ***!
  \******************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ CreateReminder; }
/* harmony export */ });
/* harmony import */ var D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../store */ "./src/store/index.ts");
/* harmony import */ var _utils_reminder__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/reminder */ "./src/utils/reminder.ts");
/* harmony import */ var _utils_audio__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils/audio */ "./src/utils/audio.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);










const WEEK_DAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
const DEFAULT_FORM = {
  title: '',
  time: '07:30',
  repeatType: 'once',
  repeatDays: [],
  voiceUrl: undefined,
  enabled: true,
  previewEnabled: false,
  previewMinutes: 5
};
function CreateReminder() {
  var _router$params;
  const router = (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_1__.useRouter)();
  const _useAppStore = (0,_store__WEBPACK_IMPORTED_MODULE_2__.useAppStore)(),
    reminders = _useAppStore.reminders,
    addReminder = _useAppStore.addReminder,
    updateReminder = _useAppStore.updateReminder;
  const editId = (_router$params = router.params) === null || _router$params === void 0 ? void 0 : _router$params.id;
  const _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)((0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])({}, DEFAULT_FORM)),
    _useState2 = (0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_6__["default"])(_useState, 2),
    form = _useState2[0],
    setForm = _useState2[1];
  const _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState4 = (0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_6__["default"])(_useState3, 2),
    isRecording = _useState4[0],
    setIsRecording = _useState4[1];
  const _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('07'),
    _useState6 = (0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_6__["default"])(_useState5, 2),
    timeHour = _useState6[0],
    setTimeHour = _useState6[1];
  const _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('30'),
    _useState8 = (0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_6__["default"])(_useState7, 2),
    timeMinute = _useState8[0],
    setTimeMinute = _useState8[1];
  const _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),
    _useState0 = (0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_6__["default"])(_useState9, 2),
    repeatOn = _useState0[0],
    setRepeatOn = _useState0[1];
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (editId) {
      const r = reminders.find(r => r.id === editId);
      if (r) {
        setForm({
          title: r.title,
          time: r.time,
          repeatType: r.repeatType,
          repeatDays: r.repeatDays,
          voiceUrl: r.voiceUrl,
          enabled: r.enabled,
          previewEnabled: r.previewEnabled,
          previewMinutes: r.previewMinutes
        });
        const _r$time$split = r.time.split(':'),
          _r$time$split2 = (0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_6__["default"])(_r$time$split, 2),
          h = _r$time$split2[0],
          m = _r$time$split2[1];
        setTimeHour(h);
        setTimeMinute(m);
        setRepeatOn(r.repeatType !== 'once');
        _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().setNavigationBarTitle({
          title: '编辑提醒'
        });
      }
    }
  }, [editId]);
  function patch(key, value) {
    setForm(f => (0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])((0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])({}, f), {}, {
      [key]: value
    }));
  }
  function handleHourInput(val) {
    const clean = val.replace(/[^0-9]/g, '').slice(0, 2);
    setTimeHour(clean);
    const n = parseInt(clean, 10);
    if (!isNaN(n)) {
      const h = String(Math.min(23, Math.max(0, n))).padStart(2, '0');
      setForm(f => {
        var _f$time$split$;
        return (0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])((0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])({}, f), {}, {
          time: "".concat(h, ":").concat((_f$time$split$ = f.time.split(':')[1]) !== null && _f$time$split$ !== void 0 ? _f$time$split$ : '00')
        });
      });
    }
  }
  function handleMinuteInput(val) {
    const clean = val.replace(/[^0-9]/g, '').slice(0, 2);
    setTimeMinute(clean);
    const n = parseInt(clean, 10);
    if (!isNaN(n)) {
      const m = String(Math.min(59, Math.max(0, n))).padStart(2, '0');
      setForm(f => {
        var _f$time$split$2;
        return (0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])((0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])({}, f), {}, {
          time: "".concat((_f$time$split$2 = f.time.split(':')[0]) !== null && _f$time$split$2 !== void 0 ? _f$time$split$2 : '07', ":").concat(m)
        });
      });
    }
  }
  function handleRepeatToggle(val) {
    setRepeatOn(val);
    patch('repeatType', val ? 'everyday' : 'once');
  }
  function toggleCustomDay(day) {
    const days = form.repeatDays.includes(day) ? form.repeatDays.filter(d => d !== day) : [...form.repeatDays, day];
    patch('repeatDays', days);
  }
  function handleRecord() {
    if (isRecording) {
      (0,_utils_audio__WEBPACK_IMPORTED_MODULE_3__.stopRecord)();
      setIsRecording(false);
    } else {
      setIsRecording(true);
      (0,_utils_audio__WEBPACK_IMPORTED_MODULE_3__.startRecord)(url => {
        setIsRecording(false);
        patch('voiceUrl', url);
      }, errMsg => {
        setIsRecording(false);
        _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
          title: errMsg,
          icon: 'none',
          duration: 3000
        });
      });
    }
  }
  function handleSave() {
    if (!form.title.trim()) {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
        title: '请填写提醒名称',
        icon: 'none'
      });
      return;
    }
    if (!form.voiceUrl) {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
        title: '请先录制一段声音',
        icon: 'none'
      });
      return;
    }
    if (form.repeatType === 'custom' && form.repeatDays.length === 0) {
      _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
        title: '请选择重复日期',
        icon: 'none'
      });
      return;
    }
    const now = Date.now();
    if (editId) {
      updateReminder(editId, (0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])((0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])({}, form), {}, {
        updatedAt: now
      }));
    } else {
      addReminder((0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])((0,D_schedule_bell_reminder_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_5__["default"])({}, form), {}, {
        id: (0,_utils_reminder__WEBPACK_IMPORTED_MODULE_7__.generateId)(),
        createdAt: now,
        updatedAt: now
      }));
    }
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().showToast({
      title: '保存成功',
      icon: 'success'
    });
    setTimeout(() => _tarojs_taro__WEBPACK_IMPORTED_MODULE_1___default().navigateBack(), 800);
  }
  const repeatLabels = {
    everyday: '每天',
    weekdays: '工作日',
    weekends: '周末',
    custom: '自定义'
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.ScrollView, {
    scrollY: true,
    className: "create-container",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "section",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
        className: "section-label",
        children: "\u63D0\u9192\u540D\u79F0"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Input, {
        className: "input-field",
        placeholder: "\u5982\uFF1A\u559D\u6C34\u3001\u5403\u996D\u3001\u6536\u73A9\u5177",
        value: form.title,
        onInput: e => patch('title', e.detail.value),
        maxlength: 20
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "section",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
        className: "section-label",
        children: "\u63D0\u9192\u65F6\u95F4"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "time-picker",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Input, {
          className: "time-field-input",
          type: "number",
          value: timeHour,
          maxlength: 2,
          placeholder: "00",
          onInput: e => handleHourInput(e.detail.value)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
          className: "time-colon",
          children: ":"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Input, {
          className: "time-field-input",
          type: "number",
          value: timeMinute,
          maxlength: 2,
          placeholder: "00",
          onInput: e => handleMinuteInput(e.detail.value)
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "section",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "row-between",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "section-label no-mb",
            children: "\u91CD\u590D"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "row-desc",
            children: repeatOn ? form.repeatType === 'custom' ? '自定义' : repeatLabels[form.repeatType] : '不重复（仅一次）'
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Switch, {
          checked: repeatOn,
          color: "#639922",
          onChange: e => handleRepeatToggle(e.detail.value)
        })]
      }), repeatOn && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "repeat-options",
        children: ['everyday', 'weekdays', 'weekends', 'custom'].map(t => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "option-chip ".concat(form.repeatType === t ? 'chip-active' : ''),
          onClick: () => patch('repeatType', t),
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            children: repeatLabels[t]
          })
        }, t))
      }), repeatOn && form.repeatType === 'custom' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "week-selector",
        children: WEEK_DAYS.map((name, idx) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "week-item ".concat(form.repeatDays.includes(idx) ? 'week-active' : ''),
          onClick: () => toggleCustomDay(idx),
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            children: name
          })
        }, idx))
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "section",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
        className: "section-label",
        children: "\u8BED\u97F3\u5185\u5BB9"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "record-area",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "record-btn ".concat(isRecording ? 'recording' : ''),
          onClick: handleRecord,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "record-icon",
            children: isRecording ? '⏹' : '🎙️'
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "record-label",
            children: isRecording ? '点击停止录音' : form.voiceUrl ? '重新录音' : '点击开始录音'
          })]
        }), form.voiceUrl && !isRecording && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "record-done-row",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "record-done",
            children: "\u2713 \u5F55\u97F3\u5DF2\u5B8C\u6210"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "play-btn",
            onClick: () => (0,_utils_audio__WEBPACK_IMPORTED_MODULE_3__.playAudio)(form.voiceUrl),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
              children: "\u25B6 \u8BD5\u542C"
            })
          })]
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "section",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "row-between",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "section-label no-mb",
            children: "\u9884\u544A\u63D0\u9192"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "row-desc",
            children: "\u63D0\u524D\u51E0\u5206\u949F\u9884\u544A"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Switch, {
          checked: form.previewEnabled,
          color: "#639922",
          onChange: e => patch('previewEnabled', e.detail.value)
        })]
      }), form.previewEnabled && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "setting-sub",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
          className: "sub-label",
          children: "\u63D0\u524D\u65F6\u95F4"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "num-selector",
          children: [3, 5, 10, 15].map(n => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
            className: "num-chip ".concat(form.previewMinutes === n ? 'chip-active' : ''),
            onClick: () => patch('previewMinutes', n),
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
              children: [n, "\u5206\u949F"]
            })
          }, n))
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "save-btn",
      onClick: handleSave,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
        className: "save-btn-text",
        children: "\u4FDD \u5B58 \u63D0 \u9192"
      })
    })]
  });
}

/***/ }),

/***/ "./src/pages/create/index.tsx":
/*!************************************!*\
  !*** ./src/pages/create/index.tsx ***!
  \************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_create_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/create/index!./index.tsx */ "./node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/create/index!./src/pages/create/index.tsx");


var config = {"navigationBarTitleText":"新建提醒","navigationBarBackgroundColor":"#F2F7EE","navigationBarTextStyle":"black"};



var taroOption = (0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_create_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'pages/create/index', {root:{cn:[]}}, config || {})
if (_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_create_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"] && _node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_create_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"].behaviors) {
  taroOption.behaviors = (taroOption.behaviors || []).concat(_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_create_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"].behaviors)
}
var inst = Page(taroOption)



/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_create_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/pages/create/index.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=index.js.map