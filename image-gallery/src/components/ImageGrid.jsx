import ImageCard from './ImageCard';

export default function ImageGrid({ photos, onOpen, onDownload, downloadingId }) {
  return (
    <section className="grid" aria-label="Image gallery">
      {photos.map((photo, index) => (
        <ImageCard
          key={photo.id}
          photo={photo}
          onOpen={() => onOpen(index)}
          onDownload={onDownload}
          downloading={downloadingId === photo.id}
        />
      ))}
    </section>
  );
}
