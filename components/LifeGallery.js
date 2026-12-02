import SikuruGalleryGrid from './gallery/SikuruGalleryGrid';

const galleryItems = [
  {
    area: 'bedroom',
    src: '/assets/bedroom-01.jpeg',
    alt: 'Bedroom at Sikuru',
    width: 960,
    height: 1280,
  },
  {
    area: 'exterior',
    src: '/assets/gallery-01.png',
    alt: 'Front exterior of a single-storey suburban home with a neat lawn',
    width: 412,
    height: 313,
  },
  {
    area: 'living',
    src: '/assets/gallery-02.png',
    alt: 'Dining and living area with a wooden table, chairs and television',
    width: 412,
    height: 312,
  },
  {
    area: 'kitchen',
    src: '/assets/gallery-03.png',
    alt: 'Modern kitchen with an island bench and bar stools',
    width: 408,
    height: 312,
  },
  {
    area: 'laundry',
    src: '/assets/gallery-04.png',
    alt: 'Laundry with a sink, bench and washing machine beside a glass sliding door',
    width: 409,
    height: 308,
  },
  {
    area: 'bathroom',
    src: '/assets/gallery-06.png',
    alt: 'Bathroom vanity with a basin, mirror and walk-in shower',
    width: 407,
    height: 307,
  },
];

export default function LifeGallery() {
  return (
    <section
      className="sikuru-life-gallery"
      aria-labelledby="life-gallery-heading"
      data-animate="gallery"
    >
      <div className="container">
        <h2
          id="life-gallery-heading"
          className="sikuru-life-gallery-title"
          data-gallery="heading"
        >
          A glimpse of life at Sikuru
        </h2>
        <SikuruGalleryGrid items={galleryItems} />
      </div>
    </section>
  );
}
