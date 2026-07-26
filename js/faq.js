(function () {
  const lists = document.querySelectorAll('[data-faq-accordion]');
  if (!lists.length) return;

  lists.forEach((list) => {
    const items = list.querySelectorAll('.faq__item');
    const singleOpen = list.hasAttribute('data-faq-single');

    items.forEach((item) => {
      item.addEventListener('toggle', () => {
        if (!singleOpen || !item.open) return;
        items.forEach((other) => {
          if (other !== item) other.open = false;
        });
      });
    });
  });
})();
