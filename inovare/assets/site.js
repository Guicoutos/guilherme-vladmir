(function () {
  var NAV = [
    ['home', 'Início', 'index.html'],
    ['clinica', 'A Clínica', 'clinica.html'],
    ['especialidades', 'Especialidades', 'especialidades.html'],
    ['equipe', 'Equipe', 'equipe.html'],
    ['depoimentos', 'Depoimentos', 'depoimentos.html'],
    ['blog', 'Blog', 'blog.html'],
    ['contato', 'Contato', 'contato.html']
  ];
  var WA = 'https://wa.me/5511940028922';
  var active = document.body.getAttribute('data-page') || 'home';

  var logo = '<svg width="42" height="42" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="13" fill="#1F5C50"></rect><path d="M10.5 18.5c3 6.8 16 6.8 19 0" stroke="#F7F3EC" stroke-width="2.8" stroke-linecap="round" fill="none"></path><circle cx="28" cy="12" r="3.4" fill="#D9F26B"></circle></svg>';

  var desktopLinks = NAV.map(function (i) {
    var on = i[0] === active;
    return '<a href="' + i[2] + '" class="nl"' + (on ? ' aria-current="page"' : '') +
      ' style="text-decoration:none;font-size:15px;font-weight:' + (on ? '700' : '500') +
      ';color:' + (on ? '#13302B' : '#3E524D') + ';padding:10px 14px;border-radius:999px;background:' +
      (on ? '#DCE8E1' : 'transparent') + '">' + i[1] + '</a>';
  }).join('');

  var mobileLinks = NAV.map(function (i) {
    var on = i[0] === active;
    return '<a href="' + i[2] + '" class="nl"' + (on ? ' aria-current="page"' : '') +
      ' style="text-decoration:none;display:flex;justify-content:space-between;align-items:center;font-size:19px;font-weight:' +
      (on ? '700' : '500') + ';color:#13302B;padding:15px 14px;border-radius:14px;background:' +
      (on ? '#DCE8E1' : 'transparent') + '">' + i[1] + '<span aria-hidden="true" style="color:#7FA597">→</span></a>';
  }).join('');

  var header =
    '<header class="cq" style="width:100%;font-family:Manrope,system-ui,sans-serif;color:#13302B;position:relative;z-index:20">' +
    '<div class="on-dark" style="background:#13302B;color:#E7EFE9;font-size:13px"><div class="pad-s" style="max-width:1240px;margin:0 auto;padding:0 32px;height:40px;display:flex;align-items:center;justify-content:space-between;gap:16px">' +
    '<div style="display:flex;align-items:center;gap:22px">' +
    '<span style="display:flex;align-items:center;gap:8px"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#D9F26B" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>Seg–sex 8h às 20h · Sáb 8h às 13h</span>' +
    '<span class="hide-s" style="display:flex;align-items:center;gap:8px"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#D9F26B" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"></path><circle cx="12" cy="9.5" r="2.5"></circle></svg>Rua das Acácias, 420 · Vila Mariana, São Paulo</span>' +
    '</div><a href="tel:+551140028922" class="lnk hide-s" style="color:#F7F3EC;font-weight:600">(11) 4002-8922</a></div></div>' +
    '<div style="background:rgba(247,243,236,0.94);border-bottom:1px solid #E3DCCF;backdrop-filter:blur(10px)"><div class="pad-s" style="max-width:1240px;margin:0 auto;padding:0 32px;height:88px;display:flex;align-items:center;justify-content:space-between;gap:24px">' +
    '<a href="index.html" aria-label="Inovare Odontologia — página inicial" style="display:flex;align-items:center;gap:12px;text-decoration:none;color:#13302B">' + logo +
    '<span style="display:flex;flex-direction:column;line-height:1"><span class="serif" style="font-size:31px;letter-spacing:-0.02em">inovare</span><span style="font-size:9.5px;font-weight:700;letter-spacing:0.3em;margin-top:3px;color:#1F5C50">ODONTOLOGIA</span></span></a>' +
    '<nav class="nav-d" aria-label="Principal" style="display:flex;align-items:center;gap:2px">' + desktopLinks + '</nav>' +
    '<div style="display:flex;align-items:center;gap:10px">' +
    '<a href="contato.html" class="btn btn-p" style="display:inline-flex;align-items:center;gap:8px;height:48px;padding:0 22px;border-radius:999px;background:#1F5C50;color:#F7F3EC;font-weight:700;font-size:15px">Agendar<span class="arw" aria-hidden="true">→</span></a>' +
    '<button class="nav-m" id="menuBtn" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="mobileMenu" style="width:48px;height:48px;border-radius:14px;border:1px solid #D5CDBE;background:#FFFFFF;align-items:center;justify-content:center;cursor:pointer;color:#13302B">' +
    '<svg data-ic-closed width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg>' +
    '<svg data-ic-open width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" style="display:none"><path d="M6 6l12 12M18 6L6 18"></path></svg>' +
    '</button></div></div></div>' +
    '<div class="nav-m" id="mobileMenu" style="display:none;flex-direction:column;background:#F7F3EC;border-bottom:1px solid #E3DCCF;padding:12px 20px 28px;gap:4px">' + mobileLinks +
    '<div style="display:flex;gap:10px;margin-top:16px"><a href="contato.html" class="btn btn-p" style="flex:1;height:52px;border-radius:999px;background:#1F5C50;color:#F7F3EC;font-weight:700;display:flex;align-items:center;justify-content:center">Agendar avaliação</a>' +
    '<a href="' + WA + '" aria-label="Conversar no WhatsApp" class="btn btn-a" style="width:52px;height:52px;border-radius:999px;background:#D9F26B;color:#13302B;display:flex;align-items:center;justify-content:center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.4-4.2A8 8 0 1 1 8.6 19z"></path><path d="M9 9.5c.5 2.6 2.4 4.6 5 5.2l1.2-1.4-2-1-1 .8c-1-.5-1.8-1.3-2.2-2.3l.8-1-1-2z"></path></svg></a></div>' +
    '<p style="margin:14px 0 0;font-size:13px;color:#4A5E59">Seg–sex 8h às 20h · Sáb 8h às 13h · (11) 4002-8922</p></div></header>';

  var soc = function (label, path) {
    return '<a href="#" aria-label="' + label + '" class="btn btn-a" style="width:44px;height:44px;border-radius:14px;background:#1F5C50;color:#F7F3EC;display:flex;align-items:center;justify-content:center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' + path + '</svg></a>';
  };

  var footer =
    '<footer class="cq on-dark" style="width:100%;background:#13302B;color:#C9D8D1;font-family:Manrope,system-ui,sans-serif;font-size:15px;line-height:1.6;position:relative;overflow:hidden">' +
    '<svg aria-hidden="true" width="520" height="520" viewBox="0 0 520 520" style="position:absolute;right:-160px;top:-200px;opacity:0.5"><circle cx="260" cy="260" r="200" fill="none" stroke="#1F5C50" stroke-width="80"></circle></svg>' +
    '<div class="pad-s" style="position:relative;max-width:1240px;margin:0 auto;padding:72px 32px 0"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:40px 48px">' +
    '<div style="display:flex;flex-direction:column;gap:18px;min-width:0"><div style="display:flex;align-items:center;gap:12px"><svg width="42" height="42" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="13" fill="#F7F3EC"></rect><path d="M10.5 18.5c3 6.8 16 6.8 19 0" stroke="#1F5C50" stroke-width="2.8" stroke-linecap="round" fill="none"></path><circle cx="28" cy="12" r="3.4" fill="#D9F26B"></circle></svg>' +
    '<span style="display:flex;flex-direction:column;line-height:1;color:#F7F3EC"><span class="serif" style="font-size:31px">inovare</span><span style="font-size:9.5px;font-weight:700;letter-spacing:0.3em;margin-top:3px;color:#D9F26B">ODONTOLOGIA</span></span></div>' +
    '<p style="margin:0;max-width:300px">Odontologia de alto padrão, com tempo para ouvir você. Da primeira consulta à manutenção do sorriso.</p>' +
    '<div style="display:flex;gap:10px">' +
    soc('Instagram da Inovare', '<rect x="3.5" y="3.5" width="17" height="17" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.2" cy="6.8" r="0.9" fill="currentColor"></circle>') +
    soc('Canal da Inovare no YouTube', '<rect x="2.5" y="5.5" width="19" height="13" rx="4"></rect><path d="M10 9.2v5.6l4.8-2.8z"></path>') +
    soc('Página da Inovare no LinkedIn', '<rect x="3.5" y="3.5" width="17" height="17" rx="4"></rect><path d="M8 10.5V16M8 7.8v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.3-2.6s2.2.9 2.2 2.6V16"></path>') +
    '</div></div>' +
    '<nav aria-label="Mapa do site" style="display:flex;flex-direction:column;gap:10px"><h2 style="margin:0 0 6px;font-size:12px;letter-spacing:0.16em;color:#D9F26B;font-weight:700">MAPA DO SITE</h2>' +
    '<a href="index.html" class="lnk" style="color:#E7EFE9">Início</a><a href="clinica.html" class="lnk" style="color:#E7EFE9">A Clínica</a><a href="equipe.html" class="lnk" style="color:#E7EFE9">Equipe</a><a href="depoimentos.html" class="lnk" style="color:#E7EFE9">Depoimentos</a><a href="blog.html" class="lnk" style="color:#E7EFE9">Blog</a><a href="contato.html" class="lnk" style="color:#E7EFE9">Contato e agendamento</a></nav>' +
    '<nav aria-label="Especialidades" style="display:flex;flex-direction:column;gap:10px"><h2 style="margin:0 0 6px;font-size:12px;letter-spacing:0.16em;color:#D9F26B;font-weight:700">ESPECIALIDADES</h2>' +
    '<a href="especialidades.html" class="lnk" style="color:#E7EFE9">Clínica geral</a><a href="especialidades.html" class="lnk" style="color:#E7EFE9">Ortodontia</a><a href="especialidades.html" class="lnk" style="color:#E7EFE9">Implantes</a><a href="especialidades.html" class="lnk" style="color:#E7EFE9">Estética dental</a><a href="especialidades.html" class="lnk" style="color:#E7EFE9">Odontopediatria</a><a href="especialidades.html" class="lnk" style="color:#E7EFE9">Endodontia</a></nav>' +
    '<div style="display:flex;flex-direction:column;gap:12px"><h2 style="margin:0 0 6px;font-size:12px;letter-spacing:0.16em;color:#D9F26B;font-weight:700">CONTATO</h2>' +
    '<p style="margin:0;color:#E7EFE9">Rua das Acácias, 420 — Vila Mariana<br>São Paulo, SP · 04117-000</p>' +
    '<p style="margin:0"><a href="tel:+551140028922" class="lnk" style="color:#E7EFE9;font-weight:700">(11) 4002-8922</a><br><a href="' + WA + '" class="lnk" style="color:#E7EFE9">WhatsApp (11) 94002-8922</a></p>' +
    '<p style="margin:0">Seg–sex 8h às 20h<br>Sábado 8h às 13h</p></div></div>' +
    '<div style="margin-top:56px;padding:24px 0 104px;border-top:1px solid #2A4A44;display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 32px;font-size:13px;color:#A9BEB6">' +
    '<span>© <span id="yr">2026</span> Inovare Odontologia · Resp. técnico: Dr. Rafael Moura — CRO-SP 00.000 (fictício)</span>' +
    '<span style="display:flex;align-items:center;gap:8px"><span aria-hidden="true" style="width:8px;height:8px;border-radius:50%;background:#D9F26B"></span>Demonstração de portfólio: marca, pessoas, endereços e números são fictícios.</span></div></div>' +
    '<a href="' + WA + '" class="wa" aria-label="Conversar com a recepção pelo WhatsApp" style="position:fixed;right:24px;bottom:24px;z-index:50;display:flex;align-items:center;gap:10px;height:60px;padding:0 22px 0 18px;border-radius:999px;background:#D9F26B;color:#13302B;font-weight:800;font-size:15px;text-decoration:none;box-shadow:0 16px 32px -12px rgba(19,48,43,0.55);transition:transform .2s ease">' +
    '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.4-4.2A8 8 0 1 1 8.6 19z"></path><path d="M9 9.5c.5 2.6 2.4 4.6 5 5.2l1.2-1.4-2-1-1 .8c-1-.5-1.8-1.3-2.2-2.3l.8-1-1-2z"></path></svg><span class="hide-s">Fale no WhatsApp</span></a></footer>';

  var h = document.getElementById('site-header');
  var f = document.getElementById('site-footer');
  if (h) h.innerHTML = header;
  if (f) f.innerHTML = footer;

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  var btn = document.getElementById('menuBtn');
  var menu = document.getElementById('mobileMenu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var open = menu.style.display === 'flex';
      menu.style.display = open ? 'none' : 'flex';
      btn.setAttribute('aria-expanded', String(!open));
      btn.setAttribute('aria-label', open ? 'Abrir menu' : 'Fechar menu');
      btn.querySelector('[data-ic-closed]').style.display = open ? 'block' : 'none';
      btn.querySelector('[data-ic-open]').style.display = open ? 'none' : 'block';
    });
  }
})();