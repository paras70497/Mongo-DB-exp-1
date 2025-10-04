class ProductManager {
    constructor() {
        this.baseURL = '/api/products';
        this.currentProducts = [];
        this.editingProduct = null;
        this.init();
    }

    async init() {
        this.bindEvents();
        await this.loadProducts();
        this.updateStats();
    }

    bindEvents() {
        // Modal events
        document.getElementById('addProductBtn').addEventListener('click', () => this.openModal());
        document.getElementById('closeModal').addEventListener('click', () => this.closeModal());
        document.getElementById('cancelBtn').addEventListener('click', () => this.closeModal());
        document.getElementById('productForm').addEventListener('submit', (e) => this.handleSubmit(e));

        // Search and filter events
        document.getElementById('searchInput').addEventListener('input', (e) => this.handleSearch(e.target.value));
        document.getElementById('categoryFilter').addEventListener('change', (e) => this.handleFilter(e.target.value));
        document.getElementById('sortSelect').addEventListener('change', (e) => this.handleSort(e.target.value));

        // View toggle events
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.toggleView(e.target.closest('.view-btn').dataset.view));
        });

        // Confirmation modal events
        document.getElementById('confirmCancel').addEventListener('click', () => this.closeConfirmModal());
        document.getElementById('confirmDelete').addEventListener('click', () => this.confirmDelete());

        // Close modal on backdrop click
        document.getElementById('productModal').addEventListener('click', (e) => {
            if (e.target.id === 'productModal') this.closeModal();
        });

        document.getElementById('confirmModal').addEventListener('click', (e) => {
            if (e.target.id === 'confirmModal') this.closeConfirmModal();
        });
    }

    async loadProducts() {
        try {
            this.showLoading(true);
            const response = await fetch(this.baseURL);
            const result = await response.json();

            if (result.success) {
                this.currentProducts = result.data;
                this.renderProducts(this.currentProducts);
                this.updateStats();
            } else {
                this.showToast('Failed to load products', 'error');
            }
        } catch (error) {
            console.error('Error loading products:', error);
            this.showToast('Failed to load products', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    renderProducts(products) {
        const container = document.getElementById('productsGrid');
        const emptyState = document.getElementById('emptyState');

        if (products.length === 0) {
            container.innerHTML = '';
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';
        
        const isListView = container.classList.contains('list-view');
        
        container.innerHTML = products.map(product => this.createProductCard(product, isListView)).join('');

        // Bind product action events
        this.bindProductEvents();
    }

    createProductCard(product, isListView = false) {
        const cardClass = isListView ? 'product-card list-view' : 'product-card';
        const stockBadge = product.inStock ? 
            '<span class="product-badge badge-in-stock">In Stock</span>' : 
            '<span class="product-badge badge-out-of-stock">Out of Stock</span>';

        return `
            <div class="${cardClass}" data-id="${product._id}">
                <div class="product-image">
                    <img src="${product.imageUrl}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x300?text=No+Image'">
                    ${stockBadge}
                </div>
                <div class="product-content">
                    <div class="product-info">
                        <div class="product-header">
                            <div>
                                <h3 class="product-name">${product.name}</h3>
                                <span class="product-category">${product.category}</span>
                            </div>
                        </div>
                        <div class="product-price">$${product.price.toFixed(2)}</div>
                        ${product.description ? `<p class="product-description">${product.description}</p>` : ''}
                        <div class="product-date">Created: ${new Date(product.createdAt).toLocaleDateString()}</div>
                    </div>
                    <div class="product-actions">
                        <button class="action-btn edit" data-action="edit" data-id="${product._id}">
                            <i class="fas fa-edit"></i>
                            Edit
                        </button>
                        <button class="action-btn delete" data-action="delete" data-id="${product._id}">
                            <i class="fas fa-trash"></i>
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    bindProductEvents() {
        document.querySelectorAll('[data-action="edit"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = e.target.closest('[data-id]').dataset.id;
                this.editProduct(productId);
            });
        });

        document.querySelectorAll('[data-action="delete"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = e.target.closest('[data-id]').dataset.id;
                this.deleteProduct(productId);
            });
        });
    }

    openModal(product = null) {
        this.editingProduct = product;
        const modal = document.getElementById('productModal');
        const title = document.getElementById('modalTitle');
        const form = document.getElementById('productForm');

        title.textContent = product ? 'Edit Product' : 'Add New Product';
        
        if (product) {
            this.populateForm(product);
        } else {
            form.reset();
            this.clearErrors();
        }

        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        const modal = document.getElementById('productModal');
        modal.classList.remove('show');
        document.body.style.overflow = '';
        this.editingProduct = null;
        this.clearErrors();
    }

    populateForm(product) {
        document.getElementById('productName').value = product.name;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productStock').checked = product.inStock;
        document.getElementById('productImage').value = product.imageUrl || '';
        document.getElementById('productDescription').value = product.description || '';
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const productData = {
            name: formData.get('name'),
            price: parseFloat(formData.get('price')),
            category: formData.get('category'),
            inStock: formData.get('inStock') === 'on',
            imageUrl: formData.get('imageUrl') || undefined,
            description: formData.get('description') || undefined
        };

        try {
            const method = this.editingProduct ? 'PUT' : 'POST';
            const url = this.editingProduct ? `${this.baseURL}/${this.editingProduct._id}` : this.baseURL;

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(productData)
            });

            const result = await response.json();

            if (result.success) {
                this.showToast(
                    this.editingProduct ? 'Product updated successfully!' : 'Product created successfully!',
                    'success'
                );
                this.closeModal();
                await this.loadProducts();
            } else {
                if (result.errors) {
                    this.displayErrors(result.errors);
                } else {
                    this.showToast(result.message || 'An error occurred', 'error');
                }
            }
        } catch (error) {
            console.error('Error saving product:', error);
            this.showToast('Failed to save product', 'error');
        }
    }

    editProduct(productId) {
        const product = this.currentProducts.find(p => p._id === productId);
        if (product) {
            this.openModal(product);
        }
    }

    deleteProduct(productId) {
        this.productToDelete = productId;
        const modal = document.getElementById('confirmModal');
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    closeConfirmModal() {
        const modal = document.getElementById('confirmModal');
        modal.classList.remove('show');
        document.body.style.overflow = '';
        this.productToDelete = null;
    }

    async confirmDelete() {
        if (!this.productToDelete) return;

        try {
            const response = await fetch(`${this.baseURL}/${this.productToDelete}`, {
                method: 'DELETE'
            });

            const result = await response.json();

            if (result.success) {
                this.showToast('Product deleted successfully!', 'success');
                this.closeConfirmModal();
                await this.loadProducts();
            } else {
                this.showToast(result.message || 'Failed to delete product', 'error');
            }
        } catch (error) {
            console.error('Error deleting product:', error);
            this.showToast('Failed to delete product', 'error');
        }
    }

    handleSearch(searchTerm) {
        this.debounce(() => {
            this.applyFilters();
        }, 300);
    }

    handleFilter(category) {
        this.applyFilters();
    }

    handleSort(sortValue) {
        this.applyFilters();
    }

    async applyFilters() {
        const searchTerm = document.getElementById('searchInput').value;
        const category = document.getElementById('categoryFilter').value;
        const sortValue = document.getElementById('sortSelect').value;
        const [sortBy, order] = sortValue.split('-');

        const params = new URLSearchParams();
        if (searchTerm) params.append('search', searchTerm);
        if (category !== 'all') params.append('category', category);
        params.append('sortBy', sortBy);
        params.append('order', order);

        try {
            const response = await fetch(`${this.baseURL}?${params}`);
            const result = await response.json();

            if (result.success) {
                this.currentProducts = result.data;
                this.renderProducts(this.currentProducts);
                this.updateStats();
            }
        } catch (error) {
            console.error('Error applying filters:', error);
            this.showToast('Failed to filter products', 'error');
        }
    }

    toggleView(view) {
        const container = document.getElementById('productsGrid');
        const buttons = document.querySelectorAll('.view-btn');

        buttons.forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-view="${view}"]`).classList.add('active');

        if (view === 'list') {
            container.classList.add('list-view');
        } else {
            container.classList.remove('list-view');
        }

        this.renderProducts(this.currentProducts);
    }

    updateStats() {
        const totalProducts = this.currentProducts.length;
        const categories = [...new Set(this.currentProducts.map(p => p.category))].length;

        document.getElementById('totalProducts').textContent = totalProducts;
        document.getElementById('totalCategories').textContent = categories;

        // Animate counter
        this.animateCounter('totalProducts', totalProducts);
        this.animateCounter('totalCategories', categories);
    }

    animateCounter(elementId, targetValue) {
        const element = document.getElementById(elementId);
        const start = 0;
        const duration = 1000;
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.floor(start + (targetValue - start) * progress);
            
            element.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }

    showLoading(show) {
        const spinner = document.getElementById('loadingSpinner');
        const grid = document.getElementById('productsGrid');
        
        if (show) {
            spinner.style.display = 'flex';
            grid.style.display = 'none';
        } else {
            spinner.style.display = 'none';
            grid.style.display = 'grid';
        }
    }

    displayErrors(errors) {
        this.clearErrors();
        
        errors.forEach(error => {
            const field = error.field || error.param;
            const errorElement = document.getElementById(`${field}Error`);
            if (errorElement) {
                errorElement.textContent = error.message || error.msg;
            }
        });
    }

    clearErrors() {
        document.querySelectorAll('.error-message').forEach(el => {
            el.textContent = '';
        });
    }

    showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const iconMap = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            info: 'fas fa-info-circle'
        };

        toast.innerHTML = `
            <div class="toast-content">
                <i class="toast-icon ${iconMap[type]}"></i>
                <span class="toast-message">${message}</span>
                <button class="toast-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;

        container.appendChild(toast);

        // Bind close event
        toast.querySelector('.toast-close').addEventListener('click', () => {
            this.removeToast(toast);
        });

        // Auto remove after 4 seconds
        setTimeout(() => {
            this.removeToast(toast);
        }, 4000);
    }

    removeToast(toast) {
        toast.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }

    debounce(func, wait) {
        clearTimeout(this.debounceTimer);
        this.debounceTimer = setTimeout(func, wait);
    }
}

// Add slide out animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new ProductManager();
});