import DownloadButton from './DownloadButton';
import { withUtm } from '../api/unsplash';

export default function ImageCard({ photo, onOpen, onDownload, downloading }) {
  const alt = photo.alt_description || photo.description || `Photo by ${photo.user.name}`;

  return (
    <article className="card" style={{ backgroundColor: photo.color || '#172740' }}>
      <button
        type="button"
        className="card__open"
        onClick={onOpen}
        aria-label={`Open preview: ${alt}`}
      >
        <img
          className="card__image"
          src={photo.urls.small}
          alt={alt}
          loading="lazy"
          width={photo.width}
          height={photo.height}
        />
      </button>

      <div className="card__overlay">
        <a
          className="card__author"
          href={withUtm(photo.user.links.html)}
          target="_blank"
          rel="noreferrer"
        >
          <img
            className="card__avatar"
            src={photo.user.profile_image.small}
            alt=""
            width="28"
            height="28"
          />
          <span>{photo.user.name}</span>
        </a>
        <DownloadButton
          busy={downloading}
          label=""
          className="download-btn--icon"
          onClick={() => onDownload(photo)}
        />
      </div>
    </article>
  );
}
