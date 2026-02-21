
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

    artImg.src = obj.data.thumbnail.lqip;
    h2Title.textContent = obj.data.title;
    pArtistDisplay.textContent = obj.data.artistdisplay;
    pDisplay.textContent = obj.data.mediumdisplay;
    pShortDescription.textContent = obj.data.shortdescription;
    pDescription.textContent = obj.data.description;
    pCategoryTitles.textContent = obj.data.categorytitles;
    pDimensions.textContent = obj.data.dimensions;
    pCreditLine.textContent = obj.data.creditline;
    pCopyRight.textContent = obj.data.copyrightnotice;

}