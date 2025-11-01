document.getElementById('artForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const title = document.getElementById('title').value;
  const imageUrl = document.getElementById('imageUrl').value;

  const card = document.createElement('div');
  card.className = 'art-card';

  const img = document.createElement('img');
  img.src = imageUrl;
  img.alt = title;

  const caption = document.createElement('h3');
  caption.textContent = title;

  card.appendChild(img);
  card.appendChild(caption);

  document.getElementById('gallery').appendChild(card);

  // Clear form
  document.getElementById('artForm').reset();
});