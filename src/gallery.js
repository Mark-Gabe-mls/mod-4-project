
export const renderAllArtwork = (artworks) => {
    const ul = document.querySelector('');

    artworks.data.forEach((obj) => {
        const li = document.createElement('li');
        const img = document.createElement('img');
        const pTitle = document.createElement('p');
        const pArtistDisplay = document.createElement('p');

        li.dataset.artworkId = obj.id;

        img.src = obj.thumbnail.lqip;
        img.alt = obj.title;
        pTitle.textContent = obj.title;
        pArtistDisplay.textContent = obj.artistdisplay;

        li.append(img, pTitle, pArtistDisplay);
        ul.append(li);

    })
}
