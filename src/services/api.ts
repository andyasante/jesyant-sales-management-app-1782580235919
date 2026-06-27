import axios from 'axios';
import { Product, Sale } from '../types';

const API_URL = 'http://localhost:5000/api';

export const fetchProducts = async (): Promise<Product[]> => {
  const response = await axios.get(`${API_URL}/products`);
  return response.data;
};

export const createSale = async (sale: Sale): Promise<Sale> => {
  const response = await axios.post(`${API_URL}/sales`, sale);
  return response.data;
};

export const fetchSales = async (): Promise<Sale[]> => {
  const response = await axios.get(`${API_URL}/sales`);
  return response.data;
};