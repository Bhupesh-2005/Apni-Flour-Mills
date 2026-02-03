import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const fetchProducts = async () => {
    const { data } = await api.get('/products');
    return data;
};

export const fetchProductById = async (id) => {
    const { data } = await api.get(`/products/${id}`);
    return data;
};

export const registerDealer = async (dealerData) => {
    const { data } = await api.post('/dealers', dealerData);
    return data;
};

export default api;
