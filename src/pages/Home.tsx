import type { FC } from 'react';
import {
  HeroBanner,
  Section,
  ProductGrid,
  ImageGallery,
} from '../components';
import {
  FEATURED_PRODUCTS,
  HOME_DECOR_PRODUCTS,
  COLLECTION_IMAGES,
} from '../data/mockData';

const bannerImage = new URL('../assets/3543 x 1365 banner principal - coleção habitar 2.jpg', import.meta.url).href;

const BANNER_IMAGES = [
  bannerImage,
  'https://via.placeholder.com/3543x1365?text=Banner+2',
  'https://via.placeholder.com/3543x1365?text=Banner+3',
];

const COLLECTION_CATEGORIES = [
  { name: 'Cama-decorativa', id: 'cama-decorativa' },
  { name: 'Travessa', id: 'travessa' },
  { name: 'Vidro fino', id: 'vidro-fino' },
  { name: 'Canto-de-arranjo', id: 'canto-arranjo' },
] as const;

const Home: FC = () => {
  return (
    <main className="min-h-screen">
      {/* Hero Banner */}
      <HeroBanner
        title="HABITAR O NOVO"
        subtitle="CONSTRUINDO JUNTOS O PRÓXIMO NÍVEL"
        ctaText="SAIBA MAIS"
        ctaHref="#para-brindar"
        bgImage={BANNER_IMAGES}
        overlay={false}
      />

      {/* Para Brindar Section */}
      <Section
        title="Para Brindar"
        subtitle="Conheça a coleção de copos e taças perfeitas para momentos especiais"
      >
        <ProductGrid products={FEATURED_PRODUCTS} cols={4} />
      </Section>

      {/* Image Gallery with lifestyle photos */}
      <Section className="bg-gray-50">
        <ImageGallery
          title="Ambientes Decorados"
          images={COLLECTION_IMAGES.slice(0, 3)}
        />
      </Section>

      {/* Home Decor Section */}
      <Section
        title="Home Decor"
        subtitle="Elementos decorativos que transformam seus espaços"
      >
        <ProductGrid products={HOME_DECOR_PRODUCTS} cols={4} />
      </Section>

      {/* Collection Showcase */}
      <Section
        title="Coleção Habitar"
        subtitle="Descubra nossos ambientes inspiradores"
        className="bg-gray-50"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COLLECTION_IMAGES.map((image, idx) => (
            <a
              key={idx}
              href="#"
              className="relative aspect-video rounded-lg overflow-hidden group cursor-pointer transition-transform hover:scale-105"
            >
              <img
                src={image}
                alt={`Coleção ${idx + 1}`}
                className="w-full h-full object-cover group-hover:brightness-75 transition-all duration-300"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity" />
            </a>
          ))}
        </div>
      </Section>

      {/* Collections Categories */}
      <Section
        title="Coleções"
        subtitle="Todas as coleções disponíveis para sua decoração"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COLLECTION_CATEGORIES.map((col) => (
            <a
              key={col.id}
              href="#"
              className="group text-center transition-all hover:scale-105"
              aria-label={`Ver coleção ${col.name}`}
            >
              <div className="bg-gray-100 aspect-square rounded-lg mb-4 overflow-hidden group-hover:shadow-lg transition-all">
                <img
                  src={`https://via.placeholder.com/300x300?text=${col.name}`}
                  alt={`Coleção ${col.name}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="heading-sm group-hover:text-secondary transition-colors">{col.name}</h3>
            </a>
          ))}
        </div>
      </Section>
    </main>
  );
};

export default Home;
