/**
 * Lógica do formulário de contacto (validação + envio).
 * Sem endpoint configurado, não simula o envio: informa o visitante e
 * propõe enviar por email (mailto pré-preenchido) ou telefonar.
 */

type FieldEl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const messages: Record<string, (el: FieldEl) => string | null> = {
  nome: (el) => {
    const v = el.value.trim();
    if (!v) return 'Indique o seu nome.';
    if (v.length < 2) return 'O nome deve ter pelo menos 2 caracteres.';
    return null;
  },
  email: (el) => {
    const v = el.value.trim();
    if (!v) return 'Indique o seu email.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Indique um email válido (ex.: nome@empresa.pt).';
    return null;
  },
  telefone: (el) => {
    const v = el.value.trim();
    if (!v) return null;
    const digits = v.replace(/\D/g, '');
    if (!/^[+0-9\s()-]+$/.test(v) || digits.length < 9 || digits.length > 15) return 'Indique um número de telefone válido (9 dígitos ou formato internacional).';
    return null;
  },
  assunto: (el) => (el.value ? null : 'Selecione o assunto.'),
  mensagem: (el) => {
    const v = el.value.trim();
    if (!v) return 'Escreva a sua mensagem.';
    if (v.length < 10) return 'A mensagem deve ter pelo menos 10 caracteres.';
    return null;
  },
  consentimento: (el) => ((el as HTMLInputElement).checked ? null : 'É necessário aceitar a Política de Privacidade para enviarmos uma resposta.'),
};

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

export function initContactForm() {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  if (!form) return;

  const endpoint = form.dataset.endpoint?.trim() ?? '';
  const companyEmail = form.dataset.email ?? '';
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const submitLabel = form.querySelector<HTMLElement>('[data-submit-label]')!;
  const counter = form.querySelector<HTMLElement>('[data-counter]');
  const touched = new Set<string>();

  const field = (name: string) => form.elements.namedItem(name) as FieldEl | null;

  // Pré-preencher o assunto a partir de ?assunto=
  const params = new URLSearchParams(window.location.search);
  const subjectParam = params.get('assunto');
  const subjectEl = field('assunto') as HTMLSelectElement | null;
  if (subjectParam && subjectEl) {
    const match = Array.from(subjectEl.options).find((o) => o.value === subjectParam);
    if (match) subjectEl.value = subjectParam;
    else {
      const opt = new Option(subjectParam.slice(0, 120), subjectParam.slice(0, 120), true, true);
      subjectEl.add(opt, 1);
    }
  }

  function validateField(name: string): boolean {
    const el = field(name);
    if (!el || !messages[name]) return true;
    const msg = messages[name](el);
    const errEl = form!.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
    if (errEl) errEl.textContent = msg ?? '';
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }

  function setStatus(type: 'success' | 'error' | 'info', html: string) {
    status.hidden = false;
    status.dataset.type = type;
    status.innerHTML = html;
    status.focus();
  }

  form.addEventListener('input', (e) => {
    const t = e.target as FieldEl;
    if (t.name === 'mensagem' && counter) counter.textContent = String(t.value.length);
    if (touched.has(t.name)) validateField(t.name);
  });
  form.addEventListener('focusout', (e) => {
    const t = e.target as FieldEl;
    if (!t.name || !(t.name in messages)) return;
    if (t.value || touched.has(t.name)) {
      touched.add(t.name);
      validateField(t.name);
    }
  });
  form.addEventListener('change', (e) => {
    const t = e.target as FieldEl;
    if (t.name === 'consentimento' || t.name === 'assunto') {
      touched.add(t.name);
      validateField(t.name);
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const names = Object.keys(messages);
    names.forEach((n) => touched.add(n));
    const results = names.map((n) => [n, validateField(n)] as const);
    const firstInvalid = results.find(([, ok]) => !ok);
    if (firstInvalid) {
      setStatus('error', '<strong>Verifique o formulário</strong>Há campos por preencher ou com erros. Corrija-os e tente novamente.');
      field(firstInvalid[0])?.focus();
      return;
    }

    // Honeypot: se preenchido, é spam — ignora silenciosamente
    if ((field('website') as HTMLInputElement | null)?.value) return;

    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? '').trim();

    // --- Sem serviço de envio configurado: não simular ---
    if (!endpoint) {
      const lines = [`Nome: ${get('nome')}`, `Email: ${get('email')}`];
      if (get('telefone')) lines.push(`Telefone: ${get('telefone')}`);
      lines.push('', get('mensagem'));
      const body = lines.join('\n');
      const mailto = `mailto:${companyEmail}?subject=${encodeURIComponent(`[Site] ${get('assunto')}`)}&body=${encodeURIComponent(body)}`;
      setStatus(
        'info',
        `<strong>O envio online ainda não está disponível</strong>
        A sua mensagem <u>não foi enviada</u>. Pode enviá-la agora pelo seu programa de email (os dados já ficam preenchidos) ou contactar-nos por telefone.
        <span class="status-actions">
          <a href="${escapeHtml(mailto)}">Enviar por email</a>
          <a class="alt" href="tel:+351262919023">Ligar 262 919 023</a>
          <a class="alt" href="tel:+351925466113">Ligar 925 466 113</a>
        </span>`,
      );
      return;
    }

    // --- Envio para o endpoint configurado ---
    submit.setAttribute('aria-busy', 'true');
    submit.disabled = true;
    submitLabel.textContent = 'A enviar…';
    try {
      data.delete('website');
      const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      touched.clear();
      if (counter) counter.textContent = '0';
      form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
      setStatus('success', '<strong>Mensagem enviada</strong>Obrigado pelo contacto. Responderemos com a maior brevidade possível, em dias úteis.');
    } catch {
      setStatus(
        'error',
        `<strong>Não foi possível enviar a mensagem</strong>Ocorreu um erro. Tente novamente ou contacte-nos diretamente por
        <a href="mailto:${escapeHtml(companyEmail)}">${escapeHtml(companyEmail)}</a> ou pelo 262 919 023.`,
      );
    } finally {
      submit.removeAttribute('aria-busy');
      submit.disabled = false;
      submitLabel.textContent = 'Enviar mensagem';
    }
  });
}
