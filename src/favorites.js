const getFavorites = () => {
  return JSON.parse(localStorage.getItem('favorites')) || [];
};

const saveFavorites = (favorites) => {
  localStorage.setItem('favorites', JSON.stringify(favorites));
};

export const toggleFavorite = (obj) => {
  const favorites = getFavorites();
  const index = favorites.findIndex((f) => f.id === obj.id);
  if (index === -1) {
    favorites.push(obj);
  } else {
    favorites.splice(index, 1);
  }
  saveFavorites(favorites);
  return index === -1;
};

export const renderFavorites = () => {
  const ul = document.querySelector('#favoritesGallery');
  ul.innerHTML = '';

  const favorites = getFavorites();

  if (favorites.length === 0) {
    ul.innerHTML = '<p>No favorites saved yet. Go explore the <a href="gallery.html">Gallery</a>!</p>';
    return;
  }

  favorites.forEach((obj) => {
    if (!obj.image_id) return;

    const li = document.createElement('li');
    const img = document.createElement('img');
    const pTitle = document.createElement('p');
    const pArtistDisplay = document.createElement('p');

    li.classList.add('artGalleryList');
    li.dataset.artworkId = obj.id;

    img.src = `https://www.artic.edu/iiif/2/${obj.image_id}/full/400,/0/default.jpg`;
    img.alt = obj.title;
    pTitle.textContent = obj.title;
    pArtistDisplay.textContent = obj.artist_display;

    const aLink = document.createElement('a');
    aLink.href = `artwork.html?id=${obj.id}`;
    aLink.classList.add('moreInfoBtn');
    aLink.textContent = 'More Info';

    const removeBtn = document.createElement('button');
    removeBtn.textContent = '★';
    removeBtn.classList.add('fav-btn', 'fav-btn--active');
    removeBtn.addEventListener('click', () => {
      toggleFavorite(obj);
      li.remove();
      if (getFavorites().length === 0) {
        ul.innerHTML = '<p>No favorites saved yet. Go explore the <a href="gallery.html">Gallery</a>!</p>';
      }
    });

    li.append(img, pTitle, pArtistDisplay, aLink, removeBtn);
    ul.append(li);
  });
};

renderFavorites();