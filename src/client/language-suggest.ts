// 语言建议：浏览器偏好的语言与当前页面不同时，在页面顶部给出一枚胶囊提示（移植自 tintdex）。
//
// 只提示、不跳转：爬虫与分享链接始终落在被请求的 URL 上。提示完全由脚本生成，
// 服务端 HTML 不包含它，因此不影响索引内容。访客切换过语言或关闭过提示后不再出现。

import {
  isLocale,
  LOCALE_PROMPTS,
  LOCALE_STORAGE_KEY,
  localePath,
  matchLocale,
  stripLocalePrefix,
  type Locale,
} from '../i18n/config';

function rememberLocale(locale: string) {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // 存储可能被禁用；跳转本身仍然会切换语言
  }
}

function hasRememberedChoice(): boolean {
  try {
    return Boolean(localStorage.getItem(LOCALE_STORAGE_KEY));
  } catch {
    // 无法读取存储时宁可不打扰
    return true;
  }
}

function buildBanner(target: Locale, current: Locale): HTMLElement {
  const prompt = LOCALE_PROMPTS[target];
  const { barePath } = stripLocalePrefix(location.pathname);

  const root = document.createElement('div');
  root.className = 'lang-suggest popover';
  root.setAttribute('role', 'region');
  root.setAttribute('aria-label', prompt.suggest);
  root.lang = target;

  const text = document.createElement('p');
  text.className = 'lang-suggest-text';
  text.textContent = prompt.suggest;

  const action = document.createElement('a');
  action.className = 'btn btn-primary btn-sm shrink-0';
  action.href = `${localePath(barePath, target)}${location.search}`;
  action.hreflang = target;
  action.textContent = prompt.action;
  action.addEventListener('click', () => rememberLocale(target));

  const dismiss = document.createElement('button');
  dismiss.type = 'button';
  dismiss.className = 'btn btn-ghost btn-icon btn-sm shrink-0';
  dismiss.setAttribute('aria-label', prompt.dismiss);
  dismiss.dataset.tooltip = prompt.dismiss;
  dismiss.dataset.tooltipSide = 'bottom';
  dismiss.innerHTML =
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
  dismiss.addEventListener('click', () => {
    rememberLocale(current);
    root.remove();
  });

  const icon = document.createElement('span');
  icon.className = 'lang-suggest-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML =
    '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>';

  root.append(icon, text, action, dismiss);
  return root;
}

/** 访客在语言菜单或页脚里主动切换语言时，同样记住选择 */
function rememberExplicitSwitches() {
  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a[hreflang][lang]');
    if (link && isLocale(link.lang)) rememberLocale(link.lang);
  });
}

export function initLanguageSuggest() {
  rememberExplicitSwitches();
  if (hasRememberedChoice()) return;

  const current = stripLocalePrefix(location.pathname).locale;
  const preferred = matchLocale(navigator.languages?.length ? navigator.languages : [navigator.language]);
  if (!preferred || preferred === current) return;

  document.body.append(buildBanner(preferred, current));
}
