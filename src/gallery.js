import { createStarButton } from "./favorites-utils.js";
import { getArt, getArtBySearchTerm } from "./fetch-api.js";

export const renderAllArtwork = (artworks) => {
const ul = document.querySelector('#artGallery');

    artworks.data.forEach((obj) => {
        if (!obj.image_id) return;
        const li = document.createElement('li');
        const img = document.createElement('img');
        const pTitle = document.createElement('p');
        const pArtistDisplay = document.createElement('p');

        li.dataset.artworkId = obj.id;
        li.id ='artgalleryList'

        img.src = `https://www.artic.edu/iiif/2/${obj.image_id}/full/400,/0/default.jpg`;
        img.alt = obj.title;
        pTitle.textContent = obj.title;
        pArtistDisplay.textContent = obj.artist_display;

        const aLink = document.createElement('a');
        aLink.href = `artwork.html?id=${obj.id}`
        aLink.classList.add('moreInfoBtn');
        aLink.textContent = 'More Info';

        const starBtn = createStarButton({
            id: obj.id,
            title: obj.title,
            artist_display: obj.artist_display,
            image_id: obj.image_id
        });

        li.append(img, pTitle, pArtistDisplay, aLink, starBtn);
        ul.append(li);

    })
}

const params = new URLSearchParams(window.location.search);
const query = params.get('search');
if(query) {
    const response = await getArtBySearchTerm(query);
    renderAllArtwork(response.data)
} else {
    const randomNum = Math.ceil(Math.random() * 199);
const response = await getArt(randomNum);
    if(response === null) {
        const p = document.querySelector('#errorMessage')
        p.textContent = response.error;
    } else {
        renderAllArtwork(response.data);
    };
};

const searchQuery = document.querySelector('#searchQuery')

  searchQuery.addEventListener('submit', (event) => {
        event.preventDefault();
        const query = searchQuery.elements.searchBar.value;

        window.location.href = `gallery.html?search=${query}`;

    //     const response = await getArtBySearchTerm(query);
    //     if(response === null) {
    //     const p = document.querySelector('#errorMessage')
    //     p.textContent = response.error;
    // } else {
    //     console.log(response.data)
    //     renderAllArtwork(response.data);
    // }

    //   searchQuery.reset();
    });
