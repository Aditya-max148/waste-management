export const reapplyGoogleTranslate = () => {
  const select = document.querySelector(
    ".goog-te-combo"
  ) as HTMLSelectElement | null;

  if (!select || !select.value) return;

  const lang = select.value;

  setTimeout(() => {
    select.value = lang;
    select.dispatchEvent(new Event("change"));
  }, 300);
};
