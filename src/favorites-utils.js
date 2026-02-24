const favKey = 'favorites';

// gets all the favorites array of obj or returns a empty array if there is none;
export const getFavorites = () => {
    const stored = localStorage.getItem(favKey);
    return stored ? JSON.parse(stored) : [];
};
// checks to see if a specific artwork is favorited or not. .some() returns true or false.
export const isFavorited = (id) => {
    const favorites = getFavorites();
    return favorites.some((artwork) => artwork.id === id);
};
// pushes the artwork obj to the array of obj. Then saves the array of obj again in localStorage
export const addFavorite = (artwork) => {
    const favorites = getFavorites()
    favorites.push(artwork);
    localStorage.setItem(favKey, JSON.stringify(favorites));
};

export const removeFavorite = (id) => {
    const favorites = getFavorites();
    const updated = favorites.filter((artwork) => artwork.id !== id);
    //returns a new array with all the artwork that doesn't equal to that artwork.id
    localStorage.setItem(favKey, JSON.stringify(updated));
};

export const toggleFavorite = (artwork) => {
    if(isFavorited(artwork.id)) {
        removeFavorite(artwork.id);
        return false;
    } else {
        addFavorite(artwork);
        return true;
    }
};

export const createStarButton = (artworkData) => {
    const btn = document.createElement('button');
    btn.classList.add('star-btn');

    btn.textContent = isFavorited(artworkData.id) ? '★' : '☆';
    btn.classList.toggle('favorited', isFavorited(artworkData.id));

    btn.addEventListener('click', (event) => {
        event.preventDefault()
        const nowFavorited = toggleFavorite(artworkData);
        btn.textContent = nowFavorited ? '★' : '☆';
        btn.classList.toggle('favorited', nowFavorited);
    })

    return btn;
    
}