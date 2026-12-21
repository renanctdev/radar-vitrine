/* Colina Fitness: comportamentos da página. JavaScript simples, sem biblioteca. */
(function () {
  'use strict';

  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WHATSAPP = 'https://wa.me/553400000000';

  /* 1. Cabeçalho: transparente sobre a foto, preto ao rolar */
  var topo = document.querySelector('.topo');
  function marcaTopo() {
    if (topo) topo.classList.toggle('escuro', window.scrollY > 40);
  }
  window.addEventListener('scroll', marcaTopo, { passive: true });
  marcaTopo();

  /* 2. Fila das salas: setas no computador */
  var fila = document.querySelector('[data-fila]');
  var anterior = document.querySelector('[data-seta="anterior"]');
  var proxima = document.querySelector('[data-seta="proxima"]');
  if (fila && anterior && proxima) {
    var passo = function () {
      var card = fila.querySelector('.sala');
      var gap = parseFloat(getComputedStyle(fila).columnGap) || 16;
      return card ? card.getBoundingClientRect().width + gap : 300;
    };
    var atualizaSetas = function () {
      var max = fila.scrollWidth - fila.clientWidth;
      anterior.disabled = fila.scrollLeft <= 2;
      proxima.disabled = fila.scrollLeft >= max - 2;
    };
    anterior.addEventListener('click', function () {
      fila.scrollBy({ left: -passo(), behavior: reduz ? 'auto' : 'smooth' });
    });
    proxima.addEventListener('click', function () {
      fila.scrollBy({ left: passo(), behavior: reduz ? 'auto' : 'smooth' });
    });
    fila.addEventListener('scroll', atualizaSetas, { passive: true });
    window.addEventListener('resize', atualizaSetas);
    atualizaSetas();
  }

  /* 3. Grade de horários: abre no dia de hoje (domingo abre na segunda) */
  var lista = document.querySelector('[data-dias]');
  if (lista) {
    var abas = Array.prototype.slice.call(lista.querySelectorAll('[role="tab"]'));
    var mostra = function (aba, foco) {
      abas.forEach(function (outra) {
        var ativa = outra === aba;
        outra.setAttribute('aria-selected', ativa ? 'true' : 'false');
        outra.tabIndex = ativa ? 0 : -1;
        var painel = document.getElementById(outra.getAttribute('aria-controls'));
        if (painel) painel.hidden = !ativa;
      });
      if (foco) aba.focus();
    };
    abas.forEach(function (aba, i) {
      aba.addEventListener('click', function () {
        mostra(aba, false);
      });
      aba.addEventListener('keydown', function (e) {
        var alvo = null;
        if (e.key === 'ArrowRight') alvo = abas[(i + 1) % abas.length];
        else if (e.key === 'ArrowLeft') alvo = abas[(i - 1 + abas.length) % abas.length];
        else if (e.key === 'Home') alvo = abas[0];
        else if (e.key === 'End') alvo = abas[abas.length - 1];
        if (alvo) {
          e.preventDefault();
          mostra(alvo, true);
        }
      });
    });
    var hoje = new Date().getDay(); // 0 = domingo, 1 = segunda ... 6 = sábado
    var indice = hoje === 0 ? 0 : hoje - 1;
    lista.hidden = false;
    mostra(abas[indice] || abas[0], false);
  }

  /* 4. Texto que acende ao rolar (cinza para branco, palavra por palavra) */
  var alvo = document.querySelector('[data-acende]');
  if (alvo && !reduz) {
    var original = alvo.textContent.replace(/\s+/g, ' ').trim();
    var palavras = original.split(' ');
    alvo.setAttribute('aria-label', original);
    alvo.textContent = '';
    var spans = palavras.map(function (palavra, i) {
      var s = document.createElement('span');
      s.textContent = palavra;
      s.setAttribute('aria-hidden', 'true');
      alvo.appendChild(s);
      if (i < palavras.length - 1) alvo.appendChild(document.createTextNode(' '));
      return s;
    });
    var DE = 90; // #5a5a5a
    var ATE = 255; // branco
    var esperando = false;
    var pinta = function () {
      esperando = false;
      var r = alvo.getBoundingClientRect();
      var vh = window.innerHeight;
      var progresso = (vh * 0.85 - r.top) / (vh * 0.4 + r.height);
      progresso = Math.max(0, Math.min(1, progresso));
      var total = spans.length;
      spans.forEach(function (s, i) {
        var f = Math.max(0, Math.min(1, progresso * (total + 1) - i));
        var c = Math.round(DE + (ATE - DE) * f);
        s.style.color = 'rgb(' + c + ',' + c + ',' + c + ')';
      });
    };
    var pede = function () {
      if (!esperando) {
        esperando = true;
        window.requestAnimationFrame(pinta);
      }
    };
    window.addEventListener('scroll', pede, { passive: true });
    window.addEventListener('resize', pede);
    pinta();
  }

  /* 5. Formulário: monta a mensagem e abre o WhatsApp (quem envia é o visitante) */
  var form = document.querySelector('[data-form]');
  if (form) {
    form.noValidate = true;
    var campoNome = form.elements['nome'];
    var campoModalidade = form.elements['modalidade'];
    var erros = {
      nome: document.getElementById('erro-nome'),
      modalidade: document.getElementById('erro-modalidade'),
      periodo: document.getElementById('erro-periodo')
    };
    var mostraErro = function (chave, texto, controle) {
      var el = erros[chave];
      if (!el) return;
      el.hidden = !texto;
      el.textContent = texto || '';
      if (controle) controle.setAttribute('aria-invalid', texto ? 'true' : 'false');
    };
    campoNome.addEventListener('input', function () {
      mostraErro('nome', '', campoNome);
    });
    campoModalidade.addEventListener('change', function () {
      mostraErro('modalidade', '', campoModalidade);
    });
    Array.prototype.forEach.call(form.querySelectorAll('input[name="periodo"]'), function (r) {
      r.addEventListener('change', function () {
        mostraErro('periodo', '');
      });
    });
    var frasePeriodo = { manhã: 'de manhã', tarde: 'à tarde', noite: 'à noite' };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nome = campoNome.value.trim();
      var modalidade = campoModalidade.value;
      var marcado = form.querySelector('input[name="periodo"]:checked');
      var primeiro = null;
      mostraErro('nome', nome ? '' : 'Escreva seu nome', campoNome);
      if (!nome) primeiro = primeiro || campoNome;
      mostraErro('modalidade', modalidade ? '' : 'Escolha a modalidade', campoModalidade);
      if (!modalidade) primeiro = primeiro || campoModalidade;
      mostraErro('periodo', marcado ? '' : 'Escolha o melhor período');
      if (!marcado) primeiro = primeiro || form.querySelector('input[name="periodo"]');
      if (primeiro) {
        primeiro.focus();
        return;
      }
      var texto =
        'Olá! Meu nome é ' + nome + '. Quero agendar uma aula experimental de ' + modalidade +
        ', de preferência ' + (frasePeriodo[marcado.value] || marcado.value) + '.';
      var url = WHATSAPP + '?text=' + encodeURIComponent(texto);
      var janela = window.open(url, '_blank', 'noopener');
      if (!janela) window.location.href = url;
    });
  }
})();
