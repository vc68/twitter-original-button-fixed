/******/ (() => { // webpackBootstrap
/******/ 	"use strict";

;// ./src/constants.ts
/**
 * 設定項目
 */

// 設定取得メッセージ
var OPTION_UPDATED = 'OPTION_UPDATED';
var GET_LOCAL_STORAGE = 'GET_LOCAL_STORAGE';

// 公式Web
var HOST_TWITTER_COM = 'twitter.com';
var HOST_MOBILE_TWITTER_COM = 'mobile.twitter.com';
var HOST_X_COM = 'x.com';
var HOST_MOBILE_X_COM = 'mobile.x.com';
var SHOW_ON_TIMELINE = 'SHOW_ON_TIMELINE';
var SHOW_ON_TWEET_DETAIL = 'SHOW_ON_TWEET_DETAIL';
// TweetDeck
var HOST_TWEETDECK_TWITTER_COM = 'tweetdeck.twitter.com';
var HOST_PRO_TWITTER_COM = 'pro.twitter.com';
var HOST_PRO_X_COM = 'pro.x.com';
var SHOW_ON_TWEETDECK_TIMELINE = 'SHOW_ON_TWEETDECK_TIMELINE';
var SHOW_ON_TWEETDECK_TWEET_DETAIL = 'SHOW_ON_TWEETDECK_TWEET_DETAIL';

// Originalボタンのテキスト
var ORIGINAL_BUTTON_TEXT_OPTION_KEY = 'ORIGINAL_BUTTON_TEXT_OPTION_KEY';
var INITIAL_ORIGINAL_BUTTON_TEXT = 'Original';
// インストールした直後の初期値
var initialOptionsBool = {
  // 公式Web
  SHOW_ON_TIMELINE: true,
  SHOW_ON_TWEET_DETAIL: true,
  // TweetDeck
  SHOW_ON_TWEETDECK_TIMELINE: true,
  SHOW_ON_TWEETDECK_TWEET_DETAIL: true,
  // Originalボタンのテキスト
  ORIGINAL_BUTTON_TEXT_OPTION_KEY: INITIAL_ORIGINAL_BUTTON_TEXT
};
var OPTION_KEYS = [SHOW_ON_TIMELINE, SHOW_ON_TWEET_DETAIL, SHOW_ON_TWEETDECK_TIMELINE, SHOW_ON_TWEETDECK_TWEET_DETAIL, ORIGINAL_BUTTON_TEXT_OPTION_KEY];
var OPTIONS_TEXT = {
  // 公式Web
  SHOW_ON_TIMELINE: 'タイムライン',
  SHOW_ON_TWEET_DETAIL: '(旧表示で)ツイート詳細',
  // TweetDeck
  SHOW_ON_TWEETDECK_TIMELINE: 'タイムライン',
  SHOW_ON_TWEETDECK_TWEET_DETAIL: '(旧表示で)ツイート詳細',
  // Originalボタンのテキスト
  ORIGINAL_BUTTON_TEXT_OPTION_KEY: 'ボタンのテキスト'
};

/** 公式Webかどうか */
var isTwitter = function isTwitter() {
  var location = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : window.location;
  return location.hostname === HOST_TWITTER_COM || location.hostname === HOST_MOBILE_TWITTER_COM || location.hostname === HOST_X_COM || location.hostname === HOST_MOBILE_X_COM;
};
/** Tweetdeckかどうか */
var isTweetdeck = function isTweetdeck() {
  var location = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : window.location;
  return location.hostname === HOST_TWEETDECK_TWITTER_COM || location.hostname === HOST_PRO_TWITTER_COM || location.hostname === HOST_PRO_X_COM;
};

/** Reactビューかどうか */
var isReactView = function isReactView() {
  return !!document.getElementById('react-root');
};

/** これ自体がChrome拡張機能かどうか */
var isNativeChromeExtension = function isNativeChromeExtension() {
  var _chrome;
  return ((_chrome = chrome) === null || _chrome === void 0 || (_chrome = _chrome.runtime) === null || _chrome === void 0 ? void 0 : _chrome.id) !== undefined;
};

// chrome.storateへの移行が済んだかどうかのキー
var MIGRATED_TO_CHROME_STORAGE = 'MIGRATED_TO_CHROME_STORAGE';
;// ./src/extension-contexts/options.ts
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }

var setOptions = function setOptions(options, callback) {
  chrome.storage.sync.set(options, function () {
    console.log('options set');
    if (callback) {
      callback();
    }
  });
};
var getOptions = function getOptions() {
  return new Promise(function (resolve) {
    chrome.storage.sync.get(OPTION_KEYS, function (got) {
      // 初期値をフォールバックとしておく
      resolve(_objectSpread(_objectSpread({}, initialOptionsBool), got));
    });
  });
};
;// ./src/extension-contexts/background.ts



// バックグラウンドで実行される

chrome.runtime.onMessage.addListener(function (request, _, sendResponse) {
  // console.log(chrome.runtime.lastError);
  if (request.method === GET_LOCAL_STORAGE) {
    getOptions().then(function (options) {
      sendResponse({
        data: options
      });
    });
  } else {
    sendResponse({
      data: null
    });
  }
  return true;
});
/******/ })()
;