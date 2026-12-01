import { useEffect } from 'react';
import DownloadButton from './DownloadButton';
import { withUtm } from '../api/unsplash';

export default function ImageModal({
  photo,
  hasPrev,
  hasNext,
  onClose,
  onPrev,
  onNext,
  onDownload,
  downloading,
}) {
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft' && hasPrev) onPrev();
      if (event.key === 'ArrowRight' && hasNext) onNext();
    };
    window.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [hasPrev, hasNext, onClose, onPrev, onNext]);

  const alt = photo.alt_description || photo.description || `Photo by ${photo.user.name}`;
  const date = new Date(photo.created_at).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Image preview" onClick={onClose}>
      <div className="modal__panel" onClick={(event) => event.stopPropagation()}>
        <button className="modal__close" type="button" onClick={onClose} aria-label="Close preview">
          ✕
        </button>

        <div className="modal__stage" style={{ backgroundColor: photo.color || '#172740' }}>
          {hasPrev && (
            <button className="modal__nav modal__nav--prev" type="button" onClick={onPrev} aria-label="Previous image">
              ‹
            </button>
          )}
          <img className="modal__image" src={photo.urls.regular} alt={alt} />
          {hasNext && (
            <button className="modal__nav modal__nav--next" type="button" onClick={onNext} aria-label="Next image">
              ›
            </button>
          )}
        </div>

        <footer className="modal__info">
          <div className="modal__text">
            <p className="modal__description">{photo.description || photo.alt_description || 'Untitled photo'}</p>
            <p className="modal__meta">
              Photo by{' '}
              <a href={withUtm(photo.user.links.html)} target="_blank" rel="noreferrer">
                {photo.user.name}
              </a>{' '}
              on{' '}
              <a href={withUtm('https://unsplash.com')} target="_blank" rel="noreferrer">
                Unsplash
              </a>
            </p>
            <p className="modal__meta">
              {photo.width} × {photo.height} px, {photo.likes.toLocaleString()} likes, published {date}
            </p>
          </div>
          <DownloadButton busy={downloading} onClick={() => onDownload(photo)} />
        </footer>
      </div>
    </div>
  );
}
