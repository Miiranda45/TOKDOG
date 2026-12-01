/* TOKDOG® PetShop — interações. Os dados vêm de config.js */
(function () {
  "use strict";
  var C = window.TOKDOG;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Ícones (linha, 24x24) ---------- */
  var S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  var ICONS = {
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.83 9.83 0 0 1 9.88 9.89c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41Z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" ' + S + '><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    heart: '<svg viewBox="0 0 24 24" ' + S + '><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    paw: '<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="6" cy="10" rx="2.1" ry="2.6"/><ellipse cx="18" cy="10" rx="2.1" ry="2.6"/><ellipse cx="9.4" cy="5.6" rx="2.1" ry="2.7"/><ellipse cx="14.6" cy="5.6" rx="2.1" ry="2.7"/><path d="M12 11.5c-2.6 0-5.4 3.6-5.4 6.2 0 1.6 1.2 2.6 2.7 2.6 1.1 0 1.8-.6 2.7-.6s1.6.6 2.7.6c1.5 0 2.7-1 2.7-2.6 0-2.6-2.8-6.2-5.4-6.2Z"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" ' + S + '><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    bath: '<svg viewBox="0 0 24 24" ' + S + '><path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.68 3 4 3.68 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><path d="M10 5 8 7M2 12h20M7 19v2M17 19v2"/></svg>',
    scissors: '<svg viewBox="0 0 24 24" ' + S + '><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" ' + S + '><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15v4M17 17h4M5 3v3M3.5 4.5h3"/></svg>',
    drop: '<svg viewBox="0 0 24 24" ' + S + '><path d="M12 2.7 17.7 8.3a8 8 0 1 1-11.4 0Z"/><path d="M8.5 14a3.5 3.5 0 0 0 3.5 3.5"/></svg>',
    smile: '<svg viewBox="0 0 24 24" ' + S + '><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/></svg>',
    home: '<svg viewBox="0 0 24 24" ' + S + '><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    search: '<svg viewBox="0 0 24 24" ' + S + '><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></svg>',
    chat: '<svg viewBox="0 0 24 24" ' + S + '><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg>',
    quote: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.2 6C4.4 6 3 8.2 3 11v7h7v-7H6.2c0-1.8.8-2.8 2.3-3ZM18.2 6C15.4 6 14 8.2 14 11v7h7v-7h-3.8c0-1.8.8-2.8 2.3-3Z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" ' + S + '><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    phone: '<svg viewBox="0 0 24 24" ' + S + '><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" ' + S + '><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    route: '<svg viewBox="0 0 24 24" ' + S + '><path d="m3 11 19-9-9 19-2-8-8-2z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" ' + S + '><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" ' + S + '><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.5 1.3 6.6L12 17.2l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg>',
    google: '<svg viewBox="0 0 24 24"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h5.9a5 5 0 0 1-2.2 3.3v2.8h3.5c2.1-1.9 3.3-4.7 3.3-8.1Z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-1 .7-2.3 1-3.8 1-2.9 0-5.4-2-6.3-4.6H2.1v2.8A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M5.7 14a6.6 6.6 0 0 1 0-4.1V7.1H2.1a11 11 0 0 0 0 9.8Z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.1-3.1A11 11 0 0 0 2.1 7.1l3.6 2.8C6.6 7.3 9.1 5.4 12 5.4Z"/></svg>',
    "sound-off": '<svg viewBox="0 0 24 24" ' + S + '><path d="M11 5 6 9H2v6h4l5 4zM22 9l-6 6M16 9l6 6"/></svg>',
    "sound-on": '<svg viewBox="0 0 24 24" ' + S + '><path d="M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5Z"/></svg>',
    x: '<svg viewBox="0 0 24 24" ' + S + '><path d="M18 6 6 18M6 6l12 12"/></svg>',
    "chev-l": '<svg viewBox="0 0 24 24" ' + S + '><path d="m15 18-6-6 6-6"/></svg>',
    "chev-r": '<svg viewBox="0 0 24 24" ' + S + '><path d="m9 18 6-6-6-6"/></svg>'
  };
  function icon(n) { return '<i data-icon="' + n + '" aria-hidden="true">' + (ICONS[n] || "") + "</i>"; }
  function paintIcons(root) {
    $$("i[data-icon]", root).forEach(function (el) {
      if (!el.innerHTML) { el.innerHTML = ICONS[el.dataset.icon] || ""; el.setAttribute("aria-hidden", "true"); }
    });
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- WhatsApp ---------- */
  function waLink(servico) {
    var msg = servico ? C.mensagemServico.replace("{servico}", servico) : C.mensagemPadrao;
    return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(msg);
  }

  /* ---------- Render: serviços ---------- */
  function renderServicos() {
    var html = C.servicos.map(function (s) {
      var price = s.preco ? '<p class="svc__price">' + esc(s.preco) + "</p>" : "";
      var tags = s.tags ? '<ul class="svc__tags">' + s.tags.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" : "";
      return '<article class="svc reveal' + (s.destaque ? " svc--feature" : "") + '">' +
        '<span class="svc__icon">' + icon(s.icone) + "</span>" +
        "<h3>" + esc(s.nome) + "</h3><p>" + esc(s.texto) + "</p>" + tags + price +
        '<a class="svc__link" data-wa="' + esc(s.mensagem) + '" href="#" aria-label="Agendar ' + esc(s.nome) + ' pelo WhatsApp">Agendar serviço ' + icon("arrow") + "</a></article>";
    }).join("");
    html += '<article class="svc svc--ask reveal"><span class="svc__icon">' + icon("chat") + "</span>" +
      "<div class=\"svc__body\"><h3>Outros cuidados</h3><p>Procurando algo que não está aqui? Chama a gente e conta do que seu pet precisa.</p></div>" +
      '<a class="svc__link" data-wa href="#">Falar com a equipe ' + icon("arrow") + "</a></article>";
    $("#lista-servicos").innerHTML = html;
    $("#footer-servicos").innerHTML = C.servicos.map(function (s) {
      return '<li><a href="#" data-wa="' + esc(s.mensagem) + '">' + esc(s.nome) + "</a></li>";
    }).join("");
  }

  /* ---------- Render: galeria ---------- */
  function renderGaleria() {
    $("#lista-galeria").innerHTML = C.galeria.map(function (g, i) {
      return '<button class="g-item g-item--' + (g.formato || "normal") + ' reveal" data-index="' + i + '" aria-label="Ampliar foto: ' + esc(g.alt) + '">' +
        '<picture><source srcset="' + g.src + '.webp" type="image/webp"><img src="' + g.src + '.jpg" alt="' + esc(g.alt) + '" loading="lazy" decoding="async"></picture>' +
        '<span class="g-item__zoom">' + icon("search") + "</span></button>";
    }).join("");
  }

  /* ---------- Render: avaliações ---------- */
  function renderAvaliacoes() {
    var list = C.avaliacoes;
    var html;
    if (!list || !list.length) {
      html = '<article class="review review--placeholder"><p><strong>[Espaço reservado]</strong> Adicione avaliações reais do Google em config.js.</p></article>';
    } else {
      html = list.map(function (r) {
        var stars = "";
        for (var i = 0; i < (r.estrelas || 0); i++) stars += icon("star");
        return '<article class="review reveal">' +
          '<div class="review__stars" role="img" aria-label="' + r.estrelas + ' de 5 estrelas">' + stars + "</div>" +
          "<blockquote>“" + esc(r.texto) + "”</blockquote>" +
          '<footer><span class="review__avatar" aria-hidden="true">' + esc(r.nome.charAt(0)) + "</span>" +
          '<span class="review__who"><strong>' + esc(r.nome) + "</strong><span>" + ICONS.google + " Avaliação no Google · " + esc(r.quando) + "</span></span></footer></article>";
      }).join("");
    }
    $("#lista-avaliacoes").innerHTML = html;
    if (C.notaMedia) {
      var n = $("#nota-media");
      n.hidden = false;
      n.textContent = "Nota média " + String(C.notaMedia).replace(".", ",") + " de 5 no Google";
    }
  }

  /* ---------- Contato ---------- */
  function renderContato() {
    var e = C.endereco, q = encodeURIComponent(e.completo);
    $("#end-texto").innerHTML = esc(e.linha1) + "<br>" + esc(e.linha2);
    $("#footer-end").innerHTML = esc(e.linha1) + "<br>" + esc(e.linha2);
    var tel = "tel:+" + C.whatsapp;
    $("#tel-link").href = tel; $("#tel-link").textContent = C.telefoneExibicao + " · WhatsApp";
    $("#footer-tel").href = tel; $("#footer-tel").textContent = C.telefoneExibicao;
    $("#horarios").innerHTML = C.horarios
      ? C.horarios.map(function (h) { return "<strong>" + esc(h[0]) + ":</strong> " + esc(h[1]); }).join("<br>")
      : "Consulte os horários pelo WhatsApp";
    $("#mapa").src = "https://www.google.com/maps?q=" + q + "&output=embed";
    $("#como-chegar").href = "https://www.google.com/maps/dir/?api=1&destination=" + q;
    $("#ano").textContent = new Date().getFullYear();
  }

  function wireLinks() {
    $$("[data-wa]").forEach(function (a) {
      a.href = waLink(a.getAttribute("data-wa"));
      a.target = "_blank"; a.rel = "noopener";
    });
    $$("[data-social]").forEach(function (a) { a.href = C.redes[a.dataset.social]; });
  }

  /* ---------- Header + menu ---------- */
  function initHeader() {
    var header = $(".header"), burger = $(".burger"), menu = $("#menu-mobile");
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 20); };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

    function setMenu(open) {
      burger.setAttribute("aria-expanded", open);
      burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", !open);
      document.body.classList.toggle("menu-open", open);
    }
    burger.addEventListener("click", function () { setMenu(burger.getAttribute("aria-expanded") !== "true"); });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 1080) setMenu(false); });

    // link ativo
    var links = $$(".nav a");
    var ids = ["inicio", "servicos", "galeria", "avaliacoes", "contato"];
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) links.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id); });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      ids.forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
    }
  }

  /* ---------- Reveal ---------- */
  function initReveal() {
    var els = $$(".reveal");
    if (reduce || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, sibs = el.parentElement ? $$(":scope > .reveal", el.parentElement) : [];
        el.style.transitionDelay = Math.min(sibs.indexOf(el), 5) * 70 + "ms";
        el.classList.add("is-in"); io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Contador ---------- */
  function initCounter() {
    var el = $(".reviews__num"); if (!el || reduce || !("IntersectionObserver" in window)) return;
    var target = C.totalAvaliacoes; el.textContent = target;
    var io = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return; io.disconnect();
      var t0 = performance.now(), d = 1400;
      (function step(t) {
        var p = Math.min((t - t0) / d, 1); el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    }, { threshold: .6 });
    io.observe(el);
  }

  /* ---------- Lightbox ---------- */
  function initLightbox() {
    var lb = $(".lightbox"), img = $("img", lb), cap = $("figcaption", lb), idx = 0, last;
    function show(i) {
      idx = (i + C.galeria.length) % C.galeria.length;
      var g = C.galeria[idx];
      img.src = g.src + ".jpg"; img.alt = g.alt; cap.textContent = g.alt;
    }
    function open(i) {
      last = document.activeElement; show(i); lb.hidden = false;
      requestAnimationFrame(function () { lb.classList.add("is-open"); });
      document.body.style.overflow = "hidden"; $(".lightbox__close").focus();
    }
    function close() {
      lb.classList.remove("is-open"); document.body.style.overflow = "";
      setTimeout(function () { lb.hidden = true; }, reduce ? 0 : 300);
      if (last) last.focus();
    }
    $("#lista-galeria").addEventListener("click", function (e) {
      var b = e.target.closest(".g-item"); if (b) open(+b.dataset.index);
    });
    $(".lightbox__close").addEventListener("click", close);
    $(".lightbox__prev").addEventListener("click", function () { show(idx - 1); });
    $(".lightbox__next").addEventListener("click", function () { show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
    // swipe no celular
    var x0 = null;
    lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); x0 = null;
    });
  }

  /* ---------- Vídeo da seção Sobre ---------- */
  function initVideo() {
    var v = $("#video-sobre"); if (!v) return;
    var bS = $(".video-btn--sound"), bP = $(".video-btn--play"), userPaused = false;
    function setIcon(btn, name) { var i = $("i", btn); i.dataset.icon = name; i.innerHTML = ICONS[name]; }
    function syncPlay() { var p = v.paused; setIcon(bP, p ? "play" : "pause"); bP.setAttribute("aria-label", p ? "Reproduzir vídeo" : "Pausar vídeo"); }
    v.addEventListener("play", syncPlay); v.addEventListener("pause", syncPlay);
    bP.addEventListener("click", function () { if (v.paused) { userPaused = false; v.play(); } else { userPaused = true; v.pause(); } });
    bS.addEventListener("click", function () {
      v.muted = !v.muted; if (!v.muted && v.paused) v.play();
      setIcon(bS, v.muted ? "sound-off" : "sound-on");
      bS.setAttribute("aria-pressed", !v.muted); bS.setAttribute("aria-label", v.muted ? "Ativar som do vídeo" : "Desativar som do vídeo");
    });
    syncPlay();
    if (reduce) { setIcon(bP, "play"); bP.setAttribute("aria-label", "Reproduzir vídeo"); return; }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { if (!userPaused) { v.preload = "auto"; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } }
        else if (!v.paused) v.pause();
      }, { threshold: .35 }).observe(v);
    }
  }

  /* ---------- Tooltip do WhatsApp aparece uma vez ---------- */
  function initWaTip() {
    var wa = $(".wa-float");
    setTimeout(function () { wa.classList.add("show-tip"); setTimeout(function () { wa.classList.remove("show-tip"); }, 3500); }, 4000);
  }

  renderServicos(); renderGaleria(); renderAvaliacoes(); renderContato();
  paintIcons(document); wireLinks();
  initHeader(); initReveal(); initCounter(); initLightbox(); initVideo(); initWaTip();
})();
