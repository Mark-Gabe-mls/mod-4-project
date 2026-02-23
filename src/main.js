const searchForm = document.querySelector('#artworkSearchGallery form');

if (searchForm) {
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = document.querySelector('#query').value.trim();
    if (query) {
      window.location.href = `gallery.html?query=${encodeURIComponent(query)}`;
    } else {
      window.location.href = 'gallery.html';
    }
  });
}