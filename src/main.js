import './style.css';

const gallery = document.querySelector('#gallery');
const count = document.querySelector('#item-count');

const TERABOX_DOMAINS = [
  'terabox.com',
  '1024terabox.com',
  '1024tera.com',
  'teraboxapp.com',
  'terabox.app',
  'teraboxlink.com',
  '4funbox.com',
  'mirrobox.com',
  'nephobox.com'
];

function isSupportedTeraBoxLink(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:') return false;
    const host = url.hostname.toLowerCase();
    return TERABOX_DOMAINS.some(d => host === d || host.endsWith('.' + d));
  } catch {
    return false;
  }
}

function makeCard(item) {
  const title = String(item.title || 'Video');
  const article = document.createElement('article');
  article.className = 'gallery-card';

  const imageWrap = document.createElement('div');
  imageWrap.className = 'photo-wrap';

  const img = document.createElement('img');
  img.src = item.photo || '/images/jikey.jpg';
  img.alt = title;
  img.loading = 'lazy';
  img.onerror = () => {
    img.onerror = null;
    img.src = '/images/jikey.jpg';
  };
  imageWrap.append(img);

  const info = document.createElement('div');
  info.className = 'card-info';

  const heading = document.createElement('h3');
  heading.textContent = title;
  info.append(heading);

  if (isSupportedTeraBoxLink(String(item.link || '').trim())) {
    const button = document.createElement('a');
    button.className = 'open-link';
    button.href = item.link;
    button.target = '_blank';
    button.rel = 'noopener noreferrer';
    button.innerHTML = 'PLAY VIDEO <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M8 7h9v9"/></svg>';
    info.append(button);
  } else {
    const unavailable = document.createElement('span');
    unavailable.className = 'count';
    unavailable.textContent = 'LINK BELUM DIISI';
    info.append(unavailable);
  }

  article.append(imageWrap, info);
  return article;
}

async function loadGallery() {
  try {
    const response = await fetch('/data.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('data.json tidak ditemukan');
    const data = await response.json();

    const name = data.profile?.name || 'MY PROFILE';
    document.querySelector('#brand-name').textContent = name.toUpperCase();
    document.querySelector('#footer-name').textContent = name.toUpperCase();
    document.title = `${name} — Video Gallery`;

    const items = Array.isArray(data.videos) ? data.videos : [];
    count.textContent = `${items.length} ITEMS`;
    gallery.replaceChildren();

    if (items.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'state-message';
      empty.textContent = 'Belum ada foto. Tambahkan data pada file public/data.json.';
      gallery.append(empty);
      return;
    }

    items.forEach(item => gallery.append(makeCard(item)));
  } catch (error) {
    const message = document.createElement('p');
    message.className = 'state-message';
    message.textContent = 'Galeri belum bisa dimuat. Periksa file public/data.json.';
    gallery.replaceChildren(message);
    console.error(error);
  }
}

document.querySelector('#year').textContent = new Date().getFullYear();
loadGallery();