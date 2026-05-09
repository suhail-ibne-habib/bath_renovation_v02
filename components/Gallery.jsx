import Image from 'next/image';

const Gallery = () => {
  const images = [
    { src: '/assets/2A7D5159-0FB6-40C9-91BB-59758098AC61.jpeg', alt: 'Modern Vanity', span: 'col-span-2 row-span-2' },
    { src: '/assets/5D10AB42-8A46-4B2A-B2D6-B6D3993150B9.jpeg', alt: 'Shower Detail', span: 'col-span-1 row-span-1' },
    { src: '/assets/52649106-8A08-485C-BBFB-C062C5C2FD0E.jpeg', alt: 'Modern Bathroom Result', span: 'col-span-1 row-span-1' },
    { src: '/assets/CC0384C6-C87B-48D8-A20D-2B1994625BA9.jpeg', alt: 'White Bathroom Design', span: 'col-span-1 row-span-2' },
    { src: '/assets/2A7D5159-0FB6-40C9-91BB-59758098AC61.jpeg', alt: 'Elegant Vanity', span: 'col-span-1 row-span-1' },
    { src: '/assets/A5985DAC-DC37-4EC4-BBF3-1F6B2A35398D.jpeg', alt: 'Renovation Phase', span: 'col-span-2 row-span-1' },
  ];

  return (
    <section className="py-24 bg-brand-light">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-4">Project Gallery</h2>
            <p className="text-brand-muted text-lg">
              A curated collection of our recent bathroom transformations across Copenhagen.
            </p>
          </div>
          <button className="px-8 py-3 bg-brand-dark text-white rounded-full font-bold hover:bg-brand-dark/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
            View All Projects
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[300px]">
          {images.map((img, index) => (
            <div 
              key={index} 
              className={`group relative overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 ${img.span}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <div>
                  <p className="text-brand-green font-bold text-sm tracking-widest uppercase mb-1">Project {index + 1}</p>
                  <h3 className="text-white text-xl font-bold">{img.alt}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
