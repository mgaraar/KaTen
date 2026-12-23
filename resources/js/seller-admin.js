const ordersKey = 'kanten-app-orders-v2';
const menuOverridesKey = 'kanten-app-menu-overrides-v1';
const sellerName = 'Dapur Bu Rini';

const menuItems = [
    { id: 'nasi-goreng', name: 'Nasi Goreng', category: 'Makanan', price: 15000, stock: 10, eta: 12, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=85' },
    { id: 'mie-ayam', name: 'Mie Ayam', category: 'Makanan', price: 13000, stock: 5, eta: 12, image: '/images/menu/mie ayam.jpg' },
    { id: 'ayam-geprek', name: 'Ayam Geprek', category: 'Makanan', price: 17000, stock: 0, eta: 12, image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=85' },
    { id: 'risol-mayo', name: 'Risol Mayo', category: 'Snack', price: 8000, stock: 8, eta: 5, image: '/images/menu/risol.jpg' },
    { id: 'gado-gado', name: 'Gado-Gado', category: 'Makanan', price: 14000, stock: 7, eta: 10, image: '/images/menu/gado.jpg' },
];

const root = document.querySelector('#seller-admin');
const toastRegion = document.querySelector('#toast-region');

function readStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
    } catch (error) {
        console.error(`KanTen could not read "${key}".`, error);
        return fallback;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error(`KanTen could not save "${key}".`, error);
        showToast('Penyimpanan browser tidak tersedia.');
        return false;
    }
}

function rupiah(value) {
    return `Rp${new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 }).format(value)}`;
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
        '<': '&lt;',
        '>': '&gt;',
        '&': '&amp;',
        '"': '&quot;',
        "'": '&#039;',
    })[character]);
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastRegion.append(toast);
    window.setTimeout(() => toast.remove(), 2800);
}

function seedOrders() {
    const existing = readStorage(ordersKey, []);
    if (Array.isArray(existing) && existing.length > 0) {
        return existing.filter((order) => (
            order
            && typeof order === 'object'
            && typeof order.id === 'string'
            && typeof order.store === 'string'
            && Array.isArray(order.items)
        ));
    }

    const now = Date.now();
    const seeded = [
        {
            id: 'A-025',
            store: sellerName,
            status: 'Diproses',
            eta: 12,
            fulfilment: 'Take away',
            createdAt: new Date(now - 4 * 60 * 1000).toISOString(),
            total: 30000,
            items: [
                { id: 'nasi-goreng', name: 'Nasi Goreng', quantity: 2, customization: 'Sedang', note: '' },
            ],
        },
        {
            id: 'A-024',
            store: sellerName,
            status: 'Siap diambil',
            eta: 12,
            fulfilment: 'Take away',
            createdAt: new Date(now - 18 * 60 * 1000).toISOString(),
            total: 17000,
            items: [
                { id: 'ayam-geprek', name: 'Ayam Geprek', quantity: 1, customization: 'Pedas', note: 'Bumbu dipisah' },
            ],
        },
        {
            id: 'A-023',
            store: sellerName,
            status: 'Selesai',
            eta: 12,
            fulfilment: 'Makan di tempat',
            createdAt: new Date(now - 55 * 60 * 1000).toISOString(),
            total: 28000,
            items: [
                { id: 'gado-gado', name: 'Gado-Gado', quantity: 2, customization: 'Sedang', note: '' },
            ],
        },
    ];
    writeStorage(ordersKey, seeded);
    return seeded;
}

let orders = seedOrders();
let menuOverrides = readStorage(menuOverridesKey, {});
let activeView = 'orders';
let orderFilter = 'Semua';
let menuSearch = '';

function sellerOrders() {
    return orders.filter((order) => order.store === sellerName);
}

function orderItemNames(order) {
    return order.items.map((item) => `${item.quantity}x ${item.name}`).join(', ');
}

function orderTime(order) {
    const date = new Date(order.createdAt);
    if (Number.isNaN(date.getTime())) {
        return 'Baru saja';
    }
    return new Intl.DateTimeFormat('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
    }).format(date);
}

function statusClass(status) {
    return {
        Diproses: 'is-processing',
        'Siap diambil': 'is-ready',
        Selesai: 'is-complete',
    }[status] ?? '';
}

function nextStatus(status) {
    return {
        Diproses: 'Siap diambil',
        'Siap diambil': 'Selesai',
    }[status];
}

function renderSidebar() {
    const items = [
        ['orders', 'Pesanan', '▤'],
        ['menu', 'Kelola Menu', '☷'],
        ['reports', 'Ringkasan', '↗'],
    ];

    return `
        <aside class="seller-sidebar">
            <a class="seller-brand" href="/" aria-label="Kembali ke KanTen">
                <strong>KanTen</strong>
                <small>Dashboard penjual</small>
            </a>
            <nav class="seller-nav" aria-label="Navigasi dashboard penjual">
                ${items.map(([id, label, symbol]) => `
                    <button class="seller-nav-button${activeView === id ? ' is-active' : ''}" type="button" data-admin-view="${id}">
                        <span>${symbol}</span>${label}
                    </button>
                `).join('')}
            </nav>
            <a class="seller-storefront-link" href="/">Lihat aplikasi pelanggan <span>→</span></a>
            <div class="seller-account">
                <span>BR</span>
                <div><strong>Bu Rini</strong><small>Mode demo penjual</small></div>
            </div>
        </aside>
    `;
}

function renderOrdersView() {
    const seller = sellerOrders();
    const filtered = seller.filter((order) => orderFilter === 'Semua' || order.status === orderFilter);
    const diproses = seller.filter((order) => order.status === 'Diproses').length;
    const siap = seller.filter((order) => order.status === 'Siap diambil').length;
    const selesai = seller.filter((order) => order.status === 'Selesai').length;

    return `
        <section class="seller-content">
            <header class="seller-page-header">
                <div><small>${sellerName}</small><h1>Pesanan masuk</h1></div>
                <span class="seller-live-badge"><i></i> Mode demo</span>
            </header>
            <div class="seller-stats">
                <article><span>Masuk</span><strong>${diproses}</strong><small>Perlu diproses</small></article>
                <article><span>Siap</span><strong>${siap}</strong><small>Menunggu diambil</small></article>
                <article><span>Selesai</span><strong>${selesai}</strong><small>Pesanan hari ini</small></article>
            </div>
            <div class="seller-filter-row" aria-label="Filter pesanan">
                ${['Semua', 'Diproses', 'Siap diambil', 'Selesai'].map((status) => `
                    <button type="button" class="seller-filter${orderFilter === status ? ' is-active' : ''}" data-order-filter="${status}" aria-pressed="${orderFilter === status}">
                        ${status}<span>${status === 'Semua' ? seller.length : seller.filter((order) => order.status === status).length}</span>
                    </button>
                `).join('')}
            </div>
            <div class="seller-order-list">
                ${filtered.length ? filtered.map((order) => `
                    <article class="seller-order-card">
                        <div class="seller-order-top">
                            <div><span class="seller-order-number">#${escapeHtml(order.id)}</span><small>${orderTime(order)} WIB</small></div>
                            <span class="seller-status ${statusClass(order.status)}">${escapeHtml(order.status)}</span>
                        </div>
                        <h2>${escapeHtml(orderItemNames(order))}</h2>
                        <p>${escapeHtml(order.fulfilment || 'Take away')} · Estimasi ${order.eta} menit</p>
                        ${order.items.some((item) => item.note || item.customization) ? `
                            <div class="seller-order-note">${order.items.map((item) =>
                                [item.customization, item.note].filter(Boolean).join(' · ')
                            ).filter(Boolean).join(' · ')}</div>
                        ` : ''}
                        <div class="seller-order-footer">
                            <strong>${rupiah(order.total || order.items.reduce((sum, item) => {
                                const menu = menuItems.find((entry) => entry.id === item.id);
                                return sum + (menu?.price || 0) * item.quantity;
                            }, 0))}</strong>
                            ${nextStatus(order.status) ? `
                                <button class="seller-primary-button" type="button" data-next-status="${escapeHtml(order.id)}">
                                    ${nextStatus(order.status) === 'Siap diambil' ? 'Tandai siap diambil' : 'Selesaikan pesanan'}
                                </button>
                            ` : '<button class="seller-secondary-button" type="button" disabled>Pesanan selesai</button>'}
                        </div>
                    </article>
                `).join('') : `
                    <div class="seller-empty">
                        <strong>Tidak ada pesanan</strong>
                        <p>Pesanan dengan status ini belum tersedia.</p>
                    </div>
                `}
            </div>
        </section>
    `;
}

function effectiveMenuItem(item) {
    const override = menuOverrides[item.id];
    const stock = override?.stock ?? item.stock;
    return {
        ...item,
        stock,
        available: stock > 0 && (override?.available ?? true),
    };
}

function renderMenuView() {
    const visible = menuItems
        .map(effectiveMenuItem)
        .filter((item) => `${item.name} ${item.category}`.toLocaleLowerCase('id-ID').includes(menuSearch.toLocaleLowerCase('id-ID')));

    return `
        <section class="seller-content">
            <header class="seller-page-header">
                <div><small>${sellerName}</small><h1>Kelola menu</h1></div>
            </header>
            <div class="seller-menu-toolbar">
                <label class="seller-search">
                    <span>⌕</span>
                    <input type="search" data-admin-menu-search value="${escapeHtml(menuSearch)}" placeholder="Cari menu">
                </label>
                <span>${visible.length} menu</span>
            </div>
            <div class="seller-menu-list">
                ${visible.map((item) => `
                    <article class="seller-menu-card">
                        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}">
                        <div class="seller-menu-copy">
                            <span>${escapeHtml(item.category)}</span>
                            <h2>${escapeHtml(item.name)}</h2>
                            <strong>${rupiah(item.price)}</strong>
                        </div>
                        <div class="seller-menu-stock">
                            <label>
                                <span>Stok</span>
                                <input type="number" min="0" max="999" value="${item.stock}" data-stock-id="${item.id}" aria-label="Stok ${escapeHtml(item.name)}">
                            </label>
                            <button class="seller-availability${item.available ? ' is-active' : ''}" type="button" data-toggle-menu="${item.id}" aria-pressed="${item.available}">
                                ${item.available ? 'Tersedia' : 'Tidak tersedia'}
                            </button>
                        </div>
                    </article>
                `).join('')}
            </div>
        </section>
    `;
}

function renderReportsView() {
    const seller = sellerOrders();
    const todayOrders = seller.filter((order) => new Date(order.createdAt).toDateString() === new Date().toDateString());
    const completed = todayOrders.filter((order) => order.status === 'Selesai');
    const revenue = completed.reduce((sum, order) => sum + (order.total || 0), 0);
    const processing = todayOrders.filter((order) => order.status !== 'Selesai').length;

    return `
        <section class="seller-content">
            <header class="seller-page-header">
                <div><small>${sellerName}</small><h1>Ringkasan toko</h1></div>
            </header>
            <div class="seller-report-grid">
                <article><span>Pesanan aktif</span><strong>${processing}</strong></article>
                <article><span>Pesanan selesai</span><strong>${completed.length}</strong></article>
                <article><span>Pendapatan hari ini</span><strong>${rupiah(revenue)}</strong></article>
            </div>
            <div class="seller-report-card">
                <h2>Aktivitas terbaru</h2>
                ${seller.length ? seller.slice(0, 5).map((order) => `
                    <div><span>#${escapeHtml(order.id)} · ${escapeHtml(order.status)}</span><strong>${rupiah(order.total || 0)}</strong></div>
                `).join('') : '<p>Belum ada aktivitas.</p>'}
            </div>
        </section>
    `;
}

function render() {
    const view = {
        orders: renderOrdersView,
        menu: renderMenuView,
        reports: renderReportsView,
    }[activeView] ?? renderOrdersView;

    root.innerHTML = `
        ${renderSidebar()}
        <main class="seller-main">
            ${view()}
        </main>
    `;
}

root.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target.closest('button') : null;
    if (!target) {
        return;
    }

    if (target.matches('[data-admin-view]')) {
        activeView = target.dataset.adminView;
        render();
        return;
    }

    if (target.matches('[data-order-filter]')) {
        orderFilter = target.dataset.orderFilter;
        render();
        return;
    }

    if (target.matches('[data-next-status]')) {
        const order = orders.find((entry) => entry.id === target.dataset.nextStatus);
        if (!order) {
            return;
        }
        const next = nextStatus(order.status);
        if (next) {
            order.status = next;
            writeStorage(ordersKey, orders);
            showToast(next === 'Siap diambil' ? 'Pesanan ditandai siap diambil.' : 'Pesanan telah selesai.');
            render();
        }
        return;
    }

    if (target.matches('[data-toggle-menu]')) {
        const itemId = target.dataset.toggleMenu;
        const item = effectiveMenuItem(menuItems.find((entry) => entry.id === itemId));
        if (!item.available && item.stock === 0) {
            showToast('Isi stok menu sebelum mengaktifkannya.');
            return;
        }
        menuOverrides[itemId] = {
            stock: item.stock,
            available: !item.available,
        };
        writeStorage(menuOverridesKey, menuOverrides);
        showToast(menuOverrides[itemId].available ? 'Menu kembali tersedia.' : 'Menu ditandai tidak tersedia.');
        render();
    }
});

window.addEventListener('storage', (event) => {
    if (event.key === ordersKey) {
        const updatedOrders = readStorage(ordersKey, []);
        orders = Array.isArray(updatedOrders) ? updatedOrders : [];
        if (activeView === 'orders' || activeView === 'reports') {
            render();
        }
    } else if (event.key === menuOverridesKey) {
        const updatedOverrides = readStorage(menuOverridesKey, {});
        menuOverrides = updatedOverrides && typeof updatedOverrides === 'object' && !Array.isArray(updatedOverrides)
            ? updatedOverrides
            : {};
        if (activeView === 'menu') {
            render();
        }
    }
});

root.addEventListener('input', (event) => {
    if (event.target.matches('[data-admin-menu-search]')) {
        menuSearch = event.target.value;
        render();
        const input = root.querySelector('[data-admin-menu-search]');
        input?.focus();
        input?.setSelectionRange(menuSearch.length, menuSearch.length);
    }

    if (event.target.matches('[data-stock-id]')) {
        const itemId = event.target.dataset.stockId;
        const stock = Math.min(999, Math.max(0, Number.parseInt(event.target.value, 10) || 0));
        const previous = menuOverrides[itemId] || {};
        menuOverrides[itemId] = {
            stock,
            available: stock > 0 && (previous.available ?? true),
        };
        writeStorage(menuOverridesKey, menuOverrides);
    }
});

root.addEventListener('change', (event) => {
    if (event.target.matches('[data-stock-id]')) {
        showToast('Stok menu berhasil diperbarui.');
        render();
    }
});

render();
