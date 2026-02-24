import { createStarButton } from "./favorites-utils.js";
import { getArtById } from "./fetch-api.js";

export const artwork = (obj) => {
    const artImg = document.querySelector('#artworkImg');
    const h2Title = document.querySelector('#h2Title');
    const pArtistDisplay = document.querySelector('#pArtistDisplay');
    const pDisplay = document.querySelector('#pDisplay');
    const pShortDescription = document.querySelector('#pShortDescription');
    const pDescription = document.querySelector('#pDescription');
    const pCategoryTitles = document.querySelector('#pCategoryTitles');
    const pDimensions = document.querySelector('#pDimensions');
    const pCreditLine = document.querySelector('#pCreditLine');
    const pCopyRight = document.querySelector('#pCopyRight');

    artImg.src = `https://www.artic.edu/iiif/2/${obj.data.image_id}/full/400,/0/default.jpg`;
    h2Title.textContent = `Title: ${obj.data.title}`;
    pArtistDisplay.textContent = `Artist Display: ${obj.data.artist_display}`;
    pDisplay.textContent = `Medium: Display: ${obj.data.medium_display}`;
    pShortDescription.textContent = `Short Description: ${obj.data.short_description}`;
    pDescription.textContent = `Description: ${obj.data.description}`;
    pCategoryTitles.textContent = `Category Titles: ${obj.data.category_titles}`;
    pDimensions.textContent = `Dimensions: ${obj.data.dimensions}`;
    pCreditLine.textContent = `Credit Line: ${obj.data.credit_line}`;
    pCopyRight.textContent = `Copyright Notice: ${obj.data.copyright_notice}`;

    const starBtn = createStarButton({
        id: obj.data.id,
        title: obj.data.title,
        artist_display: obj.data.artist_display,
        image_id: obj.data.image_id
    });

   const li = document.querySelector('#artworkList') 
   li.append(starBtn);

}

const params = new URLSearchParams(window.location.search);
const id = params.get('id');

if(id) {
    const response = await getArtById(id);
    if(response === null) {
        const p = document.querySelector('#errorMessage');
        p.textContent = response;
    } else {
        console.log(response)
        artwork(response);
    }
}
