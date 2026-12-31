function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var socket = io(),
  root = document.querySelector('#app'),
  view = document.body.dataset.view || 'player';
if ('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('/sw.js').catch(function () {});
var versionLabel = document.createElement('footer');
versionLabel.className = 'app-version';
versionLabel.textContent = 'Version: connecting…';
document.body.appendChild(versionLabel);
if (view === 'tv' || view === 'tv-market') document.body.classList.add('tv');
var musicPanel = view === 'tv' ? document.createElement('section') : null;
if (musicPanel) {
  musicPanel.className = 'music-panel';
  musicPanel.hidden = true;
  root.insertAdjacentElement('afterend', musicPanel);
}
var photoPanel = view === 'tv' ? document.createElement('section') : null;
if (photoPanel) {
  photoPanel.className = 'tv-photos';
  photoPanel.hidden = true;
  musicPanel.insertAdjacentElement('afterend', photoPanel);
}
var state = null,
  token = localStorage.getItem('gn-token'),
  me = null,
  authed = false,
  notice = '';
var photoSpotlight = false,
  photoSpotlightTimer = null,
  musicLoadCleanup = null,
  tvPage = 0,
  youtubeApiPromise = null,
  musicSwitchTimer = null,
  musicPendingId = null;
function youtubeApi() {
  var _window$YT;
  if ((_window$YT = window.YT) !== null && _window$YT !== void 0 && _window$YT.Player) return Promise.resolve(window.YT);
  if (youtubeApiPromise) return youtubeApiPromise;
  youtubeApiPromise = new Promise(function (resolve, reject) {
    var previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      if (typeof previous === 'function') previous();
      resolve(window.YT);
    };
    var script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.onerror = function () {
      return reject(Error('YouTube controls unavailable'));
    };
    document.head.appendChild(script);
  });
  return youtubeApiPromise;
}
var esc = function esc(s) {
  return String(s !== null && s !== void 0 ? s : '').replace(/[&<>"']/g, function (c) {
    return {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c];
  });
};
var playerName = function playerName(id) {
  var p = state.players.find(function (x) {
    return x.id === id;
  });
  return p ? "".concat(esc(p.avatar), " ").concat(esc(p.name)) : 'Unknown player';
};
function send(type) {
  var data = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  socket.emit('action', _objectSpread({
    type: type
  }, data), function (r) {
    if (r.error) {
      notice = r.error;
      render();
    } else notice = '';
  });
}
socket.on('connect', function () {
  if (token) socket.emit('join', {
    token: token
  }, function (r) {
    if (r.id) {
      me = r.id;
      render();
    } else {
      token = null;
      localStorage.removeItem('gn-token');
      render();
    }
  });
  if (view === 'host' && sessionStorage.getItem('gn-pin')) auth(sessionStorage.getItem('gn-pin'));
});
socket.on('state', function (s) {
  var previous = state;
  if (view === 'tv' && previous && (previous.tvLayout !== s.tvLayout || previous.tvLayoutRevision !== s.tvLayoutRevision)) {
    photoSpotlight = false;
    clearTimeout(photoSpotlightTimer);
  }
  if (view === 'tv' && previous && previous.tvLayout === s.tvLayout && previous.tvLayoutRevision === s.tvLayoutRevision && ['broadcast', 'video'].includes(s.tvLayout)) {
    var before = new Set((previous.photos || []).map(function (p) {
        return p.id;
      })),
      added = (s.photos || []).some(function (p) {
        return !before.has(p.id);
      });
    if (added) {
      photoSpotlight = true;
      clearTimeout(photoSpotlightTimer);
      photoSpotlightTimer = setTimeout(function () {
        photoSpotlight = false;
        syncTvLayout();
      }, 10000);
    }
  }
  state = s;
  versionLabel.textContent = s.appVersion ? "Version ".concat(s.appVersion) : 'Version unavailable';
  syncMusic();
  syncPhotos();
  syncTvLayout();
  render();
  window.gameNightTvConnected = true;
});
socket.on('eventReset', function () {
  token = null;
  me = null;
  localStorage.removeItem('gn-token');
  notice = 'Game night has ended. Join again to play the new event.';
  render();
});
function auth(pin) {
  socket.emit('auth', pin, function (r) {
    authed = r.ok;
    if (authed) sessionStorage.setItem('gn-pin', pin);else notice = 'Incorrect PIN';
    render();
  });
}
function resetEvent() {
  if (window.confirm('End this game night and start over? This removes all players, scores, coins, predictions and the current game. This cannot be undone.')) send('resetEvent');
}
function startCasualTrivia() {
  if (state.game && state.game.type !== 'casual' && !['won', 'no-winner', 'revealed', 'out-of-questions'].includes(state.game.phase) && !window.confirm('Starting drop-in trivia will end the current game. Continue?')) return;
  send('casualTrivia');
}
function submitAnnouncement(e) {
  e.preventDefault();
  send('showAnnouncement', {
    text: e.target.elements.text.value,
    minutes: e.target.elements.minutes.value
  });
}
function submitFeed(e, slot) {
  e.preventDefault();
  send('setFeed', {
    slot: slot,
    url: e.target.elements.url.value,
    label: e.target.elements.label.value
  });
}
function feedUrl(feed) {
  if (!feed) return '';
  var params = new URLSearchParams();
  if (feed.videoId) params.set('v', feed.videoId);
  if (feed.playlistId) params.set('list', feed.playlistId);
  return feed.videoId ? 'https://www.youtube.com/watch?' + params : 'https://www.youtube.com/playlist?' + params;
}
function syncMusic() {
  var _state$music;
  if (!musicPanel) return;
  var nextId = (state === null || state === void 0 || (_state$music = state.music) === null || _state$music === void 0 ? void 0 : _state$music.id) || null,
    currentId = musicPanel.dataset.track || null;
  if (nextId && currentId && nextId !== currentId) {
    if (musicPendingId === nextId) return;
    clearTimeout(musicSwitchTimer);
    musicPendingId = nextId;
    musicPanel.classList.add('feed-switching');
    musicSwitchTimer = setTimeout(function () {
      musicSwitchTimer = null;
      musicPendingId = null;
      renderMusic();
      setTimeout(function () {
        if (!musicPendingId && musicPanel.dataset.track === nextId) musicPanel.classList.remove('feed-switching');
      }, 30);
    }, 350);
    return;
  }
  clearTimeout(musicSwitchTimer);
  musicSwitchTimer = null;
  musicPendingId = null;
  musicPanel.classList.remove('feed-switching');
  renderMusic();
}
function renderMusic() {
  if (!musicPanel) return;
  var music = state === null || state === void 0 ? void 0 : state.music;
  if (!music) {
    musicLoadCleanup === null || musicLoadCleanup === void 0 || musicLoadCleanup();
    musicLoadCleanup = null;
    delete musicPanel.dataset.track;
    if (['broadcast', 'video', 'photos'].includes(state.tvLayout)) {
      musicPanel.innerHTML = '<div class="tv-video-placeholder">Add a YouTube link in host controls</div>';
      musicPanel.hidden = false;
    } else {
      musicPanel.replaceChildren();
      musicPanel.hidden = true;
    }
    return;
  }
  if (musicPanel.dataset.track === music.id) return;
  musicLoadCleanup === null || musicLoadCleanup === void 0 || musicLoadCleanup();
  musicLoadCleanup = null;
  musicPanel.dataset.track = music.id;
  musicPanel.hidden = false;
  var title = document.createElement('h2');
  title.textContent = 'YouTube video';
  var hint = document.createElement('p');
  hint.textContent = 'Playback starts when allowed. If needed, use the TV controls to play.';
  var frame = document.createElement('iframe');
  frame.title = 'YouTube video player';
  frame.allow = 'autoplay; encrypted-media; picture-in-picture';
  frame.allowFullscreen = true;
  var status = document.createElement('div');
  status.className = 'tv-video-status';
  status.hidden = true;
  musicPanel.replaceChildren(title, hint, frame, status);
  function src(autoplay) {
    var params = new URLSearchParams({
      autoplay: autoplay,
      playsinline: '1',
      enablejsapi: '1',
      origin: window.location.origin
    });
    if (music.playlistId) {
      params.set('listType', 'playlist');
      params.set('list', music.playlistId);
    }
    return "https://www.youtube.com/embed".concat(music.videoId ? '/' + music.videoId : '', "?").concat(params);
  }
  var apiAttached = false;
  var api = youtubeApi();
  api.catch(function () {});
  frame.addEventListener('load', function () {
    if (!frame.getAttribute('src')) return;
    api.then(function (YT) {
      if (apiAttached || !document.documentElement.contains(frame) || musicPanel.dataset.track !== music.id) return;
      apiAttached = true;
      new YT.Player(frame, {
        events: {
          onAutoplayBlocked: function onAutoplayBlocked() {
            status.textContent = 'Autoplay was blocked. Press play on the video.';
            status.hidden = false;
          },
          onStateChange: function onStateChange(event) {
            if (event.data === 1) status.hidden = true;
          },
          onError: function onError(event) {
            status.textContent = event.data === 153 ? 'YouTube could not verify this player. Check browser privacy settings.' : event.data === 101 || event.data === 150 ? 'This video cannot be embedded. Try a different YouTube link.' : 'YouTube could not play this video. Try another link.';
            status.hidden = false;
          }
        }
      });
    }).catch(function () {});
  });
  if (!('IntersectionObserver' in window)) {
    frame.src = src('1');
    return;
  }
  var visible = false,
    started = false;
  var observer = new IntersectionObserver(function (entries) {
    var _entries$;
    visible = !!((_entries$ = entries[0]) !== null && _entries$ !== void 0 && _entries$.isIntersecting) && entries[0].intersectionRatio >= 0.5;
    start();
  }, {
    threshold: [0, 0.5, 1]
  });
  function cleanup() {
    observer.disconnect();
    document.removeEventListener('visibilitychange', start);
    musicLoadCleanup = null;
  }
  function start() {
    if (started || !visible || document.visibilityState === 'hidden') return;
    started = true;
    frame.src = src('1');
    cleanup();
  }
  musicLoadCleanup = cleanup;
  document.addEventListener('visibilitychange', start);
  observer.observe(frame);
}
function syncTvLayout() {
  if (view !== 'tv') return;
  document.body.classList.toggle('tv-playing', !!state.game);
  var photos = state.tvLayout === 'photos' || photoSpotlight;
  document.body.classList.toggle('layout-photos', photos);
  document.body.classList.toggle('layout-broadcast', !photos && state.tvLayout === 'broadcast');
  document.body.classList.toggle('layout-video', !photos && state.tvLayout === 'video');
}
function removeGuestPrediction(id) {
  if (window.confirm('Remove this prediction? Open wagers will be returned.')) send('removeMarket', {
    id: id
  });
}
function removePhoto(id) {
  if (window.confirm('Remove this photo from the TV?')) send('removePhoto', {
    id: id
  });
}
function submitPrediction(e) {
  e.preventDefault();
  var form = e.target;
  socket.emit('submitPrediction', {
    token: token,
    question: form.elements.question.value
  }, function (r) {
    notice = r.error || 'Your prediction is open!';
    render();
  });
}
function uploadPhoto(_x) {
  return _uploadPhoto.apply(this, arguments);
}
function _uploadPhoto() {
  _uploadPhoto = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(e) {
    var _input$files;
    var input, file, url, img, scale, canvas, image, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          input = e.target, file = (_input$files = input.files) === null || _input$files === void 0 ? void 0 : _input$files[0];
          if (file) {
            _context.n = 1;
            break;
          }
          return _context.a(2);
        case 1:
          input.value = '';
          _context.p = 2;
          if (!(!file.type.startsWith('image/') || file.size > 20 * 1024 * 1024)) {
            _context.n = 3;
            break;
          }
          throw Error('Choose an image under 20 MB.');
        case 3:
          url = URL.createObjectURL(file), img = new Image();
          _context.p = 4;
          _context.n = 5;
          return new Promise(function (resolve, reject) {
            img.onload = resolve;
            img.onerror = function () {
              return reject(Error('Could not read that image.'));
            };
            img.src = url;
          });
        case 5:
          scale = Math.min(1, 1400 / Math.max(img.naturalWidth, img.naturalHeight)), canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          image = canvas.toDataURL('image/jpeg', 0.78);
          socket.emit('uploadPhoto', {
            token: token,
            image: image
          }, function (r) {
            notice = r.error || 'Photo added to the TV!';
            render();
          });
        case 6:
          _context.p = 6;
          URL.revokeObjectURL(url);
          return _context.f(6);
        case 7:
          _context.n = 9;
          break;
        case 8:
          _context.p = 8;
          _t = _context.v;
          notice = _t.message;
          render();
        case 9:
          return _context.a(2);
      }
    }, _callee, null, [[4,, 6, 7], [2, 8]]);
  }));
  return _uploadPhoto.apply(this, arguments);
}
function photoGrid() {
  var photos = (state.photos || []).slice(-6).reverse();
  if (!photos.length) return '';
  return "<section class=\"tv-photo-section\"><span class=\"eyebrow\">Shared by guests</span><h2>Party photos</h2><div class=\"tv-photo-grid\">".concat(photos.map(function (photo) {
    var _state$players$find;
    return "<figure><img src=\"/photo/".concat(esc(photo.id), "\" alt=\"Photo shared by ").concat(esc(((_state$players$find = state.players.find(function (p) {
      return p.id === photo.playerId;
    })) === null || _state$players$find === void 0 ? void 0 : _state$players$find.name) || 'a guest'), "\"><figcaption>").concat(playerName(photo.playerId), "</figcaption></figure>");
  }).join(''), "</div></section>");
}
function syncPhotos() {
  if (!photoPanel) return;
  var photos = (state.photos || []).slice(-6),
    showEmpty = state.tvLayout === 'photos',
    key = photos.map(function (p) {
      return p.id;
    }).join(',') + '|' + showEmpty;
  if (photoPanel.dataset.photos === key) return;
  photoPanel.dataset.photos = key;
  photoPanel.hidden = !photos.length && !showEmpty;
  photoPanel.innerHTML = photos.length ? photoGrid() : '<div class="tv-photo-placeholder">Guest photos will appear here</div>';
}
function drawAnotherHistorical() {
  if (window.confirm('Draw another item? Any wagers on the current pricing game will be returned.')) send('historicalPricing');
}
function createMarket(e) {
  e.preventDefault();
  var f = e.target;
  socket.emit('action', {
    type: 'market',
    question: f.elements.question.value,
    options: f.elements.options.value.split(','),
    durationSeconds: f.elements.duration.value ? Number(f.elements.duration.value) * 60 : 0
  }, function (r) {
    notice = r.error || 'Prediction opened!';
    if (!r.error) f.reset();
    render();
  });
}
function submitJoin(e) {
  e.preventDefault();
  socket.emit('join', {
    name: e.target.name.value,
    avatar: e.target.avatar.value
  }, function (r) {
    if (r.error) {
      notice = r.error;
      render();
      return;
    }
    token = r.token;
    me = r.id;
    localStorage.setItem('gn-token', token);
    notice = '';
    render();
  });
}
function leader() {
  var sorted = _toConsumableArray(state.players).sort(function (a, b) {
      return b.points - a.points;
    }),
    players = view === 'tv' && ['broadcast', 'photos'].some(function (x) {
      return document.body.classList.contains('layout-' + x);
    }) ? sorted.slice(tvPage % Math.max(1, Math.ceil(sorted.length / 6)) * 6, tvPage % Math.max(1, Math.ceil(sorted.length / 6)) * 6 + 6) : sorted;
  return "<div class=\"leaderboard\">".concat(players.map(function (p) {
    return "<div class=\"leader-tile\"><div class=\"leader-name\">".concat(esc(p.avatar), " ").concat(esc(p.name), "</div><div class=\"leader-coins\">").concat(p.coins, " coins</div><div class=\"leader-points\">").concat(p.points, " pts</div></div>");
  }).join('') || '<span class="muted">Waiting for players to join…</span>', "</div>");
}
function triviaChoices(g) {
  var interactive = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
  return "<div class=\"trivia-choices\">".concat((g.choices || []).map(function (c) {
    return interactive ? "<button type=\"button\" class=\"trivia-choice\" data-question-id=\"".concat(esc(g.questionId), "\" data-choice=\"").concat(esc(c.id), "\" onclick=\"answerTrivia(this)\"><strong>").concat(esc(c.id), "</strong><span>").concat(esc(c.text), "</span></button>") : "<div class=\"trivia-choice trivia-display\"><strong>".concat(esc(c.id), "</strong><span>").concat(esc(c.text), "</span></div>");
  }).join(''), "</div>");
}
function gameDisplay() {
  var g = state.game;
  if (!g) return "<span class=\"eyebrow\">The stage is yours</span><h1>".concat(esc(state.message), "</h1><p class=\"muted\">Join from your phone and get ready to play.</p>");
  if (['ready', 'countdown'].includes(g.phase)) {
    var title = {
      trivia: 'Race to safety',
      cards: 'Team higher or lower',
      pricing: 'Pricing game'
    }[g.type] || 'Game';
    var players = g.type === 'cards' ? g.teams.flat() : g.type === 'pricing' ? g.contestants : g.active,
      market = state.markets.find(function (m) {
        return m.id === g.marketId;
      }),
      open = (market === null || market === void 0 ? void 0 : market.status) === 'open';
    return "<span class=\"eyebrow\">Coming up</span><h1>".concat(title, "</h1><h2>").concat(g.phase === 'ready' ? 'Get ready to play!' : 'Starting in <span id="countdown"></span>', "</h2><p class=\"muted\">").concat(open ? 'Place your winner prediction on the Market page before the game starts.' : g.phase === 'ready' ? 'Get ready—the host will start the countdown.' : 'Get ready! The game will begin automatically.', "</p><div class=\"players\">").concat(g.type === 'cards' ? g.teams.map(function (team, i) {
      return "<div class=\"player\"><strong>Team ".concat(i + 1, "</strong><br>").concat(team.map(playerName).join('<br>'), "</div>");
    }).join('') : players.map(function (x) {
      return "<div class=\"player\">".concat(playerName(x), "</div>");
    }).join(''), "</div>");
  }
  if (g.type === 'cards') {
    var turn = g.teams[g.turn][g.indices[g.turn] % g.teams[g.turn].length];
    return "<span class=\"eyebrow\">".concat(g.steal ? 'Steal opportunity' : 'Team higher or lower', "</span><h1>").concat(g.phase === 'playing' ? "".concat(playerName(turn), "\u2019s turn") : g.phase === 'won' ? "Team ".concat(g.winner + 1, " wins!") : 'Round over', "</h1><p class=\"score\">").concat(g.cleared, " / 4 cards cleared</p><div class=\"grid\">").concat(g.teams.map(function (team, i) {
      return "<div class=\"card\"><h3>TEAM ".concat(i + 1, "</h3>").concat(team.map(playerName).join('<br>'), "</div>");
    }).join(''), "</div>");
  }
  if (g.type === 'casual') return "<span class=\"eyebrow\">Drop-in trivia \xB7 join anytime</span><h1>".concat(esc(g.question), "</h1>").concat(g.phase === 'question' ? "".concat(view === 'tv' || view === 'host' ? triviaChoices(g) : '', "<p class=\"notice\" data-closes-at=\"").concat(g.questionEndsAt, "\"></p><p class=\"muted\">").concat((g.attempted || []).length, " answered</p>") : "<p class=\"score\">Answer: ".concat(esc(g.revealedChoice), " \xB7 ").concat(esc(g.revealedAnswer), "</p><p class=\"muted\">").concat(g.answered.length ? "".concat(g.answered.map(playerName).join(', '), " earned 1 point and 10 coins each!") : 'No correct answers this time.', " Next question coming up\u2026</p>"));
  if (g.type === 'trivia') return "<span class=\"eyebrow\">Race to safety \xB7 ".concat(g.active.length, " players remaining</span><h1>").concat(g.phase === 'won' ? "".concat(playerName(g.winner), " wins!") : g.phase === 'out-of-questions' ? 'Question pool exhausted' : esc(g.question), "</h1>").concat(g.phase === 'question' && (view === 'tv' || view === 'host') ? triviaChoices(g) : '').concat(g.phase === 'won' ? '<p class="score">Winner earns 10 points and 100 coins!</p>' : '').concat(g.phase === 'result' ? "<p class=\"notice\">".concat(playerName(g.lastCorrect), " got it!</p>") : '').concat(g.revealedAnswer ? "<p class=\"score\">Answer: ".concat(esc(g.revealedChoice), " \xB7 ").concat(esc(g.revealedAnswer), "</p>") : '').concat(g.phase === 'skipped' ? '<p class="muted">Question skipped. Next question coming up.</p>' : '', "<p class=\"muted\">").concat(g.target, " correct answer").concat(g.target === 1 ? '' : 's', " to safety</p><div class=\"players\">").concat(g.active.map(function (x) {
    return "<div class=\"player\">".concat(playerName(x), " \xB7 ").concat(g.progress[x], "/").concat(g.target, " ").concat(g.safe.includes(x) ? '✓ SAFE' : '', "</div>");
  }).join(''), "</div>");
  if (g.type === 'pricing') return "<span class=\"eyebrow\">".concat(g.year ? "The price in ".concat(g.year) : 'The price is…', "</span><h1>").concat(g.icon ? "".concat(esc(g.icon), " ") : '').concat(esc(g.item), "</h1><p class=\"muted\">Contestants: ").concat(g.contestants.map(playerName).join(' · '), "</p>").concat(g.phase === 'revealed' ? "<p class=\"score\">".concat(g.year ? "".concat(g.year, " price") : 'Actual price', ": $").concat(g.price.toFixed(2), "</p>").concat(g.sourceUrl ? "<p><small>".concat(esc(g.priceLabel), " \xB7 <a href=\"").concat(esc(g.sourceUrl), "\" target=\"_blank\" rel=\"noopener noreferrer\">").concat(esc(g.source), " \u2197</a></small></p>") : '').concat(Object.entries(g.bids).map(function (_ref) {
    var _ref2 = _slicedToArray(_ref, 2),
      id = _ref2[0],
      b = _ref2[1];
    return "<div class=\"player\">".concat(playerName(id), " \xB7 $").concat(b.toFixed(2), "</div>");
  }).join(''), "<p class=\"notice\">").concat(g.winners.length ? g.winners.map(playerName).join(' & ') + ' wins!' : 'Everyone went over — bid again!', "</p>") : '<p class="notice">Bids are in progress…</p>');
  return '';
}
function americanOdds(total, side) {
  if (!side || side === total) return '—';
  var profit = (total - side) / side;
  return profit >= 1 ? "+".concat(Math.round(profit * 100)) : "\u2212".concat(Math.round(100 / profit));
}
function marketResult(m) {
  if (m.voided) return "<div class=\"market-result\"><h3>Wagers returned</h3><p>".concat(esc(m.result), "</p></div>");
  if (m.status === 'closed') return '<div class="market-result"><span class="eyebrow">Betting closed</span><h3>Waiting for the result</h3><p class="muted">The host will announce the winner when the outcome is known.</p></div>';
  if (m.status !== 'settled') return '';
  var winners = m.bets.filter(function (b) {
    return b.option === m.outcome;
  });
  if (!winners.length) return "<div class=\"market-result\"><span class=\"eyebrow\">Winning answer</span><h2>".concat(esc(m.outcome), "</h2><p>No one picked this answer. All wagers were returned.</p></div>");
  var total = m.bets.reduce(function (s, b) {
      return s + b.amount;
    }, 0),
    winningTotal = winners.reduce(function (s, b) {
      return s + b.amount;
    }, 0),
    paid = 0,
    byPlayer = new Map();
  winners.forEach(function (b, i) {
    var calculated = i === winners.length - 1 ? total - paid : Math.floor(total * b.amount / winningTotal);
    paid += calculated;
    var entry = byPlayer.get(b.playerId) || {
      wager: 0,
      payout: 0
    };
    entry.wager += b.amount;
    entry.payout += Number.isInteger(b.payout) ? b.payout : calculated;
    byPlayer.set(b.playerId, entry);
  });
  return "<div class=\"market-result\"><span class=\"eyebrow\">Winning answer</span><h2>".concat(esc(m.outcome), "</h2><h3>Prediction winners</h3><div class=\"players\">").concat(_toConsumableArray(byPlayer).map(function (_ref3) {
    var _ref4 = _slicedToArray(_ref3, 2),
      id = _ref4[0],
      v = _ref4[1];
    return "<div class=\"player\">".concat(playerName(id), " \xB7 <strong>").concat(v.payout, " coins returned</strong> <small>(").concat(v.wager, " wagered)</small></div>");
  }).join(''), "</div></div>");
}
function markets() {
  var filter = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'all';
  return state.markets.filter(function (m) {
    return filter === 'all' || (filter === 'active' ? m.status !== 'settled' : m.status === 'settled');
  }).map(function (m) {
    var total = m.bets.reduce(function (s, b) {
        return s + b.amount;
      }, 0),
      mine = m.bets.filter(function (b) {
        return b.playerId === me;
      }),
      canBet = ['player', 'market'].includes(view) && me && m.status === 'open';
    var options = m.options.map(function (o, i) {
      var n = m.bets.filter(function (b) {
          return b.option === o;
        }).reduce(function (s, b) {
          return s + b.amount;
        }, 0),
        pct = total ? "".concat(Math.round(n / total * 100), "%") : '—',
        odds = americanOdds(total, n);
      return canBet ? "<button type=\"button\" class=\"prediction-choice\" data-choice=\"".concat(i, "\" aria-pressed=\"false\" onclick=\"choosePrediction(this)\"><span>").concat(esc(o), "</span><strong>").concat(pct, "</strong><small>").concat(odds, "</small></button>") : "<div class=\"prediction-choice prediction-display\"><span>".concat(esc(o), "</span><strong>").concat(pct, "</strong><small>").concat(odds, "</small></div>");
    }).join('');
    var content = "<div class=\"row\"><span class=\"eyebrow\">".concat(m.automatic ? 'Automatic · ' : m.partySuggestion ? 'Party idea · ' : m.submittedBy ? 'Guest idea · ' : '').concat(esc(m.status), " \xB7 ").concat(total, " coins in pot</span>").concat(m.status === 'open' && m.closesAt ? "<span class=\"notice\" data-closes-at=\"".concat(m.closesAt, "\"></span>") : '', "</div>").concat(m.status !== 'settled' ? "<h3>".concat(esc(m.question), "</h3>") : '').concat(m.submittedBy ? "<small>Suggested by ".concat(playerName(m.submittedBy), "</small>") : '').concat(marketResult(m)).concat(m.automatic && m.status === 'open' ? '<p><small>Closes when the timer ends or the host closes betting.</small></p>' : '').concat(canBet ? "<form data-market=\"".concat(esc(m.id), "\" onsubmit=\"bet(event,'").concat(m.id, "')\"><input type=\"hidden\" name=\"option\" value=\"\"><div class=\"prediction-choices\">").concat(options, "</div><p><small>Share of wagers \xB7 returns can change</small></p><label>Wager in coins</label><input name=\"amount\" type=\"number\" min=\"1\" step=\"1\" required placeholder=\"100\" oninput=\"updateWagerPreview(this.form)\"><p class=\"notice\" data-preview>Choose an answer and enter a wager.</p><button>Place wager</button></form>") : "<div class=\"prediction-choices\">".concat(options, "</div><p><small>Share of wagers \xB7 returns can change</small></p>")).concat(['player', 'market'].includes(view) && mine.length ? "<p>Your wagers: ".concat(mine.reduce(function (s, b) {
      return s + b.amount;
    }, 0), " coins").concat(m.status === 'settled' && mine.every(function (b) {
      return Number.isInteger(b.payout);
    }) ? " \xB7 Returned: ".concat(mine.reduce(function (s, b) {
      return s + b.payout;
    }, 0), " coins") : '', "</p>") : '').concat(view === 'host' && authed ? "<div class=\"row\">".concat(m.status === 'open' ? "<button class=\"secondary\" onclick=\"send('closeMarket',{id:'".concat(m.id, "'})\">Close betting</button>") : '').concat(m.status !== 'settled' ? m.automatic ? '<small>Settles automatically when the game ends.</small>' : m.options.map(function (o) {
      return "<button onclick='send(\"settleMarket\",{id:".concat(JSON.stringify(m.id), ",outcome:").concat(JSON.stringify(o), "})'>Settle: ").concat(esc(o), "</button>");
    }).join('') : '').concat(m.submittedBy || m.partySuggestion ? "<button class=\"danger\" onclick=\"removeGuestPrediction('".concat(m.id, "')\">Remove</button>") : '', "</div>") : '');
    if (m.status === 'settled') return "<details class=\"card market-card settled-market\" data-settled=\"".concat(esc(m.id), "\"><summary><strong>").concat(esc(m.question), "</strong><span>Answer: ").concat(esc(m.outcome), "</span></summary><div class=\"settled-content\">").concat(content, "</div></details>");
    return "<div class=\"card market-card\">".concat(content, "</div>");
  }).join('');
}
function tvMarkets() {
  var active = state.markets.filter(function (m) {
    return m.status !== 'settled';
  });
  if (!active.length) return '<p class="muted">No active predictions yet. Stay tuned!</p>';
  var m = active[tvPage % active.length],
    total = m.bets.reduce(function (sum, b) {
      return sum + b.amount;
    }, 0);
  return "<div class=\"tv-prediction\"><div class=\"tv-prediction-copy\"><span class=\"eyebrow\">".concat(m.status === 'closed' ? 'Betting closed · Waiting for the result' : 'Betting open').concat(m.status === 'open' && m.closesAt ? " \xB7 <span data-closes-at=\"".concat(m.closesAt, "\"></span>") : '', "</span><h3>").concat(esc(m.question), "</h3>").concat(active.length > 1 ? "<small>".concat(tvPage % active.length + 1, " / ").concat(active.length, " predictions</small>") : '', "</div><div class=\"tv-prediction-options\">").concat(m.options.map(function (o) {
    var n = m.bets.filter(function (b) {
      return b.option === o;
    }).reduce(function (sum, b) {
      return sum + b.amount;
    }, 0);
    return "<div><span>".concat(esc(o), "</span><strong>").concat(total ? Math.round(n / total * 100) + '%' : '—', "</strong><small>").concat(americanOdds(total, n), "</small></div>");
  }).join(''), "</div></div>");
}
function choosePrediction(button) {
  var form = button.form,
    m = state.markets.find(function (x) {
      return x.id === form.dataset.market;
    });
  if (!m) return;
  form.elements.option.value = m.options[Number(button.dataset.choice)];
  syncPredictionButtons(form);
  updateWagerPreview(form);
}
function syncPredictionButtons(form) {
  var m = state.markets.find(function (x) {
    return x.id === form.dataset.market;
  });
  if (!m) return;
  form.querySelectorAll('[data-choice]').forEach(function (button) {
    return button.setAttribute('aria-pressed', String(m.options[Number(button.dataset.choice)] === form.elements.option.value));
  });
}
function updateWagerPreview(form) {
  var m = state.markets.find(function (x) {
      return x.id === form.dataset.market;
    }),
    amount = Number(form.elements.amount.value),
    preview = form.querySelector('[data-preview]');
  if (!m || !m.options.includes(form.elements.option.value) || !Number.isSafeInteger(amount) || amount <= 0) {
    preview.textContent = 'Choose an answer and enter a wager.';
    return;
  }
  var total = m.bets.reduce(function (s, b) {
      return s + b.amount;
    }, 0),
    side = m.bets.filter(function (b) {
      return b.option === form.elements.option.value;
    }).reduce(function (s, b) {
      return s + b.amount;
    }, 0),
    payout = Math.floor(amount * (total + amount) / (side + amount));
  preview.textContent = "Estimated return: ".concat(payout, " coins if you win.");
}
function bet(e, id) {
  e.preventDefault();
  var form = e.target,
    m = state.markets.find(function (x) {
      return x.id === id;
    });
  if (!m || !m.options.includes(form.elements.option.value)) {
    notice = 'Choose an answer first.';
    render();
    return;
  }
  socket.emit('bet', {
    id: id,
    token: token,
    option: form.elements.option.value,
    amount: form.elements.amount.value
  }, function (r) {
    if (!r.error) {
      var f = _toConsumableArray(root.querySelectorAll('form[data-market]')).find(function (x) {
        return x.dataset.market === id;
      });
      if (f) {
        f.elements.amount.value = '';
        f.elements.option.value = '';
      }
    }
    notice = r.error || 'Wager placed!';
    render();
  });
}
function answerTrivia(button) {
  var _state$game;
  var event = ((_state$game = state.game) === null || _state$game === void 0 ? void 0 : _state$game.type) === 'casual' ? 'casualAnswer' : 'answer';
  button.disabled = true;
  socket.emit(event, {
    token: token,
    choice: button.dataset.choice,
    questionId: button.dataset.questionId
  }, function (r) {
    notice = r.error || (r.correct ? event === 'casualAnswer' ? 'Correct! You earned 1 point and 10 coins.' : 'Correct! You earned progress toward safety.' : 'Not quite. Wait for the next question.');
    render();
  });
}
function submitPriceBid(e) {
  e.preventDefault();
  socket.emit('bid', {
    token: token,
    bid: e.target.elements.bid.value
  }, function (r) {
    notice = r.error || 'Bid submitted!';
    render();
  });
}
function playerView() {
  var p = state.players.find(function (x) {
      return x.id === me;
    }),
    g = state.game;
  if (!p) return "<span class=\"eyebrow\">You\u2019re invited</span><h1>Let\u2019s play.</h1><p class=\"muted\">Join the party and keep your spot all night.</p><div class=\"card\"><form onsubmit=\"submitJoin(event)\"><label>Your name</label><input name=\"name\" maxlength=\"24\" required placeholder=\"Enter your name\"><label>Pick an avatar</label><select name=\"avatar\">".concat(['😀', '😎', '🥳', '🦊', '🐸', '🦄', '🐱', '🐼', '👑', '🚀', '🌟', '🎉'].map(function (x) {
    return "<option>".concat(x, "</option>");
  }).join(''), "</select><button>Join game night \u2192</button></form></div>");
  var interaction = '';
  if ((g === null || g === void 0 ? void 0 : g.type) === 'trivia' && g.phase === 'question' && g.active.includes(me) && !g.safe.includes(me)) interaction = "<div class=\"card\"><span class=\"eyebrow\">Your turn to answer</span><h2>".concat(esc(g.question), "</h2>").concat(g.attempted.includes(me) ? '<p class="notice">Answer submitted. Watch the TV!</p>' : triviaChoices(g, true), "</div>");
  if ((g === null || g === void 0 ? void 0 : g.type) === 'casual' && g.phase === 'question') interaction = "<div class=\"card\"><span class=\"eyebrow\">Drop-in trivia \xB7 one answer</span><h2>".concat(esc(g.question), "</h2>").concat(g.attempted.includes(me) ? '<p class="notice">Answer submitted. Watch the TV!</p>' : triviaChoices(g, true), "</div>");
  if ((g === null || g === void 0 ? void 0 : g.type) === 'pricing' && g.phase === 'bidding' && g.contestants.includes(me)) interaction = "<div class=\"card\"><span class=\"eyebrow\">You\u2019re playing! ".concat(g.year ? "\xB7 Price in ".concat(g.year) : '', "</span><h2>").concat(esc(g.item), "</h2><form onsubmit=\"submitPriceBid(event)\"><label>Your private bid ($)</label><input name=\"bid\" type=\"number\" min=\"0.01\" step=\"0.01\" required><button>Submit bid</button></form></div>");
  if (view === 'market') {
    var needsPlayer = (g === null || g === void 0 ? void 0 : g.type) === 'casual' && g.phase === 'question' && !g.attempted.includes(me) || (g === null || g === void 0 ? void 0 : g.type) === 'trivia' && g.phase === 'question' && g.active.includes(me) && !g.safe.includes(me) && !g.attempted.includes(me) || (g === null || g === void 0 ? void 0 : g.type) === 'pricing' && g.phase === 'bidding' && g.contestants.includes(me);
    return "<span class=\"eyebrow\">Prediction market</span><h1>Make your picks.</h1><p class=\"score\">".concat(p.coins, " coins</p>").concat(needsPlayer ? '<p><a class="button" href="/">Your game is ready — play now →</a></p>' : '', "<div class=\"card\"><h3>Suggest a prediction</h3><form onsubmit=\"submitPrediction(event)\"><label>Yes-or-no question</label><input name=\"question\" minlength=\"5\" maxlength=\"160\" required placeholder=\"Will someone sing before midnight?\"><button>Open prediction</button></form><p><small>Opens immediately for two minutes. The host decides the result.</small></p></div>").concat(markets() || '<p class="muted">No predictions yet. Stay tuned!</p>');
  }
  return "<span class=\"eyebrow\">Welcome back</span><h1>".concat(esc(p.avatar), " ").concat(esc(p.name), "</h1><div class=\"row\"><div class=\"card\"><span class=\"eyebrow\">Game points</span><div class=\"score\">").concat(p.points, "</div></div><div class=\"card\"><span class=\"eyebrow\">Prediction coins</span><div class=\"score\">").concat(p.coins, "</div></div></div>").concat(interaction, "<div class=\"card\">").concat(gameDisplay(), "</div><div class=\"card\"><h3>Share a party photo</h3><p class=\"muted\">Your photo will appear on the TV for everyone to see.</p><label class=\"button photo-upload\">Upload photo<input name=\"photo\" type=\"file\" accept=\"image/*\" onchange=\"uploadPhoto(event)\"></label></div><h2>Leaderboard</h2>").concat(leader());
}
function hostView() {
  var _state$photos;
  if (!authed) return "<span class=\"eyebrow\">Host controls</span><h1>Backstage.</h1><div class=\"card\"><form onsubmit=\"event.preventDefault();auth(this.pin.value)\"><label>Host PIN</label><input name=\"pin\" type=\"password\" required><button>Unlock controls</button></form></div>";
  var g = state.game,
    controls = '';
  if ((g === null || g === void 0 ? void 0 : g.type) === 'cards' && g.phase === 'playing') controls = "<div class=\"row\"><button onclick=\"send('cardResult',{correct:true})\">\u2713 Correct</button><button class=\"danger\" onclick=\"send('cardResult',{correct:false})\">\u2715 Miss</button></div>";
  if ((g === null || g === void 0 ? void 0 : g.type) === 'cards' && g.phase === 'won' && !g.awarded) controls = "<form onsubmit=\"event.preventDefault();send('cardPoints',{amount:Number(this.amount.value)})\"><label>Points per team member</label><input name=\"amount\" type=\"number\" value=\"10\"><button>Award team points</button></form>";
  if ((g === null || g === void 0 ? void 0 : g.phase) === 'ready') controls = "<p class=\"muted\">The winner prediction stays open until its timer ends. Then the 15-second game countdown begins.</p><button onclick=\"send('startGame')\">Start game</button>".concat(g.type === 'pricing' && g.historicalId ? '<button class="secondary" onclick="drawAnotherHistorical()">Draw another item</button>' : '');
  if ((g === null || g === void 0 ? void 0 : g.phase) === 'countdown' && state.markets.some(function (m) {
    return m.id === g.marketId && m.status === 'open';
  })) controls = "<p class=\"muted\">Waiting for prediction betting to close before the 15-second countdown.</p><button class=\"secondary\" onclick=\"send('closeMarket',{id:'".concat(g.marketId, "'})\">Close betting &amp; start countdown</button>");
  if ((g === null || g === void 0 ? void 0 : g.type) === 'trivia' && g.phase === 'question') controls = "<button class=\"secondary\" onclick=\"send('revealTrivia')\">Reveal answer &amp; skip</button>";
  if ((g === null || g === void 0 ? void 0 : g.type) === 'casual') controls = "".concat(g.phase === 'question' ? '<button class="secondary" onclick="send(\'skipCasual\')">Reveal answer &amp; skip</button>' : '', "<button class=\"secondary\" onclick=\"send('stopCasual')\">Stop drop-in trivia</button>");
  if ((g === null || g === void 0 ? void 0 : g.type) === 'trivia' && g.phase === 'result') controls = "<button onclick=\"send('nextTrivia')\">Next question / round \u2192</button>";
  if ((g === null || g === void 0 ? void 0 : g.type) === 'pricing' && g.phase === 'bidding') controls = "<button onclick=\"send('revealPricing')\">Reveal bids and price</button>";
  if ((g === null || g === void 0 ? void 0 : g.type) === 'pricing' && g.phase === 'revealed') controls = !g.winners.length ? "<button onclick=\"send('rebid')\">Everyone bids again</button>" : g.awarded ? '' : "<form onsubmit=\"event.preventDefault();send('pricingPoints',{amount:Number(this.amount.value)})\"><label>Points per winner</label><input type=\"number\" name=\"amount\" value=\"10\"><button>Award points</button></form>";
  var gameSection = new URLSearchParams(window.location.search).get('section') === 'games';
  var navigation = "<nav class=\"host-sections\" aria-label=\"Host sections\"><a class=\"".concat(gameSection ? '' : 'active', "\" href=\"/host.html\">Overview &amp; markets</a><a class=\"").concat(gameSection ? 'active' : '', "\" href=\"/host.html?section=games\">Games</a></nav>");
  if (gameSection) return "<span class=\"eyebrow\">Host controls</span><h1>Games.</h1>".concat(navigation, "<div class=\"card\"><h3>Current game</h3>").concat(gameDisplay(), "<hr>").concat(controls || '<p class="muted">Choose a game below to get started.</p>', "</div><div class=\"card\"><h3>Start a game</h3><p class=\"muted\">Drop-in trivia runs continuously and guests can join anytime.</p><div class=\"row\"><button onclick=\"startCasualTrivia()\">Start drop-in trivia</button><button onclick=\"send('trivia')\">Race to safety</button><button class=\"secondary\" onclick=\"send('cards')\">Team cards</button></div><hr><h3>Pricing round</h3><p class=\"muted\">Draw a random historical item, or enter your own. Contestants are drawn at random.</p><button onclick=\"send('historicalPricing')\">Draw random historical item</button><p class=\"muted\">Or use a custom item:</p><form onsubmit=\"event.preventDefault();send('pricing',{item:this.item.value,price:this.price.value})\"><input name=\"item\" required placeholder=\"Item description\"><input name=\"price\" type=\"number\" min=\"0.01\" step=\"0.01\" required placeholder=\"Price ($)\"><button>Draw contestants</button></form></div>");
  return "<span class=\"eyebrow\">You\u2019re in control</span><h1>Host dashboard.</h1>".concat(navigation, "<div class=\"card\"><h3>TV layout</h3><p class=\"muted\">Choose how the TV shows the YouTube feed and party activity.</p><div class=\"tv-layout-controls\">").concat([['classic', 'Classic'], ['broadcast', 'Video + party'], ['video', 'Mostly video'], ['photos', 'Photos + video']].map(function (_ref5) {
    var _ref6 = _slicedToArray(_ref5, 2),
      id = _ref6[0],
      label = _ref6[1];
    return "<button class=\"".concat((state.tvLayout || 'classic') === id ? '' : 'secondary', "\" aria-pressed=\"").concat((state.tvLayout || 'classic') === id, "\" onclick=\"send('setTvLayout',{layout:'").concat(id, "'})\">").concat(label, "</button>");
  }).join(''), "</div>").concat(!state.music ? '<p class="muted">Add a YouTube link below to play video.</p>' : '').concat(!((_state$photos = state.photos) !== null && _state$photos !== void 0 && _state$photos.length) ? '<p class="muted">Photos + video will show guest photos as they are uploaded.</p>' : '', "</div><div class=\"grid\"><div class=\"card\"><h3>Drop-in trivia</h3><p class=\"muted\">").concat((g === null || g === void 0 ? void 0 : g.type) === 'casual' ? 'On · guests can join anytime' : 'Off', "</p>").concat((g === null || g === void 0 ? void 0 : g.type) === 'casual' ? '<button class="secondary" onclick="send(&quot;stopCasual&quot;)">Turn trivia off</button>' : '<button onclick="startCasualTrivia()">Turn trivia on</button>', "</div><div class=\"card\"><h3>Message on TV</h3><form data-draft=\"announcement\" onsubmit=\"submitAnnouncement(event)\"><label>Message</label><input name=\"text\" maxlength=\"200\" required placeholder=\"Welcome to the party!\"><label>Countdown in minutes (optional)</label><input name=\"minutes\" type=\"number\" min=\"1\" max=\"10080\" step=\"1\" placeholder=\"Leave blank to keep showing\"><button>Show message</button></form>").concat(state.announcement ? '<button class="secondary" onclick="send(&quot;clearAnnouncement&quot;)">Remove message</button>' : '', "</div><div class=\"card\"><h3>YouTube feeds</h3><p class=\"muted\">Save two feeds, then choose which one plays on the TV.</p><div class=\"feed-slots\">").concat([0, 1].map(function (slot) {
    var _state$feeds;
    var feed = ((_state$feeds = state.feeds) === null || _state$feeds === void 0 ? void 0 : _state$feeds[slot]) || (slot === 0 && !state.feeds ? state.music : null),
      active = state.activeFeed === slot || !state.feeds && slot === 0 && state.music;
    return "<div class=\"feed-slot\"><div class=\"feed-slot-heading\"><strong>Feed ".concat(slot + 1, "</strong><span class=\"").concat(active ? 'feed-live' : 'muted', "\">").concat(active ? '● LIVE' : feed ? 'Ready' : 'Empty', "</span></div><form data-draft=\"feed-").concat(slot, "\" onsubmit=\"submitFeed(event,").concat(slot, ")\"><label>Feed name</label><input name=\"label\" maxlength=\"60\" value=\"").concat(esc((feed === null || feed === void 0 ? void 0 : feed.label) || ''), "\" placeholder=\"e.g. Times Square\"><label>YouTube link</label><input name=\"url\" type=\"url\" required value=\"").concat(esc(feedUrl(feed)), "\" placeholder=\"https://www.youtube.com/...\"><button class=\"secondary\">Save feed</button></form>").concat(feed ? "<div class=\"feed-actions\"><button ".concat(active ? 'disabled' : '', " onclick=\"send('activateFeed',{slot:").concat(slot, "})\">").concat(active ? 'Playing on TV' : 'Play on TV', "</button><button class=\"secondary\" onclick=\"send('removeFeed',{slot:").concat(slot, "})\">Remove</button></div>") : '', "</div>");
  }).join(''), "</div><p class=\"muted\">Videos try to play with sound. If blocked, press play on the TV. Sign in to YouTube in that browser for Premium.</p>").concat(state.music ? '<button class="secondary" onclick="send(&quot;stopMusic&quot;)">Stop video</button>' : '', "</div></div><div class=\"card\"><h3>Games</h3><p class=\"muted\">Start a game or manage the current round.</p><a class=\"button\" href=\"/host.html?section=games\">Open game controls \u2192</a></div><div class=\"grid\"><div class=\"card\"><h3>New prediction</h3><button class=\"secondary\" onclick=\"send('partySuggestion')\">Generate player idea</button><form onsubmit=\"createMarket(event)\"><input name=\"question\" required placeholder=\"Will Sarah win?\"><label>Answers, separated by commas</label><input name=\"options\" value=\"Yes, No\" required><label>Close betting after (minutes, optional)</label><input name=\"duration\" type=\"number\" min=\"1\" max=\"10080\" step=\"1\" placeholder=\"No timer \u2014 close manually\"><button>Open prediction</button></form></div><div class=\"card\"><h3>Adjust a balance</h3><form onsubmit=\"event.preventDefault();send(this.kind.value,{playerId:this.player.value,amount:Number(this.amount.value)})\"><select name=\"player\">").concat(state.players.map(function (p) {
    return "<option value=\"".concat(p.id, "\">").concat(esc(p.name), "</option>");
  }).join(''), "</select><select name=\"kind\"><option value=\"points\">Game points</option><option value=\"coins\">Coins</option></select><input name=\"amount\" type=\"number\" required placeholder=\"Amount (use minus to subtract)\"><button>Apply adjustment</button></form></div></div><h2>Predictions</h2>").concat(markets(), "<div class=\"card\"><h3>Party photos</h3>").concat((state.photos || []).map(function (photo) {
    var _state$players$find2;
    return "<div class=\"photo-admin\"><img src=\"/photo/".concat(esc(photo.id), "\" alt=\"Photo shared by ").concat(esc(((_state$players$find2 = state.players.find(function (p) {
      return p.id === photo.playerId;
    })) === null || _state$players$find2 === void 0 ? void 0 : _state$players$find2.name) || 'a guest'), "\"><span>").concat(playerName(photo.playerId), "</span><button class=\"danger\" onclick=\"removePhoto('").concat(photo.id, "')\">Remove</button></div>");
  }).join('') || '<p class="muted">No photos yet.</p>', "</div><div class=\"card\"><h3>End game night</h3><p class=\"muted\">Remove everyone and reset scores, coins, predictions, photos, and the current game.</p><button class=\"danger\" onclick=\"resetEvent()\">End game night &amp; start over</button></div><h2>Players & scores</h2>").concat(leader());
}
function render() {
  if (!state) return;
  var hostDrafts = _toConsumableArray(root.querySelectorAll('form[data-draft]')).map(function (f) {
    return {
      id: f.dataset.draft,
      fields: _toConsumableArray(f.querySelectorAll('input')).map(function (i) {
        return {
          name: i.name,
          value: i.value,
          focused: document.activeElement === i
        };
      })
    };
  });
  var oldAnswer = root.querySelector('form[data-casual-question]'),
    answerDraft = oldAnswer ? {
      question: oldAnswer.dataset.casualQuestion,
      value: oldAnswer.elements.answer.value,
      focused: document.activeElement === oldAnswer.elements.answer
    } : null;
  var expanded = new Set(_toConsumableArray(root.querySelectorAll('details[data-settled][open]')).map(function (d) {
      return d.dataset.settled;
    })),
    historyOpen = !!root.querySelector('details[data-history][open]');
  var drafts = _toConsumableArray(root.querySelectorAll('form[data-market]')).map(function (f) {
    return {
      id: f.dataset.market,
      option: f.elements.option.value,
      amount: f.elements.amount.value,
      focus: f.contains(document.activeElement) ? document.activeElement.name : null
    };
  });
  var content = view === 'tv' ? "<div class=\"tv-side\">".concat(state.announcement ? "<div class=\"tv-announcement\"><span class=\"eyebrow\">Message</span><h2>".concat(esc(state.announcement.text), "</h2>").concat(state.announcement.endsAt ? "<p class=\"score\" data-message-end=\"".concat(state.announcement.endsAt, "\"></p>") : '', "</div>") : '', "<div class=\"tv-layout\"><section><div class=\"hero\"><div>").concat(gameDisplay(), "</div><div><img class=\"qr\" src=\"/qr\" alt=\"Scan to join\"><p class=\"muted\">Scan to join</p></div></div></section><aside><h2>Leaderboard</h2>").concat(leader(), "</aside></div></div><section class=\"tv-market-area\"><hr><span class=\"eyebrow\">Live predictions</span><h2>Prediction market</h2><div class=\"tv-market-strip\">").concat(tvMarkets(), "</div></section>") : view === 'host' ? hostView() : playerView();
  root.innerHTML = (notice ? "<p class=\"notice\">".concat(esc(notice), "</p>") : '') + content;
  var _iterator = _createForOfIteratorHelper(hostDrafts),
    _step;
  try {
    var _loop = function _loop() {
      var d = _step.value;
      var form = _toConsumableArray(root.querySelectorAll('form[data-draft]')).find(function (f) {
        return f.dataset.draft === d.id;
      });
      if (!form) return 1; // continue
      var _iterator3 = _createForOfIteratorHelper(d.fields),
        _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
          var item = _step3.value;
          var input = form.elements[item.name];
          if (input) {
            input.value = item.value;
            if (item.focused) input.focus();
          }
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
    };
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      if (_loop()) continue;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  var answerForm = root.querySelector('form[data-casual-question]');
  if (answerForm && answerDraft && answerForm.dataset.casualQuestion === answerDraft.question) {
    answerForm.elements.answer.value = answerDraft.value;
    if (answerDraft.focused) answerForm.elements.answer.focus();
  }
  var history = root.querySelector('details[data-history]');
  if (history && historyOpen) history.open = true;
  root.querySelectorAll('details[data-settled]').forEach(function (d) {
    if (expanded.has(d.dataset.settled)) d.open = true;
  });
  var _iterator2 = _createForOfIteratorHelper(drafts),
    _step2;
  try {
    var _loop2 = function _loop2() {
      var d = _step2.value;
      var form = _toConsumableArray(root.querySelectorAll('form[data-market]')).find(function (f) {
        return f.dataset.market === d.id;
      });
      if (!form) return 1; // continue
      form.elements.option.value = d.option;
      form.elements.amount.value = d.amount;
      syncPredictionButtons(form);
      updateWagerPreview(form);
      if (d.focus && form.elements[d.focus]) form.elements[d.focus].focus();
    };
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      if (_loop2()) continue;
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
}
function updateTimers() {
  var _state$game2;
  var el = document.getElementById('countdown');
  if (el && (state === null || state === void 0 || (_state$game2 = state.game) === null || _state$game2 === void 0 ? void 0 : _state$game2.phase) === 'countdown') el.textContent = Math.max(0, Math.ceil((state.game.startsAt - Date.now()) / 1000)) + '…';
  document.querySelectorAll('[data-message-end]').forEach(function (node) {
    var seconds = Math.max(0, Math.ceil((Number(node.dataset.messageEnd) - Date.now()) / 1000)),
      hours = Math.floor(seconds / 3600),
      minutes = Math.floor(seconds % 3600 / 60);
    node.textContent = "".concat(hours ? hours + ':' : '').concat(hours ? String(minutes).padStart(2, '0') : minutes, ":").concat(String(seconds % 60).padStart(2, '0'));
  });
  document.querySelectorAll('[data-closes-at]').forEach(function (node) {
    var seconds = Math.max(0, Math.ceil((Number(node.dataset.closesAt) - Date.now()) / 1000)),
      hours = Math.floor(seconds / 3600),
      minutes = Math.floor(seconds % 3600 / 60),
      remain = seconds % 60;
    node.textContent = seconds ? "Closes in ".concat(hours ? hours + ':' : '').concat(hours ? String(minutes).padStart(2, '0') : minutes, ":").concat(String(remain).padStart(2, '0')) : 'Closing betting…';
  });
}
setInterval(updateTimers, 250);
if (view === 'tv') setInterval(function () {
  if (!state) return;
  tvPage++;
  render();
  updateTimers();
}, 10000);
