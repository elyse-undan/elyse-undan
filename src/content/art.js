// The art categories, in the order they appear in the gallery.
// Each one gets a tile on the Art page and its own page at /art/ plus its slug.
//
// image is optional: without it, a colored box with the title is shown instead.
//
// To show more artwork on a category's page, put the pictures in public/images
// and add a pieces list to that category, after its about list. year is optional.
//
//   pieces: [
//     { title: 'Name of the piece', image: '/elyse-undan/images/file-name.jpg', year: '2025' },
//     { title: 'Another piece', image: '/elyse-undan/images/another-file.jpg' },
//   ],
export const artCategories = [
  {
    slug: 'digital-painting',
    title: 'Digital Painting & Composition',
    image: '/elyse-undan/images/cover_artwork.png',
    medium: 'Procreate',
    about: [
      'my digital paintings showcase a blend of traditional artistic techniques with modern digital tools. Using Procreate, I create vibrant compositions that explore color, form, and emotion.',
      'Each piece begins with careful observation and sketching, then develops through layers of color and texture to create depth and visual interest.',
    ],
  },
  {
    slug: 'film-animation',
    title: 'Film & Animation',
    image: '/elyse-undan/images/animation.png',
    medium: 'Adobe PremierePro, Cinema4D, Procreate',
    about: [
      'short films & animated works that explore storytelling through motion and visual narrative. Using a combination of professional software and creative techniques.',
      'Each project combines technical skill with artistic vision to create compelling moving images that engage and inspire audiences.',
    ],
  },
  {
    slug: 'graphics',
    title: 'Graphics & Illustration',
    image: '/elyse-undan/images/graphics.png',
    medium: 'Procreate, Adobe Photoshop & Illustrator',
    about: [
      'graphics, flyers, stickers, and more that combine visual design with practical communication. Each piece is crafted to be both aesthetically pleasing and functionally effective.',
      'From promotional materials to artistic illustrations, this work spans multiple applications while maintaining a cohesive design sensibility.',
    ],
  },
  {
    slug: 'photography',
    title: 'Photography',
    // Add photography.jpg to public/images, then remove the two slashes below:
    // image: '/elyse-undan/images/photography.jpg',
    medium: 'Digital Photography',
    about: [
      'digital photography that captures moments, emotions, and perspectives through the lens. Each image is carefully composed to tell a story or evoke a feeling.',
      'From portraits to landscapes, this collection explores the diverse possibilities of photographic expression in the digital medium.',
    ],
  },
  {
    slug: 'paint-graphite',
    title: 'Paint & Graphite',
    medium: 'Watercolor, Acrylic, Graphite, Charcoal',
    about: [
      'an assortment of traditional mediums that explore the tactile and expressive qualities of physical materials. Each piece embraces the unique characteristics of its medium.',
      'From the flowing transparency of watercolor to the bold opacity of acrylic, and the subtle gradations of graphite and charcoal, this work celebrates traditional art-making.',
    ],
  },
  {
    slug: 'ceramics',
    title: 'Ceramic Sculptures',
    image: '/elyse-undan/images/ceramics.jpg',
    medium: 'Earthenware Clay, Glaze, Wood',
    about: [
      'sculptural works that explore form, texture, and space through the ancient medium of clay. Each piece is hand-formed and reflects the intimate relationship between artist and material.',
      'From functional vessels to purely sculptural forms, these works celebrate the transformative power of fire and the enduring beauty of ceramic art.',
    ],
  },
];
