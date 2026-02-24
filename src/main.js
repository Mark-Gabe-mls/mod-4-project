
    const searchQueryIndex = document.querySelector('#searchQueryIndex');

    searchQueryIndex.addEventListener('submit', (event) => {
        const query = searchQueryIndex.elements.searchBarIndex.value;

        searchQueryIndex.setAttribute('action', `gallery.html?search=${query}`);
    })
    
