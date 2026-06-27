import { useState, useEffect } from 'react';
import { fetchSales, createSale } from '../services/api';
import { useProducts } from './useProducts';

export const useSales = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const { products } = useProducts();

  useEffect(() => {
    const loadSales = async () => {
      const salesData = await fetchSales();
      setSales(salesData);
      setLoading(false);
    };
    loadSales();
  }, []);

  const addSale = async (newSale) => {
    const createdSale = await createSale(newSale);
    setSales((prevSales) => [...prevSales, createdSale]);
  };

  return { sales, loading, addSale, products };
};