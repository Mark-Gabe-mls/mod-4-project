
import { getFavorites, removeFavorite } from "./favorites-utils.js";

const renderFavorites = () => {
    const ul = document.querySelector('#favoritesGallery');

    ul.innerHTML = '';

    const favorites = getFavorites();

    if(favorites.length === 0) {
        const p = document.createElement('p');
        p.textContent = 'You have no favorited artworks yet. Go explore the gallery!';
        ul.append(p);
    }

    console.log(favorites)

    favorites.forEach((obj) => {
        const li = document.createElement('li');
        const img = document.createElement('img');
        const pTitle = document.createElement('p');
        const pArtist = document.createElement('p');
        const aLink = document.createElement('a');
        const removeBtn = document.createElement('button');

        img.src = `https://www.artic.edu/iiif/2/${obj.image_id}/full/400,/0/default.jpg`
        img.alt = obj.title;
        pTitle.textContent = obj.title;
        pArtist.textContent = obj.artist_display;

        aLink.href = `artwork.html?id=${obj.id}`;
        aLink.classList.add('moreInfoBtn');
        aLink.textContent = 'More Info'

        removeBtn.textContent = '★';
        removeBtn.classList.add('star-btn', 'favorited');
        removeBtn.addEventListener('click', () => {
            removeFavorite(obj.id);
            renderFavorites();
        });

        li.append(img, pTitle, pArtist, aLink, removeBtn);
        ul.append(li);

    })
}

renderFavorites();