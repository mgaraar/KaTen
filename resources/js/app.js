const menuItems = [
    {
        id: 'nasi-goreng',
        name: 'Nasi Goreng',
        seller: 'Dapur Bu Rini',
        category: 'Makanan',
        price: 15000,
        stock: 10,
        eta: 12,
        description: 'Nasi goreng dengan telur mata sapi dan acar.',
        image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Nasi goreng hangat dengan telur mata sapi',
        reviewName: 'Dina',
        review: 'Porsinya pas, telurnya enak, dan cepat siap.',
        rating: 5,
        customization: {
            label: 'Level pedas',
            options: ['Tidak pedas', 'Sedang', 'Pedas'],
            default: 'Tidak pedas',
        },
    },
    {
        id: 'mie-ayam',
        name: 'Mie Ayam',
        seller: 'Bakmi Pak Dedi',
        category: 'Makanan',
        price: 13000,
        stock: 5,
        eta: 12,
        description: 'Mi dengan ayam berbumbu dan sawi.',
        image: '/images/menu/miyam.jpg',
        imageAlt: 'Semangkuk mie dengan ayam dan sayuran',
        reviewName: 'Raka',
        review: 'Ayamnya gurih dan porsinya pas.',
        rating: 4,
        customization: {
            label: 'Pilihan sambal',
            options: ['Tanpa sambal', 'Sambal sedikit', 'Sambal banyak'],
            default: 'Sambal sedikit',
        },
    },
    {
        id: 'es-teh',
        name: 'Es Teh',
        seller: 'Kedai Segar',
        category: 'Minuman',
        price: 5000,
        stock: 2,
        eta: 5,
        description: 'Teh manis dingin dengan es batu.',
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Segelas es teh segar',
        reviewName: 'Raka',
        review: 'Segar, manisnya pas.',
        rating: 4,
        customization: {
            label: 'Pilihan es',
            options: ['Pakai es', 'Tanpa es'],
            default: 'Pakai es',
        },
    },
    {
        id: 'ayam-geprek',
        name: 'Ayam Geprek',
        seller: 'Dapur Bu Rini',
        category: 'Makanan',
        price: 17000,
        stock: 0,
        eta: 12,
        description: 'Ayam goreng renyah dengan sambal geprek.',
        image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Ayam goreng renyah',
        reviewName: 'Naya',
        review: 'Kulitnya renyah, isiannya lembut.',
        rating: 5,
        customization: {
            label: 'Level pedas',
            options: ['Tidak pedas', 'Sedang', 'Pedas'],
            default: 'Sedang',
        },
    },
    {
        id: 'risol-mayo',
        name: 'Risol Mayo',
        seller: 'Warung Camilan',
        category: 'Snack',
        price: 8000,
        stock: 8,
        eta: 5,
        description: 'Risol renyah isi mayo, telur, dan daging asap.',
        image: '/images/menu/risol.jpg',
        imageAlt: 'Camilan goreng renyah',
        reviewName: 'Naya',
        review: 'Kulitnya renyah, isiannya lembut.',
        rating: 5,
        customization: {
            label: 'Pilihan saus',
            options: ['Saus normal', 'Saus terpisah', 'Mayo ekstra'],
            default: 'Saus normal',
        },
    },
    {
        id: 'gado-gado',
        name: 'Gado-Gado',
        seller: 'Kantin Bu Sari',
        category: 'Makanan',
        price: 14000,
        stock: 7,
        eta: 10,
        description: 'Sayuran segar, tahu, dan telur dengan bumbu kacang.',
        image: '/images/menu/gado.jpg',
        imageAlt: 'Semangkuk sayuran segar dengan pelengkap',
        reviewName: 'Ayu',
        review: 'Sayurannya segar dan bumbu kacangnya mantap.',
        rating: 5,
        customization: {
            label: 'Level pedas',
            options: ['Tidak pedas', 'Sedang', 'Pedas'],
            default: 'Sedang',
        },
    },
    {
        id: 'sate-ayam',
        name: 'Sate Ayam',
        seller: 'Warung Pak Joko',
        category: 'Makanan',
        price: 18000,
        stock: 6,
        eta: 15,
        description: 'Sate ayam bakar dengan bumbu kacang dan lontong.',
        image: '/images/menu/sate.jpg',
        imageAlt: 'Hidangan sate bakar dengan pelengkap',
        reviewName: 'Bima',
        review: 'Bumbunya gurih dan sate dibakar pas.',
        rating: 5,
        customization: {
            label: 'Pilihan sambal',
            options: ['Tanpa sambal', 'Sambal sedikit', 'Sambal banyak'],
            default: 'Sambal sedikit',
        },
    },
    {
        id: 'lumpia-sayur',
        name: 'Lumpia Sayur',
        seller: 'Warung Camilan',
        category: 'Snack',
        price: 7000,
        stock: 9,
        eta: 5,
        description: 'Lumpia renyah dengan isian sayur dan saus cocol.',
        image: '/images/menu/lumpia.webp',
        imageAlt: 'Lumpia goreng renyah',
        reviewName: 'Nina',
        review: 'Renyah dan enak buat camilan sore.',
        rating: 4,
        customization: {
            label: 'Pilihan saus',
            options: ['Saus normal', 'Saus terpisah', 'Tanpa saus'],
            default: 'Saus normal',
        },
    },
    {
        id: 'roti-bakar',
        name: 'Roti Bakar Cokelat',
        seller: 'Kedai Senja',
        category: 'Snack',
        price: 12000,
        stock: 5,
        eta: 8,
        description: 'Roti panggang hangat dengan isian cokelat lumer.',
        image: '/images/menu/roti-bakar.jpg',
        imageAlt: 'Roti panggang hangat',
        reviewName: 'Dita',
        review: 'Cokelatnya banyak dan rotinya masih hangat.',
        rating: 5,
        customization: {
            label: 'Tambahan topping',
            options: ['Tanpa topping', 'Keju', 'Pisang'],
            default: 'Tanpa topping',
        },
    },
    {
        id: 'kopi-susu',
        name: 'Kopi Susu Gula Aren',
        seller: 'Kedai Segar',
        category: 'Minuman',
        price: 10000,
        stock: 8,
        eta: 5,
        description: 'Kopi susu dingin dengan manis gula aren.',
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Segelas kopi susu dingin',
        reviewName: 'Rafi',
        review: 'Kopinya ringan, manisnya pas.',
        rating: 5,
        customization: {
            label: 'Pilihan es',
            options: ['Pakai es', 'Es sedikit', 'Tanpa es'],
            default: 'Pakai es',
        },
    },
    {
        id: 'jus-alpukat',
        name: 'Jus Alpukat',
        seller: 'Kedai Segar',
        category: 'Minuman',
        price: 9000,
        stock: 0,
        eta: 5,
        description: 'Jus alpukat lembut yang dibuat saat dipesan.',
        image: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Segelas jus buah segar',
        reviewName: 'Ayu',
        review: 'Teksturnya lembut dan tidak terlalu manis.',
        rating: 4,
        customization: {
            label: 'Pilihan gula',
            options: ['Normal', 'Sedikit', 'Tanpa gula'],
            default: 'Normal',
        },
    },
    {
        id: 'air-putih',
        name: 'Air Mineral',
        seller: 'Kedai Segar',
        category: 'Minuman',
        price: 3000,
        stock: 20,
        eta: 2,
        description: 'Air mineral dalam kemasan, disajikan dingin atau biasa.',
        image: '/images/menu/aer.jpg',
        imageAlt: 'Air mineral dalam botol',
        reviewName: 'Ayu',
        review: 'Dingin dan menyegarkan.',
        rating: 5,
        customization: {
            label: 'Suhu minuman',
            options: ['Biasa', 'Dingin'],
            default: 'Dingin',
        },
    },
    {
        id: 'kopi-hitam',
        name: 'Kopi Hitam',
        seller: 'Kedai Senja',
        category: 'Minuman',
        price: 8000,
        stock: 12,
        eta: 5,
        description: 'Kopi hitam seduh dengan aroma kuat dan rasa mantap.',
        image: 'images/menu/kopi hitam.webp',
        imageAlt: 'Secangkir kopi hitam',
        reviewName: 'Rafi',
        review: 'Aroma kopinya harum dan tidak terlalu asam.',
        rating: 5,
        customization: {
            label: 'Pilihan gula',
            options: ['Tanpa gula', 'Sedikit', 'Normal'],
            default: 'Normal',
        },
    },
    {
        id: 'matcha',
        name: 'Matcha Latte',
        seller: 'Kedai Segar',
        category: 'Minuman',
        price: 14000,
        stock: 8,
        eta: 6,
        description: 'Matcha lembut berpadu susu, tersedia dingin atau hangat.',
        image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Segelas matcha latte',
        reviewName: 'Dita',
        review: 'Rasa matchanya terasa dan manisnya pas.',
        rating: 5,
        customization: {
            label: 'Suhu minuman',
            options: ['Dingin', 'Hangat'],
            default: 'Dingin',
        },
    },
    {
        id: 'rendang',
        name: 'Rendang Sapi',
        seller: 'Rumah Makan Minang',
        category: 'Makanan',
        price: 25000,
        stock: 7,
        eta: 20,
        description: 'Daging sapi empuk dimasak lama dengan rempah khas Minang.',
        image: '/images/menu/rendang.jpg',
        imageAlt: 'Rendang sapi berbumbu dengan nasi',
        reviewName: 'Dina',
        review: 'Dagingnya empuk dan bumbunya meresap.',
        rating: 5,
        customization: {
            label: 'Level pedas',
            options: ['Tidak pedas', 'Sedang', 'Pedas'],
            default: 'Sedang',
        },
    },
    {
        id: 'soto-ayam',
        name: 'Soto Ayam',
        seller: 'Warung Soto Pak Hadi',
        category: 'Makanan',
        price: 16000,
        stock: 9,
        eta: 12,
        description: 'Soto ayam hangat dengan soun, telur, dan koya.',
        image: '/images/menu/soto.webp',
        imageAlt: 'Semangkuk soto ayam hangat',
        reviewName: 'Raka',
        review: 'Kuahnya gurih dan porsinya mengenyangkan.',
        rating: 5,
        customization: {
            label: 'Tambahan',
            options: ['Tanpa koya', 'Koya sedikit', 'Koya ekstra'],
            default: 'Koya sedikit',
        },
    },
    {
        id: 'bakso',
        name: 'Bakso Urat',
        seller: 'Bakso Pak Kumis',
        category: 'Makanan',
        price: 15000,
        stock: 10,
        eta: 12,
        description: 'Bakso urat kenyal dengan kuah kaldu dan mi.',
        image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=800&q=85',
        imageAlt: 'Semangkuk bakso dengan mi dan kuah',
        reviewName: 'Bima',
        review: 'Baksonya terasa daging dan kuahnya sedap.',
        rating: 5,
        customization: {
            label: 'Pilihan sambal',
            options: ['Tanpa sambal', 'Sambal sedikit', 'Sambal banyak'],
            default: 'Sambal sedikit',
        },
    },
    {
        id: 'pempek',
        name: 'Pempek Kapal Selam',
        seller: 'Pempek Palembang Bu Lia',
        category: 'Snack',
        price: 18000,
        stock: 8,
        eta: 15,
        description: 'Pempek ikan isi telur dengan cuko khas Palembang.',
        image: '/images/menu/pempek.webp',
        imageAlt: 'Camilan goreng renyah',
        reviewName: 'Ayu',
        review: 'Cukonya mantap, pempeknya juga terasa ikannya.',
        rating: 5,
        customization: {
            label: 'Level cuko',
            options: ['Cuko sedikit', 'Cuko normal', 'Cuko ekstra'],
            default: 'Cuko normal',
        },
    },
    {
        id: 'martabak-manis',
        name: 'Martabak Manis',
        seller: 'Martabak Bang Rudi',
        category: 'Snack',
        price: 22000,
        stock: 6,
        eta: 15,
        description: 'Martabak tebal dan lembut dengan cokelat serta keju.',
        image: '/images/menu/roti-bakar.jpg',
        imageAlt: 'Roti panggang hangat',
        reviewName: 'Nina',
        review: 'Teksturnya lembut dengan isian yang melimpah.',
        rating: 5,
        customization: {
            label: 'Topping',
            options: ['Cokelat', 'Keju', 'Cokelat dan keju'],
            default: 'Cokelat dan keju',
        },
    },
];

const categories = ['Semua', 'Favorit', 'Makanan', 'Minuman', 'Snack'];
const homeAnnouncements = [
    {
        eyebrow: 'HANGAT DARI DAPUR PILIHAN',
        title: 'Rasa rumahan,\nsiap menemani harimu.',
        description: 'Pilih menu favoritmu dan pesan dengan mudah.',
        image: getMenuItem('nasi-goreng').image,
        category: 'Semua',
        button: 'Jelajahi menu',
    },
    {
        eyebrow: 'PILIHAN MINUMAN',
        title: 'Teman segar\ndi setiap waktu.',
        description: 'Temukan es teh, kopi, dan minuman lainnya.',
        image: getMenuItem('es-teh').image,
        category: 'Minuman',
        button: 'Lihat minuman',
    },
    {
        eyebrow: 'INFO MENU CAMILAN',
        title: 'Camilan enak\nuntuk jeda harimu.',
        description: 'Jelajahi camilan dari warung pilihan KanTen.',
        image: getMenuItem('risol-mayo').image,
        category: 'Snack',
        button: 'Lihat camilan',
    },
];
const storageKeys = {
    cart: 'kanten-app-cart-v2',
    cartNotes: 'kanten-app-cart-notes-v2',
    cartOptions: 'kanten-app-cart-options-v1',
    legacyCartSpice: 'kanten-app-cart-spice-v1',
    orders: 'kanten-app-orders-v2',
    profile: 'kanten-app-profile-v2',
    favorites: 'kanten-app-favorites-v1',
    menuOverrides: 'kanten-app-menu-overrides-v1',
};
const root = document.querySelector('#app-root');
const toastRegion = document.querySelector('#toast-region');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let csrfToken = document.querySelector('meta[name="csrf-token"]')?.content ?? '';

function updateCsrfToken(token) {
    csrfToken = token;
    document.querySelector('meta[name="csrf-token"]').content = token;
}

function readStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
    } catch (error) {
        console.error(`KanTen could not read local storage key "${key}".`, error);
        return fallback;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error(`KanTen could not save local storage key "${key}".`, error);
        showToast('Penyimpanan browser tidak tersedia. Perubahan hanya tersimpan sementara.');
        return false;
    }
}

function validCart(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        return {};
    }

    return Object.fromEntries(
        Object.entries(value).filter(([id, quantity]) => (
            menuItems.some((item) => item.id === cartProductId(id))
            && Number.isInteger(quantity)
            && quantity > 0
            && quantity <= 99
        )),
    );
}

function validCartOptions(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        return {};
    }

    return Object.fromEntries(
        Object.entries(value).filter(([id, option]) => {
            const item = getMenuItem(cartProductId(id));
            return item && item.customization?.options.includes(option);
        }),
    );
}

function validOrder(order) {
    return Boolean(
        order
        && typeof order === 'object'
        && typeof order.id === 'string'
        && Array.isArray(order.items)
        && order.items.length > 0
        && order.items.every((item) => (
            item
            && typeof item === 'object'
            && menuItems.some((menuItem) => menuItem.id === item.id)
            && Number.isInteger(item.quantity)
            && item.quantity > 0
        ))
        && (order.review === undefined || (
            order.review
            && typeof order.review === 'object'
            && Number.isInteger(order.review.rating)
            && order.review.rating >= 1
            && order.review.rating <= 5
            && typeof order.review.comment === 'string'
            && (order.review.itemId === undefined || menuItems.some((item) => item.id === order.review.itemId))
            && (order.review.name === undefined || typeof order.review.name === 'string')
        ))
        && ['Diproses', 'Siap diambil', 'Selesai'].includes(order.status)
        && typeof order.store === 'string',
    );
}

const storedProfile = readStorage(storageKeys.profile, {});
const state = {
    view: root.dataset.authenticated === 'true' ? 'home' : 'login',
    activeTab: 'Beranda',
    category: 'Semua',
    search: '',
    sort: 'Rekomendasi',
    homeSlide: 0,
    favorites: readStorage(storageKeys.favorites, []).filter((id) =>
        typeof id === 'string' && menuItems.some((item) => item.id === id)
    ),
    selectedItem: null,
    selectedQuantity: 0,
    selectedOption: '',
    itemNote: '',
    fulfilment: 'Makan di tempat',
    paymentState: 'pending',
    pendingGroups: [],
    pendingPayment: 0,
    orders: readStorage(storageKeys.orders, []).filter(validOrder),
    cart: validCart(readStorage(storageKeys.cart, {})),
    profile: {
        name: root.dataset.authenticated === 'true'
            ? root.dataset.userName
            : typeof storedProfile?.name === 'string' ? storedProfile.name.slice(0, 70) : 'Alya Pratama',
        nim: root.dataset.authenticated === 'true'
            ? root.dataset.userNim
            : typeof storedProfile?.nim === 'string' ? storedProfile.nim.slice(0, 24) : '',
        phone: typeof storedProfile?.phone === 'string' ? storedProfile.phone.slice(0, 24) : '',
    },
    filterStatus: 'Semua',
    selectedOrderId: null,
    reviewOrderId: null,
    reviewRating: 0,
    reviewComment: '',
    loginError: '',
    loginAttempted: false,
    loginPending: false,
    loginNim: typeof storedProfile?.nim === 'string' ? storedProfile.nim : '',
    loginPassword: '',
    passwordVisible: false,
    searchDraft: '',
    returnView: 'home',
    returnTab: 'Beranda',
    modal: null,
};

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
    })[character]);
}

function rupiah(value) {
    return `Rp${new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 }).format(value)}`;
}

function getMenuItem(id) {
    return menuItems.find((item) => item.id === id) ?? null;
}

function cartProductId(lineId) {
    return lineId.split('::', 1)[0];
}

function cartLineId(itemId, customization, note) {
    return `${itemId}::${encodeURIComponent(customization)}::${encodeURIComponent(note)}`;
}

function itemCartQuantity(itemId) {
    return Object.entries(state.cart).reduce((sum, [lineId, quantity]) => (
        cartProductId(lineId) === itemId ? sum + quantity : sum
    ), 0);
}

function remainingStock(itemId) {
    const item = getMenuItem(itemId);
    if (!item) {
        return 0;
    }

    const override = readStorage(storageKeys.menuOverrides, {})[itemId];
    if (override?.available === false) {
        return 0;
    }

    const baseStock = Number.isInteger(override?.stock) ? override.stock : item.stock;
    const soldQuantity = state.orders.reduce((total, order) => (
        total + order.items.reduce((orderTotal, entry) => (
            entry.id === itemId ? orderTotal + entry.quantity : orderTotal
        ), 0)
    ), 0);

    return Math.max(0, baseStock - soldQuantity);
}

function cartCount() {
    return Object.values(state.cart).reduce((sum, quantity) => sum + quantity, 0);
}

function cartSubtotal() {
    return cartItems().reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function cartItems() {
    return Object.entries(state.cart)
        .map(([lineId, quantity]) => {
            const id = cartProductId(lineId);
            const item = getMenuItem(id);
            return item ? {
                ...item,
                lineId,
                quantity,
                customization: state.cartOptions?.[lineId] ?? item.customization?.default ?? '',
                note: state.cartNotes?.[lineId] ?? '',
            } : null;
        })
        .filter(Boolean);
}

function groupedCart() {
    return cartItems().reduce((groups, item) => {
        const group = groups.find((entry) => entry.store === item.seller);
        if (group) {
            group.items.push(item);
        } else {
            groups.push({ store: item.seller, eta: item.eta, items: [item] });
        }
        return groups;
    }, []);
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastRegion.append(toast);
    window.setTimeout(() => toast.remove(), 2800);
}

function menuReviews(item) {
    const savedReviews = state.orders
        .filter((order) => order.review && (order.review.itemId ?? order.items[0]?.id) === item.id)
        .map((order) => ({
            name: order.review.name || 'Pembeli KanTen',
            rating: order.review.rating,
            comment: order.review.comment,
            reviewedAt: order.review.reviewedAt ?? order.createdAt ?? '',
            verified: true,
        }))
        .sort((first, second) => (
            (Date.parse(second.reviewedAt) || 0) - (Date.parse(first.reviewedAt) || 0)
        ));

    return [
        ...savedReviews,
        { name: item.reviewName, rating: item.rating, comment: item.review, verified: false },
    ];
}

function menuRating(item) {
    const reviews = menuReviews(item);
    const average = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

    return { count: reviews.length, average: average.toFixed(1), reviews };
}

function ratingSummary(item) {
    const rating = menuRating(item);
    const stars = '★'.repeat(Math.round(Number(rating.average))) + '☆'.repeat(5 - Math.round(Number(rating.average)));

    return `<span class="food-rating-stars" aria-label="Rating ${rating.average} dari 5">${stars}</span><span>${rating.average}</span><span>(${rating.count} ulasan)</span>`;
}

function icon(name) {
    const paths = {
        home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z"/>',
        orders: '<path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
        profile: '<circle cx="12" cy="8" r="3.5"/><path d="M5 21a7 7 0 0 1 14 0"/>',
        cart: '<path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 9H7"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
        search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2"/>',
    };

    return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name] ?? ''}</svg>`;
}

function topbar(title, options = {}) {
    if (options.hidden) {
        return '';
    }

    const back = options.back
        ? `<button class="back-button" type="button" data-action="back" aria-label="Kembali">‹</button>`
        : '';
    const right = options.cart
        ? `<button class="cart-shortcut" type="button" data-action="open-cart" aria-label="Buka keranjang, ${cartCount()} item">${icon('cart')}<span class="cart-shortcut-count">${cartCount()}</span></button>`
        : '';
    const brand = options.brand ? '<span class="brand-text">KanTen</span>' : '';

    return `<header class="app-topbar">${back}<div class="topbar-title">${brand}${escapeHtml(title)}</div><div class="topbar-actions">${right}</div></header>`;
}

function bottomNav(activeTab) {
    if (!['home', 'orders', 'profile'].includes(state.view)) {
        return '';
    }

    const items = [
        ['Beranda', 'home'],
        ['Pesanan', 'orders'],
        ['Profil', 'profile'],
    ];

    return `<nav class="bottom-nav" aria-label="Navigasi utama">${items.map(([label, iconName]) => `
        <button class="bottom-nav-button${activeTab === label ? ' is-active' : ''}" type="button" data-tab="${label}" aria-current="${activeTab === label ? 'page' : 'false'}">
            ${icon(iconName)}<small>${label}</small>
        </button>
    `).join('')}</nav>`;
}

function menuCard(item) {
    const stock = remainingStock(item.id);
    const soldOut = stock === 0;
    const availability = stock > 0 ? `${stock} porsi tersedia` : 'Habis';
    const isFavorite = state.favorites.includes(item.id);

    return `
        <article class="food-card${soldOut ? ' is-sold-out' : ''}">
            <button class="favorite-button${isFavorite ? ' is-active' : ''}" type="button" data-favorite="${item.id}" aria-pressed="${isFavorite}" aria-label="${isFavorite ? 'Hapus' : 'Tambahkan'} ${escapeHtml(item.name)} ${isFavorite ? 'dari' : 'ke'} favorit">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"/></svg>
            </button>
            <button class="food-card-image-button" type="button" data-item="${item.id}" aria-label="Lihat ${escapeHtml(item.name)}">
                <img src="${item.image}" alt="${escapeHtml(item.imageAlt)}" loading="lazy">
                <span class="menu-image-badge${soldOut ? ' is-sold-out' : ''}">${soldOut ? 'Stok habis' : 'Menu tersedia'}</span>
            </button>
            <h3 class="food-card-name">${escapeHtml(item.name)}</h3>
            <p class="food-card-seller">${escapeHtml(item.seller)}</p>
            <div class="food-card-rating">${ratingSummary(item)}</div>
            <div class="food-card-price-row">
                <span class="food-card-price">${rupiah(item.price)}</span>
                <button class="mini-button" type="button" data-item="${item.id}">Lihat menu</button>
            </div>
            <div class="food-card-bottom">
                <p class="food-card-availability">${availability}</p>
                <p class="food-card-eta">${stock > 0 ? `Siap ± ${item.eta} menit` : 'Belum bisa dipesan'}</p>
            </div>
        </article>
    `;
}

function renderHome() {
    const visibleItems = menuItems.filter((item) => {
        const matchesCategory = state.category === 'Semua'
            || (state.category === 'Favorit' && state.favorites.includes(item.id))
            || item.category === state.category;
        const matchesSearch = `${item.name} ${item.seller}`.toLocaleLowerCase('id-ID').includes(state.search.toLocaleLowerCase('id-ID'));
        return matchesCategory && matchesSearch;
    }).sort((first, second) => {
        if (state.sort === 'Termurah') {
            return first.price - second.price;
        }
        if (state.sort === 'Termahal') {
            return second.price - first.price;
        }
        if (state.sort === 'Rating terbaik') {
            return Number(menuRating(second).average) - Number(menuRating(first).average);
        }
        if (state.sort === 'Siap tercepat') {
            return first.eta - second.eta;
        }
        return 0;
    });

    return `
        ${topbar('', { brand: true, cart: true })}
        <section class="screen screen-home">
            <div class="welcome-row">
                <div class="welcome-copy"><small>Selamat datang kembali,</small><strong>${escapeHtml(state.profile.name || 'Alya Pratama')}</strong></div>
                <button class="profile-avatar" type="button" data-tab="Profil" aria-label="Buka profil">${escapeHtml((state.profile.name || 'A').charAt(0).toUpperCase())}</button>
            </div>
            <section class="home-carousel" data-home-carousel role="region" aria-roledescription="carousel" aria-label="Pengumuman KanTen">
                <div class="home-carousel-track" style="transform: translateX(-${state.homeSlide * 100}%)">
                    ${homeAnnouncements.map((announcement, index) => `
                        <article class="home-hero" role="group" aria-roledescription="slide" aria-label="${index + 1} dari ${homeAnnouncements.length}" aria-hidden="${index !== state.homeSlide}"${index !== state.homeSlide ? ' inert' : ''}>
                            <img src="${announcement.image}" alt="" ${index === state.homeSlide ? 'fetchpriority="high"' : 'loading="lazy"'} draggable="false">
                            <div class="home-hero-content">
                                <span class="home-hero-eyebrow">${escapeHtml(announcement.eyebrow)}</span>
                                <h1>${escapeHtml(announcement.title)}</h1>
                                <p>${escapeHtml(announcement.description)}</p>
                                <button class="home-hero-button" type="button" data-announcement-category="${announcement.category}">${escapeHtml(announcement.button)} <span aria-hidden="true">→</span></button>
                            </div>
                        </article>
                    `).join('')}
                </div>
                <div class="home-carousel-controls" role="group" aria-label="Kontrol pengumuman">
                    <div class="home-carousel-dots" role="group" aria-label="Pilih pengumuman">
                        ${homeAnnouncements.map((announcement, index) => `
                            <button class="home-carousel-dot${index === state.homeSlide ? ' is-active' : ''}" type="button" data-carousel-index="${index}" aria-label="Tampilkan pengumuman ${index + 1}: ${escapeHtml(announcement.eyebrow)}" aria-current="${index === state.homeSlide ? 'true' : 'false'}"></button>
                        `).join('')}
                    </div>
                </div>
            </section>
            <div class="search-field">${icon('search')}<input type="search" data-search placeholder="Cari makanan atau warung" value="${escapeHtml(state.search)}" aria-label="Cari makanan atau warung">${state.search ? '<button class="search-clear" type="button" data-action="clear-search" aria-label="Hapus pencarian">×</button>' : ''}</div>
            <span class="field-label">Jelajahi kategori</span>
            <div class="category-row">${categories.map((category) => `
                <button class="category-chip${state.category === category ? ' is-active' : ''}" type="button" data-category="${category}">${category}</button>
            `).join('')}</div>
            <div class="catalogue-heading" id="catalogue">
                <div><h2 class="catalogue-title">Menu pilihan</h2><p>Temukan hidangan favorit dari warung pilihan.</p></div>
                <span>${visibleItems.length} menu</span>
            </div>
            <div class="catalogue-toolbar">
                <span>Urutkan</span>
                <select class="catalogue-sort" data-sort aria-label="Urutkan menu">
                    ${['Rekomendasi', 'Termurah', 'Termahal', 'Rating terbaik', 'Siap tercepat'].map((option) =>
                        `<option${state.sort === option ? ' selected' : ''}>${option}</option>`
                    ).join('')}
                </select>
            </div>
            <div class="food-grid">${visibleItems.length ? visibleItems.map(menuCard).join('') : `
                <div class="empty-list">
                    <span class="empty-icon">${icon('search')}</span>
                    <strong>${state.search ? 'Menu tidak ditemukan' : state.category === 'Favorit' ? 'Belum ada menu favorit' : 'Menu tidak ditemukan'}</strong>
                    <p>${state.category === 'Favorit' && !state.search ? 'Tekan ikon hati pada menu untuk menyimpannya di sini.' : 'Coba kata kunci lain atau reset filter pencarian.'}</p>
                    <button class="secondary-button" type="button" data-action="reset-menu-filters">Reset filter</button>
                </div>
            `}</div>
        </section>
        ${bottomNav('Beranda')}
    `;
}

function setHomeSlide(index) {
    state.homeSlide = (index + homeAnnouncements.length) % homeAnnouncements.length;

    const carousel = root.querySelector('[data-home-carousel]');
    if (!carousel) {
        render();
        return;
    }

    carousel.querySelector('.home-carousel-track').style.transform = `translateX(-${state.homeSlide * 100}%)`;
    carousel.querySelectorAll('.home-hero').forEach((slide, slideIndex) => {
        const isActive = slideIndex === state.homeSlide;
        slide.setAttribute('aria-hidden', String(!isActive));
        slide.inert = !isActive;
        if (isActive) {
            const image = slide.querySelector('img');
            image.loading = 'eager';
            image.fetchPriority = 'high';
        }
    });
    carousel.querySelectorAll('[data-carousel-index]').forEach((dot, dotIndex) => {
        const isActive = dotIndex === state.homeSlide;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-current', String(isActive));
    });
}

function renderDetail() {
    const item = getMenuItem(state.selectedItem);
    if (!item) {
        state.view = 'home';
        return renderHome();
    }

    const rating = menuRating(item);
    const currentQuantity = state.selectedQuantity;
    const cartQuantity = itemCartQuantity(item.id);
    const stock = remainingStock(item.id);
    const customization = item.customization;

    return `
        ${topbar(`Detail Menu${item.name === 'Nasi Goreng' ? '' : ` — ${item.name}`}`, { back: true })}
        <section class="screen">
            <img class="detail-image" src="${item.image}" alt="${escapeHtml(item.imageAlt)}">
            <div class="detail-heading-row"><div><h1>${escapeHtml(item.name)}</h1><div class="detail-rating">${ratingSummary(item)}</div></div><span class="detail-price">${rupiah(item.price)}</span></div>
            <p class="detail-description">${escapeHtml(item.seller)} · sisa ${stock}<br>${escapeHtml(item.description)}</p>
            <p class="detail-meta">${stock > 0 ? `${stock} porsi tersedia · siap ± ${item.eta} menit` : 'Menu sedang habis'}</p>
            ${customization ? `
                <span class="section-label">${escapeHtml(customization.label)}</span>
                <div class="spice-options" role="group" aria-label="${escapeHtml(customization.label)}">${customization.options.map((option) => `<button class="spice-option${state.selectedOption === option ? ' is-selected' : ''}" type="button" data-customization="${escapeHtml(option)}" aria-pressed="${state.selectedOption === option}">${escapeHtml(option)}</button>`).join('')}</div>
            ` : ''}
            <label class="section-label" for="item-note">Catatan pesanan (opsional)</label>
            <input class="form-input" id="item-note" data-item-note maxlength="120" placeholder="Contoh: tanpa sayur, sambal dipisah" value="${escapeHtml(state.itemNote)}">
            <div class="detail-reviews-heading"><span class="section-label">Ulasan pembeli</span><span>${rating.average} ★ · ${rating.count} ulasan</span></div>
            <div class="review-list">${rating.reviews.slice(0, 3).map((review) => `
                <article class="review-preview">
                    <strong>${escapeHtml(review.name)} · ${review.rating}/5 <span aria-label="${review.rating} bintang">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</span></strong>
                    ${review.verified ? '<small class="verified-review">Pembelian terverifikasi</small>' : ''}
                    <p>${escapeHtml(review.comment || 'Pembeli memberi penilaian bintang.')}</p>
                </article>
            `).join('')}</div>
        </section>
        <div class="detail-action-bar">
            <div class="quantity-stepper">
                <button type="button" data-action="quick-remove" aria-label="Kurangi satu" ${currentQuantity === 0 ? 'disabled' : ''}>−</button>
                <span aria-live="polite">${currentQuantity}</span>
                <button type="button" data-action="quick-add" aria-label="Tambah satu" ${cartQuantity + currentQuantity >= stock ? 'disabled' : ''}>＋</button>
            </div>
            <button class="primary-button${currentQuantity >= 1 ? ' is-ready' : ''}" type="button" data-action="add-detail" ${stock === 0 || cartQuantity >= stock ? 'disabled' : ''}>Tambah ke keranjang</button>
        </div>
    `;
}

function cartItemMarkup(item) {
    const options = [item.customization, item.note].filter(Boolean).join(' · ');
    const cartQuantity = itemCartQuantity(item.id);
    const stock = remainingStock(item.id);

    return `
        <div class="cart-item">
            <img class="cart-item-image" src="${item.image}" alt="">
            <div class="cart-item-copy">
                <strong>${escapeHtml(item.name)}</strong>
                <small>${rupiah(item.price)} / porsi${options ? ` · ${escapeHtml(options)}` : ''}</small>
                <label class="fulfilment-label">Cara menikmati (per warung)</label>
            </div>
            <span class="cart-item-price">${rupiah(item.price * item.quantity)}</span>
        </div>
        <div class="cart-item-actions-row">
            <div class="fulfilment-options">${['Makan di tempat', 'Take away'].map((fulfilment) => `
                <button class="fulfilment-option${state.fulfilment === fulfilment ? ' is-selected' : ''}" type="button" data-fulfilment="${fulfilment}">${fulfilment}</button>
            `).join('')}</div>
            <div class="cart-item-actions">
                <button class="cart-delete" type="button" data-remove="${item.lineId}">Hapus</button>
                <div class="quantity-stepper">
                    <button type="button" data-quantity="-1" data-id="${item.lineId}" aria-label="Kurangi">−</button>
                    <span>${item.quantity}</span>
                    <button type="button" data-quantity="1" data-id="${item.lineId}" aria-label="Tambah" ${cartQuantity >= stock ? 'disabled' : ''}>＋</button>
                </div>
            </div>
        </div>
    `;
}

function renderCart() {
    const groups = groupedCart();
    const subtotal = cartSubtotal();
    const subtotalLabel = groups.map((group) => {
        const amount = group.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        return `<div class="summary-row"><span>Subtotal ${escapeHtml(group.store)}</span><strong>${rupiah(amount)}</strong></div>`;
    }).join('');

    if (groups.length === 0) {
        return `
            ${topbar('Keranjang', { back: true })}
            <section class="screen cart-empty-state">
                <span class="empty-icon">${icon('cart')}</span>
                <h2>Keranjangmu masih kosong</h2>
                <p>Setelah memilih menu, daftar pesananmu akan muncul di sini.</p>
                <button class="primary-button" type="button" data-action="go-home">Jelajahi menu</button>
            </section>
        `;
    }

    return `
        ${topbar('Keranjang', { back: true })}
        <section class="screen">
            ${groups.map((group) => `
                <article class="seller-group">
                    <div class="seller-heading">
                        <div><strong>${escapeHtml(group.store)}</strong><small>${group.items.reduce((sum, item) => sum + item.quantity, 0)} antrean · ± ${group.eta} mnt</small></div>
                        <span class="seller-eta">${group.eta <= 5 ? 'Siap' : 'Segera'}</span>
                    </div>
                    ${group.items.map(cartItemMarkup).join('')}
                </article>
            `).join('')}
            <div class="cart-summary">
                ${subtotalLabel}
                <div class="summary-row total"><span>Total bayar</span><strong>${rupiah(subtotal)}</strong></div>
            </div>
            <p class="cart-note">Satu pembayaran QRIS untuk semua warung.</p>
            <button class="primary-button full-width" type="button" data-action="checkout">Bayar dengan QRIS</button>
        </section>
    `;
}

function qrMarkup() {
    const cells = [];

    for (let row = 0; row < 21; row += 1) {
        for (let column = 0; column < 21; column += 1) {
            const inFinder = (startRow, startColumn) => (
                row >= startRow && row < startRow + 7 && column >= startColumn && column < startColumn + 7
            );
            const finder = inFinder(0, 0) || inFinder(0, 14) || inFinder(14, 0);
            let dark = ((row * 13 + column * 7 + row * column * 3) % 11) < 5;

            if (finder) {
                const rowStart = row < 7 ? 0 : 14;
                const columnStart = column < 7 ? 0 : 14;
                const localRow = row - rowStart;
                const localColumn = column - columnStart;
                dark = localRow === 0 || localRow === 6 || localColumn === 0 || localColumn === 6
                    || (localRow >= 2 && localRow <= 4 && localColumn >= 2 && localColumn <= 4);
            }

            cells.push(`<span class="${dark ? 'is-dark' : ''}"></span>`);
        }
    }

    return `<div class="demo-qr" role="img" aria-label="Ilustrasi kode QR simulasi">${cells.join('')}</div>`;
}

function renderPayment() {
    const expired = state.paymentState === 'expired';
    const cancelled = state.paymentState === 'cancelled';
    const statusClass = expired ? ' is-warning' : cancelled ? ' is-error' : '';
    const status = expired ? 'Kode QR kedaluwarsa' : cancelled ? 'Pembayaran dibatalkan' : 'Menunggu pembayaran';

    return `
        ${topbar('Pembayaran', { back: true })}
        <section class="screen">
            <div class="payment-total"><small>Total bayar</small><strong>${rupiah(state.pendingPayment)}</strong></div>
            <div class="payment-card">
                <h2>${cancelled ? 'Pembayaran dibatalkan' : expired ? 'QR kedaluwarsa' : 'Pindai kode QRIS'}</h2>
                <p>${cancelled ? 'Pesananmu masih tersimpan di keranjang.' : expired ? 'Buat kode baru untuk melanjutkan pembayaran.' : 'Gunakan aplikasi bank atau dompet digital.'}</p>
                ${!cancelled ? qrMarkup() : ''}
                ${!cancelled ? '<span class="demo-qr-label">SIMULASI · BUKAN KODE QR PEMBAYARAN</span>' : ''}
            </div>
            <div class="payment-status${statusClass}"><span>◷</span>${status}</div>
            <p class="payment-help">QR berlaku 5 menit · status diperbarui otomatis<br>Simulasi prototipe, tidak ada transaksi nyata.</p>
            ${!cancelled ? `<button class="payment-cancel" type="button" data-action="${expired ? 'retry-payment' : 'cancel-payment'}">${expired ? 'Buat kode QR baru' : 'Batalkan pembayaran'}</button>` : '<button class="secondary-button full-width" type="button" data-action="back-to-cart">Kembali ke keranjang</button>'}
            <div class="prototype-panel">
                <strong>Simulasi prototipe</strong>
                <p>Tidak ada transaksi nyata. Gunakan tombol ini untuk melihat kondisi pembayaran.</p>
                <div class="prototype-actions">
                    <button class="outline-button" type="button" data-action="payment-success">Berhasil</button>
                    <button class="outline-button" type="button" data-action="payment-expired">Kedaluwarsa</button>
                </div>
            </div>
        </section>
    `;
}

function renderSuccess() {
    const orders = state.pendingGroups;
    return `
        ${topbar('Pembayaran Berhasil', { hidden: true })}
        <section class="screen">
            <span class="success-mark">✓</span>
            <h1 class="success-copy">Pembayaran Berhasil</h1>
            <p class="success-description">Pesananmu diteruskan ke warung</p>
            ${orders.map((order) => `
                <article class="order-success-item">
                    <strong>${escapeHtml(order.store)}</strong>
                    <small>${order.items.map((item) => `${item.quantity} ${escapeHtml(item.name)}`).join(', ')} · Siap ± ${order.eta} menit</small>
                    <span class="order-number">#${escapeHtml(order.id)}</span>
                </article>
            `).join('')}
            <div class="success-actions">
                <button class="primary-button full-width" type="button" data-action="go-orders">Lihat Pesanan</button>
                <button class="secondary-button" type="button" data-action="go-home">Kembali ke Beranda</button>
            </div>
        </section>
    `;
}

function orderProgress(status) {
    const steps = ['Diproses', 'Selesai'];
    const activeIndex = status === 'Selesai' ? 1 : 0;

    return `<div class="progress-track">${steps.map((step, index) => `
        <div class="progress-segment${index <= activeIndex ? ' is-done' : ''}">${step}</div>
    `).join('')}</div>`;
}

function firstOrderItem(order) {
    return getMenuItem(order.items[0]?.id) ?? menuItems[0];
}

function orderTotal(order) {
    return order.total ?? order.items.reduce((sum, entry) => {
        const item = getMenuItem(entry.id);
        return sum + (item ? item.price * entry.quantity : 0);
    }, 0);
}

function orderDateLabel(order) {
    if (!order.createdAt) {
        return 'Waktu pemesanan tidak tersedia';
    }

    const date = new Date(order.createdAt);
    if (Number.isNaN(date.getTime())) {
        return 'Waktu pemesanan tidak tersedia';
    }

    return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(date);
}

function renderOrderCard(order) {
    const item = firstOrderItem(order);
    const quantity = order.items.reduce((sum, entry) => sum + entry.quantity, 0);
    const names = order.items.slice(0, 2).map((entry) => entry.name).join(', ');
    const additionalItems = order.items.length > 2 ? ` +${order.items.length - 2} menu` : '';
    const statusClass = {
        Diproses: 'is-processing',
        'Siap diambil': 'is-ready',
        Selesai: 'is-complete',
    }[order.status] ?? '';
    const reviewButton = order.status === 'Selesai' && !order.review
        ? `<button class="mini-button" type="button" data-review="${escapeHtml(order.id)}">Beri ulasan</button>`
        : '';

    return `
        <article class="order-card">
            <div class="order-card-meta">
                <span>${escapeHtml(orderDateLabel(order))}</span>
                <span>No. pesanan <strong>#${escapeHtml(order.id)}</strong></span>
            </div>
            <div class="order-card-heading">
                <img src="${item.image}" alt="">
                <div class="order-card-copy">
                    <h3>${escapeHtml(names)}${escapeHtml(additionalItems)}</h3>
                    <p>${escapeHtml(order.store)}</p>
                    <p>${quantity} item · ${escapeHtml(order.fulfilment || 'Take away')}</p>
                </div>
                <span class="order-status-badge ${statusClass}">${escapeHtml(order.status)}</span>
            </div>
            <div class="order-card-summary">
                <span>${order.status === 'Selesai' ? 'Pesanan selesai' : `Estimasi siap ± ${order.eta} menit`}</span>
                <strong>${rupiah(orderTotal(order))}</strong>
            </div>
            ${orderProgress(order.status)}
            <div class="order-card-footer">
                ${order.status === 'Selesai' ? `<button class="secondary-button" type="button" data-reorder="${escapeHtml(order.id)}">Pesan lagi</button>` : ''}
                ${reviewButton}
                <button class="primary-button order-detail-button" type="button" data-order-detail="${escapeHtml(order.id)}">Lihat detail</button>
            </div>
        </article>
    `;
}

function renderOrders() {
    const visibleOrders = state.orders.filter((order) => {
        if (state.filterStatus === 'Semua') {
            return true;
        }

        return order.status === state.filterStatus;
    });
    const completedCount = state.orders.filter((order) => order.status === 'Selesai').length;
    const filters = [
        ['Semua', state.orders.length],
        ['Diproses', state.orders.filter((order) => order.status === 'Diproses').length],
        ['Selesai', completedCount],
    ];

    return `
        ${topbar('Pesanan', { back: true })}
        <section class="screen orders-screen">
            <div class="orders-overview-header">
                <div class="orders-heading">
                    <div><h1>Pesanan saya</h1><p>Pantau pesanan dan temukan kembali menu favoritmu.</p></div>
                    <span class="orders-heading-count">${state.orders.length} pesanan</span>
                </div>
                <div class="order-overview" aria-label="Ringkasan pesanan">
                    <button class="order-overview-card${state.filterStatus === 'Semua' ? ' is-selected' : ''}" type="button" data-order-filter="Semua" aria-pressed="${state.filterStatus === 'Semua'}">
                        <span class="order-overview-icon">▤</span><span><strong>${state.orders.length}</strong><small>Total</small></span>
                    </button>
                    <button class="order-overview-card${state.filterStatus === 'Selesai' ? ' is-selected' : ''}" type="button" data-order-filter="Selesai" aria-pressed="${state.filterStatus === 'Selesai'}">
                        <span class="order-overview-icon is-complete">✓</span><span><strong>${completedCount}</strong><small>Selesai</small></span>
                    </button>
                </div>
            </div>
            <div class="order-list-heading"><h2>Riwayat pesanan</h2><span>${visibleOrders.length} ditampilkan</span></div>
            <div class="order-filter-row" aria-label="Filter status pesanan">${filters.map(([status, count]) => `
                <button class="status-chip${state.filterStatus === status ? ' is-active' : ''}" type="button" data-order-filter="${status}" aria-pressed="${state.filterStatus === status}">${status}<span>${count}</span></button>
            `).join('')}</div>
            ${visibleOrders.length
                ? `<div class="orders-list">${visibleOrders.map(renderOrderCard).join('')}</div>`
                : `<div class="empty-orders"><span class="empty-icon">▤</span><strong>${state.orders.length ? 'Belum ada pesanan di status ini' : 'Belum ada pesanan'}</strong><p>${state.orders.length ? 'Coba pilih status lain untuk melihat riwayat pesananmu.' : 'Setelah kamu memesan, status dan nomor antreanmu muncul di sini.'}</p>${state.orders.length ? '<button class="secondary-button" type="button" data-order-filter="Semua">Lihat semua pesanan</button>' : '<button class="primary-button" type="button" data-action="go-home">Jelajahi menu</button>'}</div>`}
        </section>
        ${bottomNav('Pesanan')}
    `;
}

function renderOrderDetail() {
    const order = state.orders.find((entry) => entry.id === state.selectedOrderId);
    if (!order) {
        state.view = 'orders';
        return renderOrders();
    }

    const statusIndex = ['Diproses', 'Siap diambil', 'Selesai'].indexOf(order.status);

    return `
        ${topbar('Detail Pesanan', { back: true })}
        <section class="screen">
            <div class="tracking-banner">
                <small>Nomor antrean</small>
                <strong>#${escapeHtml(order.id)}</strong>
                <p>${order.status === 'Selesai' ? 'Pesanan sudah diambil.' : `Tunjukkan nomor antrean saat mengambil pesanan di ${escapeHtml(order.store)}.`}</p>
                <div class="timeline">${['Diproses', 'Siap diambil', 'Selesai'].map((step, index) => `
                    <span class="timeline-step${index <= statusIndex ? ' is-done' : ''}">${step}</span>
                `).join('')}</div>
            </div>
            <div class="detail-section-card">
                <h2>Ringkasan pesanan</h2>
                ${order.items.map((entry) => {
                    const item = getMenuItem(entry.id);
                    const options = [entry.customization ?? entry.spice, entry.note].filter(Boolean).map(escapeHtml).join(' · ');
                    return item ? `<div class="detail-order-line"><img src="${item.image}" alt=""><div><strong>${entry.quantity} × ${escapeHtml(item.name)}</strong><small>${escapeHtml(order.store)}${options ? ` · ${options}` : ''}</small></div><span>${rupiah(item.price * entry.quantity)}</span></div>` : '';
                }).join('')}
                <div class="detail-info-row"><span>Cara menikmati</span><strong>${escapeHtml(order.fulfilment || 'Take away')}</strong></div>
                <div class="detail-info-row"><span>Pembayaran</span><strong>QRIS · Simulasi</strong></div>
                <div class="detail-info-row"><span>Total pesanan</span><strong>${rupiah(order.total)}</strong></div>
            </div>
        </section>
        <div class="sticky-bottom-action">
            ${order.status === 'Selesai'
                ? `<button class="primary-button full-width" type="button" data-review="${escapeHtml(order.id)}">Beri ulasan</button>`
                : `<button class="primary-button full-width" type="button" data-action="complete-order" data-id="${escapeHtml(order.id)}">Simulasikan pesanan selesai</button>`}
        </div>
    `;
}

function renderReview() {
    const order = state.orders.find((entry) => entry.id === state.reviewOrderId);
    const item = order ? firstOrderItem(order) : menuItems[0];

    return `
        ${topbar('Beri Ulasan', { back: true })}
        <section class="screen">
            <div class="review-food"><img src="${item.image}" alt=""><div><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(order?.store ?? item.seller)} · ${escapeHtml(order?.id ?? '')}</small></div></div>
            <div class="detail-section-card">
                <h2>Bagaimana pesananmu?</h2>
                <p class="page-subtitle">Pilih 1–5 bintang.</p>
                <div class="rating-buttons">${[1, 2, 3, 4, 5].map((rating) => `
                    <button class="rating-button${rating <= state.reviewRating ? ' is-selected' : ''}" type="button" data-rating="${rating}" aria-label="${rating} bintang">★</button>
                `).join('')}</div>
            </div>
            <div class="detail-section-card">
                <label class="section-label" for="review-comment">Ceritakan pengalamanmu</label>
                <textarea class="form-textarea" id="review-comment" data-review-comment maxlength="300" placeholder="Ulasan tertulis (opsional)">${escapeHtml(state.reviewComment)}</textarea>
            </div>
        </section>
        <div class="sticky-bottom-action"><button class="primary-button full-width${state.reviewRating ? '' : ' light-disabled'}" type="button" data-action="submit-review" ${state.reviewRating ? '' : 'disabled'}>Kirim ulasan</button></div>
    `;
}

function renderReviewSuccess() {
    return `
        ${topbar('Ulasan Terkirim')}
        <section class="screen empty-orders">
            <span class="success-mark">✓</span>
            <strong>Terima kasih!</strong>
            <p>Ulasanmu untuk ${escapeHtml(state.reviewProductName ?? 'menu KanTen')} sudah terkirim.</p>
            <button class="primary-button full-width" type="button" data-action="go-orders">Kembali ke pesanan</button>
        </section>
    `;
}

function renderProfile() {
    return `
        ${topbar('Profil Saya', { back: true })}
        <section class="screen profile-screen">
            <h1 class="page-title">Profil Saya</h1>
            <div class="profile-top">
                <span class="profile-avatar large">${escapeHtml((state.profile.name || 'A').charAt(0).toUpperCase())}</span>
                <strong>${escapeHtml(state.profile.name)}</strong>
                ${state.profile.nim ? `<small>NIM / NIP · ${escapeHtml(state.profile.nim)}</small>` : ''}
            </div>
            <div class="profile-menu">
                <button class="profile-menu-button" type="button" data-action="edit-profile"><span>Edit Profil</span><span>›</span></button>
                <button class="profile-menu-button" type="button" data-action="help"><span>Bantuan</span><span>›</span></button>
            </div>
            <button class="logout-button" type="button" data-action="logout-confirm">Keluar</button>
        </section>
        ${bottomNav('Profil')}
    `;
}

function renderEditProfile() {
    return `
        ${topbar('Edit Profil', { back: true })}
        <section class="screen edit-profile-screen">
            <header class="edit-profile-heading">
                <h1 class="page-title">Edit Profil</h1>
                <p class="page-subtitle">Perbarui informasi profilmu di sini.</p>
            </header>
            <form class="edit-profile-form" id="profile-form">
                <div class="edit-profile-fields">
                    <div class="edit-profile-field">
                        <label class="section-label" for="profile-name">Nama lengkap</label>
                        <input class="form-input" id="profile-name" name="name" value="${escapeHtml(state.profile.name)}" maxlength="70" autocomplete="name" required>
                    </div>
                    <div class="edit-profile-field">
                        <label class="section-label" for="profile-phone">Nomor telepon</label>
                        <input class="form-input" id="profile-phone" name="phone" type="tel" value="${escapeHtml(state.profile.phone)}" maxlength="24" autocomplete="tel" inputmode="tel" placeholder="08xxxxxxxxxx">
                    </div>
                </div>
                <button class="primary-button edit-profile-submit" type="submit">Simpan perubahan</button>
            </form>
        </section>
    `;
}

function renderLogin() {
    const errorMarkup = state.loginError ? `<p class="login-error">${escapeHtml(state.loginError)}</p>` : '';

    return `
        <section class="login-screen">
            <p class="login-brand">KanTen</p>
            <div class="login-body">
                <h1>Masuk</h1>
                <form id="login-form" novalidate>
                    <div class="login-field">
                        <label for="login-nim">NIM / NIP</label>
                        <input class="form-input${state.loginAttempted && !state.loginNim.trim() ? ' is-invalid' : ''}" id="login-nim" name="nim" autocomplete="username" maxlength="24" placeholder="Masukkan NIM atau NIP" value="${escapeHtml(state.loginNim)}">
                        ${state.loginAttempted && !state.loginNim.trim() ? '<p class="login-error">NIM/NIP wajib diisi.</p>' : ''}
                    </div>
                    <div class="login-field">
                        <label for="login-password">Password</label>
                        <div class="login-input-wrap">
                            <input class="form-input${state.loginAttempted && !state.loginPassword ? ' is-invalid' : ''}" id="login-password" name="password" type="${state.passwordVisible ? 'text' : 'password'}" autocomplete="current-password" placeholder="Masukkan password" value="${escapeHtml(state.loginPassword)}">
                            <button class="password-toggle" type="button" data-action="toggle-password">${state.passwordVisible ? 'Sembunyi' : 'Lihat'}</button>
                        </div>
                        ${state.loginAttempted && !state.loginPassword ? '<p class="login-error">Password wajib diisi.</p>' : ''}
                        ${errorMarkup}
                    </div>
                    <button class="forgot-link" type="button" data-action="forgot-password">Lupa password?</button>
                    <button class="primary-button full-width login-primary" type="submit" ${state.loginPending ? 'disabled' : ''}>${state.loginPending ? 'Memeriksa...' : 'Masuk'}</button>
                </form>
                <p class="demo-login-note">Masuk dengan menggunakan NIM/NIP</p>
            </div>
        </section>
    `;
}

function renderModal() {
    if (!state.modal) {
        return '';
    }

    const content = {
        cancel: {
            eyebrow: 'SIMULASI PROTOTIPE',
            title: 'Batalkan pembayaran?',
            message: 'Kode QR tidak akan berlaku lagi. Isi keranjang tetap tersimpan.',
            confirm: 'Ya, batalkan',
            cancel: 'Lanjut bayar',
        },
        logout: {
            eyebrow: 'PROFIL SAYA',
            title: 'Keluar dari KanTen?',
            message: 'Kamu bisa masuk kembali kapan saja. Data pesanan demo tetap tersimpan.',
            confirm: 'Ya, keluar',
            cancel: 'Batal',
        },
        forgot: {
            eyebrow: 'BANTUAN AKUN',
            title: 'Lupa password?',
            message: 'Fitur reset akun belum terhubung. Untuk prototipe, kembali ke halaman masuk dan isi data demo.',
            confirm: 'Mengerti',
            cancel: 'Kembali',
        },
    }[state.modal];

    if (!content) {
        return '';
    }

    return `
        <div class="modal-backdrop" data-action="modal-backdrop">
            <section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
                <small>${content.eyebrow}</small>
                <h2 id="modal-title">${content.title}</h2>
                <p>${content.message}</p>
                <div class="modal-actions">
                    <button class="outline-button" type="button" data-action="modal-cancel">${content.cancel}</button>
                    <button class="${state.modal === 'cancel' || state.modal === 'logout' ? 'danger-button' : 'outline-button'}" type="button" data-action="modal-confirm">${content.confirm}</button>
                </div>
            </section>
        </div>
    `;
}

function render() {
    document.body.style.overflow = state.modal ? 'hidden' : '';

    const screen = {
        login: renderLogin,
        home: renderHome,
        detail: renderDetail,
        cart: renderCart,
        payment: renderPayment,
        success: renderSuccess,
        orders: renderOrders,
        orderDetail: renderOrderDetail,
        review: renderReview,
        reviewSuccess: renderReviewSuccess,
        profile: renderProfile,
        editProfile: renderEditProfile,
    }[state.view] ?? renderHome;

    root.classList.toggle('is-auth', state.view === 'login');
    root.innerHTML = `${screen()}${renderModal()}`;
}

function navigate(view) {
    state.view = view;
    state.modal = null;
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
}

async function submitLogin(nim, password) {
    state.loginPending = true;
    state.loginError = '';
    render();

    try {
        const response = await fetch('/demo-login', {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': csrfToken,
            },
            body: JSON.stringify({ nim, password }),
        });
        const payload = await response.json();

        if (!response.ok) {
            state.loginPending = false;
            state.loginAttempted = true;
            state.loginPassword = '';
            state.loginError = response.status === 429
                ? 'Terlalu banyak percobaan. Tunggu sebentar, lalu coba lagi.'
                : payload.errors?.credentials?.[0]
                    ?? payload.errors?.nim?.[0]
                    ?? payload.errors?.password?.[0]
                    ?? payload.message
                    ?? 'NIM/NIP atau kata sandi tidak cocok.';
            render();
            return;
        }

        updateCsrfToken(payload.csrfToken);
        state.loginPending = false;
        state.loginAttempted = false;
        state.loginPassword = '';
        state.loginError = '';
        state.profile.nim = payload.user.nim;
        state.profile.name = payload.user.name;
        writeStorage(storageKeys.profile, state.profile);
        state.activeTab = 'Beranda';
        navigate('home');
    } catch (error) {
        console.error('KanTen login request failed.', error);
        state.loginPending = false;
        state.loginAttempted = true;
        state.loginPassword = '';
        state.loginError = 'Tidak dapat terhubung ke server. Pastikan server Laravel sedang berjalan.';
        render();
    }
}

async function logoutFromServer() {
    try {
        const response = await fetch('/demo-logout', {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
                Accept: 'application/json',
                'X-CSRF-TOKEN': csrfToken,
            },
        });

        if (!response.ok) {
            showToast('Tidak dapat keluar dari akun. Coba lagi.');
            return;
        }

        const payload = await response.json();
        updateCsrfToken(payload.csrfToken);
        state.profile = { name: 'Alya Pratama', nim: '', phone: '' };
        state.loginNim = '';
        state.loginPassword = '';
        state.loginError = '';
        writeStorage(storageKeys.profile, state.profile);
        navigate('login');
    } catch (error) {
        console.error('KanTen logout request failed.', error);
        showToast('Tidak dapat terhubung ke server. Coba lagi.');
    }
}

function updateCart(itemId, amount) {
    const item = getMenuItem(cartProductId(itemId));
    if (!item) {
        return;
    }

    const nextQuantity = (state.cart[itemId] ?? 0) + amount;
    const stock = remainingStock(item.id);
    if (nextQuantity <= 0) {
        delete state.cart[itemId];
        if (state.cartNotes) {
            delete state.cartNotes[itemId];
            writeStorage(storageKeys.cartNotes, state.cartNotes);
        }
        delete state.cartOptions[itemId];
        writeStorage(storageKeys.cartOptions, state.cartOptions);
    } else if (amount > 0 && itemCartQuantity(item.id) + amount > stock) {
        showToast(`Stok ${item.name} hanya tersisa ${stock} porsi.`);
        return;
    } else {
        state.cart[itemId] = nextQuantity;
    }

    writeStorage(storageKeys.cart, state.cart);
    render();
}

function addSelectedItem() {
    const item = getMenuItem(state.selectedItem);
    if (!item) {
        showToast('Menu tidak ditemukan.');
        return;
    }

    const stock = remainingStock(item.id);
    if (stock < 1) {
        showToast('Menu sedang habis.');
        return;
    }

    const quantity = state.selectedQuantity || 1;
    const customization = item.customization ? state.selectedOption : '';
    const note = state.itemNote.trim();
    const lineId = cartLineId(item.id, customization, note);
    if (itemCartQuantity(item.id) + quantity > stock) {
        showToast(`Stok ${item.name} hanya tersisa ${stock} porsi.`);
        return;
    }

    state.cart[lineId] = (state.cart[lineId] ?? 0) + quantity;
    state.cartNotes ??= {};
    state.cartNotes[lineId] = note;
    if (item.customization) {
        state.cartOptions[lineId] = customization;
    }
    writeStorage(storageKeys.cart, state.cart);
    writeStorage(storageKeys.cartNotes, state.cartNotes);
    writeStorage(storageKeys.cartOptions, state.cartOptions);
    state.selectedQuantity = 0;
    state.itemNote = '';
    showToast(`${item.name} ditambahkan ke keranjang.`);
    navigate('cart');
}

function startCheckout() {
    if (cartCount() === 0) {
        showToast('Keranjang masih kosong.');
        return;
    }

    const unavailableItem = menuItems.find((item) => itemCartQuantity(item.id) > remainingStock(item.id));
    if (unavailableItem) {
        showToast(`Stok ${unavailableItem.name} hanya tersisa ${remainingStock(unavailableItem.id)} porsi. Sesuaikan keranjangmu.`);
        return;
    }

    state.pendingGroups = groupedCart().map((group, index) => ({
        ...group,
        id: `${String.fromCharCode(65 + index)}-${String(24 + state.orders.length).padStart(3, '0')}`,
        total: group.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
        fulfilment: state.fulfilment,
        status: 'Diproses',
        createdAt: new Date().toISOString(),
    }));
    state.pendingPayment = cartSubtotal();
    state.paymentState = 'pending';
    navigate('payment');
}

function confirmPayment() {
    if (state.paymentState === 'expired') {
        showToast('QR sudah kedaluwarsa. Buat kode pembayaran baru.');
        return;
    }
    if (state.paymentState === 'cancelled') {
        showToast('Pembayaran dibatalkan. Kembali ke keranjang untuk mencoba lagi.');
        return;
    }

    state.orders = [...state.pendingGroups, ...state.orders];
    state.cart = {};
    state.cartNotes = {};
    state.cartOptions = {};
    writeStorage(storageKeys.orders, state.orders);
    writeStorage(storageKeys.cart, state.cart);
    writeStorage(storageKeys.cartNotes, state.cartNotes);
    writeStorage(storageKeys.cartOptions, state.cartOptions);
    navigate('success');
}

function back() {
    const previous = state.view === 'review' ? state.returnView : {
        detail: 'home',
        cart: state.returnView === 'payment' ? 'payment' : 'home',
        payment: 'cart',
        orders: 'home',
        orderDetail: 'orders',
        review: 'orderDetail',
        editProfile: 'profile',
        reviewSuccess: 'orders',
    }[state.view] ?? 'home';

    if (state.view === 'cart' && state.returnView === 'payment') {
        state.returnView = 'home';
    }
    navigate(previous);
}

root.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target.closest('button, [data-action], [data-item]') : null;
    if (!target) {
        return;
    }

    if (target.matches('[data-carousel-index]')) {
        const slideIndex = Number(target.dataset.carouselIndex);
        if (Number.isInteger(slideIndex) && slideIndex >= 0 && slideIndex < homeAnnouncements.length) {
            setHomeSlide(slideIndex);
        }
        return;
    }

    if (target.matches('[data-announcement-category]')) {
        state.category = target.dataset.announcementCategory;
        state.search = '';
        render();
        window.requestAnimationFrame(() => {
            document.querySelector('#catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        return;
    }

    if (target.matches('[data-favorite]')) {
        const itemId = target.dataset.favorite;
        const item = getMenuItem(itemId);
        if (!item) {
            return;
        }

        if (state.favorites.includes(itemId)) {
            state.favorites = state.favorites.filter((id) => id !== itemId);
            showToast(`${item.name} dihapus dari favorit.`);
        } else {
            state.favorites = [...state.favorites, itemId];
            showToast(`${item.name} ditambahkan ke favorit.`);
        }
        writeStorage(storageKeys.favorites, state.favorites);
        render();
        return;
    }

    if (target.matches('[data-tab]')) {
        const tab = target.dataset.tab;
        state.activeTab = tab;
        state.filterStatus = 'Semua';
        navigate(tab === 'Beranda' ? 'home' : tab === 'Pesanan' ? 'orders' : 'profile');
        return;
    }

    if (target.matches('[data-category]')) {
        state.category = target.dataset.category;
        render();
        return;
    }

    if (target.matches('[data-item]')) {
        const item = getMenuItem(target.dataset.item);
        if (!item) {
            return;
        }
        state.selectedItem = item.id;
        state.selectedQuantity = 0;
        state.selectedOption = item.customization?.default ?? '';
        state.itemNote = '';
        navigate('detail');
        return;
    }

    if (target.matches('[data-customization]')) {
        state.selectedOption = target.dataset.customization;
        render();
        return;
    }

    if (target.matches('[data-fulfilment]')) {
        state.fulfilment = target.dataset.fulfilment;
        render();
        return;
    }

    if (target.matches('[data-quantity]')) {
        updateCart(target.dataset.id, Number(target.dataset.quantity));
        return;
    }

    if (target.matches('[data-remove]')) {
        delete state.cart[target.dataset.remove];
        if (state.cartNotes) {
            delete state.cartNotes[target.dataset.remove];
            writeStorage(storageKeys.cartNotes, state.cartNotes);
        }
        delete state.cartOptions[target.dataset.remove];
        writeStorage(storageKeys.cartOptions, state.cartOptions);
        writeStorage(storageKeys.cart, state.cart);
        render();
        return;
    }

    if (target.matches('[data-order-filter]')) {
        state.filterStatus = target.dataset.orderFilter;
        render();
        return;
    }

    if (target.matches('[data-order-detail]')) {
        state.selectedOrderId = target.dataset.orderDetail;
        state.returnView = 'orders';
        navigate('orderDetail');
        return;
    }

    if (target.matches('[data-review]')) {
        const order = state.orders.find((entry) => entry.id === target.dataset.review);
        if (!order) {
            showToast('Pesanan tidak ditemukan.');
            return;
        }
        state.reviewOrderId = order.id;
        state.reviewRating = 0;
        state.reviewComment = '';
        state.returnView = state.view;
        navigate('review');
        return;
    }

    if (target.matches('[data-rating]')) {
        state.reviewRating = Number(target.dataset.rating);
        render();
        return;
    }

    if (target.matches('[data-reorder]')) {
        const order = state.orders.find((entry) => entry.id === target.dataset.reorder);
        if (order) {
            order.items.forEach((entry) => {
                const item = getMenuItem(entry.id);
                if (item && remainingStock(item.id) > 0) {
                    const customization = item.customization
                        ? entry.customization ?? entry.spice ?? item.customization.default
                        : '';
                    const note = entry.note ?? '';
                    const lineId = cartLineId(item.id, customization, note);
                    const availableStock = Math.max(0, remainingStock(item.id) - itemCartQuantity(item.id));
                    const quantity = Math.min(availableStock, entry.quantity);
                    if (quantity > 0) {
                        state.cart[lineId] = (state.cart[lineId] ?? 0) + quantity;
                        if (item.customization) {
                            state.cartOptions[lineId] = customization;
                        }
                        state.cartNotes[lineId] = note;
                    }
                }
            });
            writeStorage(storageKeys.cart, state.cart);
            writeStorage(storageKeys.cartOptions, state.cartOptions);
            writeStorage(storageKeys.cartNotes, state.cartNotes);
            state.returnView = 'home';
            navigate('cart');
        }
        return;
    }

    if (target.matches('[data-action]')) {
        const action = target.dataset.action;

        if (action === 'back') {
            back();
        } else if (action === 'open-cart') {
            state.returnView = 'home';
            navigate('cart');
        } else if (action === 'go-home') {
            state.activeTab = 'Beranda';
            navigate('home');
        } else if (action === 'scroll-menu') {
            document.querySelector('#catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (action === 'clear-search') {
            state.search = '';
            render();
            window.requestAnimationFrame(() => document.querySelector('[data-search]')?.focus());
        } else if (action === 'reset-menu-filters') {
            state.category = 'Semua';
            state.search = '';
            state.sort = 'Rekomendasi';
            render();
        } else if (action === 'go-orders') {
            state.activeTab = 'Pesanan';
            state.filterStatus = 'Semua';
            navigate('orders');
        } else if (action === 'quick-add') {
            const item = getMenuItem(state.selectedItem);
            const availableQuantity = item ? remainingStock(item.id) - itemCartQuantity(item.id) : 0;
            state.selectedQuantity = Math.min(availableQuantity, state.selectedQuantity + 1);
            render();
        } else if (action === 'quick-remove') {
            state.selectedQuantity = Math.max(0, state.selectedQuantity - 1);
            render();
        } else if (action === 'add-detail') {
            addSelectedItem();
        } else if (action === 'checkout') {
            startCheckout();
        } else if (action === 'cancel-payment') {
            state.modal = 'cancel';
            render();
        } else if (action === 'payment-success') {
            confirmPayment();
        } else if (action === 'payment-expired') {
            state.paymentState = 'expired';
            render();
        } else if (action === 'retry-payment') {
            state.paymentState = 'pending';
            render();
        } else if (action === 'back-to-cart') {
            state.returnView = 'home';
            navigate('cart');
        } else if (action === 'modal-cancel') {
            state.modal = null;
            render();
        } else if (action === 'modal-confirm') {
            if (state.modal === 'cancel') {
                state.paymentState = 'cancelled';
                state.modal = null;
                render();
            } else if (state.modal === 'logout') {
                state.modal = null;
                logoutFromServer();
            } else {
                state.modal = null;
                render();
            }
        } else if (action === 'complete-order') {
            const order = state.orders.find((entry) => entry.id === target.dataset.id);
            if (order) {
                order.status = 'Selesai';
                writeStorage(storageKeys.orders, state.orders);
                showToast('Status demo diubah menjadi selesai.');
                render();
            }
        } else if (action === 'submit-review') {
            submitReview();
        } else if (action === 'edit-profile') {
            navigate('editProfile');
        } else if (action === 'logout-confirm') {
            state.modal = 'logout';
            render();
        } else if (action === 'help') {
            state.modal = 'forgot';
            render();
        } else if (action === 'forgot-password') {
            state.modal = 'forgot';
            render();
        } else if (action === 'toggle-password') {
            state.passwordVisible = !state.passwordVisible;
            const password = document.querySelector('#login-password');
            const selectionStart = password?.selectionStart;
            const selectionEnd = password?.selectionEnd;
            render();
            const nextPassword = document.querySelector('#login-password');
            nextPassword?.focus();
            if (nextPassword && selectionStart !== null && selectionEnd !== null) {
                nextPassword.setSelectionRange(selectionStart, selectionEnd);
            }
        } else if (action === 'modal-backdrop' && target === event.target) {
            state.modal = null;
            render();
        }
    }
});

function submitReview() {
    if (state.reviewRating < 1) {
        showToast('Pilih rating bintang terlebih dahulu.');
        return;
    }

    const order = state.orders.find((entry) => entry.id === state.reviewOrderId);
    if (!order) {
        showToast('Pesanan tidak ditemukan.');
        return;
    }

    const item = firstOrderItem(order);
    order.review = {
        rating: state.reviewRating,
        comment: state.reviewComment.trim(),
        itemId: item.id,
        name: state.profile.name,
        reviewedAt: new Date().toISOString(),
    };
    state.reviewProductName = item.name;
    writeStorage(storageKeys.orders, state.orders);
    navigate('reviewSuccess');
}

let carouselSwipeStart = null;
root.addEventListener('pointerdown', (event) => {
    const carousel = event.target instanceof Element
        ? event.target.closest('[data-home-carousel]')
        : null;
    if (!carousel || event.target.closest('button') || event.button !== 0) {
        return;
    }

    carouselSwipeStart = {
        x: event.clientX,
        y: event.clientY,
        pointerId: event.pointerId,
        carousel,
    };
    carousel.classList.add('is-dragging');
    carousel.setPointerCapture(event.pointerId);
});

root.addEventListener('pointerup', (event) => {
    if (!carouselSwipeStart || event.pointerId !== carouselSwipeStart.pointerId) {
        return;
    }

    const swipe = carouselSwipeStart;
    carouselSwipeStart = null;
    swipe.carousel.classList.remove('is-dragging');

    const horizontalDistance = event.clientX - swipe.x;
    const verticalDistance = event.clientY - swipe.y;

    if (Math.abs(horizontalDistance) < 45 || Math.abs(horizontalDistance) <= Math.abs(verticalDistance)) {
        return;
    }

    setHomeSlide(state.homeSlide + (horizontalDistance < 0 ? 1 : -1));
});

root.addEventListener('pointercancel', () => {
    carouselSwipeStart?.carousel.classList.remove('is-dragging');
    carouselSwipeStart = null;
});

root.addEventListener('input', (event) => {
    if (event.target.matches('[data-search]')) {
        const cursor = event.target.selectionStart;
        state.search = event.target.value;
        render();
        const input = document.querySelector('[data-search]');
        input?.focus();
        input?.setSelectionRange(cursor, cursor);
    } else if (event.target.matches('[data-item-note]')) {
        state.itemNote = event.target.value;
    } else if (event.target.matches('[data-review-comment]')) {
        state.reviewComment = event.target.value;
    } else if (event.target.matches('#login-nim')) {
        state.loginNim = event.target.value;
    } else if (event.target.matches('#login-password')) {
        state.loginPassword = event.target.value;
    }
});

root.addEventListener('change', (event) => {
    if (event.target.matches('[data-sort]')) {
        state.sort = event.target.value;
        render();
    }
});

root.addEventListener('submit', async (event) => {
    if (event.target.matches('#login-form')) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const nim = String(formData.get('nim') ?? '').trim();
        const password = String(formData.get('password') ?? '');
        state.loginNim = nim;
        state.loginAttempted = true;
        state.loginPassword = password;

        if (!nim || !password) {
            state.loginError = '';
            render();
            return;
        }

        await submitLogin(nim, password);
    } else if (event.target.matches('#profile-form')) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const name = String(formData.get('name') ?? '').trim();
        if (!name) {
            showToast('Nama lengkap wajib diisi.');
            return;
        }

        state.profile.name = name;
        state.profile.phone = String(formData.get('phone') ?? '').trim();
        writeStorage(storageKeys.profile, state.profile);
        showToast('Profil berhasil diperbarui.');
        navigate('profile');
    }
});

window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.modal) {
        state.modal = null;
        render();
    }
});

window.addEventListener('storage', (event) => {
    if (event.key === storageKeys.orders) {
        const updatedOrders = readStorage(storageKeys.orders, []);
        state.orders = Array.isArray(updatedOrders) ? updatedOrders.filter(validOrder) : [];

        if (['home', 'detail', 'cart', 'orders', 'orderDetail'].includes(state.view)) {
            render();
        }
    } else if (event.key === storageKeys.menuOverrides) {
        if (['home', 'detail', 'cart'].includes(state.view)) {
            render();
        }
    }
});

state.cartNotes = readStorage(storageKeys.cartNotes, {});
state.cartOptions = validCartOptions(readStorage(
    storageKeys.cartOptions,
    readStorage(storageKeys.legacyCartSpice, {}),
));
render();

window.setInterval(() => {
    if (prefersReducedMotion || state.view !== 'home' || document.hidden || carouselSwipeStart) {
        return;
    }

    const carousel = root.querySelector('[data-home-carousel]');
    if (!carousel || carousel.matches(':hover') || carousel.contains(document.activeElement)) {
        return;
    }

    const bounds = carousel.getBoundingClientRect();
    if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) {
        return;
    }

    setHomeSlide(state.homeSlide + 1);
}, 5000);
