/**
 * Bajarang Furniture Works - Application Logic & No-Code Admin Manager
 * Crafted for Master Quality on Desktop & Mobile
 */

// Global App State
const state = {
    config: {},
    products: [],
    filteredProducts: [],
    selectedCategory: 'all',
    selectedWood: 'all',
    searchQuery: '',
    sortBy: 'featured',
    isAdmin: false,
    currentModalProduct: null,
    editingProductId: null,
    uploadedGallery: []
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initConfiguration();
    initProductsData();
    checkAdminSession();
    renderAllDynamicUI();
    initNavigation();
    initMobileDrawerAndBottomBar();
    initFilterTabs();
    initSearchAndSort();
    initQuickViewModal();
    initLightboxModal();
    initCallCraftsmenModal();
    initCustomCostCalculator();
    initWoodVisualizer();
    initTestimonials();
    initContactForm();
    initFAQ();
    initScrollEffects();
    initAdminEventListeners();
});

// ----------------- CONFIGURATION & STORAGE -----------------
function initConfiguration() {
    try {
        const savedConfig = localStorage.getItem('bajarang_config');
        if (savedConfig) {
            const parsed = JSON.parse(savedConfig);
            if (parsed.whatsappNumber === '919876543210') {
                parsed.whatsappNumber = DEFAULT_CONFIG.whatsappNumber;
            }
            if (parsed.phone === '+91 98765 43210') {
                parsed.phone = DEFAULT_CONFIG.phone;
            }
            if (!parsed.version || parsed.version !== DEFAULT_CONFIG.version || !parsed.address || parsed.address.includes('Jaipur & All India Delivery') || parsed.address.includes('Charanwas')) {
                parsed.address = DEFAULT_CONFIG.address;
                parsed.version = DEFAULT_CONFIG.version;
            }
            state.config = { ...DEFAULT_CONFIG, ...parsed };
            localStorage.setItem('bajarang_config', JSON.stringify(state.config));
        } else {
            state.config = { ...DEFAULT_CONFIG };
            localStorage.setItem('bajarang_config', JSON.stringify(state.config));
        }
    } catch (e) {
        state.config = { ...DEFAULT_CONFIG };
    }
}

function initProductsData() {
    try {
        const savedProducts = localStorage.getItem('bajarang_products');
        if (savedProducts) {
            const parsed = JSON.parse(savedProducts);
            if (Array.isArray(parsed) && parsed.length > 0) {
                state.products = parsed;
            } else {
                state.products = [...DEFAULT_PRODUCTS];
            }
        } else {
            // Load fresh defaults from products-data.js
            state.products = [...DEFAULT_PRODUCTS];
            localStorage.setItem('bajarang_products', JSON.stringify(state.products));
        }
    } catch (e) {
        state.products = [...DEFAULT_PRODUCTS];
    }
    state.filteredProducts = [...state.products];
}

function saveProductsToStorage() {
    try {
        localStorage.setItem('bajarang_products', JSON.stringify(state.products));
    } catch (err) {
        console.warn('Storage quota error, trying to compress images further', err);
        showNotification('⚠️ Browser memory is full. Please save to website file or use smaller photos.', 'info');
    }
    renderProducts();
}

function saveConfigToStorage() {
    localStorage.setItem('bajarang_config', JSON.stringify(state.config));
    renderAllDynamicUI();
    renderProducts();
}

// ----------------- DYNAMIC BRANDING RENDERER -----------------
function renderAllDynamicUI() {
    const cfg = state.config;

    // Brand Name & Owners updates
    document.querySelectorAll('.dynamic-business-name').forEach(el => el.textContent = cfg.businessName);
    document.querySelectorAll('.dynamic-tagline').forEach(el => el.textContent = cfg.tagline);
    document.querySelectorAll('.dynamic-owners').forEach(el => el.textContent = cfg.owners || 'Anandilal Jangid & Rajendra Jangid');
    
    // Announcement Bar
    const annEl = document.getElementById('announcementText');
    if (annEl) annEl.textContent = cfg.announcementText || `${cfg.businessName} | 100% Solid Seasoned Hardwood`;

    // Phone numbers & call links
    document.querySelectorAll('.dynamic-phone-text').forEach(el => el.textContent = cfg.phone);
    document.querySelectorAll('.dynamic-phone-link').forEach(el => el.href = `tel:${cfg.phone.replace(/[^0-9+]/g, '')}`);

    // Workshop Address & Email
    document.querySelectorAll('.dynamic-address-text').forEach(el => el.textContent = cfg.address);
    document.querySelectorAll('.dynamic-email-text').forEach(el => el.textContent = cfg.email);
    document.querySelectorAll('.dynamic-email-link').forEach(el => el.href = `mailto:${cfg.email}`);

    // WhatsApp links
    document.querySelectorAll('.dynamic-whatsapp-link').forEach(el => {
        el.href = getWhatsAppUrl(`Hello ${cfg.businessName}! I want to consult about your solid wood furniture.`);
    });

    // Page Title
    document.title = `${cfg.businessName} | Custom Solid Hardwood Furniture & Carpentry`;
}

// ----------------- ADMIN PORTAL & NO-CODE MANAGER -----------------
function checkAdminSession() {
    if (sessionStorage.getItem('bajarang_admin_active') === 'true') {
        state.isAdmin = true;
    }
    updateAdminUIState();
}

function updateAdminUIState() {
    const adminBar = document.getElementById('adminTopBar');
    const adminToggleBtn = document.getElementById('adminToggleBtn');
    const drawerAdminBtn = document.getElementById('drawerAdminBtn');

    if (adminBar) {
        adminBar.style.display = state.isAdmin ? 'block' : 'none';
    }

    if (adminToggleBtn) {
        adminToggleBtn.innerHTML = state.isAdmin 
            ? '<i class="fa-solid fa-lock-open"></i> <span class="admin-toggle-text">Owner Mode</span>' 
            : '<i class="fa-solid fa-lock"></i> <span class="admin-toggle-text">Owner Login</span>';
        adminToggleBtn.classList.toggle('btn-gold', state.isAdmin);
    }

    if (drawerAdminBtn) {
        drawerAdminBtn.innerHTML = state.isAdmin
            ? '<i class="fa-solid fa-lock-open"></i> Owner Mode Active'
            : '<i class="fa-solid fa-lock"></i> Owner Portal (Add / Edit)';
    }

    renderProducts();
}

function initAdminEventListeners() {
    // PIN Login Modal
    const pinModal = document.getElementById('adminPinModal');
    const pinForm = document.getElementById('adminPinForm');
    const adminToggleBtn = document.getElementById('adminToggleBtn');
    const drawerAdminBtn = document.getElementById('drawerAdminBtn');
    const footerAdminBtn = document.getElementById('footerAdminBtn');
    const closePinBtn = document.getElementById('closePinModalBtn');

    const openPinModal = () => {
        if (state.isAdmin) {
            if (confirm('Do you want to exit Owner Edit Mode?')) {
                state.isAdmin = false;
                sessionStorage.removeItem('bajarang_admin_active');
                updateAdminUIState();
                showNotification('🔒 Exited Owner Mode.', 'info');
            }
        } else {
            if (pinModal) pinModal.classList.add('open');
            const pinInput = document.getElementById('adminPinInput');
            if (pinInput) { pinInput.value = ''; pinInput.focus(); }
        }
    };

    if (adminToggleBtn) adminToggleBtn.addEventListener('click', openPinModal);
    if (drawerAdminBtn) {
        drawerAdminBtn.addEventListener('click', () => {
            closeMobileDrawer();
            openPinModal();
        });
    }
    if (footerAdminBtn) footerAdminBtn.addEventListener('click', openPinModal);

    if (closePinBtn && pinModal) {
        closePinBtn.addEventListener('click', () => pinModal.classList.remove('open'));
    }

    if (pinForm) {
        pinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const inputPin = document.getElementById('adminPinInput')?.value.trim();
            const currentPin = state.config.adminPin || '1234';

            if (inputPin === currentPin) {
                state.isAdmin = true;
                sessionStorage.setItem('bajarang_admin_active', 'true');
                pinModal.classList.remove('open');
                updateAdminUIState();
                showNotification('✨ Owner Mode Activated! You can now Add, Edit, or Delete any item.', 'success');
            } else {
                alert('Incorrect PIN. Default PIN is: 1234');
            }
        });
    }

    // Permanent Save to Website File Button & Modal
    const adminSavePermanentBtn = document.getElementById('adminSavePermanentBtn');
    const permSaveDirectBtn = document.getElementById('permSaveDirectBtn');
    const permCopyCodeBtn = document.getElementById('permCopyCodeBtn');
    const closePermanentSaveModalBtn = document.getElementById('closePermanentSaveModalBtn');
    const permanentSaveModal = document.getElementById('permanentSaveModal');

    if (adminSavePermanentBtn) {
        adminSavePermanentBtn.addEventListener('click', openPermanentSaveModal);
    }
    if (permSaveDirectBtn) {
        permSaveDirectBtn.addEventListener('click', savePermanentCodeFile);
    }
    if (permCopyCodeBtn) {
        permCopyCodeBtn.addEventListener('click', copyDatabaseCode);
    }
    if (closePermanentSaveModalBtn && permanentSaveModal) {
        closePermanentSaveModalBtn.addEventListener('click', () => permanentSaveModal.classList.remove('open'));
        permanentSaveModal.addEventListener('click', (e) => {
            if (e.target === permanentSaveModal) permanentSaveModal.classList.remove('open');
        });
    }

    // Add New Item Button
    const addNewItemBtn = document.getElementById('adminAddNewItemBtn');
    if (addNewItemBtn) {
        addNewItemBtn.addEventListener('click', () => openProductFormModal(null));
    }

    // Edit Settings Button
    const editSettingsBtn = document.getElementById('adminEditSettingsBtn');
    if (editSettingsBtn) {
        editSettingsBtn.addEventListener('click', openSettingsModal);
    }

    // Export / Backup Button
    const exportBtn = document.getElementById('adminExportBackupBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportCatalogBackup);
    }

    // Import / Restore Button
    const importInput = document.getElementById('adminImportFileInput');
    const importBtn = document.getElementById('adminImportBtn');
    if (importBtn && importInput) {
        importBtn.addEventListener('click', () => importInput.click());
        importInput.addEventListener('change', handleImportBackup);
    }

    // Product Form Modal & Multi-Image Gallery Upload
    const productForm = document.getElementById('productEditForm');
    const imageFilesInput = document.getElementById('prodImageFiles');
    const imageUrlInput = document.getElementById('prodImageUrl');
    const addUrlPhotoBtn = document.getElementById('addUrlPhotoBtn');
    const closeProdFormBtn = document.getElementById('closeProductFormBtn');
    const prodFormModal = document.getElementById('productFormModal');

    if (imageFilesInput) {
        imageFilesInput.addEventListener('change', (e) => {
            const files = Array.from(e.target.files);
            if (files && files.length > 0) {
                let processed = 0;
                files.forEach(file => {
                    compressImageFile(file, (compressedDataUrl) => {
                        state.uploadedGallery.push(compressedDataUrl);
                        processed++;
                        if (processed === files.length) {
                            renderGalleryPreview();
                        }
                    });
                });
            }
            e.target.value = '';
        });
    }

    if (addUrlPhotoBtn && imageUrlInput) {
        addUrlPhotoBtn.addEventListener('click', () => {
            const url = imageUrlInput.value.trim();
            if (url) {
                state.uploadedGallery.push(url);
                imageUrlInput.value = '';
                renderGalleryPreview();
            } else {
                alert('Please enter a valid image web link (https://...)');
            }
        });
    }

    if (closeProdFormBtn && prodFormModal) {
        closeProdFormBtn.addEventListener('click', () => prodFormModal.classList.remove('open'));
    }

    if (productForm) {
        productForm.addEventListener('submit', handleSaveProduct);
    }

    // Settings Form
    const settingsForm = document.getElementById('adminSettingsForm');
    const closeSettingsBtn = document.getElementById('closeSettingsModalBtn');
    const settingsModal = document.getElementById('adminSettingsModal');

    if (closeSettingsBtn && settingsModal) {
        closeSettingsBtn.addEventListener('click', () => settingsModal.classList.remove('open'));
    }

    if (settingsForm) {
        settingsForm.addEventListener('submit', handleSaveSettings);
    }
}

// ----------------- CLIENT-SIDE CANVAS IMAGE COMPRESSION -----------------
function compressImageFile(file, callback) {
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            const MAX_WIDTH = 1200;
            const MAX_HEIGHT = 1200;
            let width = img.width;
            let height = img.height;

            if (width > height) {
                if (width > MAX_WIDTH) {
                    height *= MAX_WIDTH / width;
                    width = MAX_WIDTH;
                }
            } else {
                if (height > MAX_HEIGHT) {
                    width *= MAX_HEIGHT / height;
                    height = MAX_HEIGHT;
                }
            }

            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);

            // Compress to JPEG with 82% quality for great visual balance
            const compressedUrl = canvas.toDataURL('image/jpeg', 0.82);
            callback(compressedUrl);
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// ----------------- NO-CODE MULTI-PHOTO GALLERY MANAGEMENT -----------------
function renderGalleryPreview() {
    const previewGrid = document.getElementById('prodGalleryPreview');
    const countText = document.getElementById('photoCountText');

    if (!previewGrid) return;

    const total = state.uploadedGallery.length;
    if (countText) {
        countText.textContent = total === 1 ? '1 photo' : `${total} photos`;
    }

    if (total === 0) {
        previewGrid.innerHTML = `
            <div style="grid-column: 1 / -1; font-size: 0.85rem; color: var(--text-muted); padding: 0.75rem; text-align: center; border: 1px dashed var(--border-color); border-radius: var(--radius-sm); background: var(--bg-warm);">
                <i class="fa-solid fa-camera" style="margin-right: 0.3rem; color: var(--primary);"></i> No photos selected yet. Upload 2-3 photos (front, side, detail) above.
            </div>
        `;
        return;
    }

    previewGrid.innerHTML = state.uploadedGallery.map((imgSrc, idx) => {
        const isMain = idx === 0;
        const angleLabel = isMain ? 'Cover' : `Angle ${idx + 1}`;
        
        return `
            <div class="gallery-preview-card ${isMain ? 'is-main' : ''}">
                <img src="${imgSrc}" alt="Angle ${idx + 1}">
                ${isMain ? '<span class="main-photo-pill">👑 Cover</span>' : `<span class="angle-label-pill">${angleLabel}</span>`}
                
                <button type="button" class="remove-photo-btn" onclick="removeGalleryImage(${idx})" title="Remove photo">
                    <i class="fa-solid fa-xmark"></i>
                </button>

                ${!isMain ? `
                    <button type="button" class="set-main-btn" onclick="setMainImage(${idx})" title="Make this the main cover photo" style="position: absolute; bottom: 4px; right: 4px; background: rgba(0,0,0,0.75); color: #fff; border: none; font-size: 0.65rem; padding: 2px 5px; border-radius: 4px; cursor: pointer;">
                        Set Main
                    </button>
                ` : ''}
            </div>
        `;
    }).join('');
}

window.removeGalleryImage = function(index) {
    if (index >= 0 && index < state.uploadedGallery.length) {
        state.uploadedGallery.splice(index, 1);
        renderGalleryPreview();
    }
};

window.setMainImage = function(index) {
    if (index > 0 && index < state.uploadedGallery.length) {
        const selected = state.uploadedGallery.splice(index, 1)[0];
        state.uploadedGallery.unshift(selected);
        renderGalleryPreview();
    }
};

// ----------------- NO-CODE ADD / EDIT PRODUCT -----------------
function openProductFormModal(productId = null) {
    state.editingProductId = productId;
    state.uploadedGallery = [];

    const modal = document.getElementById('productFormModal');
    const titleEl = document.getElementById('productFormTitle');

    if (!modal) return;

    if (productId) {
        const product = state.products.find(p => p.id === productId);
        if (!product) return;

        if (titleEl) titleEl.innerHTML = `<i class="fa-solid fa-pen-to-square"></i> Edit: ${product.name}`;
        
        document.getElementById('prodName').value = product.name || '';
        document.getElementById('prodCategory').value = product.category || 'living';
        document.getElementById('prodWoodType').value = product.woodType || 'teak';
        document.getElementById('prodPrice').value = product.price || '';
        document.getElementById('prodOriginalPrice').value = product.originalPrice || '';
        document.getElementById('prodDimensions').value = product.dimensions || '';
        document.getElementById('prodWarranty').value = product.warranty || '15 Years Wood Warranty';
        document.getElementById('prodDesc').value = product.shortDesc || '';
        document.getElementById('prodFeatures').value = (product.features || []).join(', ');
        document.getElementById('prodBestseller').checked = !!product.isBestseller;
        
        if (product.gallery && product.gallery.length > 0) {
            state.uploadedGallery = [...product.gallery];
        } else if (product.image) {
            state.uploadedGallery = [product.image];
        }
    } else {
        if (titleEl) titleEl.innerHTML = `<i class="fa-solid fa-plus"></i> Add New Furniture Item`;
        document.getElementById('productEditForm').reset();
        document.getElementById('prodWarranty').value = '15 Years Wood Warranty';
        state.uploadedGallery = [];
    }

    renderGalleryPreview();
    modal.classList.add('open');
}

function handleSaveProduct(e) {
    e.preventDefault();

    const name = document.getElementById('prodName')?.value.trim();
    const category = document.getElementById('prodCategory')?.value;
    const woodType = document.getElementById('prodWoodType')?.value;
    const price = parseInt(document.getElementById('prodPrice')?.value) || 0;
    const originalPrice = parseInt(document.getElementById('prodOriginalPrice')?.value) || null;
    const dimensions = document.getElementById('prodDimensions')?.value.trim() || 'Custom Dimensions';
    const warranty = document.getElementById('prodWarranty')?.value.trim() || '15 Years Wood Warranty';
    const shortDesc = document.getElementById('prodDesc')?.value.trim() || 'Handcrafted solid wood furniture.';
    const featuresRaw = document.getElementById('prodFeatures')?.value.trim() || '';
    const isBestseller = document.getElementById('prodBestseller')?.checked;

    let galleryPhotos = state.uploadedGallery.length > 0 
        ? [...state.uploadedGallery] 
        : ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80'];
    
    let mainImage = galleryPhotos[0];

    const categoryNames = {
        'living': 'Living Room',
        'bedroom': 'Bedroom',
        'dining': 'Dining Room',
        'custom': 'Custom & Mandir',
        'office': 'Home Office',
        'kitchen': 'Kitchen & Modular'
    };

    const woodNames = {
        'teak': 'Burma / Sagwan Teak',
        'sheesham': 'Indian Rosewood (Sheesham)',
        'walnut': 'American Walnut',
        'oak': 'Royal White Oak',
        'mahogany': 'Classic Mahogany',
        'acacia': 'Solid Acacia Wood'
    };

    const featuresList = featuresRaw
        ? featuresRaw.split(',').map(f => f.trim()).filter(Boolean)
        : ['100% Solid Seasoned Hardwood', 'Mortise & Tenon Joinery', '5-Coat PU Polish', 'Termite Proof'];

    if (!name || !price) {
        alert('Please fill in at least the Furniture Name and Price.');
        return;
    }

    if (state.editingProductId) {
        const idx = state.products.findIndex(p => p.id === state.editingProductId);
        if (idx !== -1) {
            state.products[idx] = {
                ...state.products[idx],
                name,
                category,
                categoryName: categoryNames[category] || 'Solid Wood',
                woodType,
                woodName: woodNames[woodType] || 'Solid Hardwood',
                price,
                originalPrice,
                dimensions,
                warranty,
                shortDesc,
                features: featuresList,
                isBestseller,
                image: mainImage,
                gallery: galleryPhotos
            };
            showNotification(`✅ Updated "${name}"! Click <strong>"💾 Save to Website File"</strong> on top to permanently update code files.`, 'success');
        }
    } else {
        const newItem = {
            id: `BFW-${Date.now().toString().slice(-5)}`,
            name,
            category,
            categoryName: categoryNames[category] || 'Solid Wood',
            woodType,
            woodName: woodNames[woodType] || 'Solid Hardwood',
            price,
            originalPrice,
            rating: 5.0,
            reviewCount: 1,
            inStock: true,
            isBestseller,
            image: mainImage,
            gallery: galleryPhotos,
            shortDesc,
            dimensions,
            warranty,
            customizable: 'Wood type, dimensions, and polish customizable',
            features: featuresList
        };
        state.products.unshift(newItem);
        showNotification(`🎉 Added "${name}"! Click <strong>"💾 Save to Website File"</strong> on top to save permanently.`, 'success');
    }

    saveProductsToStorage();
    document.getElementById('productFormModal')?.classList.remove('open');
}

window.deleteProductItem = function(productId, event) {
    if (event) event.stopPropagation();
    
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    if (confirm(`Are you sure you want to delete "${product.name}" from your website?`)) {
        state.products = state.products.filter(p => p.id !== productId);
        saveProductsToStorage();
        showNotification(`🗑️ "${product.name}" was removed.`, 'info');
    }
};

window.editProductItem = function(productId, event) {
    if (event) event.stopPropagation();
    openProductFormModal(productId);
};

// ----------------- NO-CODE SETTINGS & CONTACT MANAGER -----------------
function openSettingsModal() {
    const modal = document.getElementById('adminSettingsModal');
    if (!modal) return;

    const cfg = state.config;
    document.getElementById('setBusinessName').value = cfg.businessName || '';
    const setOwnersEl = document.getElementById('setOwners');
    if (setOwnersEl) setOwnersEl.value = cfg.owners || 'Anandilal Jangid & Rajendra Jangid';
    document.getElementById('setTagline').value = cfg.tagline || '';
    document.getElementById('setPhone').value = cfg.phone || '';
    document.getElementById('setWhatsapp').value = cfg.whatsappNumber || '';
    document.getElementById('setEmail').value = cfg.email || '';
    document.getElementById('setAddress').value = cfg.address || '';
    document.getElementById('setAnnouncement').value = cfg.announcementText || '';
    document.getElementById('setAdminPin').value = cfg.adminPin || '1234';

    modal.classList.add('open');
}

function handleSaveSettings(e) {
    e.preventDefault();

    const businessName = document.getElementById('setBusinessName')?.value.trim() || 'Bajarang Furniture Works';
    const owners = document.getElementById('setOwners')?.value.trim() || 'Anandilal Jangid & Rajendra Jangid';
    const tagline = document.getElementById('setTagline')?.value.trim() || '';
    const phone = document.getElementById('setPhone')?.value.trim() || '+91 95302 20841';
    let whatsapp = document.getElementById('setWhatsapp')?.value.trim() || '919530220841';
    const email = document.getElementById('setEmail')?.value.trim() || '';
    const address = document.getElementById('setAddress')?.value.trim() || '';
    const announcement = document.getElementById('setAnnouncement')?.value.trim() || '';
    const newPin = document.getElementById('setAdminPin')?.value.trim() || '1234';

    whatsapp = whatsapp.replace(/[^0-9]/g, '');

    state.config = {
        ...state.config,
        businessName,
        owners,
        tagline,
        phone,
        whatsappNumber: whatsapp,
        email,
        address,
        announcementText: announcement,
        adminPin: newPin
    };

    saveConfigToStorage();
    document.getElementById('adminSettingsModal')?.classList.remove('open');
    showNotification('⚙️ Settings saved! Click <strong>"💾 Save to Website File"</strong> on top to permanently update website code.', 'success');
}

function exportCatalogBackup() {
    const data = {
        config: state.config,
        products: state.products,
        exportDate: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bajarang_furniture_backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showNotification('💾 Catalog backup downloaded!', 'info');
}

function handleImportBackup(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const data = JSON.parse(event.target.result);
            if (data && Array.isArray(data.products)) {
                if (confirm(`Import backup containing ${data.products.length} furniture items? This will update your website.`)) {
                    state.products = data.products;
                    if (data.config) state.config = { ...state.config, ...data.config };
                    saveProductsToStorage();
                    saveConfigToStorage();
                    showNotification('📥 Backup restored successfully!', 'success');
                }
            } else {
                alert('Invalid backup file format.');
            }
        } catch (err) {
            alert('Could not read backup file: ' + err.message);
        }
    };
    reader.readAsText(file);
    e.target.value = '';
}

// ----------------- PERMANENT SAVE & CODE GENERATOR -----------------
function openPermanentSaveModal() {
    const modal = document.getElementById('permanentSaveModal');
    if (modal) modal.classList.add('open');
}

function generateProductsDataJS() {
    const version = `2026.${Date.now()}`;
    return `/**
 * Bajarang Furniture Works - Official Website Database
 * Auto-generated & permanently saved from Owner Admin Portal
 * Updated on: ${new Date().toLocaleString()}
 */

const APP_DATA_VERSION = '${version}';

const DEFAULT_CONFIG = ${JSON.stringify(state.config, null, 4)};

const WOOD_TYPES = ${JSON.stringify(typeof WOOD_TYPES !== 'undefined' ? WOOD_TYPES : [], null, 4)};

const WOOD_FINISHES = ${JSON.stringify(typeof WOOD_FINISHES !== 'undefined' ? WOOD_FINISHES : [], null, 4)};

const DEFAULT_PRODUCTS = ${JSON.stringify(state.products, null, 4)};

const DEFAULT_REVIEWS = ${JSON.stringify(typeof DEFAULT_REVIEWS !== 'undefined' ? DEFAULT_REVIEWS : [], null, 4)};
`;
}

async function savePermanentCodeFile() {
    const codeContent = generateProductsDataJS();

    if ('showSaveFilePicker' in window) {
        try {
            const handle = await window.showSaveFilePicker({
                suggestedName: 'products-data.js',
                types: [{
                    description: 'JavaScript Database File (*.js)',
                    accept: { 'application/javascript': ['.js'] },
                }],
            });
            const writable = await handle.createWritable();
            await writable.write(codeContent);
            await writable.close();
            showNotification('🎉 Permanently saved directly to js/products-data.js! All visitors will see your changes.', 'success');
            document.getElementById('permanentSaveModal')?.classList.remove('open');
            return;
        } catch (err) {
            if (err.name === 'AbortError') return;
            console.warn('File Picker not completed, falling back to download:', err);
        }
    }

    // Fallback: Download file
    downloadPermanentFile(codeContent);
}

function downloadPermanentFile(content = null) {
    const code = content || generateProductsDataJS();
    const blob = new Blob([code], { type: 'application/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'products-data.js';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showNotification('💾 Downloaded "products-data.js". Replace it inside your "js" folder to make changes 100% permanent!', 'success');
    document.getElementById('permanentSaveModal')?.classList.remove('open');
}

function copyDatabaseCode() {
    const code = generateProductsDataJS();
    navigator.clipboard.writeText(code).then(() => {
        showNotification('📋 Database code copied to clipboard! Paste it inside "js/products-data.js".', 'success');
    }).catch(err => {
        downloadPermanentFile(code);
    });
}

window.resetToFactoryDefaults = function() {
    if (confirm('🔄 Reset all data and reload fresh settings from code files?\n\nThis will clear any cached browser data and apply your latest saved code.')) {
        localStorage.removeItem('bajarang_config');
        localStorage.removeItem('bajarang_products');
        localStorage.removeItem('bajarang_data_version');
        state.config = { ...DEFAULT_CONFIG };
        state.products = [...DEFAULT_PRODUCTS];
        state.filteredProducts = [...state.products];
        saveProductsToStorage();
        saveConfigToStorage();
        showNotification('🔄 Reset complete! Loaded fresh defaults.', 'success');
    }
};

function showNotification(message, type = 'info') {
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast-message toast-${type}`;
    toast.innerHTML = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-10px)';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ----------------- CATALOG RENDERING & FILTERING -----------------
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const countEl = document.getElementById('productCountBadge');
    
    if (!grid) return;

    let list = state.products.filter(p => {
        if (state.selectedCategory === 'all') return true;
        return p.category === state.selectedCategory;
    });

    if (state.selectedWood !== 'all') {
        list = list.filter(p => p.woodType === state.selectedWood);
    }

    if (state.searchQuery.trim() !== '') {
        const q = state.searchQuery.toLowerCase();
        list = list.filter(p => 
            (p.name && p.name.toLowerCase().includes(q)) ||
            (p.categoryName && p.categoryName.toLowerCase().includes(q)) ||
            (p.woodName && p.woodName.toLowerCase().includes(q)) ||
            (p.shortDesc && p.shortDesc.toLowerCase().includes(q))
        );
    }

    if (state.sortBy === 'price-low') {
        list.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === 'price-high') {
        list.sort((a, b) => b.price - a.price);
    } else if (state.sortBy === 'rating') {
        list.sort((a, b) => b.rating - a.rating);
    } else if (state.sortBy === 'name') {
        list.sort((a, b) => a.name.localeCompare(b.name));
    }

    state.filteredProducts = list;

    if (countEl) {
        countEl.textContent = `${list.length} Items`;
    }

    if (list.length === 0) {
        grid.innerHTML = `
            <div class="no-products-found">
                <i class="fa-solid fa-tree fa-3x" style="color: var(--primary); margin-bottom: 1rem;"></i>
                <h3>No Wooden Items Found</h3>
                <p>We craft all types of custom furniture at Bajarang Furniture Works! Tell us what you are looking for.</p>
                <button class="btn btn-primary" onclick="resetFilters()">View All Furniture</button>
                <a href="${getWhatsAppUrl('Hello Bajarang Furniture Works! I am looking for custom wooden furniture.')}" target="_blank" class="btn btn-whatsapp" style="margin-top: 0.5rem;">
                    <i class="fa-brands fa-whatsapp"></i> Chat on WhatsApp
                </a>
            </div>
        `;
        return;
    }

    grid.innerHTML = list.map(item => {
        const discount = item.originalPrice ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100) : 0;
        
        return `
            <article class="product-card ${state.isAdmin ? 'card-admin-mode' : ''}" data-id="${item.id}">
                ${state.isAdmin ? `
                    <div class="admin-card-actions">
                        <button class="admin-badge-btn btn-edit-badge" onclick="editProductItem('${item.id}', event)" title="Edit Item & Price">
                            <i class="fa-solid fa-pen-to-square"></i> Edit
                        </button>
                        <button class="admin-badge-btn btn-del-badge" onclick="deleteProductItem('${item.id}', event)" title="Delete Item">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                ` : ''}

                <div class="product-image-wrap" onclick="openProductModal('${item.id}')" style="cursor: pointer;">
                    <img src="${item.image}" alt="${item.name} - ${item.woodName}" loading="lazy">
                    ${item.isBestseller ? '<span class="product-badge badge-bestseller"><i class="fa-solid fa-crown"></i> Bestseller</span>' : ''}
                    <span class="product-wood-badge"><i class="fa-solid fa-gem"></i> ${item.woodName || 'Solid Wood'}</span>
                </div>
                
                <div class="product-card-body">
                    <div class="product-category-row">
                        <span class="product-cat-name">${item.categoryName || 'Furniture'}</span>
                        <div class="product-rating">
                            <i class="fa-solid fa-star"></i> <span>${item.rating || 5.0}</span> (${item.reviewCount || 1})
                        </div>
                    </div>
                    
                    <h3 class="product-title" onclick="openProductModal('${item.id}')" title="${item.name}">${item.name}</h3>
                    <p class="product-short-desc">${item.shortDesc}</p>
                    
                    <div class="product-specs-preview">
                        <span><i class="fa-solid fa-ruler-combined"></i> ${item.dimensions ? item.dimensions.split('|')[0] : 'Custom Size'}</span>
                    </div>

                    <div class="product-price-row">
                        <div class="price-box">
                            <span class="current-price">${state.config.currencySymbol || '₹'}${item.price.toLocaleString('en-IN')}</span>
                            ${item.originalPrice ? `<span class="original-price">${state.config.currencySymbol || '₹'}${item.originalPrice.toLocaleString('en-IN')}</span>` : ''}
                            ${discount > 0 ? `<span class="discount-pill">${discount}% OFF</span>` : ''}
                        </div>
                    </div>

                    <div class="product-card-actions">
                        <button class="btn btn-outline quick-view-btn" onclick="openProductModal('${item.id}')">
                            <i class="fa-solid fa-eye"></i> Quick View
                        </button>
                        <a href="${getWhatsAppProductUrl(item)}" target="_blank" class="btn btn-whatsapp-sm" title="Order or Enquire via WhatsApp">
                            <i class="fa-brands fa-whatsapp"></i> Enquire
                        </a>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

function initFilterTabs() {
    const categoryBtns = document.querySelectorAll('.cat-filter-btn');
    const woodFilterSelect = document.getElementById('woodFilterSelect');

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.selectedCategory = btn.getAttribute('data-category');
            renderProducts();
        });
    });

    if (woodFilterSelect) {
        woodFilterSelect.addEventListener('change', (e) => {
            state.selectedWood = e.target.value;
            renderProducts();
        });
    }
}

function initSearchAndSort() {
    const searchInput = document.getElementById('searchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    const sortSelect = document.getElementById('sortSelect');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            state.searchQuery = e.target.value;
            if (clearSearchBtn) {
                clearSearchBtn.style.display = state.searchQuery ? 'block' : 'none';
            }
            renderProducts();
        });
    }

    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', () => {
            state.searchQuery = '';
            if (searchInput) searchInput.value = '';
            clearSearchBtn.style.display = 'none';
            renderProducts();
        });
    }

    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            state.sortBy = e.target.value;
            renderProducts();
        });
    }
}

window.resetFilters = function() {
    state.selectedCategory = 'all';
    state.selectedWood = 'all';
    state.searchQuery = '';
    state.sortBy = 'featured';

    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = '';

    const woodFilterSelect = document.getElementById('woodFilterSelect');
    if (woodFilterSelect) woodFilterSelect.value = 'all';

    const categoryBtns = document.querySelectorAll('.cat-filter-btn');
    categoryBtns.forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-category') === 'all');
    });

    renderProducts();
};

// ----------------- QUICK VIEW MODAL -----------------
function initQuickViewModal() {
    const modal = document.getElementById('productModal');
    const closeBtn = document.getElementById('modalCloseBtn');

    if (modal && closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('open');
            document.body.style.overflow = '';
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('open');
                document.body.style.overflow = '';
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('open')) {
                modal.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    }
}

window.openProductModal = function(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    state.currentModalProduct = product;
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalProductBody');

    if (!modal || !modalBody) return;

    const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
    const currSym = state.config.currencySymbol || '₹';

    modalBody.innerHTML = `
        <div class="sheet-drag-handle"></div>
        <div class="modal-product-layout">
            <div class="modal-gallery">
                <div class="modal-main-img-wrap" onclick="openLightbox('${product.image}', '${product.name}')" style="cursor: zoom-in;">
                    <img id="modalMainImg" src="${product.image}" alt="${product.name}">
                </div>
                <div class="modal-thumbnails">
                    ${(product.gallery || [product.image]).map((img, idx) => `
                        <img src="${img}" class="modal-thumb ${idx === 0 ? 'active' : ''}" onclick="changeModalImage(this, '${img}')" alt="Angle ${idx + 1}">
                    `).join('')}
                </div>
            </div>
            
            <div class="modal-info">
                <div class="modal-header-meta">
                    <span class="modal-cat-tag"><i class="fa-solid fa-layer-group"></i> ${product.categoryName || 'Furniture'}</span>
                    <span class="modal-sku-tag">#${product.id}</span>
                </div>
                
                <h2 class="modal-title">${product.name}</h2>
                
                <div class="modal-rating-row">
                    <div class="stars">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                    </div>
                    <span>${product.rating || 5.0} / 5.0 (${product.reviewCount || 1} Reviews)</span>
                </div>

                <div class="modal-price-box">
                    <div class="modal-current-price">${currSym}${product.price.toLocaleString('en-IN')}</div>
                    ${product.originalPrice ? `<div class="modal-original-price">${currSym}${product.originalPrice.toLocaleString('en-IN')}</div>` : ''}
                    ${discount > 0 ? `<div class="modal-discount-tag">SAVE ${discount}%</div>` : ''}
                </div>
                <p class="modal-price-note"><i class="fa-solid fa-truck-fast"></i> Factory direct pricing • Doorstep safe delivery</p>

                <p class="modal-description">${product.shortDesc}</p>

                <div class="modal-specs-table">
                    <div class="spec-row">
                        <span class="spec-label"><i class="fa-solid fa-tree"></i> Timber Species:</span>
                        <span class="spec-value">${product.woodName || 'Solid Hardwood'}</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label"><i class="fa-solid fa-ruler"></i> Dimensions:</span>
                        <span class="spec-value">${product.dimensions || 'Custom Size Available'}</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label"><i class="fa-solid fa-shield-halved"></i> Warranty:</span>
                        <span class="spec-value" style="color: var(--success); font-weight: 600;">${product.warranty || '15 Years Wood Warranty'}</span>
                    </div>
                </div>

                <div class="modal-features-list">
                    <h4><i class="fa-solid fa-certificate"></i> Craftsmanship Highlights:</h4>
                    <ul>
                        ${(product.features || ['100% Solid Hardwood', 'Mortise & Tenon Joinery', 'Termite Treated']).map(f => `<li><i class="fa-solid fa-check"></i> ${f}</li>`).join('')}
                    </ul>
                </div>

                <div class="modal-action-buttons">
                    <a href="${getWhatsAppProductUrl(product)}" target="_blank" class="btn btn-whatsapp-lg">
                        <i class="fa-brands fa-whatsapp"></i> Order / Enquire on WhatsApp
                    </a>
                    ${state.isAdmin ? `
                        <button class="btn btn-primary" onclick="document.getElementById('productModal').classList.remove('open'); editProductItem('${product.id}');">
                            <i class="fa-solid fa-pen-to-square"></i> Edit Price / Photo (Owner Mode)
                        </button>
                    ` : ''}
                </div>
            </div>
        </div>
    `;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
};

window.changeModalImage = function(thumbEl, imgSrc) {
    document.querySelectorAll('.modal-thumb').forEach(t => t.classList.remove('active'));
    thumbEl.classList.add('active');
    const mainImg = document.getElementById('modalMainImg');
    if (mainImg) mainImg.src = imgSrc;
};

// ----------------- FULLSCREEN IMAGE LIGHTBOX -----------------
function initLightboxModal() {
    const lightbox = document.getElementById('lightboxModal');
    const closeBtn = document.getElementById('lightboxCloseBtn');

    if (lightbox && closeBtn) {
        closeBtn.addEventListener('click', () => lightbox.classList.remove('open'));
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) lightbox.classList.remove('open');
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('open')) {
                lightbox.classList.remove('open');
            }
        });
    }
}

window.openLightbox = function(imgSrc, caption = '') {
    const lightbox = document.getElementById('lightboxModal');
    const imgEl = document.getElementById('lightboxImage');
    const captionEl = document.getElementById('lightboxCaption');

    if (!lightbox || !imgEl) return;

    imgEl.src = imgSrc;
    if (captionEl) captionEl.textContent = caption;
    lightbox.classList.add('open');
};

// ----------------- QUICK CALL CRAFTSMEN MODAL (MOBILE) -----------------
function initCallCraftsmenModal() {
    const callModal = document.getElementById('callCraftsmenModal');
    const closeBtn = document.getElementById('closeCallModalBtn');
    const mobileBarCallBtn = document.getElementById('mobileBarCallBtn');

    if (mobileBarCallBtn && callModal) {
        mobileBarCallBtn.addEventListener('click', () => {
            callModal.classList.add('open');
        });
    }

    if (closeBtn && callModal) {
        closeBtn.addEventListener('click', () => {
            callModal.classList.remove('open');
        });
        callModal.addEventListener('click', (e) => {
            if (e.target === callModal) callModal.classList.remove('open');
        });
    }
}

// ----------------- CUSTOM PRICE CALCULATOR -----------------
function initCustomCostCalculator() {
    const inputs = [
        'calcItemType', 'calcWoodSpecies', 'calcLength', 'calcWidth',
        'calcFinish', 'calcHydraulic', 'calcCarving', 'calcBrass'
    ];

    inputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('change', updateCustomPriceEstimate);
            el.addEventListener('input', updateCustomPriceEstimate);
        }
    });

    const sendEstimateBtn = document.getElementById('sendEstimateWhatsappBtn');
    if (sendEstimateBtn) {
        sendEstimateBtn.addEventListener('click', sendCustomEstimateToWhatsApp);
    }

    updateCustomPriceEstimate();
}

function updateCustomPriceEstimate() {
    const itemType = document.getElementById('calcItemType')?.value || 'bed';
    const wood = document.getElementById('calcWoodSpecies')?.value || 'teak';
    const length = parseFloat(document.getElementById('calcLength')?.value) || 6.5;
    const width = parseFloat(document.getElementById('calcWidth')?.value) || 3.5;
    const finish = document.getElementById('calcFinish')?.value || 'matte-pu';
    
    const hasHydraulic = document.getElementById('calcHydraulic')?.checked;
    const hasCarving = document.getElementById('calcCarving')?.checked;
    const hasBrass = document.getElementById('calcBrass')?.checked;

    const itemBaseRates = {
        'bed': { base: 26000, sqftRate: 600 },
        'dining': { base: 22000, sqftRate: 800 },
        'sofa': { base: 20000, sqftRate: 850 },
        'wardrobe': { base: 32000, sqftRate: 1050 },
        'mandir': { base: 24000, sqftRate: 900 },
        'door': { base: 18000, sqftRate: 1100 },
        'kitchen': { base: 30000, sqftRate: 1100 },
        'custom': { base: 16000, sqftRate: 750 }
    };

    const woodMultipliers = {
        'teak': 1.45,
        'sheesham': 1.18,
        'walnut': 1.65,
        'oak': 1.40,
        'mahogany': 1.30,
        'acacia': 1.05
    };

    const finishAddons = {
        'matte-pu': 3500,
        'gloss-pu': 5500,
        'natural-oil': 2500,
        'distressed': 4000,
        'walnut-satin': 3800
    };

    const config = itemBaseRates[itemType] || itemBaseRates['bed'];
    const woodMultiplier = woodMultipliers[wood] || 1.45;
    const finishCost = finishAddons[finish] || 3500;

    const sqft = Math.max(4, length * width);
    const rawWoodAndCraft = (config.base + (sqft * config.sqftRate)) * woodMultiplier;

    let addOnsTotal = finishCost;
    if (hasHydraulic) addOnsTotal += 7000;
    if (hasCarving) addOnsTotal += 6000;
    if (hasBrass) addOnsTotal += 3500;

    const totalEstimate = Math.round((rawWoodAndCraft + addOnsTotal) / 500) * 500;
    const minRange = Math.round(totalEstimate * 0.95 / 500) * 500;
    const maxRange = Math.round(totalEstimate * 1.08 / 500) * 500;
    const currSym = state.config.currencySymbol || '₹';

    const estimatePriceEl = document.getElementById('calcEstimatedTotal');
    const minRangeEl = document.getElementById('calcMinRange');
    const maxRangeEl = document.getElementById('calcMaxRange');
    const woodCostBreakdown = document.getElementById('calcWoodCostBreakdown');
    const laborBreakdown = document.getElementById('calcLaborBreakdown');
    const finishBreakdown = document.getElementById('calcFinishBreakdown');

    if (estimatePriceEl) estimatePriceEl.textContent = `${currSym}${totalEstimate.toLocaleString('en-IN')}`;
    if (minRangeEl) minRangeEl.textContent = `${currSym}${minRange.toLocaleString('en-IN')}`;
    if (maxRangeEl) maxRangeEl.textContent = `${currSym}${maxRange.toLocaleString('en-IN')}`;

    if (woodCostBreakdown) woodCostBreakdown.textContent = `${currSym}${Math.round(rawWoodAndCraft * 0.65).toLocaleString('en-IN')}`;
    if (laborBreakdown) laborBreakdown.textContent = `${currSym}${Math.round(rawWoodAndCraft * 0.35).toLocaleString('en-IN')}`;
    if (finishBreakdown) finishBreakdown.textContent = `${currSym}${addOnsTotal.toLocaleString('en-IN')}`;
}

function sendCustomEstimateToWhatsApp() {
    const itemType = document.getElementById('calcItemType')?.options[document.getElementById('calcItemType').selectedIndex]?.text || 'Custom Woodwork';
    const wood = document.getElementById('calcWoodSpecies')?.options[document.getElementById('calcWoodSpecies').selectedIndex]?.text || 'Teak Wood';
    const length = document.getElementById('calcLength')?.value || '6.5';
    const width = document.getElementById('calcWidth')?.value || '3.5';
    const finish = document.getElementById('calcFinish')?.options[document.getElementById('calcFinish').selectedIndex]?.text || 'Italian Matte PU';
    const estPrice = document.getElementById('calcEstimatedTotal')?.textContent || '';

    const hasHydraulic = document.getElementById('calcHydraulic')?.checked ? 'Yes' : 'No';
    const hasCarving = document.getElementById('calcCarving')?.checked ? 'Yes' : 'No';
    const hasBrass = document.getElementById('calcBrass')?.checked ? 'Yes' : 'No';

    const msg = `🪵 *Custom Furniture Project Quote - ${state.config.businessName}*\n\n` +
        `• *Furniture Item:* ${itemType}\n` +
        `• *Wood Type:* ${wood}\n` +
        `• *Approx Dimensions:* ${length} ft Length x ${width} ft Width\n` +
        `• *Polish & Finish:* ${finish}\n` +
        `• *Hydraulic / Soft-Close:* ${hasHydraulic}\n` +
        `• *Hand Carvings:* ${hasCarving}\n` +
        `• *Brass Inlays:* ${hasBrass}\n\n` +
        `📊 *Online Estimate:* ${estPrice}\n\n` +
        `Please share timber availability, 3D design consultation, and best final quote.`;

    window.open(getWhatsAppUrl(msg), '_blank');
}

// ----------------- WOOD VISUALIZER -----------------
function initWoodVisualizer() {
    const swatches = document.querySelectorAll('.wood-swatch-card');
    const woodPreviewTitle = document.getElementById('visWoodTitle');
    const woodPreviewType = document.getElementById('visWoodType');
    const woodPreviewDesc = document.getElementById('visWoodDesc');
    const woodPreviewDurability = document.getElementById('visWoodDurability');
    const woodPreviewImage = document.getElementById('visWoodTextureImage');

    const woodDataMap = {
        'teak': {
            title: 'Burma / CP Teak Wood (Sagwan)',
            density: 'Dense Hardwood | High Natural Oil Content',
            durability: '100% Termite Resistant • 50+ Years Lifespan',
            desc: 'The gold standard of luxury furniture. Renowned worldwide for its golden-amber luster, tight grain, natural termite-repelling oils, and zero warping over decades.',
            img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80'
        },
        'walnut': {
            title: 'American Black Walnut',
            density: 'Premium Heavy Hardwood',
            durability: 'High Shock Resistance • Deep Natural Patina',
            desc: 'Celebrated for its rich chocolate and espresso hues, fine grains, and velvet texture. Ideal for luxury executive desks, live-edge dining slabs, and modern accent furniture.',
            img: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1000&q=80'
        },
        'sheesham': {
            title: 'Indian Rosewood (Sheesham)',
            density: 'Extra Dense & Heavy Hardwood',
            durability: 'Extreme Hardness • Unique Dual-Tone Grain',
            desc: 'Famous for its striking grain patterns featuring alternating dark and golden bands. Exceptional strength that stands up to heavy daily use in dining sets and beds.',
            img: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1000&q=80'
        },
        'oak': {
            title: 'Royal White Oak',
            density: 'Straight-Grained Hardwood',
            durability: 'Wear Resistant • Modern Scandinavian Texture',
            desc: 'A designer favorite known for prominent ray flecks, warm biscuit tone, and crisp contemporary appeal in modern minimalism.',
            img: 'https://images.unsplash.com/photo-1594040226829-7f251ab46d80?auto=format&fit=crop&w=1000&q=80'
        }
    };

    swatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            swatches.forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');

            const woodKey = swatch.getAttribute('data-wood');
            const data = woodDataMap[woodKey] || woodDataMap['teak'];

            if (woodPreviewTitle) woodPreviewTitle.textContent = data.title;
            if (woodPreviewType) woodPreviewType.textContent = data.density;
            if (woodPreviewDurability) woodPreviewDurability.innerHTML = `<i class="fa-solid fa-shield-halved"></i> ${data.durability}`;
            if (woodPreviewDesc) woodPreviewDesc.textContent = data.desc;
            if (woodPreviewImage) {
                woodPreviewImage.style.opacity = '0.3';
                setTimeout(() => {
                    woodPreviewImage.src = data.img;
                    woodPreviewImage.style.opacity = '1';
                }, 150);
            }
        });
    });
}

// ----------------- TESTIMONIALS -----------------
function initTestimonials() {
    const reviewsContainer = document.getElementById('testimonialsGrid');
    if (!reviewsContainer) return;

    reviewsContainer.innerHTML = DEFAULT_REVIEWS.map(rev => `
        <div class="testimonial-card">
            <div class="testi-header">
                <div class="testi-stars">
                    ${Array(rev.rating).fill('<i class="fa-solid fa-star"></i>').join('')}
                </div>
                <span class="verified-badge"><i class="fa-solid fa-circle-check"></i> Verified</span>
            </div>
            <p class="testi-quote">"${rev.review}"</p>
            <div class="testi-author-row">
                <div class="testi-avatar">${rev.name.charAt(0)}</div>
                <div>
                    <h4 class="testi-name">${rev.name}</h4>
                    <p class="testi-role">${rev.role} • <em>${rev.product}</em></p>
                </div>
            </div>
        </div>
    `).join('');
}

// ----------------- CONTACT FORM -----------------
function initContactForm() {
    const form = document.getElementById('consultationForm');
    const statusBox = document.getElementById('formStatusMsg');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('contactName')?.value.trim();
            const phone = document.getElementById('contactPhone')?.value.trim();
            const city = document.getElementById('contactCity')?.value.trim();
            const requirement = document.getElementById('contactRequirement')?.value.trim();
            const preferredWood = document.getElementById('contactWoodPreference')?.value;

            if (!name || !phone || !requirement) {
                alert('Please fill out your Name, Phone Number, and Project Requirements.');
                return;
            }

            const msg = `👋 *New Customer Inquiry - ${state.config.businessName}*\n\n` +
                `• *Customer Name:* ${name}\n` +
                `• *Phone Number:* ${phone}\n` +
                `• *City / Pincode:* ${city || 'Not specified'}\n` +
                `• *Preferred Wood:* ${preferredWood || 'Sagwan Teak / Expert Suggestion'}\n` +
                `• *Requirements:* ${requirement}\n\n` +
                `Please contact me with photos, 3D designs, and custom quotation.`;

            if (statusBox) {
                statusBox.style.display = 'block';
                statusBox.innerHTML = `
                    <div class="alert-success">
                        <i class="fa-solid fa-circle-check"></i>
                        <div>
                            <strong>Thank you, ${name}!</strong> Your inquiry has been prepared for ${state.config.businessName}.
                            <br><a href="${getWhatsAppUrl(msg)}" target="_blank" class="btn btn-whatsapp-sm" style="margin-top: 0.5rem; display: inline-flex;">
                                <i class="fa-brands fa-whatsapp"></i> Click to Send Directly on WhatsApp
                            </a>
                        </div>
                    </div>
                `;
            }

            form.reset();
        });
    }
}

// ----------------- FAQ ACCORDION -----------------
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                const isOpen = item.classList.contains('active');
                faqItems.forEach(i => {
                    i.classList.remove('active');
                    i.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
                });
                if (!isOpen) {
                    item.classList.add('active');
                    question.setAttribute('aria-expanded', 'true');
                }
            });
        }
    });
}

// ----------------- NAVIGATION & MOBILE DRAWER -----------------
function initNavigation() {
    const header = document.getElementById('mainHeader');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
    });
}

function initMobileDrawerAndBottomBar() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerOverlay = document.getElementById('mobileDrawerOverlay');
    const drawerCloseBtn = document.getElementById('drawerCloseBtn');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    const toggleDrawer = () => {
        const isActive = mobileDrawer.classList.toggle('active');
        drawerOverlay.classList.toggle('active', isActive);
        mobileMenuBtn.setAttribute('aria-expanded', isActive);
        document.body.style.overflow = isActive ? 'hidden' : '';
    };

    const closeDrawer = () => {
        mobileDrawer.classList.remove('active');
        drawerOverlay.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    };

    window.closeMobileDrawer = closeDrawer;

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', toggleDrawer);
    if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
    if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

    drawerLinks.forEach(link => {
        link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileDrawer.classList.contains('active')) {
            closeDrawer();
        }
    });
}

function initScrollEffects() {
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) backToTopBtn.style.display = 'flex';
            else backToTopBtn.style.display = 'none';
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

// ----------------- WHATSAPP UTILITIES -----------------
function getWhatsAppUrl(text) {
    const number = state.config.whatsappNumber || '919530220841';
    return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

function getWhatsAppProductUrl(product) {
    const currSym = state.config.currencySymbol || '₹';
    const text = `Hello ${state.config.businessName}! I am interested in this item:\n\n` +
        `📦 *Item:* ${product.name} (Code: #${product.id})\n` +
        `🪵 *Wood:* ${product.woodName || 'Solid Wood'}\n` +
        `💰 *Price:* ${currSym}${product.price.toLocaleString('en-IN')}\n` +
        `📏 *Dimensions:* ${product.dimensions || 'Standard'}\n\n` +
        `Please share available timber, polish shade options, and delivery timeline.`;
    return getWhatsAppUrl(text);
}