import { useEffect } from 'react';
import { useProductStore } from '../stores';
import { EXQUISITE_PRODUCTS } from '../data/products';

export const useInitializeStores = () => {
  const setProducts = useProductStore((state) => state.setProducts);

  useEffect(() => {
    // Initialize product store with our product data
    setProducts(EXQUISITE_PRODUCTS);
  }, [setProducts]);
};