import { Category, Product } from '@/types';

export const categories: Category[] = [
  {
    id: '1',
    name: '모자/캡',
    slug: 'caps',
    description: '아웃도어 모자, 캡, 비니',
    image: '/images/categories/caps.jpg',
  },
  {
    id: '2',
    name: '의류',
    slug: 'clothing',
    description: '아웃도어 의류, 재킷, 팬츠',
    image: '/images/categories/clothing.jpg',
  },
  {
    id: '3',
    name: '가방/배낭',
    slug: 'bags',
    description: '백팩, 더플백, 파우치',
    image: '/images/categories/bags.jpg',
  },
  {
    id: '4',
    name: '신발',
    slug: 'shoes',
    description: '등산화, 트레킹화, 샌들',
    image: '/images/categories/shoes.jpg',
  },
  {
    id: '5',
    name: '캠핑용품',
    slug: 'camping',
    description: '텐트, 침낭, 캠핑 장비',
    image: '/images/categories/camping.jpg',
  },
];

export const products: Product[] = [
  {
    id: '1',
    name: '몽벨 리브니트 빌캡',
    slug: 'montbell-rib-knit-bill-cap',
    description: '몽벨의 리브니트 빌캡입니다. 부드러운 니트 소재로 착용감이 편안하며, 빌(챙)이 있어 햇빛을 가려줍니다. 일상과 아웃도어 활동 모두에 적합한 실용적인 디자인입니다.',
    price: 45000,
    categoryId: '1',
    images: [
      { id: '1-1', url: 'https://webshop.montbell.jp/common/images/product/prod_c/c_1118585_otml.jpg', alt: '몽벨 리브니트 빌캡', isPrimary: true },
    ],
    stock: 20,
    isActive: true,
    rating: 4.7,
    createdAt: '2024-01-20',
    updatedAt: '2024-01-20',
  },
  {
    id: '2',
    name: '크리마플러스 O.D. 이어워머 캡',
    slug: 'climaplus-od-ear-warmer-cap',
    description: '몽벨 크리마플러스 O.D. 이어워머 캡입니다. 귀를 따뜻하게 덮어주는 이어플랩이 있어 추운 날씨에 최적입니다. 보온성과 통기성이 뛰어난 크리마플러스 소재를 사용했습니다.',
    price: 52000,
    categoryId: '1',
    images: [
      { id: '2-1', url: 'https://webshop.montbell.jp/common/images/product/prod_c/c_1118733_bk.jpg', alt: '크리마플러스 O.D. 이어워머 캡', isPrimary: true },
    ],
    stock: 15,
    isActive: true,
    rating: 4.8,
    createdAt: '2024-01-19',
    updatedAt: '2024-01-19',
  },
];

// 헬퍼 함수들
export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (categoryId: string): Product[] => {
  return products.filter(p => p.categoryId === categoryId);
};

export const getProductsBySlug = (slug: string): Product | undefined => {
  return products.find(p => p.slug === slug);
};

export const getCategoryBySlug = (slug: string): Category | undefined => {
  return categories.find(c => c.slug === slug);
};

export const getNewProducts = (limit: number = 6): Product[] => {
  return [...products]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
};

export const getTopRatedProducts = (limit: number = 3): Product[] => {
  return [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
};

export const searchProducts = (query: string): Product[] => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(p =>
    p.name.toLowerCase().includes(lowercaseQuery) ||
    p.description.toLowerCase().includes(lowercaseQuery)
  );
};
