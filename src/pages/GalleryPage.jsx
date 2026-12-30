import LabGallery from '../components/LabGallery';

export default function GalleryPage() {
  return (
    <div>
      <section className="saf-gal-hero" aria-label="Surya Labs Gallery Showcase">
        <video
          className="saf-gal-hero-video"
          src="/assets/gallery-hero-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        />
      </section>

      <LabGallery />
    </div>
  );
}
