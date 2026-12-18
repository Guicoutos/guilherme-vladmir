/* Zeus Advogados — header, footer e menu compartilhados */
(function(){
  var NAV = [
    ['Início','index.html','home'],
    ['O Escritório','sobre.html','sobre'],
    ['Áreas de Atuação','areas.html','areas'],
    ['Equipe','equipe.html','equipe'],
    ['Artigos','blog.html','blog'],
    ['Contato','contato.html','contato']
  ];
  var WA = 'https://wa.me/';
  var active = document.body.getAttribute('data-page') || 'home';

  function logo(accent, inkColor){
    return '<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><rect x="0.75" y="0.75" width="34.5" height="34.5" fill="none" stroke="currentColor" stroke-width="1.3"></rect><path d="M10 11h16M10 25h16" stroke="currentColor" stroke-width="2.2"></path><path d="M26 11L10 25" stroke="'+accent+'" stroke-width="1.6"></path></svg>'+
      '<span style="display:flex;flex-direction:column;gap:2px"><span class="serif" style="font-size:26px;font-weight:500;line-height:1">Zeus</span><span style="font-size:10px;letter-spacing:.32em;font-weight:600">ADVOGADOS</span></span>';
  }

  function navLinks(){
    return NAV.map(function(it){
      var on = it[2] === active;
      return '<a href="'+it[1]+'" class="zn"'+(on?' aria-current="page"':'')+
        ' style="color:'+(on?'#141A17':'#3B423E')+';text-decoration:none;padding:6px 0;border-bottom:1.5px solid '+(on?'#9A4A26':'transparent')+'">'+it[0]+'</a>';
    }).join('');
  }

  function mobileLinks(){
    return NAV.map(function(it){
      var on = it[2] === active;
      return '<a href="'+it[1]+'" class="zn" style="color:'+(on?'#141A17':'#3B423E')+';text-decoration:none;font-size:18px;font-weight:600;padding:12px 0;border-bottom:1px solid #D9D2C3">'+it[0]+'</a>';
    }).join('');
  }

  var header =
    '<header style="font-family:\'Hanken Grotesk\',system-ui,sans-serif;color:#141A17;background:#F3F0E8;border-bottom:1px solid #D9D2C3;position:relative;z-index:5">'+
      '<div style="background:#12261E;color:#DCE3DE;font-size:13px"><div style="max-width:1280px;margin:0 auto;padding:8px clamp(20px,4vw,40px);display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 24px"><span>Site de demonstração · nomes, OAB, endereços e números são fictícios</span><span>Seg a sex, 9h às 18h · <a href="tel:+551130000000" style="color:#F3F0E8;text-decoration:none">(11) 3000-0000</a></span></div></div>'+
      '<div style="max-width:1280px;margin:0 auto;padding:18px clamp(20px,4vw,40px);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px 40px">'+
        '<a href="index.html" aria-label="Zeus Advogados — página inicial" style="display:flex;align-items:center;gap:12px;color:#141A17;text-decoration:none">'+logo('#9A4A26')+'</a>'+
        '<nav id="zNav" aria-label="Navegação principal" style="display:flex;flex-wrap:wrap;align-items:center;gap:4px 30px;font-size:15px;font-weight:500">'+navLinks()+'</nav>'+
        '<a href="contato.html" class="zbtn zhdr-cta" style="display:inline-flex;align-items:center;gap:10px;height:48px;padding:0 22px;background:#1D3A2F;color:#F3F0E8;font-size:15px;font-weight:600;text-decoration:none">Agendar uma reunião <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>'+
        '<button id="zMenuBtn" type="button" aria-label="Abrir menu" aria-expanded="false" style="align-items:center;justify-content:center;width:48px;height:48px;background:transparent;border:1px solid #141A17;color:#141A17;cursor:pointer"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg></button>'+
      '</div>'+
      '<div id="zMobile" style="flex-direction:column;padding:8px clamp(20px,4vw,40px) 24px;border-top:1px solid #D9D2C3">'+mobileLinks()+'<a href="contato.html" class="zbtn" style="margin-top:16px;display:inline-flex;align-items:center;justify-content:center;gap:10px;height:50px;padding:0 22px;background:#1D3A2F;color:#F3F0E8;font-size:15px;font-weight:600;text-decoration:none">Agendar uma reunião</a></div>'+
    '</header>';

  var footer =
    '<footer style="font-family:\'Hanken Grotesk\',system-ui,sans-serif;background:#12261E;color:#DCE3DE;position:relative">'+
      '<div style="max-width:1280px;margin:0 auto;padding:72px clamp(20px,4vw,40px) 32px;display:flex;flex-direction:column;gap:56px">'+
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:40px 32px">'+
          '<div style="display:flex;flex-direction:column;gap:18px"><a href="index.html" aria-label="Zeus Advogados — página inicial" style="display:flex;align-items:center;gap:12px;color:#F3F0E8;text-decoration:none">'+logo('#D9A47E')+'</a><p style="margin:0;font-size:15px;line-height:1.6;color:#B9C3BC;max-width:280px">Assessoria jurídica para pessoas e empresas, com estratégia clara e acompanhamento de perto.</p></div>'+
          '<nav aria-label="Mapa do site" style="display:flex;flex-direction:column;gap:12px;font-size:15px"><span style="font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#D9A47E;font-weight:600;margin-bottom:4px">Mapa do site</span><a class="zn" href="sobre.html" style="color:#DCE3DE;text-decoration:none">O Escritório</a><a class="zn" href="areas.html" style="color:#DCE3DE;text-decoration:none">Áreas de Atuação</a><a class="zn" href="equipe.html" style="color:#DCE3DE;text-decoration:none">Equipe</a><a class="zn" href="blog.html" style="color:#DCE3DE;text-decoration:none">Artigos</a><a class="zn" href="contato.html" style="color:#DCE3DE;text-decoration:none">Contato</a></nav>'+
          '<div style="display:flex;flex-direction:column;gap:12px;font-size:15px;line-height:1.55"><span style="font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#D9A47E;font-weight:600;margin-bottom:4px">Contato</span><span>Rua das Acácias, 410 · 9º andar<br>Jardim Paulista, São Paulo – SP</span><a class="zn" href="tel:+551130000000" style="color:#DCE3DE;text-decoration:none">(11) 3000-0000</a><a class="zn" href="mailto:contato@zeus.adv.exemplo" style="color:#DCE3DE;text-decoration:none">contato@zeus.adv.exemplo</a></div>'+
          '<div style="display:flex;flex-direction:column;gap:12px;font-size:15px;line-height:1.55"><span style="font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#D9A47E;font-weight:600;margin-bottom:4px">Atendimento</span><span>Segunda a sexta, 9h às 18h<br>Reuniões presenciais ou on-line</span><div style="display:flex;gap:10px;margin-top:6px"><a href="#" aria-label="LinkedIn (exemplo)" style="width:44px;height:44px;border:1px solid #3A5A4D;display:flex;align-items:center;justify-content:center;color:#F3F0E8"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 9h4v11H4zM6 4.5v.01M11 20v-6a3 3 0 0 1 6 0v6M11 9v11"></path></svg></a><a href="#" aria-label="Instagram (exemplo)" style="width:44px;height:44px;border:1px solid #3A5A4D;display:flex;align-items:center;justify-content:center;color:#F3F0E8"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 4h16v16H4zM12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zM17 7v.01"></path></svg></a><a href="#" aria-label="YouTube (exemplo)" style="width:44px;height:44px;border:1px solid #3A5A4D;display:flex;align-items:center;justify-content:center;color:#F3F0E8"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 6h18v12H3zM10 9.5v5l4.5-2.5z"></path></svg></a></div></div>'+
        '</div>'+
        '<div style="border-top:1px solid #2E4A3F;padding-top:24px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px 40px;font-size:13px;line-height:1.6;color:#B9C3BC"><p style="margin:0;max-width:760px">O conteúdo deste site tem caráter informativo e não constitui orientação jurídica. Cada situação exige análise individual por advogado habilitado. <strong style="color:#F3F0E8;font-weight:600">Demonstração de portfólio:</strong> escritório, pessoas, inscrições na OAB, endereços, artigos e números são fictícios.</p><p style="margin:0">© 2026 Zeus Advogados · <a class="zn" href="#" style="color:#DCE3DE;text-decoration:none">Privacidade (LGPD)</a></p></div>'+
      '</div>'+
      '<a href="'+WA+'" aria-label="Conversar pelo WhatsApp" class="zwa" style="position:fixed;right:24px;bottom:24px;z-index:20;display:flex;align-items:center;gap:10px;height:56px;padding:0 20px 0 16px;background:#1D3A2F;color:#F3F0E8;border:1px solid #3A5A4D;border-radius:28px;text-decoration:none;font-size:15px;font-weight:600;box-shadow:0 12px 30px -12px rgba(18,38,30,.6)"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D9A47E" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"></path><path d="M9.5 9.2c.3 2 1.8 3.8 3.9 4.6l1.1-1 1.6.8-.4 1.4c-3.3.3-6.6-2.8-6.9-6l1.4-.5.8 1.6z"></path></svg>WhatsApp</a>'+
    '</footer>';

  var h = document.getElementById('site-header');
  var f = document.getElementById('site-footer');
  if(h) h.innerHTML = header;
  if(f) f.innerHTML = footer;

  var btn = document.getElementById('zMenuBtn');
  var mob = document.getElementById('zMobile');
  if(btn && mob){
    btn.addEventListener('click', function(){
      var open = mob.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  }
  var yr = document.getElementById('zYear');
  if(yr) yr.textContent = new Date().getFullYear();
})();
