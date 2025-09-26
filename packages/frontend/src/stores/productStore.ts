import { create } from 'zustand';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  images?: string[];
  sizes?: string[];
  sweetenerOptions?: string[];
  inStock: boolean;
  featured?: boolean;
  tags?: string[];
  ingredients?: string[];
  nutritionalInfo?: {
    calories?: number;
    protein?: number;
    carbs?: number;
    fat?: number;
    sugar?: number;
  };
}

interface ProductStore {
  products: Product[];
  featuredProducts: Product[];
  selectedCategory: string | null;
  searchQuery: string;
  isLoading: boolean;

  // Actions
  setProducts: (products: Product[]) => void;
  getProduct: (id: string) => Product | undefined;
  getProductsByCategory: (category: string) => Product[];
  getFeaturedProducts: () => Product[];
  searchProducts: (query: string) => Product[];
  setSelectedCategory: (category: string | null) => void;
  setSearchQuery: (query: string) => void;
  setLoading: (loading: boolean) => void;

  // Computed getters
  getAvailableCategories: () => string[];
  getFilteredProducts: () => Product[];
}

export const useProductStore = create<ProductStore>((set, get) => ({
  products: [],
  featuredProducts: [],
  selectedCategory: null,
  searchQuery: '',
  isLoading: false,

  setProducts: (products) => {
    set({
      products,
      featuredProducts: products.filter(p => p.featured),
    });
  },

  getProduct: (id) => {
    return get().products.find(product => product.id === id);
  },

  getProductsByCategory: (category) => {
    return get().products.filter(product =>
      product.category.toLowerCase() === category.toLowerCase()
    );
  },

  getFeaturedProducts: () => {
    return get().featuredProducts;
  },

  searchProducts: (query) => {
    const lowerQuery = query.toLowerCase();
    return get().products.filter(product =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery) ||
      (product.tags && product.tags.some(tag =>
        tag.toLowerCase().includes(lowerQuery)
      ))
    );
  },

  setSelectedCategory: (category) => {
    set({ selectedCategory: category });
  },

  setSearchQuery: (query) => {
    set({ searchQuery: query });
  },

  setLoading: (loading) => {
    set({ isLoading: loading });
  },

  getAvailableCategories: () => {
    const products = get().products;
    const categories = [...new Set(products.map(p => p.category))];
    return categories.sort();
  },

  getFilteredProducts: () => {
    const { products, selectedCategory, searchQuery } = get();
    let filtered = products;

    if (selectedCategory) {
      filtered = filtered.filter(p =>
        p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery) ||
        p.category.toLowerCase().includes(lowerQuery) ||
        (p.tags && p.tags.some(tag =>
          tag.toLowerCase().includes(lowerQuery)
        ))
      );
    }

    return filtered;
  },
}));