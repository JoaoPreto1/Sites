// Mostra os erros da API junto de cada campo e um resumo no topo do formulário
export function clearErrors(form, box) {
  if (box) {
    box.hidden = true;
    box.textContent = '';
  }
  form.querySelectorAll('[data-error]').forEach((el) => (el.textContent = ''));
  form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
}

export function showErrors(form, box, err) {
  const details = err.details ?? [];
  let first = null;
  for (const { field, message } of details) {
    const key = field.replace(/\[\d+\]$/, '');
    const slot = form.querySelector(`[data-error="${key}"]`);
    if (slot && !slot.textContent) slot.textContent = message;
    const input = form.querySelector(`[name="${key}"]`);
    if (input) {
      input.setAttribute('aria-invalid', 'true');
      first ??= input;
    }
  }
  if (box) {
    const lista = details.map((d) => d.message);
    box.textContent = !lista.length ? err.message : lista[0] === err.message ? `${lista.join('. ')}.` : `${err.message}: ${lista.join('; ')}.`;
    box.hidden = false;
  }
  if (box && !first) box.tabIndex = -1;
  (first ?? box)?.focus?.();
}

// Dados de um formulário como objeto (as caixas com o mesmo nome viram lista)
export function formData(form) {
  const data = {};
  for (const el of form.elements) {
    if (!el.name || el.disabled || el.type === 'submit' || el.type === 'button') continue;
    if (el.type === 'checkbox') {
      if (form.querySelectorAll(`[name="${el.name}"]`).length > 1) {
        data[el.name] ??= [];
        if (el.checked) data[el.name].push(el.value);
      } else data[el.name] = el.checked;
    } else if (el.type === 'radio') {
      if (el.checked) data[el.name] = el.value;
    } else data[el.name] = el.value.trim();
  }
  return data;
}

// Envia, bloqueia o botão enquanto espera e mostra os erros no sítio certo
export async function submit(form, fn) {
  const box = form.querySelector('.form__erro');
  const btn = form.querySelector('[type="submit"]');
  clearErrors(form, box);
  btn?.setAttribute('disabled', '');
  try {
    return await fn(formData(form));
  } catch (err) {
    showErrors(form, box, err);
    return undefined;
  } finally {
    btn?.removeAttribute('disabled');
  }
}
