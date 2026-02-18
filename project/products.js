const imagePool = [
  '/images/hijab0.jpeg',
  '/images/hijab1.jpeg',
  '/images/hijab2.jpeg',
  '/images/hijab3.jpeg',
  '/images/hijab4.jpeg',
  '/images/hijab5.jpeg',
  '/images/hijab6.jpeg',
  '/images/hijab7.jpeg',
  '/images/hijab8.jpeg',
  '/images/hijab9.jpeg',
  '/images/hijab10.jpeg',
  '/images/hijab11.jpeg',
  '/images/hijab12.jpeg',
  '/images/hijab13.jpeg',
  '/images/hijab14.jpeg',
  '/images/hijab15.jpeg',
  '/images/hijab16.jpeg',
  '/images/hijab17.jpeg',
  '/images/hijab18.jpeg'
];

const buildProduct = (index, data) => ({
  id: `chal-${String(index).padStart(3, '0')}`,
  image: imagePool[index % imagePool.length],
  ...data
});

const products = [
  buildProduct(1, {
    name: 'Châle Impérial Paisley',
    category: 'Châles Paisley',
    pattern: 'Paisley',
    color: 'Ivoire Doré',
    description: 'Douceur extrême et motifs ancestraux.',
    price: 420
  }),
  buildProduct(2, {
    name: 'Châle Signature Léopard',
    category: 'Imprimé Léopard',
    pattern: 'Léopard',
    color: 'Noir Sable',
    description: "L'audace de la soie et du motif animalier.",
    price: 460
  }),
  buildProduct(3, {
    name: 'Châle à Bordure Fourrure',
    category: 'Châles en Fourrure',
    pattern: 'Fourrure',
    color: 'Crème Fumée',
    description: 'Chaleur luxueuse et glamour.',
    price: 520
  }),
  buildProduct(4, {
    name: 'Châle Atelier Sienne',
    category: 'Châles Paisley',
    pattern: 'Soie',
    color: 'Sienne Rosée',
    description: 'Soie fluide aux reflets satinés, finition main.',
    price: 395
  }),
  buildProduct(5, {
    name: 'Châle Nuit de Velours',
    category: 'Châles en Fourrure',
    pattern: 'Fourrure',
    color: 'Noir Profond',
    description: 'Volume noble, toucher velours et allure sculpturale.',
    price: 560
  }),
  buildProduct(6, {
    name: 'Châle Riviera Or',
    category: 'Châles Paisley',
    pattern: 'Paisley',
    color: 'Champagne',
    description: 'Motifs paisley en fil métallique, éclat discret.',
    price: 430
  }),
  buildProduct(7, {
    name: 'Châle Fauve Lux',
    category: 'Imprimé Léopard',
    pattern: 'Léopard',
    color: 'Sable Doré',
    description: 'Imprimé fauve rehaussé d’un liseré champagne.',
    price: 410
  }),
  buildProduct(8, {
    name: 'Châle Montmartre',
    category: 'Châles en Fourrure',
    pattern: 'Fourrure',
    color: 'Beige Moka',
    description: 'Fourrure douce et tombé architectural.',
    price: 505
  }),
  buildProduct(9, {
    name: 'Châle Sultane',
    category: 'Châles Paisley',
    pattern: 'Paisley',
    color: 'Or Vieux',
    description: 'Paisley signature sur voile léger, esprit couture.',
    price: 400
  }),
  buildProduct(10, {
    name: 'Châle Équinoxe',
    category: 'Imprimé Léopard',
    pattern: 'Léopard',
    color: 'Taupe Foncé',
    description: 'Animalier équilibré, finition bord main.',
    price: 390
  }),
  buildProduct(11, {
    name: 'Châle Brume d’Or',
    category: 'Châles Paisley',
    pattern: 'Soie',
    color: 'Crème Nacré',
    description: 'Soie légère, imprimé paisley discret.',
    price: 410
  }),
  buildProduct(12, {
    name: 'Châle Clair-Obscur',
    category: 'Imprimé Léopard',
    pattern: 'Léopard',
    color: 'Noir & Champagne',
    description: 'Jeu de contrastes élégant et minimaliste.',
    price: 415
  }),
  buildProduct(13, {
    name: 'Châle Marquise',
    category: 'Châles en Fourrure',
    pattern: 'Fourrure',
    color: 'Crème Vanille',
    description: 'Fourrure fine et tombé opulent.',
    price: 545
  }),
  buildProduct(14, {
    name: 'Châle Opaline',
    category: 'Châles Paisley',
    pattern: 'Paisley',
    color: 'Ivoire',
    description: 'Motif opalin, douceur aérienne.',
    price: 385
  }),
  buildProduct(15, {
    name: 'Châle Tigresse',
    category: 'Imprimé Léopard',
    pattern: 'Léopard',
    color: 'Camel',
    description: 'Satin luxueux, imprimé félin raffiné.',
    price: 420
  }),
  buildProduct(16, {
    name: 'Châle Atelier Minéral',
    category: 'Châles Paisley',
    pattern: 'Soie',
    color: 'Gris Perle',
    description: 'Soie froide, relief paisley en fil champagne.',
    price: 405
  }),
  buildProduct(17, {
    name: 'Châle Palais Royal',
    category: 'Châles en Fourrure',
    pattern: 'Fourrure',
    color: 'Noir Obsidienne',
    description: 'Fourrure dense, chaleur enveloppante.',
    price: 590
  }),
  buildProduct(18, {
    name: 'Châle Amarante',
    category: 'Châles Paisley',
    pattern: 'Paisley',
    color: 'Bordeaux',
    description: 'Paisley intense, éclat noble.',
    price: 398
  }),
  buildProduct(19, {
    name: 'Châle Safari Couture',
    category: 'Imprimé Léopard',
    pattern: 'Léopard',
    color: 'Miel',
    description: 'Motif fauve adouci, soie lustrée.',
    price: 405
  }),
  buildProduct(20, {
    name: 'Châle Cachemire Nocturne',
    category: 'Châles en Fourrure',
    pattern: 'Fourrure',
    color: 'Bleu Nuit',
    description: 'Texture veloutée, chaleur raffinée.',
    price: 610
  }),
  buildProduct(21, {
    name: 'Châle Lueur d’Hiver',
    category: 'Châles en Fourrure',
    pattern: 'Fourrure',
    color: 'Champagne',
    description: 'Reflets dorés, douceur enveloppante.',
    price: 535
  }),
  buildProduct(22, {
    name: 'Châle Jardin Moghol',
    category: 'Châles Paisley',
    pattern: 'Paisley',
    color: 'Vert Sage',
    description: 'Paisley verdoyant sur voile léger.',
    price: 390
  }),
  buildProduct(23, {
    name: 'Châle Panthère d’Ivoire',
    category: 'Imprimé Léopard',
    pattern: 'Léopard',
    color: 'Ivoire & Noir',
    description: 'Animalier doux, lignes épurées.',
    price: 400
  }),
  buildProduct(24, {
    name: 'Châle Aura Soyeuse',
    category: 'Châles Paisley',
    pattern: 'Soie',
    color: 'Pêche',
    description: 'Soie aérienne, bord roulotté main.',
    price: 385
  }),
  buildProduct(25, {
    name: 'Châle Lisière Royale',
    category: 'Châles en Fourrure',
    pattern: 'Fourrure',
    color: 'Moka',
    description: 'Bordures sculptées et finition couture.',
    price: 575
  }),
  buildProduct(26, {
    name: 'Châle Brise d’Orient',
    category: 'Châles Paisley',
    pattern: 'Paisley',
    color: 'Sable Rosé',
    description: 'Motif signature et toucher soyeux.',
    price: 402
  }),
  buildProduct(27, {
    name: 'Châle Éclat Fauve',
    category: 'Imprimé Léopard',
    pattern: 'Léopard',
    color: 'Doré',
    description: 'Animalier chic, brillance subtile.',
    price: 430
  }),
  buildProduct(28, {
    name: 'Châle Belle Époque',
    category: 'Châles en Fourrure',
    pattern: 'Fourrure',
    color: 'Crème Rosée',
    description: 'Fourrure nuageuse et coupe ample.',
    price: 520
  }),
  buildProduct(29, {
    name: 'Châle Roseraie',
    category: 'Châles Paisley',
    pattern: 'Paisley',
    color: 'Rose Pâle',
    description: 'Paisley délicat, esprit haute couture.',
    price: 380
  }),
  buildProduct(30, {
    name: 'Châle Essence Soyeuse',
    category: 'Châles Paisley',
    pattern: 'Soie',
    color: 'Champagne Clair',
    description: 'Soie lumineuse, finition main.',
    price: 395
  }),
  buildProduct(31, {
    name: 'Châle Aurore Léopard',
    category: 'Imprimé Léopard',
    pattern: 'Léopard',
    color: 'Sable Clair',
    description: 'Léopard adouci, allure minimaliste.',
    price: 398
  }),
  buildProduct(32, {
    name: 'Châle Souffle d’Or',
    category: 'Châles en Fourrure',
    pattern: 'Fourrure',
    color: 'Or Pâle',
    description: 'Fourrure fine, reflets précieux.',
    price: 555
  }),
  buildProduct(33, {
    name: 'Châle Ambre Paisley',
    category: 'Châles Paisley',
    pattern: 'Paisley',
    color: 'Ambre',
    description: 'Motifs paisley en relief, toucher riche.',
    price: 410
  }),
  buildProduct(34, {
    name: 'Châle Sahara Léopard',
    category: 'Imprimé Léopard',
    pattern: 'Léopard',
    color: 'Sable Foncé',
    description: 'Animalier dense, drapé impeccable.',
    price: 405
  }),
  buildProduct(35, {
    name: 'Châle Cachemire Éclipse',
    category: 'Châles en Fourrure',
    pattern: 'Fourrure',
    color: 'Ébène',
    description: 'Cachemire et fourrure pour un confort ultime.',
    price: 620
  }),
  buildProduct(36, {
    name: 'Châle Jardin de Soie',
    category: 'Châles Paisley',
    pattern: 'Soie',
    color: 'Vert Amande',
    description: 'Soie fluide, bordures fines.',
    price: 390
  }),
  buildProduct(37, {
    name: 'Châle Volute Paisley',
    category: 'Châles Paisley',
    pattern: 'Paisley',
    color: 'Bleu Poudré',
    description: 'Paisley élégant, finition aérienne.',
    price: 395
  }),
  buildProduct(38, {
    name: 'Châle Étoile d’Or',
    category: 'Châles en Fourrure',
    pattern: 'Fourrure',
    color: 'Champagne Intense',
    description: 'Volume noble et douceur exceptionnelle.',
    price: 575
  }),
  buildProduct(39, {
    name: 'Châle Panthère Noire',
    category: 'Imprimé Léopard',
    pattern: 'Léopard',
    color: 'Noir Profond',
    description: 'Motif fauve sombre, silhouette sophistiquée.',
    price: 420
  }),
  buildProduct(40, {
    name: 'Châle Opéra Soyeux',
    category: 'Châles Paisley',
    pattern: 'Soie',
    color: 'Champagne Doré',
    description: 'Soie lumineuse, élégance minimaliste.',
    price: 405
  })
];

const featuredProducts = products.slice(0, 10);

const getProductById = (id) => products.find((product) => product.id === id);

const getRelatedProducts = (product, limit = 10) => {
  if (!product) return products.slice(0, limit);
  const related = products.filter(
    (item) => item.id !== product.id && item.category === product.category
  );
  if (related.length >= limit) return related.slice(0, limit);
  const fallback = products.filter((item) => item.id !== product.id);
  return [...related, ...fallback.slice(0, limit - related.length)];
};

export { products, featuredProducts, getProductById, getRelatedProducts };
