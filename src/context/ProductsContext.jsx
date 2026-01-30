import { createContext, useContext, useState, useEffect } from 'react';
import { products as initialProducts } from '../data/products';

const ProductsContext = createContext();

export function useProducts() {
    return useContext(ProductsContext);
}

export function ProductsProvider({ children }) {
    const [products, setProducts] = useState(() => {
        const saved = localStorage.getItem('products');
        return saved ? JSON.parse(saved) : initialProducts;
    });

    useEffect(() => {
        localStorage.setItem('products', JSON.stringify(products));
    }, [products]);

    const getProduct = (id) => {
        return products.find(product => product.id === id)
    }

    const rateProduct = (productId, newRating) => {
        setProducts(prevProducts => prevProducts.map(product => {
            if (product.id === productId) {
                const currentRating = product.rating || { stars: 0, count: 0 };
                const count = currentRating.count || 0;
                const stars = currentRating.stars || 0;

                // Create a weighted average
                // We'll treat the new rating as one additional vote
                // Note: In a real app we would track IF the user voted.
                // Here we just allow multiple votes for demo/fix purposes.
                const newCount = count + 1;
                const newStars = ((stars * count) + newRating) / newCount;

                // Round to 1 decimal place
                const roundedStars = Math.round(newStars * 10) / 10;

                return {
                    ...product,
                    rating: {
                        stars: roundedStars,
                        count: newCount
                    }
                };
            }
            return product;
        }));
    };

    const [searchQuery, setSearchQuery] = useState('');

    return (
        <ProductsContext.Provider value={{ products, rateProduct, getProduct, searchQuery, setSearchQuery }}>
            {children}
        </ProductsContext.Provider>
    );
}
