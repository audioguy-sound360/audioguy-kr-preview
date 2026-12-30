/**
 * AUDIOGUY STUDIO 챗봇 백엔드 클라이언트 (프론트엔드 드롭인)
 * ---------------------------------------------------------------
 * 사용법
 *   <script src="/studio/studio-bot-client.js"></script>
 *   <script>
 *     StudioBot.configure({ baseUrl: 'https://audioguy-studio-bot.audioguy.workers.dev' });
 *     const r = await StudioBot.chat('콩쿨 촬영 1시간 얼마예요?');
 *     console.log(r.reply, r.availability);
 *   </script>
 */
(function (global) {
  'use strict';

  var DEFAULTS = {
    baseUrl: 'https://audioguy-studio-bot.audioguy.workers.dev',
    storageKey: 'agstudio_bot_session',
  };
  var cfg = Object.assign({}, DEFAULTS);
  var history = [];
  var availabilityCache = { at: 0, data: null };

  function sessionId() {
    try {
      var v = localStorage.getItem(cfg.storageKey);
      if (!v) {
        v = 's-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
        localStorage.setItem(cfg.storageKey, v);
      }
      return v;
    } catch (e) {
      return 's-' + Math.random().toString(36).slice(2, 10);
    }
  }

  function detectLocale(text) {
    if (/[\u3040-\u30ff]/.test(text)) return 'ja';
    if (/[\uac00-\ud7af]/.test(text)) return 'ko';
    return 'en';
  }

  function post(path, body) {
    return fetch(cfg.baseUrl + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }).then(function (r) { return r.json(); });
  }

  /**
   * @param {string} message  고객 질문
   * @param {object} [opts]   { locale, page, reset }
   * @returns {Promise<{reply:string, lang:string, engine:string, availability:Array, quickReplies:Array}>}
   */
  function chat(message, opts) {
    opts = opts || {};
    if (opts.reset) history = [];
    var locale = opts.locale || detectLocale(message);
    return post('/chat', {
      message: message,
      messages: history.slice(-8),
      sessionId: sessionId(),
      locale: locale,
      page: opts.page || (typeof location !== 'undefined' ? location.pathname : ''),
    }).then(function (r) {
      if (r && r.ok) {
        history.push({ role: 'user', content: message });
        history.push({ role: 'assistant', content: r.reply });
        if (history.length > 16) history = history.slice(-16);
      }
      return r;
    });
  }

  /**
   * @param {'short'|'long'|'all'} type  short=콩쿨·입시(30분 텀) / long=음반(1시간 텀, 3시간)
   */
  function availability(type, days) {
    var t = type || 'all';
    var key = t + ':' + (days || 21);
    if (availabilityCache.data && availabilityCache.key === key && Date.now() - availabilityCache.at < 60000) {
      return Promise.resolve(availabilityCache.data);
    }
    return fetch(cfg.baseUrl + '/availability?type=' + encodeURIComponent(t) + '&days=' + (days || 21))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.ok) { availabilityCache = { at: Date.now(), data: d, key: key }; }
        return d;
      });
  }

  /**
   * @param {object} payload { name, phone, email, type, ensemble, preferred, options, message, locale }
   */
  function inquiry(payload) {
    var body = Object.assign({ sessionId: sessionId() }, payload);
    if (!body.locale) body.locale = detectLocale(body.message || body.type || '');
    return post('/inquiry', body);
  }

  /**
   * 인라인 연락처 카드 제출 (POST /contact-card) — 성함 + 연락처(휴대폰 또는 이메일) + 메모(선택)
   * @param {object} payload { name, contact, note, locale, page, question, answer }
   */
  function contactCard(payload) {
    var body = Object.assign({ sessionId: sessionId() }, payload);
    if (!body.locale) body.locale = detectLocale(body.contact || body.note || '');
    return post('/contact-card', body);
  }

  function reset() { history = []; }

  global.StudioBot = {
    configure: function (o) { cfg = Object.assign({}, cfg, o); return cfg; },
    chat: chat,
    availability: availability,
    inquiry: inquiry,
    contactCard: contactCard,
    reset: reset,
    sessionId: sessionId,
    detectLocale: detectLocale,
    history: function () { return history.slice(); },
  };
}(typeof window !== 'undefined' ? window : this));
