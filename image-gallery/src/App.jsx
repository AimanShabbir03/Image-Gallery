import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import ImageGrid from './components/ImageGrid';
import ImageModal from './components/ImageModal';
import { EmptyState, ErrorState, Loader } from './components/StatusMessage';
import { downloadPhoto, fetchPhotos } from './api/unsplash';

const CATEGORIES = [
  { label: 'All', query: '' },
  { label: 'Nature', query: 'nature' },
  { label: 'Animals', query: 'animals' },
  { label: 'Technology', query: 'technology' },
  { label: 'Architecture', query: 'architecture' },
  { label: 'Travel', query: 'travel' },
];

function describeError(code) {
  switch (code) {
    case 'MISSING_KEY':
      return {
        title: 'Unsplash API key not found',
        detail:
          'Copy .env.example to .env, set VITE_UNSPLASH_ACCESS_KEY to your Access Key, then restart npm run dev.',
        retry: false,
      };
    case 'INVALID_KEY':
      return {
        title: 'Unsplash rejected your access key',
        detail: 'Check that the key in your .env file is correct, then restart the dev server.',
        retry: false,
      };
    case 'RATE_LIMIT':
      return {
        title: 'Hourly request limit reached',
        detail: 'Demo apps get 50 Unsplash requests per hour. Wait a while and try again.',
        retry: true,
      };
    default:
      return {
        title: 'Couldn’t reach Unsplash',
        detail: 'Check your internet connection and try again.',
        retry: true,
      };
  }
}

export default function App() {
  const [inputValue, setInputValue] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [errorCode, setErrorCode] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [downloadingId, setDownloadingId] = useState(null);
  const [toast, setToast] = useState('');

  // Fetch images whenever the query, page, or retry counter changes.
  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setErrorCode(null);
      try {
        const { photos: items, hasMore: more } = await fetchPhotos({
          query: activeQuery,
          page,
        });
        if (cancelled) return;
        setPhotos((previous) =>
          page === 1
            ? items
            : [...previous, ...items.filter((item) => !previous.some((p) => p.id === item.id))]
        );
        setHasMore(more);
      } catch (error) {
        if (!cancelled) setErrorCode(error.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [activeQuery, page, reloadKey]);

  // Auto-hide the toast.
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(''), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const startSearch = (query, categoryLabel) => {
    setActiveQuery(query);
    setCategory(categoryLabel);
    setPage(1);
    setPhotos([]);
    setHasMore(false);
    setSelectedIndex(null);
    setReloadKey((key) => key + 1);
  };

  const handleSearch = (query) => {
    const match = CATEGORIES.find((c) => c.query === query.toLowerCase());
    startSearch(query, match ? match.label : query ? null : 'All');
  };

  const handleCategory = (cat) => {
    setInputValue('');
    startSearch(cat.query, cat.label);
  };

  const handleDownload = async (photo) => {
    if (downloadingId) return;
    setDownloadingId(photo.id);
    try {
      await downloadPhoto(photo);
    } catch {
      setToast('Download failed. Please try again.');
    } finally {
      setDownloadingId(null);
    }
  };

  const closeModal = useCallback(() => setSelectedIndex(null), []);
  const showPrev = useCallback(() => setSelectedIndex((i) => (i > 0 ? i - 1 : i)), []);
  const showNext = useCallback(
    () => setSelectedIndex((i) => (i < photos.length - 1 ? i + 1 : i)),
    [photos.length]
  );

  const error = errorCode ? describeError(errorCode) : null;
  const selectedPhoto = selectedIndex !== null ? photos[selectedIndex] : null;
  const resultsTitle = activeQuery ? `Results for “${activeQuery}”` : 'Popular right now';

  return (
    <div className="app">
      <Header />

      <main className="container">
        <SearchBar value={inputValue} onChange={setInputValue} onSubmit={handleSearch} />
        <CategoryFilter categories={CATEGORIES} active={category} onSelect={handleCategory} />

        <h2 className="results-title">{resultsTitle}</h2>

        {photos.length > 0 && (
          <ImageGrid
            photos={photos}
            onOpen={setSelectedIndex}
            onDownload={handleDownload}
            downloadingId={downloadingId}
          />
        )}

        {loading && <Loader label={photos.length ? 'Loading more…' : 'Loading images…'} />}

        {error && (
          <ErrorState
            title={error.title}
            detail={error.detail}
            showRetry={error.retry}
            onRetry={() => setReloadKey((key) => key + 1)}
          />
        )}

        {!loading && !error && photos.length === 0 && (
          <EmptyState query={activeQuery} onReset={() => { setInputValue(''); startSearch('', 'All'); }} />
        )}

        {!loading && !error && hasMore && (
          <div className="load-more">
            <button className="btn btn--primary" type="button" onClick={() => setPage((p) => p + 1)}>
              Load more
            </button>
          </div>
        )}
      </main>

      <footer className="footer">
        Photos provided by{' '}
        <a href="https://unsplash.com/?utm_source=lumen_gallery&utm_medium=referral" target="_blank" rel="noreferrer">
          Unsplash
        </a>
      </footer>

      {selectedPhoto && (
        <ImageModal
          photo={selectedPhoto}
          hasPrev={selectedIndex > 0}
          hasNext={selectedIndex < photos.length - 1}
          onClose={closeModal}
          onPrev={showPrev}
          onNext={showNext}
          onDownload={handleDownload}
          downloading={downloadingId === selectedPhoto.id}
        />
      )}

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
