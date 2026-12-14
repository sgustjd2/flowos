// OS 감지와 링크 복사만 담당한다. JS가 없어도 다운로드 링크는 동작한다.
(() => {
  const platform = navigator.userAgentData?.platform || navigator.userAgent;

  if (/Windows/i.test(platform)) {
    const button = document.getElementById('primary-download');
    button.href = 'https://github.com/sgustjd2/flowos/releases/latest/download/Nick-win-x64.exe';
    document.getElementById('primary-label').textContent = 'Windows용 다운로드 (베타)';
    document.getElementById('chip-hint').hidden = true;
  }

  const copyButton = document.getElementById('copy-link');
  const status = document.getElementById('copy-status');
  const url = location.origin + location.pathname;

  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = '링크를 복사했어요. PC에서 열어 주세요.';
    } catch {
      status.textContent = `복사하지 못했어요. 주소를 길게 눌러 복사해 주세요: ${url}`;
    }
  });
})();
