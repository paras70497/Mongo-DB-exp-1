// Simple in-memory database for demo purposes
class MemoryDatabase {
    constructor() {
        this.products = [];
        this.nextId = 1;
        this.initSampleData();
    }

    initSampleData() {
        const sampleProducts = [
            {
                name: "iPhone 15 Pro Max",
                price: 1199.99,
                category: "Electronics",
                description: "Latest iPhone with advanced camera system and A17 Pro chip",
                imageUrl: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop",
                inStock: true
            },
            {
                name: "Wireless Bluetooth Headphones",
                price: 89.99,
                category: "Electronics",
                description: "Premium noise-cancelling headphones with 30-hour battery life",
                imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
                inStock: true
            },
            {
                name: "Men's Casual T-Shirt",
                price: 24.99,
                category: "Clothing",
                description: "Comfortable cotton t-shirt perfect for everyday wear",
                imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop",
                inStock: true
            },
            {
                name: "JavaScript: The Definitive Guide",
                price: 45.99,
                category: "Books",
                description: "Comprehensive guide to JavaScript programming language",
                imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=300&fit=crop",
                inStock: true
            },
            {
                name: "Indoor Plant Pot Set",
                price: 34.99,
                category: "Home & Garden",
                description: "Beautiful ceramic pots perfect for indoor plants",
                imageUrl: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=300&h=300&fit=crop",
                inStock: false
            }
        ];

        this.products = sampleProducts.map(product => ({
            _id: (this.nextId++).toString(),
            ...product,
            createdAt: new Date(),
            updatedAt: new Date()
        }));
    }

    async findAll(query = {}) {
        let results = [...this.products];

        // Apply category filter
        if (query.category && query.category !== 'all') {
            results = results.filter(p => p.category === query.category);
        }

        // Apply search filter
        if (query.search) {
            const searchTerm = query.search.toLowerCase();
            results = results.filter(p => 
                p.name.toLowerCase().includes(searchTerm) ||
                (p.description && p.description.toLowerCase().includes(searchTerm))
            );
        }

        // Apply sorting
        if (query.sortBy) {
            const { sortBy, order = 'desc' } = query;
            results.sort((a, b) => {
                let valueA = a[sortBy];
                let valueB = b[sortBy];

                if (sortBy === 'createdAt' || sortBy === 'updatedAt') {
                    valueA = new Date(valueA);
                    valueB = new Date(valueB);
                }

                if (typeof valueA === 'string') {
                    valueA = valueA.toLowerCase();
                    valueB = valueB.toLowerCase();
                }

                if (order === 'asc') {
                    return valueA > valueB ? 1 : -1;
                } else {
                    return valueA < valueB ? 1 : -1;
                }
            });
        }

        return {
            success: true,
            count: results.length,
            data: results
        };
    }

    async findById(id) {
        const product = this.products.find(p => p._id === id);
        if (!product) {
            return { success: false, message: 'Product not found' };
        }
        return { success: true, data: product };
    }

    async create(productData) {
        // Simple validation
        const errors = this.validateProduct(productData);
        if (errors.length > 0) {
            return { success: false, message: 'Validation Error', errors };
        }

        const newProduct = {
            _id: (this.nextId++).toString(),
            ...productData,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        this.products.push(newProduct);
        return { success: true, message: 'Product created successfully', data: newProduct };
    }

    async update(id, productData) {
        const index = this.products.findIndex(p => p._id === id);
        if (index === -1) {
            return { success: false, message: 'Product not found' };
        }

        // Simple validation
        const errors = this.validateProduct(productData);
        if (errors.length > 0) {
            return { success: false, message: 'Validation Error', errors };
        }

        this.products[index] = {
            ...this.products[index],
            ...productData,
            updatedAt: new Date()
        };

        return { success: true, message: 'Product updated successfully', data: this.products[index] };
    }

    async delete(id) {
        const index = this.products.findIndex(p => p._id === id);
        if (index === -1) {
            return { success: false, message: 'Product not found' };
        }

        const deletedProduct = this.products.splice(index, 1)[0];
        return { success: true, message: 'Product deleted successfully', data: deletedProduct };
    }

    validateProduct(productData) {
        const errors = [];
        const validCategories = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Beauty', 'Food & Beverages', 'Other'];

        if (!productData.name || productData.name.length < 2 || productData.name.length > 100) {
            errors.push({ field: 'name', message: 'Product name must be between 2 and 100 characters' });
        }

        if (!productData.price || productData.price <= 0) {
            errors.push({ field: 'price', message: 'Price must be a positive number' });
        }

        if (!productData.category || !validCategories.includes(productData.category)) {
            errors.push({ field: 'category', message: 'Invalid category selected' });
        }

        if (productData.description && productData.description.length > 500) {
            errors.push({ field: 'description', message: 'Description cannot exceed 500 characters' });
        }

        return errors;
    }
}

module.exports = MemoryDatabase;