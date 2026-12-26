/* Apply the saved theme before first paint to avoid flashing. */
(function () {
  var themes = ['default', 'light', 'wechat', 'tech', 'warm'];
  var theme = 'default';
  try {
    var saved = localStorage.getItem('agentpeerchat.theme');
    if (themes.indexOf(saved) !== -1) theme = saved;
  } catch (e) { /* storage unavailable: keep default */ }
  document.documentElement.setAttribute('data-theme', theme);
})();
