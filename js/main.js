(function () {
  'use strict';

  // DDI + DDD + telefone, somente números.
  const WHATSAPP_COMERCIAL = '5522992362477';
  // Opções do formulário centralizadas para facilitar a manutenção.
  const FORM_OPTIONS = {
    experiencia: ['Menos de 1 ano', 'De 1 a 3 anos', 'De 3 a 5 anos', 'Mais de 5 anos'],
    cursos: ['Ainda não, mas desejo começar.', 'Sim, mas quero estruturar melhor.', 'Sim, quero expandir minha empresa de educação.'],
    faturamento: ['Até R$ 3.000', 'De R$ 3.001 a R$ 5.000', 'De R$ 5.001 a R$ 10.000', 'De R$ 10.001 a R$ 20.000', 'Acima de R$ 20.000', 'Prefiro não informar']
  };

  const form = document.getElementById('application-form');
  if (form) {
    Object.keys(FORM_OPTIONS).forEach(function (name) {
      const select = form.elements.namedItem(name);
      FORM_OPTIONS[name].forEach(function (label) {
        const option = document.createElement('option');
        option.value = label;
        option.textContent = label;
        select.appendChild(option);
      });
    });

    const fields = ['nome', 'email', 'telefone', 'instagram', 'cidade', 'estado', 'experiencia', 'cursos', 'faturamento', 'objetivo', 'consentimento'];
    const status = document.getElementById('application-status');
    const errors = {
      nome: 'Informe seu nome completo.',
      email: 'Informe um endereço de e-mail válido.',
      telefone: 'Informe um telefone válido com DDD, por exemplo (22) 99999-9999.',
      instagram: 'Informe seu Instagram profissional.',
      cidade: 'Informe sua cidade.',
      estado: 'Informe a sigla do seu estado, por exemplo RJ.',
      experiencia: 'Selecione seu tempo de atuação.',
      cursos: 'Selecione uma opção sobre os cursos.',
      faturamento: 'Selecione uma faixa ou prefira não informar.',
      objetivo: 'Conte qual é seu maior objetivo como educadora.',
      consentimento: 'Para continuar, autorize o contato e concorde com a política de privacidade.'
    };

    function phoneDigits(value) {
      let digits = value.replace(/\D/g, '');
      if ((digits.length === 12 || digits.length === 13) && digits.startsWith('55')) digits = digits.slice(2);
      return digits;
    }

    function validate(name) {
      const field = form.elements.namedItem(name);
      const value = field.type === 'checkbox' ? field.checked : field.value.trim();
      let valid = Boolean(value);
      if (name === 'nome') valid = typeof value === 'string' && value.split(/\s+/).filter(Boolean).length >= 2;
      if (name === 'email') valid = Boolean(value) && !field.validity.typeMismatch;
      if (name === 'telefone') valid = typeof value === 'string' && /^[\d\s()+.\-]+$/.test(value) && /^[1-9]\d{9,10}$/.test(phoneDigits(value));
      if (name === 'estado') valid = typeof value === 'string' && /^(AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO)$/i.test(value);
      field.setAttribute('aria-invalid', String(!valid));
      document.getElementById('error-' + name).textContent = valid ? '' : errors[name];
      return valid;
    }

    fields.forEach(function (name) {
      const field = form.elements.namedItem(name);
      field.addEventListener(field.type === 'checkbox' || field.tagName === 'SELECT' ? 'change' : 'input', function () {
        if (field.getAttribute('aria-invalid') === 'true') validate(name);
        status.textContent = '';
      });
    });
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const invalid = fields.filter(function (name) { return !validate(name); });
      if (invalid.length) {
        status.textContent = 'Revise os campos indicados antes de continuar.';
        form.elements.namedItem(invalid[0]).focus();
        return;
      }
      if (!/^\d{12,15}$/.test(WHATSAPP_COMERCIAL)) {
        status.textContent = 'O contato comercial ainda não está configurado. Tente novamente mais tarde.';
        return;
      }
      const value = function (name) { return form.elements.namedItem(name).value.trim(); };
      const message = [
        'Aplicação — Escolhidas Nails Experience 2027', '',
        'Nome: ' + value('nome'),
        'E-mail: ' + value('email'),
        'WhatsApp com DDD: ' + value('telefone'),
        'Instagram profissional: ' + value('instagram'),
        'Cidade e estado: ' + value('cidade') + ' / ' + value('estado').toUpperCase(),
        'Tempo de atuação: ' + value('experiencia'),
        'Já ministra cursos: ' + value('cursos'),
        'Faturamento mensal: ' + value('faturamento'),
        'Maior objetivo como educadora: ' + value('objetivo'),
        '', 'Autorizo o tratamento dos meus dados pessoais para análise da minha aplicação e contato comercial. Li e concordo com a Política de Privacidade.'
      ].join('\n');
      status.textContent = 'Confira e confirme o envio da mensagem no WhatsApp.';
      window.location.href = 'https://wa.me/' + WHATSAPP_COMERCIAL + '?text=' + encodeURIComponent(message);
    });
  }

  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    var button = item.querySelector('button');
    var panel = document.getElementById(button.getAttribute('aria-controls'));
    button.addEventListener('click', function () {
      var shouldOpen = button.getAttribute('aria-expanded') !== 'true';
      faqItems.forEach(function (other) {
        var otherButton = other.querySelector('button');
        otherButton.setAttribute('aria-expanded', 'false');
        document.getElementById(otherButton.getAttribute('aria-controls')).hidden = true;
        other.classList.remove('is-open');
      });
      if (shouldOpen) {
        button.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
        item.classList.add('is-open');
      }
    });
  });

  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-reveal');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    document.querySelectorAll('[data-reveal]').forEach(function (element) { observer.observe(element); });
  }
}());
