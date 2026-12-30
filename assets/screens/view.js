// Match the site's manual theme choice as well as the OS default.
// Link directly to the displayed capture so it can be zoomed on small screens.
for (const link of document.querySelectorAll('a.shot')) {
  const source = link.querySelector('source');
  const image = link.querySelector('img');
  const theme = document.documentElement.dataset.theme;
  if (theme) source.media = theme === 'dark' ? 'all' : 'not all';
  const updateLink = () => {
    link.href = image.currentSrc || image.src;
  };
  image.addEventListener('load', updateLink);
  updateLink();
}
