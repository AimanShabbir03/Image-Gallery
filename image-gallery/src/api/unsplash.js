const BASE_URL = 'https://api.unsplash.com';
const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

export const hasApiKey =
  Boolean(ACCESS_KEY) && ACCESS_KEY !== 'your_access_key_here';

const authHeaders = {
  Authorization: `Client-ID ${ACCESS_KEY}`,
  'Accept-Version': 'v1',
};

async function request(urlOrPath, params = {}) {
  if (!hasApiKey) throw new Error('MISSING_KEY');

  const url = urlOrPath.startsWith('http')
    ? new URL(urlOrPath)
    : new URL(BASE_URL + urlOrPath);
  Object.entries(params).forEach(([key, value]) =>
    url.searchParams.set(key, value)
  );

  const response = await fetch(url, { headers: authHeaders });
  if (response.status === 401) throw new Error('INVALID_KEY');
  if (response.status === 403) throw new Error('RATE_LIMIT');
  if (!response.ok) throw new Error(`HTTP_${response.status}`);
  return response.json();
}

/** Fetch popular photos (no query) or search results (with query). */
export async function fetchPhotos({ query = '', page = 1, perPage = 20 }) {
  if (query) {
    const data = await request('/search/photos', {
      query,
      page,
      per_page: perPage,
    });
    return { photos: data.results, hasMore: page < data.total_pages };
  }
  const photos = await request('/photos', {
    page,
    per_page: perPage,
    order_by: 'popular',
  });
  return { photos, hasMore: photos.length === perPage };
}

/**
 * Downloads the actual image file to the user's device.
 * Per Unsplash guidelines, we first hit the photo's download_location
 * endpoint (which counts the download for the photographer) and then
 * save the returned file.
 */
export async function downloadPhoto(photo) {
  const { url } = await request(photo.links.download_location);

  const imageResponse = await fetch(url);
  if (!imageResponse.ok) throw new Error('DOWNLOAD_FAILED');
  const blob = await imageResponse.blob();

  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = `unsplash-${photo.user.username}-${photo.id}.jpg`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}

/** Attribution links must carry UTM params (Unsplash API guidelines). */
export const withUtm = (url) =>
  `${url}${url.includes('?') ? '&' : '?'}utm_source=lumen_gallery&utm_medium=referral`;
