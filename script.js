function filterGallery(category) {
  const items = document.querySelectorAll('.gallery .item');
  items.forEach(item => {
    const isMatch = category === 'all' || item.dataset.category === category;
    item.style.display = isMatch ? 'block' : 'none';
  });
}

// Lightbox popup
document.querySelectorAll('.gallery img').forEach(img => {
  img.addEventListener('click', () => {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.innerHTML = `
      <img src="${img.src}" class="enlarged">
      <span class="close">&times;</span>
    `;
    document.body.appendChild(overlay);

    // Close when clicking the X
    overlay.querySelector('.close').onclick = () => overlay.remove();

    // Close when clicking outside the image
    overlay.onclick = (e) => {
      if (e.target === overlay) overlay.remove();
    };
  });
});
