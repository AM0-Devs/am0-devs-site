const button = document.querySelector('.copy-email');

if (button && navigator.clipboard?.writeText) {
  const address = document.querySelector('.email-address');
  const status = document.querySelector('.copy-status');
  button.hidden = false;

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      status.textContent = button.dataset.copied;
    } catch {
      status.textContent = button.dataset.failed;
    }
  });
}
