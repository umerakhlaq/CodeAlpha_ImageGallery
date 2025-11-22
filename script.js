class ImageGallery {
    constructor() {
        this.images = [
            {
                src: 'https://images.unsplash.com/photo-1622899505135-694e8ccffce8?w=400',
                category: 'nature',
                caption: 'Mountain Lake'
            },
            {
                src: 'https://images.unsplash.com/photo-1493397212122-2b85dda8106b?w=400',
                category: 'architecture',
                caption: 'Glass Tower'
            },
            {
                src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
                category: 'people',
                caption: 'Smiling Woman'
            },
            {
                src: 'https://plus.unsplash.com/premium_photo-1673697239936-c2599b0b0498?w=400',
                category: 'nature',
                caption: 'Sunlit Forest'
            },
            {
                src: 'https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a?w=400',
                category: 'architecture',
                caption: 'Futuristic Lines'
            },
            {
                src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
                category: 'people',
                caption: 'Confident Man'
            },
            {
                src: 'https://plus.unsplash.com/premium_photo-1661887171705-4b972792d103?w=400',
                category: 'nature',
                caption: 'Green Valley'
            },
            {
                src: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=400',
                category: 'architecture',
                caption: 'Classic Columns'
            }
        ];

        this.currentIndex = 0;
        this.filter = 'all';
        this.init();
    }

    init() {
        this.renderGallery();
        this.setupEventListeners();
    }

    renderGallery() {
        const gallery = document.querySelector('.gallery');
        const filteredImages = this.filter === 'all'
            ? this.images
            : this.images.filter(img => img.category === this.filter);

        gallery.innerHTML = filteredImages.map((image, index) => `
            <div class="gallery-item" data-index="${index}" data-category="${image.category}">
                <img src="${image.src}" alt="${image.caption}">
                <div class="category-tag">${image.category}</div>
                <div class="image-overlay">
                    <h3>${image.caption}</h3>
                    <p>Click to view larger</p>
                </div>
            </div>
        `).join('');
    }

    setupEventListeners() {
        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.filter = e.target.dataset.filter;
                this.renderGallery();
            });
        });

        // Gallery item clicks
        document.querySelector('.gallery').addEventListener('click', (e) => {
            const galleryItem = e.target.closest('.gallery-item');
            if (galleryItem) {
                this.openLightbox(parseInt(galleryItem.dataset.index));
            }
        });

        // Lightbox controls
        document.querySelector('.close-btn').addEventListener('click', () => this.closeLightbox());
        document.querySelector('.prev-btn').addEventListener('click', () => this.navigate(-1));
        document.querySelector('.next-btn').addEventListener('click', () => this.navigate(1));

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!document.getElementById('lightbox').classList.contains('active')) return;

            switch (e.key) {
                case 'Escape':
                    this.closeLightbox();
                    break;
                case 'ArrowLeft':
                    this.navigate(-1);
                    break;
                case 'ArrowRight':
                    this.navigate(1);
                    break;
            }
        });

        // Close lightbox when clicking outside image
        document.getElementById('lightbox').addEventListener('click', (e) => {
            if (e.target === document.getElementById('lightbox')) {
                this.closeLightbox();
            }
        });
    }

    openLightbox(index) {
        const filteredImages = this.filter === 'all'
            ? this.images
            : this.images.filter(img => img.category === this.filter);

        this.currentIndex = index;
        this.updateLightbox(filteredImages);
        document.getElementById('lightbox').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeLightbox() {
        document.getElementById('lightbox').classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    navigate(direction) {
        const filteredImages = this.filter === 'all'
            ? this.images
            : this.images.filter(img => img.category === this.filter);

        this.currentIndex = (this.currentIndex + direction + filteredImages.length) % filteredImages.length;
        this.updateLightbox(filteredImages);
    }

    updateLightbox(images) {
        const image = images[this.currentIndex];
        document.getElementById('lightbox-img').src = image.src;
        document.getElementById('lightbox-img').alt = image.caption;
        document.getElementById('image-caption').textContent = image.caption;
        document.getElementById('image-count').textContent = `${this.currentIndex + 1} / ${images.length}`;
    }
}

// Initialize the gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ImageGallery();
});