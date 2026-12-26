/* Theme switcher: picker in the top bar, choice remembered in localStorage. */
const THEMES = [
  { value: 'default', zh: '原版深色', en: 'Original Dark' },
  { value: 'light', zh: '浅色清爽', en: 'Light Fresh' },
  { value: 'wechat', zh: '微信绿', en: 'WeChat Green' },
  { value: 'tech', zh: '科技蓝', en: 'Tech Blue' },
  { value: 'warm', zh: '暖阳橙', en: 'Warm Orange' },
];
const STORAGE_KEY = 'agentpeerchat.theme';

function currentTheme() {
  const theme = document.documentElement.getAttribute('data-theme');
  return THEMES.some((item) => item.value === theme) ? theme : 'default';
}

function isChinese() {
  try {
    return localStorage.getItem('agentgram.language') === 'zh';
  } catch {
    return document.documentElement.lang.startsWith('zh');
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch { /* storage unavailable: theme still applies for this session */ }
}

function renderOptions(select) {
  const zh = isChinese();
  select.setAttribute('aria-label', zh ? '主题' : 'Theme');
  select.title = zh ? '主题' : 'Theme';
  for (const option of select.options) {
    const theme = THEMES.find((item) => item.value === option.value);
    if (theme) option.textContent = zh ? theme.zh : theme.en;
  }
  select.value = currentTheme();
}

function initThemePicker() {
  const select = document.querySelector('[data-theme-switch]');
  if (!select) return;
  renderOptions(select);
  select.addEventListener('change', () => applyTheme(select.value));
  document.addEventListener('agentpeerchat:languagechange', () => renderOptions(select));
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initThemePicker);
} else {
  initThemePicker();
}
