/* ============================================================
   Siya Clothing — Product Data Catalog
   ============================================================
   All product information in one place.
   Used by products.html, index.html, and product-detail.html.
   ============================================================ */

const PRODUCTS = [
    {
        id: 1,
        name: 'Noir Oversized Hoodie',
        category: 'Outerwear',
        price: 1799,
        oldPrice: null,
        badge: 'New',
        color: 'black',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [
            { name: 'Black', hex: '#1a1a1a' },
            { name: 'White', hex: '#f5f5f5' },
            { name: 'Charcoal', hex: '#808080' }
        ],
        images: [
            'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1578681994506-b8f463449011?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1542327897-d73f4005b533?w=800&q=80&fit=crop'
        ],
        description: 'Elevate your everyday wardrobe with our signature Noir Oversized Hoodie. Crafted from premium 400GSM French terry cotton, this hoodie features a relaxed, oversized silhouette with dropped shoulders and a kangaroo pocket. The minimal design lets the quality speak for itself.',
        details: [
            '100% organic cotton, 400GSM French terry',
            'Relaxed oversized fit with dropped shoulders',
            'Kangaroo pocket with hidden zip compartment',
            'Ribbed cuffs and hem for a clean finish',
            'Tonal embroidered Siya Clothing logo on chest'
        ],
        fit: 'Oversized fit — we recommend choosing your regular size for the intended relaxed look, or sizing down for a more standard fit. Model is 6\'1" / 185cm wearing size L.'
    },
    {
        id: 2,
        name: 'Essential White Tee',
        category: 'T-Shirts',
        price: 699,
        oldPrice: null,
        badge: null,
        color: 'white',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: [
            { name: 'White', hex: '#f5f5f5' },
            { name: 'Black', hex: '#1a1a1a' },
            { name: 'Sand', hex: '#c2b280' }
        ],
        images: [
            'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80&fit=crop'
        ],
        description: 'The foundation of every great outfit. Our Essential White Tee is made from premium Supima cotton with a perfect weight that drapes beautifully. Pre-shrunk and garment-dyed for a lived-in softness from day one.',
        details: [
            '100% Supima cotton, 180GSM',
            'Relaxed fit with slightly dropped shoulders',
            'Reinforced collar — no stretching or sagging',
            'Pre-shrunk and garment-dyed',
            'Subtle Siya Clothing woven label at hem'
        ],
        fit: 'Regular to relaxed fit. True to size. Model is 6\'0" / 183cm wearing size M.'
    },
    {
        id: 3,
        name: 'Urban Cargo Pants',
        category: 'Bottoms',
        price: 1499,
        oldPrice: null,
        badge: 'Best Seller',
        color: 'gray',
        sizes: ['S', 'M', 'L'],
        colors: [
            { name: 'Gray', hex: '#808080' },
            { name: 'Black', hex: '#1a1a1a' },
            { name: 'Olive', hex: '#556B2F' }
        ],
        images: [
            'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80&fit=crop'
        ],
        description: 'Our best-selling Urban Cargo Pants blend military-inspired utility with modern streetwear aesthetics. Featuring six functional pockets, adjustable ankle cuffs, and a mid-rise tapered fit that works from day to night.',
        details: [
            '98% cotton, 2% elastane ripstop fabric',
            'Six functional pockets including hidden zip',
            'Adjustable drawstring ankle cuffs',
            'YKK hardware throughout',
            'Mid-rise with tapered leg'
        ],
        fit: 'Tapered fit — slightly relaxed through the thigh, tapering at the ankle. Model is 6\'1" / 185cm wearing size L.'
    },
    {
        id: 4,
        name: 'Heritage Leather Jacket',
        category: 'Outerwear',
        price: 1899,
        oldPrice: 2499,
        badge: null,
        color: 'brown',
        sizes: ['M', 'L', 'XL'],
        colors: [
            { name: 'Brown', hex: '#8B6914' },
            { name: 'Black', hex: '#1a1a1a' }
        ],
        images: [
            'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1521223890158-f9f7c3d5ded1?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80&fit=crop'
        ],
        description: 'A timeless investment piece. The Heritage Leather Jacket is crafted from full-grain lambskin leather that develops a rich patina over time. Fully lined with a classic moto silhouette that transcends trends.',
        details: [
            'Full-grain lambskin leather',
            'Satin-lined interior with inside pocket',
            'Antique brass YKK zippers',
            'Classic moto collar with snap closure',
            'Hand-finished edges for artisan quality'
        ],
        fit: 'Slim fit — designed to layer over a tee or light sweater, not heavy knitwear. Model is 6\'1" / 185cm wearing size L.'
    },
    {
        id: 5,
        name: 'Graphic Print Tee',
        category: 'T-Shirts',
        price: 799,
        oldPrice: null,
        badge: null,
        color: 'black',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [
            { name: 'Black', hex: '#1a1a1a' },
            { name: 'White', hex: '#f5f5f5' }
        ],
        images: [
            'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1503341504253-dff4f94032fc?w=800&q=80&fit=crop'
        ],
        description: 'Wearable art meets streetwear. Our Graphic Print Tee features an exclusive artwork collaboration, screen-printed by hand using eco-friendly water-based inks on heavyweight cotton.',
        details: [
            '100% organic cotton, 220GSM heavyweight',
            'Hand screen-printed graphic',
            'Water-based eco-friendly inks',
            'Boxy fit with ribbed crew neck',
            'Limited edition — numbered run'
        ],
        fit: 'Boxy fit — slightly wider and shorter than our Essential Tee. True to size. Model is 5\'11" / 180cm wearing size M.'
    },
    {
        id: 6,
        name: 'Navy Bomber Jacket',
        category: 'Outerwear',
        price: 1599,
        oldPrice: 1999,
        badge: 'Sale',
        color: 'navy',
        sizes: ['S', 'M', 'L'],
        colors: [
            { name: 'Navy', hex: '#1a2744' },
            { name: 'Black', hex: '#1a1a1a' },
            { name: 'Olive', hex: '#556B2F' }
        ],
        images: [
            'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=800&q=80&fit=crop'
        ],
        description: 'The perfect transitional piece. Our Navy Bomber Jacket features a water-resistant nylon shell, quilted satin lining, and ribbed trims. Clean lines and a versatile navy colorway make it a wardrobe staple.',
        details: [
            'Water-resistant nylon shell',
            'Quilted satin lining for warmth',
            'Ribbed collar, cuffs, and hem',
            'Two exterior slash pockets + interior pocket',
            'Matte black YKK zip closure'
        ],
        fit: 'Regular fit — true to size for a classic bomber silhouette. Model is 6\'0" / 183cm wearing size M.'
    },
    {
        id: 7,
        name: 'Slim Fit Denim',
        category: 'Bottoms',
        price: 999,
        oldPrice: null,
        badge: null,
        color: 'black',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [
            { name: 'Black', hex: '#1a1a1a' },
            { name: 'Indigo', hex: '#2E2B5F' },
            { name: 'Gray', hex: '#808080' }
        ],
        images: [
            'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=800&q=80&fit=crop'
        ],
        description: 'Engineered for the perfect silhouette. Our Slim Fit Denim is crafted from Japanese selvedge denim with 2% stretch for comfort without compromising the clean, slim profile.',
        details: [
            '98% Japanese selvedge cotton, 2% elastane',
            '13oz raw denim — develops unique fades',
            'Slim fit through thigh and leg',
            'Classic five-pocket construction',
            'Chain-stitched hem — heritage finish'
        ],
        fit: 'Slim fit — fitted through the thigh with a narrow leg. Size up one if between sizes. Model is 6\'1" / 185cm wearing size 32.'
    },
    {
        id: 8,
        name: 'Signature Leather Bag',
        category: 'Accessories',
        price: 499,
        oldPrice: null,
        badge: null,
        color: 'black',
        sizes: ['M'],
        colors: [
            { name: 'Black', hex: '#1a1a1a' },
            { name: 'Brown', hex: '#8B6914' }
        ],
        images: [
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1585856331426-d7b3f9fc5c16?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=800&q=80&fit=crop'
        ],
        description: 'The finishing touch. Our Signature Leather Bag is hand-crafted from full-grain Italian leather with a brushed nickel buckle. Designed to develop character over years of wear.',
        details: [
            'Full-grain Italian leather, 3.5cm width',
            'Brushed nickel buckle with Siya Clothing monogram',
            'Five-hole adjustment, fits waist 28-38"',
            'Hand-painted and burnished edges',
            'Comes in Siya Clothing dust bag'
        ],
        fit: 'One size — adjustable from 28" to 38" waist. Measure your waist at the point where you normally wear your belt.'
    },
    {
        id: 9,
        name: 'Washed Crew Neck',
        category: 'T-Shirts',
        price: 849,
        oldPrice: null,
        badge: null,
        color: 'gray',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: [
            { name: 'Gray', hex: '#808080' },
            { name: 'Washed Black', hex: '#333' },
            { name: 'Stone', hex: '#b8a99a' }
        ],
        images: [
            'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1564557287817-3785e38ec1f5?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1618354691438-25bc04584c23?w=800&q=80&fit=crop'
        ],
        description: 'Lived-in luxury from the first wear. The Washed Crew Neck is garment-dyed and enzyme-washed to achieve a perfectly broken-in feel. Heavyweight cotton ensures it holds its shape wash after wash.',
        details: [
            '100% combed cotton, 240GSM heavyweight',
            'Garment-dyed and enzyme-washed',
            'Relaxed fit with set-in sleeves',
            'Double-needle stitching throughout',
            'Tonal Siya Clothing embroidery on back neck'
        ],
        fit: 'Relaxed fit — slightly wider and longer. True to size for a relaxed look. Model is 5\'11" / 180cm wearing size M.'
    },
    {
        id: 10,
        name: 'Tailored Wool Overcoat',
        category: 'Outerwear',
        price: 1999,
        oldPrice: null,
        badge: null,
        color: 'black',
        sizes: ['M', 'L', 'XL'],
        colors: [
            { name: 'Black', hex: '#1a1a1a' },
            { name: 'Camel', hex: '#C19A6B' },
            { name: 'Charcoal', hex: '#444' }
        ],
        images: [
            'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1608063615781-e2ef8c73d114?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&q=80&fit=crop'
        ],
        description: 'Effortless sophistication. The Tailored Wool Overcoat is constructed from a premium Italian wool-cashmere blend, fully lined with a half-canvas construction for a natural drape that improves with wear.',
        details: [
            '80% Italian wool, 20% cashmere blend',
            'Half-canvas construction for natural drape',
            'Fully lined in cupro — smooth and breathable',
            'Notch lapel with functional buttonholes',
            'Two interior pockets, two exterior pockets'
        ],
        fit: 'Tailored fit — designed to layer over suits or knitwear. True to size. Model is 6\'1" / 185cm wearing size L.'
    },
    {
        id: 11,
        name: 'Classic Chino Trousers',
        category: 'Bottoms',
        price: 1199,
        oldPrice: null,
        badge: null,
        color: 'brown',
        sizes: ['S', 'M', 'L'],
        colors: [
            { name: 'Khaki', hex: '#8B6914' },
            { name: 'Navy', hex: '#1a2744' },
            { name: 'Black', hex: '#1a1a1a' }
        ],
        images: [
            'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1519722417352-7d6959729417?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80&fit=crop'
        ],
        description: 'The elevated essential. Our Classic Chino Trousers are crafted from Portuguese stretch twill with a garment wash for softness. A modern slim-straight silhouette bridges smart-casual and weekend wear.',
        details: [
            '97% cotton, 3% elastane Portuguese twill',
            'Garment-washed for softness and color depth',
            'Slim-straight fit with medium rise',
            'Clean front — no pleats',
            'Bar-tacked stress points for durability'
        ],
        fit: 'Slim-straight fit — comfortable through the thigh with a straight leg. True to size. Model is 6\'0" / 183cm wearing size 32.'
    },
    {
        id: 12,
        name: 'Leather Weekender Bag',
        category: 'Accessories',
        price: 1099,
        oldPrice: null,
        badge: 'New',
        color: 'brown',
        sizes: ['M'],
        colors: [
            { name: 'Brown', hex: '#8B6914' },
            { name: 'Black', hex: '#1a1a1a' }
        ],
        images: [
            'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80&fit=crop',
            'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=800&q=80&fit=crop'
        ],
        description: 'Travel in style. The Leather Weekender Bag is crafted from vegetable-tanned leather with a spacious canvas-lined interior. Features a padded laptop sleeve, shoe compartment, and detachable shoulder strap.',
        details: [
            'Vegetable-tanned full-grain leather',
            'Canvas-lined interior with zip pocket',
            'Padded 15" laptop sleeve',
            'Separate shoe compartment',
            'Detachable, adjustable shoulder strap'
        ],
        fit: 'Dimensions: 52cm × 28cm × 24cm. Carry-on compliant for most airlines.'
    }
];

const PRODUCT_REVIEWS = {
    1: [
        {
            rating: 5,
            author: 'Aanya K.',
            date: 'Jan 15, 2026',
            title: 'Perfect everyday hoodie',
            text: 'Soft, thick, and the oversized fit is exactly what I wanted. The quality feels premium and it washed well.'
        },
        {
            rating: 4,
            author: 'Rohan S.',
            date: 'Feb 02, 2026',
            title: 'Great feel and fit',
            text: 'The hoodie is comfortable and the black color is rich. I wish the sleeves were slightly longer, but overall very good.'
        }
    ],
    2: [
        {
            rating: 5,
            author: 'Mira P.',
            date: 'Mar 10, 2026',
            title: 'Essential staple',
            text: 'This tee is exactly what it says — essential. Great fabric weight and no shrinkage after the first wash.'
        },
        {
            rating: 5,
            author: 'Akash R.',
            date: 'Mar 22, 2026',
            title: 'Fits perfectly',
            text: 'True to size and the cotton feels premium. I bought one in white and one in black.'
        }
    ],
    3: [
        {
            rating: 4,
            author: 'Sana V.',
            date: 'Apr 05, 2026',
            title: 'Nice cargo pants',
            text: 'Very practical pockets and the fit is modern. Fabric is sturdy, though I would have liked a bit more stretch.'
        },
        {
            rating: 4,
            author: 'Dinesh K.',
            date: 'Apr 19, 2026',
            title: 'Great utility style',
            text: 'The pants look sharp and hold their shape well. Ordered my regular size and they are comfortable.'
        }
    ],
    4: [
        {
            rating: 5,
            author: 'Neha M.',
            date: 'May 01, 2026',
            title: 'Beautiful leather jacket',
            text: 'Fantastic leather quality and the hardware is solid. It has become my favorite layering piece.'
        },
        {
            rating: 4,
            author: 'Vikram J.',
            date: 'May 13, 2026',
            title: 'Great style, premium feel',
            text: 'Fits well over tees and light sweaters. The price feels fair for the look and finish.'
        }
    ],
    5: [
        {
            rating: 4,
            author: 'Isha T.',
            date: 'May 18, 2026',
            title: 'Cool graphic tee',
            text: 'The print is bold and the cotton is soft. It feels slightly boxier than expected, but I like it.'
        },
        {
            rating: 5,
            author: 'Karan P.',
            date: 'May 25, 2026',
            title: 'Excellent quality',
            text: 'The graphic stayed vibrant after washing. Great for layering or wearing on its own.'
        }
    ],
    6: [
        {
            rating: 3,
            author: 'Priya D.',
            date: 'Jun 02, 2026',
            title: 'Nice jacket but a bit snug',
            text: 'The fabric is good and the color is rich, but I recommend sizing up if you want a relaxed fit.'
        },
        {
            rating: 4,
            author: 'Sameer L.',
            date: 'Jun 09, 2026',
            title: 'Solid bomber',
            text: 'Very clean finish and the zipper works smoothly. It is perfect for spring evenings.'
        }
    ],
    7: [
        {
            rating: 4,
            author: 'Tara S.',
            date: 'Jun 16, 2026',
            title: 'Great denim',
            text: 'Comfortable and modern. The fit is true to size and the finish looks premium.'
        },
        {
            rating: 4,
            author: 'Ritesh A.',
            date: 'Jun 21, 2026',
            title: 'Good value',
            text: 'The stretch is just right for everyday wear. I would buy again in another color.'
        }
    ],
    8: [
        {
            rating: 5,
            author: 'Meena S.',
            date: 'Jun 25, 2026',
            title: 'Beautiful leather bag',
            text: 'The leather feels luxurious and the hardware is sturdy. Perfect size for daily carry.'
        },
        {
            rating: 5,
            author: 'Pranav R.',
            date: 'Jun 29, 2026',
            title: 'Highly recommended',
            text: 'Excellent craftsmanship and the strap is very comfortable. A great accessory for work or travel.'
        }
    ],
    9: [
        {
            rating: 4,
            author: 'Ananya B.',
            date: 'Jul 03, 2026',
            title: 'Soft crew neck',
            text: 'Super soft and very comfortable. The washed look is exactly what I wanted.'
        },
        {
            rating: 4,
            author: 'Harish N.',
            date: 'Jul 09, 2026',
            title: 'Great everyday tee',
            text: 'Feels relaxed without being sloppy. The fabric quality is good for the price.'
        }
    ],
    10: [
        {
            rating: 5,
            author: 'Leena G.',
            date: 'Jul 15, 2026',
            title: 'Perfect overcoat',
            text: 'The wool is soft and the tailoring is sharp. It looks expensive and fits beautifully.'
        },
        {
            rating: 4,
            author: 'Arjun S.',
            date: 'Jul 22, 2026',
            title: 'Warm and elegant',
            text: 'Great quality and the shape is very flattering. I did need to size up slightly.'
        }
    ],
    11: [
        {
            rating: 4,
            author: 'Nikita R.',
            date: 'Jul 27, 2026',
            title: 'Smart trousers',
            text: 'The fit is modern and the fabric feels durable. Nice for both work and casual days.'
        },
        {
            rating: 3,
            author: 'Kunal V.',
            date: 'Aug 02, 2026',
            title: 'Good but not perfect',
            text: 'The trousers look great, but I wished the waist had one more size option for a better fit.'
        }
    ],
    12: [
        {
            rating: 5,
            author: 'Sohini M.',
            date: 'Aug 08, 2026',
            title: 'Fantastic travel bag',
            text: 'The leather is beautiful and the interior layout is very thoughtful. Perfect for weekend trips.'
        },
        {
            rating: 5,
            author: 'Dev P.',
            date: 'Aug 14, 2026',
            title: 'Excellent craftsmanship',
            text: 'Superb leather and strong stitching. I love the removable shoulder strap.'
        }
    ]
};

// Utility: find product by ID
function getProductById(id) {
    return PRODUCTS.find(p => p.id === parseInt(id)) || null;
}

// Utility: get image URL (returns as-is since URLs already include parameters)
function productImg(url, w = 800, q = 80) {
    if (url.includes('images.unsplash.com')) return url;
    return `${url}?w=${w}&q=${q}&fit=crop`;
}
