/* Welcome chat of automations.life: fixed answers with buttons (it is not an AI) that take the visitor to the right solution or to WhatsApp.
   On a phone it opens by itself once per visit; on a wider screen it waits behind its button. It stores nothing about the person. */
(function () {
  var WA = 'https://wa.me/573233864086?text=';
  var TEXT = {
    es: {
      open: 'Chatea con nosotros', title: 'automations.life', note: 'Asistente con respuestas automáticas', close: 'Cerrar el chat', back: 'Volver al inicio', person: 'Hablar con una persona',
      start: '¡Hola! 👋 ¿Qué quieres mejorar en tu negocio?',
      store: 'Tengo {unaTienda}', clinic: 'Tengo un consultorio', money: 'Me deben dinero', other: 'Otra cosa',
      storeText: '{producto} atiende a tus clientes por chat con tu inventario: dice si hay el producto, cuánto cuesta, cotiza y pasa la venta a tu vendedor.',
      storeSee: 'Ver {producto}', storeAsk: 'Hablar con un asesor',
      clinicText: 'El Agente de Agendamiento atiende a tus pacientes, confirma citas y envía recordatorios.', clinicAsk: 'Quiero saber más',
      moneyText: 'El Agente de Cobro de Cartera hace los recordatorios y el seguimiento de lo que te deben.', moneyAsk: 'Quiero saber más',
      otherText: 'Cuéntanos tu proceso y miramos cómo automatizarlo.',
      waStore: 'Hola, tengo {unaTienda} y quiero saber de {producto}.', waClinic: 'Hola, tengo un consultorio y quiero saber del Agente de Agendamiento.',
      waMoney: 'Hola, quiero saber del Agente de Cobro de Cartera.', waOther: 'Hola, quiero automatizar un proceso de mi negocio.'
    },
    en: {
      open: 'Chat with us', title: 'automations.life', note: 'Assistant with automatic answers', close: 'Close the chat', back: 'Back to the start', person: 'Talk to a person',
      start: 'Hi! 👋 What do you want to improve in your business?',
      store: 'I have a store', clinic: 'I have a medical office', money: 'People owe me money', other: 'Something else',
      storeText: 'Automations Retail serves your customers by chat with your inventory: it says whether you have the product and its price, quotes and hands the sale to your salesperson.',
      storeSee: 'See Automations Retail', storeAsk: 'Talk to an advisor',
      clinicText: 'The Scheduling Agent serves your patients, confirms appointments and sends reminders.', clinicAsk: 'Tell me more',
      moneyText: 'The Collections Agent sends reminders and follows up on what you are owed.', moneyAsk: 'Tell me more',
      otherText: 'Tell us about your process and we will see how to automate it.',
      waStore: 'Hi, I have a store and I want to know about Automations Retail.', waClinic: 'Hi, I have a medical office and I want to know about the Scheduling Agent.',
      waMoney: 'Hi, I want to know about the Collections Agent.', waOther: 'Hi, I want to automate a process in my business.'
    }
  };
  function T(k) { var t = (TEXT[document.documentElement.lang] || TEXT.es)[k]; return window.AL ? AL.fill(t) : t; }

  var css = document.createElement('style');
  css.textContent = '.al-open{position:fixed;right:1rem;bottom:1rem;z-index:200;min-height:3rem;border:0;border-radius:2rem;padding:.7rem 1.2rem;font:700 1rem var(--font);color:#fff;background:var(--gradient-primary);box-shadow:0 0 20px rgba(154,60,245,.35);cursor:pointer}'
    + '.al-box{position:fixed;z-index:201;left:0;right:0;bottom:0;max-height:75vh;max-height:75dvh;display:flex;flex-direction:column;background:#fff;color:var(--color-text);border:1px solid rgba(154,60,245,.3);border-radius:18px 18px 0 0;box-shadow:0 -8px 40px rgba(26,16,51,.25);overflow:hidden}'
    + '.al-box[hidden],.al-open[hidden]{display:none}'
    + '.al-head{display:flex;align-items:center;justify-content:space-between;gap:.5rem;padding:.6rem .6rem .6rem 1rem;background:var(--color-primary);color:#fff;line-height:1.3}'
    + '.al-head small{display:block;font-size:.75rem}.al-x{min-width:2.75rem;min-height:2.75rem;border:0;background:transparent;color:#fff;font-size:1.5rem;cursor:pointer}'
    + '.al-log{overflow-y:auto;padding:.8rem 1rem;display:flex;flex-direction:column;gap:.5rem}'
    + '.al-msg{max-width:90%;padding:.6rem .8rem;border-radius:12px;background:var(--color-card);overflow-wrap:anywhere}.al-me{align-self:flex-end;background:rgba(154,60,245,.12)}'
    + '.al-opts{display:flex;flex-wrap:wrap;gap:.5rem;padding:.8rem 1rem 1rem;border-top:1px solid var(--color-border)}'
    + '.al-opts>*{min-height:2.75rem;display:inline-flex;align-items:center;border:1px solid var(--color-primary);border-radius:2rem;padding:.4rem 1rem;background:#fff;color:var(--color-primary);font:700 .95rem var(--font);text-decoration:none;cursor:pointer}'
    + '.al-opts>.al-main{background:var(--color-primary);color:#fff}'
    + '@media (min-width:640px){.al-box{left:auto;right:1rem;bottom:1rem;width:23rem;border-radius:18px}}';
  document.head.appendChild(css);

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  var open = el('button', 'al-open'); open.type = 'button';
  var box = el('div', 'al-box'); box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Chat');
  var head = el('div', 'al-head'), name = el('div'), x = el('button', 'al-x', '×'), log = el('div', 'al-log'), opts = el('div', 'al-opts');
  x.type = 'button'; log.setAttribute('aria-live', 'polite');
  head.appendChild(name); head.appendChild(x); box.appendChild(head); box.appendChild(log); box.appendChild(opts);
  document.body.appendChild(open); document.body.appendChild(box);

  function say(text, mine) { log.appendChild(el('div', 'al-msg' + (mine ? ' al-me' : ''), text)); log.scrollTop = log.scrollHeight; }
  function button(label, action, main) { var b = el('button', main ? 'al-main' : '', label); b.type = 'button'; b.onclick = action; opts.appendChild(b); }
  function link(label, href, main, outside) { var a = el('a', main ? 'al-main' : '', label); a.href = href; if (outside) { a.target = '_blank'; a.rel = 'noopener'; } opts.appendChild(a); }
  function choices() {
    opts.textContent = '';
    [['store', 'storeText'], ['clinic', 'clinicText'], ['money', 'moneyText'], ['other', 'otherText']].forEach(function (c) { button(T(c[0]), function () { answer(c[0]); }, c[0] === 'store'); });
  }
  function answer(which) {
    say(T(which), true); say(T(which + 'Text')); opts.textContent = '';
    if (which === 'store') { if (!/retail(\.html)?$/.test(location.pathname)) link(T('storeSee'), 'retail.html', true); link(T('storeAsk'), WA + encodeURIComponent(T('waStore')), false, true); }
    else if (which === 'other') link(T('person'), WA + encodeURIComponent(T('waOther')), true, true);
    else link(T(which + 'Ask'), WA + encodeURIComponent(T(which === 'clinic' ? 'waClinic' : 'waMoney')), true, true);
    button(T('back'), start);
  }
  function labels() { open.textContent = '💬 ' + T('open'); x.setAttribute('aria-label', T('close')); name.textContent = ''; name.appendChild(el('strong', '', T('title'))); name.appendChild(el('small', '', T('note'))); }
  function start() { log.textContent = ''; say(T('start')); choices(); }
  function show() { labels(); if (!log.firstChild) start(); box.hidden = false; open.hidden = true; }
  function hide() { box.hidden = true; open.hidden = false; try { sessionStorage.setItem('al_chat_closed', '1'); } catch (e) {} }
  open.onclick = function () { show(); x.focus(); };
  x.onclick = function () { hide(); open.focus(); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) hide(); });
  document.addEventListener('al:lang', function () { labels(); log.textContent = ''; if (!box.hidden) start(); });
  labels();
  var closed = false; try { closed = !!sessionStorage.getItem('al_chat_closed'); } catch (e) {}
  if (!closed && window.matchMedia('(max-width: 767px)').matches) setTimeout(function () { if (box.hidden) show(); }, 900);
})();
