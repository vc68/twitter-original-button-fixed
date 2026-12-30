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
  // X の新レイアウトでは #react-root が廃止されたため, main/article の有無でも判定する
  return !!document.getElementById('react-root') || !!document.querySelector('main section article') || !!document.querySelector('main');
};

/** これ自体がChrome拡張機能かどうか */
var isNativeChromeExtension = function isNativeChromeExtension() {
  var _chrome;
  return ((_chrome = chrome) === null || _chrome === void 0 || (_chrome = _chrome.runtime) === null || _chrome === void 0 ? void 0 : _chrome.id) !== undefined;
};

// chrome.storateへの移行が済んだかどうかのキー
var MIGRATED_TO_CHROME_STORAGE = 'MIGRATED_TO_CHROME_STORAGE';
;// ./src/ButtonSetter.ts
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }


/**
 * twitter.comでボタンを設置するクラス
 */
var ButtonSetter = /*#__PURE__*/function () {
  function ButtonSetter() {
    _classCallCheck(this, ButtonSetter);
  }
  return _createClass(ButtonSetter, [{
    key: "setButtonOnTimeline",
    value:
    // タイムラインにボタン表示
    function setButtonOnTimeline(currentOptions) {
      // 昔のビューの処理はしばらく残す
      // ref: https://github.com/hogashi/twitterOpenOriginalImage/issues/32#issuecomment-578510155
      // X の新レイアウトでは #react-root が無いので isReactView() で判定する
      if (isReactView()) {
        this._setButtonOnReactLayoutTimeline(currentOptions);
        return;
      }
      this._setButtonOnTimeline(currentOptions);
    }

    // ツイート詳細にボタン表示
  }, {
    key: "setButtonOnTweetDetail",
    value: function setButtonOnTweetDetail(currentOptions) {
      // 昔のビューの処理はしばらく残す
      // - 公式の新しいhtmlでは使えないが, 古いhtmlで閲覧している人がいるので残してある
      this._setButtonOnTweetDetail(currentOptions);
    }
  }, {
    key: "setButton",
    value: function setButton(_ref) {
      var className = _ref.className,
        getImgSrcs = _ref.getImgSrcs,
        target = _ref.target,
        text = _ref.text;
      var style = {
        width: '70px',
        'font-size': '13px',
        color: this.getActionButtonColor()
      };

      /* つくるDOMは以下 */
      /*
        <div className='ProfileTweet-action tooi-button-container'>
          <input
            className='tooi-button'
            style={style}
            type='button'
            value='Original'
            onClick={(e) => {
              onOriginalButtonClick(e, imgSrcs);
            }}
          />
        </div>
      */

      var button = document.createElement('input');
      button.className = 'tooi-button';
      setStyle(button, style);
      button.type = 'button';
      button.value = text;
      button.addEventListener('click', function (e) {
        onOriginalButtonClick(e, getImgSrcs());
      });
      var container = document.createElement('div');
      container.classList.add('ProfileTweet-action', className);
      target.appendChild(container);
      container.appendChild(button);
    }
  }, {
    key: "setReactLayoutButton",
    value: function setReactLayoutButton(_ref2) {
      var className = _ref2.className,
        getImgSrcs = _ref2.getImgSrcs,
        target = _ref2.target,
        text = _ref2.text;
      var button = document.createElement('input');
      button.type = 'button';
      button.value = text;
      var color = this.getReactLayoutActionButtonColor();
      setStyle(button, {
        'font-size': '13px',
        padding: '4px 8px',
        color: color,
        'background-color': 'rgba(0, 0, 0, 0)',
        border: "1px solid ".concat(color),
        'border-radius': '3px',
        cursor: 'pointer'
      });
      button.addEventListener('click', function (e) {
        onOriginalButtonClick(e, getImgSrcs());
      });
      var container = document.createElement('div');
      // container.id = '' + tweet.id
      container.classList.add(className);
      setStyle(container, {
        display: 'flex',
        'flex-flow': 'column',
        'justify-content': 'center'
      });

      // 新しいTweetDeckで, カラムの幅によってはボタンがはみ出るので,
      // 折り返してボタンを表示する
      setStyle(target, {
        'flex-wrap': 'wrap'
      });
      target.appendChild(container);
      container.appendChild(button);
    }
  }, {
    key: "_setButtonOnTimeline",
    value: function _setButtonOnTimeline(currentOptions) {
      var _this = this;
      // タイムラインにボタン表示する設定がされているときだけ実行する
      if (!currentOptions[SHOW_ON_TIMELINE]) {
        return;
      }
      var tweets = document.getElementsByClassName('js-stream-tweet');
      if (!tweets.length) {
        return;
      }
      var className = 'tooi-button-container-timeline';
      // 各ツイートに対して
      Array.from(tweets).forEach(function (tweet) {
        // 画像ツイートかつまだ処理を行っていないときのみ行う
        if (!(tweet.getElementsByClassName('AdaptiveMedia-container').length !== 0 && tweet.getElementsByClassName('AdaptiveMedia-container')[0].getElementsByTagName('img').length !== 0) || tweet.getElementsByClassName(className).length !== 0) {
          return;
        }
        // 操作ボタンの外側は様式にあわせる
        var actionList = tweet.querySelector('.ProfileTweet-actionList');
        if (!actionList) {
          printException('no target');
          return;
        }

        // 画像の親が取得できたら
        var mediaContainer = tweet.getElementsByClassName('AdaptiveMedia-container')[0];
        var getImgSrcs = function getImgSrcs() {
          return Array.from(mediaContainer.getElementsByClassName('AdaptiveMedia-photoContainer')).map(function (element) {
            return element.getElementsByTagName('img')[0].src;
          });
        };
        _this.setButton({
          className: className,
          getImgSrcs: getImgSrcs,
          target: actionList,
          text: currentOptions[ORIGINAL_BUTTON_TEXT_OPTION_KEY]
        });
      });
    }
  }, {
    key: "_setButtonOnTweetDetail",
    value: function _setButtonOnTweetDetail(currentOptions) {
      var _document$getElements;
      // ツイート詳細にボタン表示する設定がされているときだけ実行する
      if (!currentOptions[SHOW_ON_TWEET_DETAIL]) {
        return;
      }
      var className = 'tooi-button-container-detail';
      if (!((_document$getElements = document.getElementsByClassName('permalink-tweet-container')[0]) !== null && _document$getElements !== void 0 && _document$getElements.getElementsByClassName('AdaptiveMedia-photoContainer')[0]) || document.getElementsByClassName(className).length !== 0) {
        // ツイート詳細ページでない、または、メインツイートが画像ツイートでないとき
        // または、すでに処理を行ってあるとき
        // 何もしない
        return;
      }
      // Originalボタンの親の親となる枠
      var actionList = document.querySelector('.permalink-tweet-container .ProfileTweet-actionList');
      if (!actionList) {
        printException('no target');
        return;
      }

      // .AdaptiveMedia-photoContainer: 画像のエレメントからURLを取得する
      var getImgSrcs = function getImgSrcs() {
        return Array.from(document.getElementsByClassName('permalink-tweet-container')[0].getElementsByClassName('AdaptiveMedia-photoContainer')).map(function (element) {
          return element.getElementsByTagName('img')[0].src;
        });
      };
      this.setButton({
        className: className,
        getImgSrcs: getImgSrcs,
        target: actionList,
        text: currentOptions[ORIGINAL_BUTTON_TEXT_OPTION_KEY]
      });
    }
  }, {
    key: "_setButtonOnReactLayoutTimeline",
    value: function _setButtonOnReactLayoutTimeline(currentOptions) {
      var _this2 = this;
      // タイムラインにボタン表示する設定がされているときだけ実行する
      // 公式Webと, 新しいTweetDeckで呼ばれる
      if (isTwitter() && !currentOptions[SHOW_ON_TIMELINE] || isTweetdeck() && !currentOptions[SHOW_ON_TWEETDECK_TIMELINE]) {
        return;
      }
      var className = 'tooi-button-container-react-timeline';
      var tweets = Array.from(document.querySelectorAll('main section article'));
      if (!tweets.length) {
        return;
      }
      // 各ツイートに対して
      tweets.forEach(function (tweet) {
        // 画像ツイート かつ 画像が1枚でもある かつ まだ処理を行っていないときのみ実行
        // 引用ツイート(やスレッド内の別ツイート)の画像を拾わないよう,
        // 「このツイート自身のstatus id」と一致する画像リンクだけを対象にする
        var ownStatusId = null;
        var timeEl = tweet.querySelector('a[href*="/status/"] time');
        var timeAnchor = timeEl && timeEl.closest ? timeEl.closest('a') : null;
        var ownMatch = timeAnchor ? String(timeAnchor.getAttribute('href') || '').match(/\/status\/([0-9]+)/) : null;
        if (ownMatch) {
          ownStatusId = ownMatch[1];
        }
        if (!ownStatusId) {
          // 新レイアウトでは <time> 要素が無いので, パーマリンク(/user/status/<id>)から取得する
          var permalinkAnchor = Array.from(tweet.querySelectorAll('a[href*="/status/"]')).find(function (aTag) {
            return /^\/[^/]+\/status\/[0-9]+$/.test(String(aTag.getAttribute('href') || ''));
          });
          var permalinkMatch = permalinkAnchor ? String(permalinkAnchor.getAttribute('href') || '').match(/\/status\/([0-9]+)/) : null;
          if (permalinkMatch) {
            ownStatusId = permalinkMatch[1];
          }
        }
        var tweetATags = Array.from(tweet.querySelectorAll('a')).filter(function (aTag) {
          var matched = String(aTag.href || '').match(/\/status\/([0-9]+)\/photo\//);
          if (!matched) {
            return false;
          }
          if (ownStatusId) {
            return matched[1] === ownStatusId;
          }
          return true;
        });
        // status id が取得できなかったときの保険: 引用ツイートのカード(div[role="link"])内の画像を除外する
        if (!ownStatusId) {
          var outsideQuote = tweetATags.filter(function (aTag) {
            return !(aTag.closest && aTag.closest('div[role="link"]'));
          });
          if (outsideQuote.length) {
            tweetATags = outsideQuote;
          }
        }
        if (tweetATags.length === 0 || tweetATags.every(function (aTag) {
          return !aTag.querySelector('img');
        }) || tweet.getElementsByClassName(className)[0]) {
          return;
        }
        // ボタンを設置
        // 操作ボタンの外側は様式にあわせる
        var target = tweet.querySelector('div[role="group"]');
        if (!target) {
          printException('no target');
          return;
        }
        var getImgSrcs = function getImgSrcs() {
          var tweetImgs = tweetATags.map(function (aTag) {
            return aTag.querySelector('img');
          });
          return tweetImgs.map(function (img) {
            return (
              // filter で string[] にするためにここで string[] にする……
              img ? img.src : ''
            );
          }).filter(function (src) {
            return src !== '';
          });
        };
        _this2.setReactLayoutButton({
          className: className,
          getImgSrcs: getImgSrcs,
          target: target,
          text: currentOptions[ORIGINAL_BUTTON_TEXT_OPTION_KEY]
        });
      });
    }
  }, {
    key: "getActionButtonColor",
    value: function getActionButtonColor() {
      // コントラスト比4.5(chromeの推奨する最低ライン)の色
      var contrastLimitColor = '#697b8c';
      var actionButton = document.querySelector('.ProfileTweet-actionButton');
      if (!(actionButton !== null && actionButton !== void 0 && actionButton.style)) {
        return contrastLimitColor;
      }
      var buttonColor = window.getComputedStyle(actionButton).color;
      if (buttonColor && buttonColor.length > 0) {
        return buttonColor;
      }
      return contrastLimitColor;
    }
  }, {
    key: "getReactLayoutActionButtonColor",
    value: function getReactLayoutActionButtonColor() {
      // 文字色
      // 初期値: コントラスト比4.5(chromeの推奨する最低ライン)の色
      var color = '#697b8c';
      // ツイートアクション(返信とか)のボタンのクラス(夜間モードか否かでクラス名が違う)
      var actionButtonSvg = document.querySelector('div[role="group"] div[role="button"] svg');
      if (actionButtonSvg) {
        var buttonColor = window.getComputedStyle(actionButtonSvg).color;
        if (buttonColor && buttonColor.length > 0) {
          color = buttonColor;
        }
      }
      return color;
    }
  }]);
}();
;// ./src/ButtonSetterTweetDeck.ts
function ButtonSetterTweetDeck_typeof(o) { "@babel/helpers - typeof"; return ButtonSetterTweetDeck_typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, ButtonSetterTweetDeck_typeof(o); }
function ButtonSetterTweetDeck_classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function ButtonSetterTweetDeck_defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, ButtonSetterTweetDeck_toPropertyKey(o.key), o); } }
function ButtonSetterTweetDeck_createClass(e, r, t) { return r && ButtonSetterTweetDeck_defineProperties(e.prototype, r), t && ButtonSetterTweetDeck_defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function ButtonSetterTweetDeck_toPropertyKey(t) { var i = ButtonSetterTweetDeck_toPrimitive(t, "string"); return "symbol" == ButtonSetterTweetDeck_typeof(i) ? i : i + ""; }
function ButtonSetterTweetDeck_toPrimitive(t, r) { if ("object" != ButtonSetterTweetDeck_typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != ButtonSetterTweetDeck_typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }



/**
 * tweetdeck.twitter.comでボタンを設置するクラス
 */
var ButtonSetterTweetDeck = /*#__PURE__*/function () {
  function ButtonSetterTweetDeck() {
    ButtonSetterTweetDeck_classCallCheck(this, ButtonSetterTweetDeck);
  }
  return ButtonSetterTweetDeck_createClass(ButtonSetterTweetDeck, [{
    key: "setButtonOnTimeline",
    value:
    // タイムラインにボタン表示
    function setButtonOnTimeline(currentOptions) {
      var _this = this;
      // タイムラインにボタン表示する設定がされているときだけ実行する
      if (!currentOptions[SHOW_ON_TWEETDECK_TIMELINE]) {
        return;
      }
      // if タイムラインのツイートを取得できたら
      // is-actionable: タイムラインのみ
      var tweets = document.getElementsByClassName('js-stream-item is-actionable');
      if (!tweets.length) {
        return;
      }
      var className = 'tooi-button-container-tweetdeck-timeline';
      // 各ツイートに対して
      Array.from(tweets).forEach(function (tweet) {
        if (!tweet.getElementsByClassName('js-media-image-link').length || tweet.getElementsByClassName('is-video').length || tweet.getElementsByClassName('is-gif').length || tweet.getElementsByClassName(className).length) {
          // メディアツイートでない
          // または メディアが画像でない(動画/GIF)
          // または すでにボタンをおいてあるとき
          // 何もしない
          return;
        }
        var target = tweet.querySelector('footer');
        if (!target) {
          // ボタンを置く場所がないとき
          // 何もしない
          printException('no target');
          return;
        }
        var getImgSrcs = function getImgSrcs() {
          return Array.from(tweet.getElementsByClassName('js-media-image-link')).map(function (element) {
            var urlstr = _this.getBackgroundImageUrl(element);
            // filter で string[] にするためにここで string[] にする……
            return urlstr ? urlstr : '';
          }).filter(function (urlstr) {
            return urlstr !== '';
          });
        };
        _this.setButton({
          className: className,
          getImgSrcs: getImgSrcs,
          target: target,
          text: currentOptions[ORIGINAL_BUTTON_TEXT_OPTION_KEY]
        });
      });
    }

    // ツイート詳細にボタン表示
    // - 公式の新しいhtmlでは使えないが, 古いhtmlで閲覧している人がいるので残してある
  }, {
    key: "setButtonOnTweetDetail",
    value: function setButtonOnTweetDetail(currentOptions) {
      var _this2 = this;
      // ツイート詳細にボタン表示する設定がされているときだけ実行する
      if (!currentOptions[SHOW_ON_TWEETDECK_TWEET_DETAIL]) {
        return;
      }
      // if ツイート詳細を取得できたら
      var tweets = document.getElementsByClassName('js-tweet-detail');
      if (!tweets.length) {
        return;
      }
      var className = 'tooi-button-container-tweetdeck-detail';
      // 各ツイートに対して
      Array.from(tweets).forEach(function (tweet) {
        if (!(tweet.getElementsByClassName('media-img').length || tweet.getElementsByClassName('media-image').length) || tweet.getElementsByClassName(className).length) {
          // メディアツイートでない (画像のタグが取得できない)
          // または すでにボタンをおいてあるとき
          // 何もしない
          return;
        }
        var target = tweet.querySelector('footer');
        if (!target) {
          // ボタンを置く場所がないとき
          // 何もしない
          printException('no target');
          return;
        }
        var getImgSrcs = function getImgSrcs() {
          if (tweet.getElementsByClassName('media-img').length !== 0) {
            return [tweet.getElementsByClassName('media-img')[0].src];
          }
          return Array.from(tweet.getElementsByClassName('media-image')).map(function (element) {
            var urlstr = _this2.getBackgroundImageUrl(element);
            // filter で string[] にするためにここで string[] にする……
            return urlstr ? urlstr : '';
          }).filter(function (urlstr) {
            return urlstr !== '';
          });
        };
        _this2.setButton({
          className: className,
          getImgSrcs: getImgSrcs,
          target: target,
          text: currentOptions[ORIGINAL_BUTTON_TEXT_OPTION_KEY]
        });
      });
    }
  }, {
    key: "setButton",
    value: function setButton(_ref) {
      var className = _ref.className,
        getImgSrcs = _ref.getImgSrcs,
        target = _ref.target,
        text = _ref.text;
      // 枠線の色は'Original'と同じく'.txt-mute'の色を使うので取得する
      var txtMute = document.querySelector('.txt-mute');
      var borderColor = txtMute ? window.getComputedStyle(txtMute).color : '#697b8c';
      // ボタンのスタイル設定
      var style = {
        border: "1px solid ".concat(borderColor),
        'border-radius': '2px',
        display: 'inline-block',
        'font-size': '0.75em',
        'margin-top': '5px',
        padding: '1px 1px 0',
        'line-height': '1.5em',
        cursor: 'pointer'
      };

      /* つくるDOMは以下 */
      /*
        <a
          className={className}
          style={style}
          onClick={(e) => {
            onOriginalButtonClick(e, imgSrcs);
          }}
        >
          Original
        </a>
      */

      // tweetdeckのツイート右上の時刻などに使われているclassを使う
      // 設置の有無の判別用にclassNameを付与する
      var button = document.createElement('a');
      button.className = "pull-left margin-txs txt-mute ".concat(className);
      setStyle(button, style);
      button.addEventListener('click', function (e) {
        onOriginalButtonClick(e, getImgSrcs());
      });
      button.insertAdjacentHTML('beforeend', text);
      target.appendChild(button);
    }
  }, {
    key: "getBackgroundImageUrl",
    value: function getBackgroundImageUrl(element) {
      if (element.style.backgroundImage) {
        return element.style.backgroundImage.replace(/url\("?([^"]*)"?\)/, '$1');
      }
      return null;
    }
  }]);
}();
;// ./src/utils.ts
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }




/** chrome.runtime.sendMessage で送るメッセージ */

/** chrome.runtime.sendMessage で返るメッセージ(真偽値版) */

/** chrome.runtime.sendMessage で返るメッセージ */

/** エラーメッセージの表示(予期せぬ状況の確認) */
var printException = function printException(tooiException) {
  try {
    throw new Error("tooi: ".concat(tooiException, " at: ").concat(window.location.href));
  } catch (err) {
    // eslint-disable-next-line no-console
    console.log(err);
  }
};

/** 画像urlの要素を集める */
var collectUrlParams = function collectUrlParams(rawUrl) {
  if (!/https:\/\/pbs\.twimg\.com\/media/.test(rawUrl)) {
    // twitterの画像URLでないときnull
    return null;
  }
  var url = new URL(rawUrl);
  var searchSet = {
    format: 'jpg',
    // 拡張子が無い場合はjpgにフォールバック
    name: null // 大きさ指定がない場合はnull
  };
  url.search.slice(1).split('&').forEach(function (set) {
    var _set$split = set.split('='),
      _set$split2 = _slicedToArray(_set$split, 2),
      key = _set$split2[0],
      value = _set$split2[1];
    if (key === 'format' || key === 'name') {
      searchSet[key] = value;
    }
  });

  // 空文字でもどんな文字列でもマッチする正規表現なのでnon-null
  var matched = url.pathname.match(/^(.*?)(?:|\.([^.:]+))(?:|:([a-z]+))$/);
  // どんな文字列でも空文字は最低入るのでnon-null
  var pathnameWithoutExtension = matched[1];
  // 拡張子はないかもしれないのでundefinedも示しておく
  var extension = matched[2];
  // コロンを使う大きさ指定はないかもしれないのでなかったらnull
  var legacyName = matched[3] || null;
  return {
    protocol: url.protocol,
    host: url.host,
    pathname: pathnameWithoutExtension,
    // 2.1.11時点ではクエリパラメータを使うのはTweetDeckのみ
    // TweetDeckのURLでは拡張子を優先する
    // ref: https://hogashi.hatenablog.com/entry/2018/08/15/042044
    format: extension || searchSet.format,
    name: searchSet.name || legacyName
  };
};

/** 画像URLを https～?format=〜&name=orig に揃える */
var formatUrl = function formatUrl(imgUrl) {
  if (imgUrl.length === 0) {
    return null;
  }
  var params = collectUrlParams(imgUrl);
  if (!params) {
    // twitterの画像URLでないときそのまま返す
    return imgUrl;
  }
  var protocol = params.protocol,
    host = params.host,
    pathname = params.pathname,
    format = params.format;
  // webpの場合name=origが見られないので, 見られるname=4096x4096にする
  // TODO: 対処を整理する
  if (format === 'webp') {
    return "".concat(protocol, "//").concat(host).concat(pathname, "?format=").concat(format, "&name=4096x4096");
  }
  return "".concat(protocol, "//").concat(host).concat(pathname, "?format=").concat(format, "&name=orig");
};

/** 画像を開く */
var openImages = function openImages(imgSrcs) {
  if (imgSrcs.length === 0) {
    printException('zero image urls');
    return;
  }
  Array.from(imgSrcs).reverse() // 逆順に開くことで右側のタブから読める
  .forEach(function (imgSrc) {
    // if 画像URLが取得できたなら
    var url = formatUrl(imgSrc);
    if (url) {
      window.open(url);
    } else {
      printException('no image url');
    }
  });
};

/**
 * エレメントにスタイル当てる
 * @param {HTMLElement} element スタイル当てる対象エレメント
 * @param {Object} propertySet プロパティ名('font-size')と値('10px')のオブジェクト
 */
var setStyle = function setStyle(element, propertySet) {
  Object.entries(propertySet).forEach(function (_ref) {
    var _ref2 = _slicedToArray(_ref, 2),
      key = _ref2[0],
      value = _ref2[1];
    return element.style.setProperty(key, value);
  });
};
var onOriginalButtonClick = function onOriginalButtonClick(e, imgSrcs) {
  // イベント(MouseEvent)による既定の動作をキャンセル
  e.preventDefault();
  // イベント(MouseEvent)の親要素への伝播を停止
  e.stopPropagation();
  openImages(imgSrcs);
};
var getImageFilenameByUrl = function getImageFilenameByUrl(imgUrl) {
  var params = collectUrlParams(imgUrl);
  if (!params) {
    return null;
  }
  var pathname = params.pathname,
    format = params.format,
    name = params.name;
  var basename = pathname.match(/([^/.]*)$/)[1];
  return "".concat(basename).concat(name ? "-".concat(name) : '', ".").concat(format);
};
var downloadImage = function downloadImage(e) {
  // if 押されたキーがC-s の状態なら
  // かつ 開いているURLが画像URLの定形なら(pbs.twimg.comを使うものは他にも存在するので)
  if (e.key === 's' && (e.ctrlKey || e.metaKey)) {
    var imageSrc = document.querySelector('img').src;
    var filename = getImageFilenameByUrl(imageSrc);
    if (!filename) {
      return;
    }
    // もとの挙動(ブラウザが行う保存)をしないよう中止
    e.preventDefault();

    // download属性に正しい拡張子の画像名を入れたaタグをつくってクリックする
    var a = document.createElement('a');
    a.href = window.location.href;
    a.setAttribute('download', filename);
    a.dispatchEvent(new MouseEvent('click'));
  }
};
var getButtonSetter = function getButtonSetter() {
  // 新しいTweetDeckは公式Webと同じReactビュー
  // 古いTweetDeckのときだけ専用クラスを使う
  if (isTweetdeck() && !isReactView()) {
    return new ButtonSetterTweetDeck();
  }
  return new ButtonSetter();
};

/**
 * 設定項目更新
 * background script に問い合わせて返ってきた値で options (真偽値) をつくって返す
 */
var updateOptions = function updateOptions() {
  // これ自体はChrome拡張機能でない(UserScriptとして読み込まれている)とき
  // 設定は変わりようがないので何もしない
  if (!isNativeChromeExtension()) {
    return Promise.resolve(initialOptionsBool);
  }
  return new Promise(function (resolve) {
    var request = {
      method: GET_LOCAL_STORAGE
    };
    var callback = function callback(response) {
      // 何かおかしくて設定内容取ってこれなかったらデフォルトということにする
      resolve(response !== null && response !== void 0 && response.data ? response.data : initialOptionsBool);
    };
    chrome.runtime.sendMessage(request, callback);
  });
};

/** Originalボタンおく */
var setOriginalButton = function setOriginalButton(options) {
  // 実行の間隔(ms)
  var INTERVAL = 300;

  // ボタン設置クラス
  var buttonSetter = getButtonSetter();

  // ボタンを設置
  var setButton = function setButton(currentOptions) {
    // console.log('setButton: ' + currentOptions['SHOW_ON_TIMELINE'] + ' ' + currentOptions['SHOW_ON_TWEET_DETAIL']) // debug
    buttonSetter.setButtonOnTimeline(currentOptions);
    buttonSetter.setButtonOnTweetDetail(currentOptions);
  };
  var isInterval = false;
  var deferred = false;
  var setButtonWithInterval = function setButtonWithInterval(currentOptions) {
    // 短時間に何回も実行しないようインターバルを設ける
    if (isInterval) {
      deferred = true;
      return;
    }
    isInterval = true;
    setTimeout(function () {
      isInterval = false;
      if (deferred) {
        setButton(currentOptions);
        deferred = false;
      }
    }, INTERVAL);
    setButton(currentOptions);
  };

  // ボタンを(再)設置
  setButtonWithInterval(options);

  // ページ全体でDOMの変更を検知し都度ボタン設置
  var observer = new MutationObserver(function () {
    return setButtonWithInterval(options);
  });
  var target = document.querySelector('body');
  var config = {
    childList: true,
    subtree: true
  };
  observer.observe(target, config);

  // 設定反映のためのリスナー設置
  // これ自体がChrome拡張機能のときだけ設置する
  // (Chrome拡張機能でないときは設定反映できる機構ないので)
  if (isNativeChromeExtension()) {
    chrome.runtime.onMessage.addListener(function (request, _, sendResponse) {
      // Unchecked runtime.lastError みたいなエラーが出ることがあるので,
      // ひとまず console.log で出すようにしてみている
      if (chrome.runtime.lastError !== undefined) {
        // eslint-disable-next-line no-console
        console.log(chrome.runtime.lastError);
      }
      if (request.method === OPTION_UPDATED) {
        updateOptions().then(function (options) {
          // ボタンを(再)設置
          setButtonWithInterval(options);
          sendResponse({
            data: 'done'
          });
        });
        return true;
      }
      sendResponse({
        data: 'yet'
      });
      return true;
    });
  }
};
;// ./src/main.ts


updateOptions().then(function (options) {
  if (isTwitter() || isTweetdeck()) {
    /** 公式Web/TweetDeck */
    setOriginalButton(options);
  }
});
/******/ })()
;