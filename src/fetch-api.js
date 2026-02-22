export const getArt = () => {
  return fetch('https://api.artic.edu/api/v1/artworks')
    .then((response) => {
      if (!response.ok) {
        throw Error(`Fetch failed. ${response.status} ${response.statusText}`);
      }
      return response.json();
    })
    .then((data) => {
      return { data: data.products, error: null };
    })
    .catch((error) => {
      console.error(error.message);
      return { data: null, error };
    });
};

export const getArtById = (id) => {
  return fetch(`https://api.artic.edu/api/v1/artworks/${id}`)
    .then((response) => {
      if (!response.ok) {
        throw Error(`Fetch failed. ${response.status} ${response.statusText}`);
      }
      return response.json();
    })
    .catch((error) => {
      console.error(error.message);
      return null;
    });
};

export const getArtBySearchTerm = async (query) => {
  try {
    const response = await fetch(`https://api.artic.edu/api/v1/artworks/search?q=${query}`)
    if (!response.ok) {
      throw Error(`Fetch failed. ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    return { data: data.products, error: null };
  }
  catch (error) {
    console.error(error.message);
    return { data: null, error };
  }
};
