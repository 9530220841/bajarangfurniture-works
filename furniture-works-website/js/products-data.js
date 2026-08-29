/**
 * Bajarang Furniture Works - Starter Catalog & Timber Database
 * Founded & Handcrafted by Master Craftsmen Anandilal Jangid & Rajendra Jangid
 */

const APP_DATA_VERSION = '2026.8';

const DEFAULT_CONFIG = {
    version: APP_DATA_VERSION,
    businessName: 'Bajarang Furniture Works',
    owners: 'Anandilal Jangid & Rajendra Jangid',
    tagline: 'Custom Solid Hardwood & Master Artisan Carpentry',
    phone: '+91 95302 20841',
    whatsappNumber: '919530220841', // Main WhatsApp
    owner1Name: 'Anandilal Jangid',
    owner1Phone: '+91 98295 35028',
    owner1Role: 'Founder & Master Woodcraftsman',
    owner2Name: 'Rajendra Jangid',
    owner2Phone: '+91 97997 72819',
    owner2Role: 'Co-Founder & Architectural Designer',
    email: 'bajarangfurnitureworks@gmail.com',
    address: 'Bajarang Furniture Works, 6JV4+RX3, Sandarsar, Rajasthan 303801',
    mapsUrl: 'https://www.google.com/maps/dir//Bajrang+Furniture+Works+(Charanwas),+6JV4%2BRX3,+Sandarsar,+Rajasthan+303801/@27.2409633,75.612876,14z/data=!4m8!4m7!1m0!1m5!1m1!1s0x396cf9006cc4f1ef:0xdc357a07e8ab88c5!2m2!1d75.6073528!2d27.2447084',
    announcementText: '🪵 100% Solid Seasoned Hardwood | Handcrafted by Anandilal Jangid & Rajendra Jangid | 15-Year Warranty',
    currencySymbol: '₹',
    adminPin: '1234' // Default Owner PIN to access edit mode
};

const WOOD_TYPES = [
    { id: 'teak', name: 'Burma / CP Teak (Sagwan)', density: 'Dense Hardwood', color: '#c68b59', tag: 'Termite Proof & 50+ Yrs Durability' },
    { id: 'sheesham', name: 'Indian Rosewood (Sheesham)', density: 'Extra Heavy Hardwood', color: '#6e3c23', tag: 'Bold Dual-Tone Grain & Extreme Toughness' },
    { id: 'walnut', name: 'American Walnut', density: 'Ultra-Luxury Hardwood', color: '#4a2f1b', tag: 'Rich Espresso Hues & Velvet Touch' },
    { id: 'oak', name: 'Royal White Oak', density: 'Hardwood', color: '#d8b589', tag: 'Modern Scandinavian & Straight Grain' },
    { id: 'mahogany', name: 'Classic Mahogany', density: 'Hardwood', color: '#7a2820', tag: 'Regal Reddish Luster & High Polish' },
    { id: 'acacia', name: 'Solid Acacia Wood', density: 'Tough Hardwood', color: '#a06a3b', tag: 'Natural Water Resistance & Economy' }
];

const WOOD_FINISHES = [
    { id: 'matte-pu', name: 'Italian Matte PU Polish', desc: 'Non-reflective, scratch & water-resistant luxury finish' },
    { id: 'gloss-pu', name: 'High Gloss Diamond PU', desc: 'Mirror-like gleaming finish with deep depth' },
    { id: 'natural-oil', name: 'Natural Bio-Oil & Beeswax', desc: 'Organic raw texture preserving natural timber fragrance' },
    { id: 'distressed', name: 'Rustic Vintage Distressed', desc: 'Hand-aged antique patina finish' },
    { id: 'walnut-satin', name: 'Satin Dark Walnut Stain', desc: 'Warm satin glow highlighting deep wood rings' }
];

const DEFAULT_PRODUCTS = [
    // ----------------- BEDROOM -----------------
    {
        id: 'BFW-01',
        name: 'Bajarang Royal Sagwan Teak King Bed with Hydraulic Storage',
        category: 'bedroom',
        categoryName: 'Bedroom',
        woodType: 'teak',
        woodName: 'Pure Sagwan (Teak Wood)',
        price: 64999,
        originalPrice: 75000,
        rating: 5.0,
        reviewCount: 48,
        inStock: true,
        isBestseller: true,
        image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1540518614846-7ede433c4ef0?auto=format&fit=crop&w=1000&q=80'
        ],
        shortDesc: 'Solid Sagwan Teak King size storage bed with smooth heavy-duty hydraulic lift mechanism, solid timber headboard, and 100% seasoned termite-proof frame.',
        dimensions: '78"W x 84"L x 48"H (Fits standard 72"x78" Mattress)',
        warranty: '15 Years Wood & Joint Warranty',
        customizable: 'King, Queen, or Custom Size; Hydraulic or drawer storage; Polish shade',
        features: ['100% Seasoned Sagwan Teak Wood', 'Heavy Duty 120kg German Hydraulic Gas-Lifts', 'Marine Ply Inner Box Liners', 'Solid Hardwood Slats & Corner Mortise Joints']
    },
    // ----------------- LIVING ROOM -----------------
    {
        id: 'BFW-02',
        name: 'Bajarang Heritage Solid Teak Sofa Set (3+2+1)',
        category: 'living',
        categoryName: 'Living Room',
        woodType: 'teak',
        woodName: 'Burma Teak Wood',
        price: 79999,
        originalPrice: 92000,
        rating: 4.9,
        reviewCount: 39,
        inStock: true,
        isBestseller: true,
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1000&q=80'
        ],
        shortDesc: 'Master-crafted solid Teak wood 6-seater sofa set with authentic mortise-and-tenon joints, high-density 40D memory foam cushions, and PU scratch-resistant finish.',
        dimensions: '3-Seater: 78"W x 34"D | 2-Seater: 58"W | 1-Seater: 36"W',
        warranty: '15 Years Structural Warranty',
        customizable: 'Fabric color, wood stain, 3+1+1 or 3+2+1 combinations, leatherette options',
        features: ['100% Pure Seasoned Sagwan Wood', 'Removable Washable Cushion Covers', 'Heavy Mortise & Tenon Joinery', 'Termite Proof Kiln Process']
    },
    // ----------------- CUSTOM & SACRED WOODWORK -----------------
    {
        id: 'BFW-03',
        name: 'Hand-Carved Pure Teak Pooja Mandir (Temple)',
        category: 'custom',
        categoryName: 'Custom & Mandir',
        woodType: 'teak',
        woodName: '100% Solid Sagwan Teak',
        price: 49500,
        originalPrice: 58000,
        rating: 5.0,
        reviewCount: 64,
        inStock: true,
        isBestseller: true,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80'
        ],
        shortDesc: 'Vastu-compliant handcrafted sacred temple with Gopuram dome, hand-engraved pillars, pull-out Diya/Prasad tray, and 2 spacious Puja samagri storage drawers.',
        dimensions: '48"W x 24"D x 66"H',
        warranty: 'Lifetime Wood Purity Warranty',
        customizable: 'Custom Vastu dimensions, dome height, brass bells, LED backlighting, door shutters',
        features: ['100% Pure Teak Wood (Zero MDF or Veneer)', 'Pull-Out Brass Plated Diya Tray', 'Deep Storage Drawers with Soft Channels', 'Hand-Polished Natural Teak Luster']
    },
    // ----------------- DOORS & ARCHITECTURAL -----------------
    {
        id: 'BFW-04',
        name: 'Solid Teak Heavy Main Entrance Door with Carved Frame (Chaukhat)',
        category: 'custom',
        categoryName: 'Custom & Doors',
        woodType: 'teak',
        woodName: 'Grade-A Sagwan Teak',
        price: 68000,
        originalPrice: 79000,
        rating: 5.0,
        reviewCount: 35,
        inStock: true,
        isBestseller: true,
        image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80'
        ],
        shortDesc: 'Heavy luxury main door with 5-inch thick carved solid teak architrave frame (Chaukhat), geometric panels, brass hardware provision, and weather-shield PU polish.',
        dimensions: 'Frame: 48" to 60"W x 84"H x 5"D | Door Shutter: 40mm Solid Wood',
        warranty: '25 Years Wood Warranty',
        customizable: 'Custom dimensions, smart lock provision, carved motifs, brass inlays',
        features: ['Heavy Weather-Resistant Exterior Polish', 'Heavy Solid Teak Frame Included', 'Anti-Warping Seasoned Core', 'Mortise Lock Fitting Ready']
    },
    // ----------------- DINING ROOM -----------------
    {
        id: 'BFW-05',
        name: 'Bajarang 6-Seater Solid Sheesham / Teak Dining Table Set',
        category: 'dining',
        categoryName: 'Dining Room',
        woodType: 'sheesham',
        woodName: 'Seasoned Sheesham Wood',
        price: 46500,
        originalPrice: 54000,
        rating: 4.9,
        reviewCount: 52,
        inStock: true,
        isBestseller: true,
        image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1000&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1000&q=80'
        ],
        shortDesc: 'Heavy solid wood dining table with 6 ergonomically designed comfortable wooden chairs. Finished with water & heat-resistant 5-coat Italian PU polish.',
        dimensions: 'Table: 66"L x 36"W x 30"H | Chairs: 18"W x 19"D x 40"H',
        warranty: '15 Years Wood Warranty',
        customizable: '4, 6, or 8-seater setups; bench option available; Teak or Sheesham',
        features: ['5-Coat Heat & Water Resistant Polish', 'Heavy Solid Timber Base', 'Ergonomic Curved Back Support', 'Anti-Scratch Base Floor Protectors']
    },
    // ----------------- WARDROBE & STORAGE -----------------
    {
        id: 'BFW-06',
        name: 'Grand 4-Door Solid Wood Wardrobe with Internal Locker',
        category: 'bedroom',
        categoryName: 'Bedroom',
        woodType: 'sheesham',
        woodName: 'Sheesham & Teak Wood Frame',
        price: 82000,
        originalPrice: 96000,
        rating: 4.8,
        reviewCount: 29,
        inStock: true,
        isBestseller: false,
        image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80'
        ],
        shortDesc: 'Full-height wooden wardrobe with internal velvet-lined drawers, full-length dressing mirror, heavy solid hanging rods, and secure concealed lock box.',
        dimensions: '84"W x 24"D x 84"H (Loft height optional up to 108")',
        warranty: '15 Years Wood Warranty',
        customizable: 'Internal shelf design, locker placement, sliding or hinged doors',
        features: ['Soft-Close Full Extension Drawer Channels', 'Brass Handles & Concealed Lockers', 'Dovetail Joint Construction', 'Moisture Proof Back Paneling']
    },
    // ----------------- LIVING ROOM / COFFEE TABLE -----------------
    {
        id: 'BFW-07',
        name: 'Artisan Live Edge Center Coffee Table',
        category: 'living',
        categoryName: 'Living Room',
        woodType: 'walnut',
        woodName: 'Natural Walnut Slab',
        price: 21500,
        originalPrice: 26000,
        rating: 5.0,
        reviewCount: 28,
        inStock: true,
        isBestseller: true,
        image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1000&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1000&q=80'
        ],
        shortDesc: 'Single-slab natural tree live-edge coffee table featuring butterfly key inlays, solid timber hairpin legs, and natural beeswax finish.',
        dimensions: '48"L x 24"W x 18"H (3-inch Solid Slab Thickness)',
        warranty: '10 Years Warranty',
        customizable: 'Slab length, epoxy resin river colors, leg styles (wooden or metal)',
        features: ['Organic Live Tree Edge', 'Butterfly Joinery Stabilizers', 'Matte Bio-Wax Seal', 'Unique One-of-a-Kind Wood Grain']
    },
    // ----------------- BALCONY SWING -----------------
    {
        id: 'BFW-08',
        name: 'Bajarang Handcrafted Wooden Swing (Jhula) with Brass Chains',
        category: 'custom',
        categoryName: 'Custom & Traditional',
        woodType: 'teak',
        woodName: 'Burma Teak',
        price: 45000,
        originalPrice: 52000,
        rating: 4.9,
        reviewCount: 34,
        inStock: true,
        isBestseller: false,
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80',
        gallery: [
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80'
        ],
        shortDesc: 'Traditional indoor/porch wooden swing with solid teak plank seat, carved armrests, and 7ft heavy solid antique brass peacock links.',
        dimensions: 'Plank: 60"L x 24"D x 18"H (Includes 7ft Brass Chain Set)',
        warranty: '15 Years Wood Warranty',
        customizable: 'Ceiling mount or free-standing carved wooden A-frame stand',
        features: ['High-Tensile Brass Peacock Links (Supports 350kg+)', 'Water-Resistant PU Polish', 'Ergonomic Carved Armrests', 'Heavy-Duty Ceiling Hooks Included']
    }
];

const DEFAULT_REVIEWS = [
    {
        name: 'Rameshwar Ji Sharma',
        role: 'Homeowner, Civil Lines',
        rating: 5,
        review: 'Bajarang Furniture Works built our complete 4BHK wooden furniture, including solid Sagwan Teak beds, a 6-seater dining set, and a 6ft Pooja Mandir. 100% solid timber without an inch of fake MDF. Master quality work by Anandilal Ji and Rajendra Ji!',
        verified: true,
        date: '18 August 2026',
        product: 'Sagwan Teak Bed & Mandir'
    },
    {
        name: 'Sunita & Mahendra Choudhary',
        role: 'Villa Owner, Vaishali Nagar',
        rating: 5,
        review: 'The live-edge dining table and teak sofa set delivered by Bajarang Furniture Works are stunning. Factory direct price and heavy solid wood that will last for generations. Exceptional carpentry craftsmanship.',
        verified: true,
        date: '04 August 2026',
        product: 'Heritage Sofa & Dining Set'
    },
    {
        name: 'Vikas Agarwal',
        role: 'Interior Architect',
        rating: 5,
        review: 'I frequently order custom main doors and wardrobes from Bajarang Furniture Works for my architectural projects. Their mortise-tenon joinery and seasoning quality is top notch. Delivery is always right on time.',
        verified: true,
        date: '15 July 2026',
        product: 'Teak Main Entrance Door'
    }
];