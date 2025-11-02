export interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    originalPrice?: number;
    rating: number;
    image: string;
    images?: string[];
    description: string;
    sku: string;
    tags: string[];
    inStock: boolean;
}

export const categories = [
    { name: 'Accessories', count: 1456 },
    { name: 'Body Kit', count: 1354 },
    { name: 'Interior', count: 1245 },
    { name: 'Exterior', count: 1354 },
    { name: 'Sound', count: 2457 },
    { name: 'Fuel Systems', count: 2457 },
    { name: 'Wheels', count: 5788 },
];

export const products: Product[] = [
    {
        id: 1,
        name: 'Performance Brake Pads Set',
        category: 'Accessories',
        price: 299,
        originalPrice: 499,
        rating: 5,
        image: 'https://fdracing.co.uk/cdn/shop/files/f1c87164cea6c620406bf14ce2879105_13682519-c302-4314-88cb-109d664b8e94.jpg?v=1747748026',
        images: [
            'https://images.pexels.com/photos/3806249/pexels-photo-3806249.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=800',
        ],
        description: 'High-performance ceramic brake pads designed for superior stopping power. Features low dust formula, reduced noise, and extended pad life. Perfect for daily driving and spirited performance.',
        sku: 'BRK-0001',
        tags: ['brakes', 'performance', 'safety'],
        inStock: true,
    },
    {
        id: 2,
        name: 'Engine Oil Filter Kit',
        category: 'Fuel Systems',
        price: 89,
        originalPrice: 149,
        rating: 5,
        image: 'https://insanediesel.com/cdn/shop/products/ecodiesel-blue-bypass-oil-filter.jpg?v=1744151835&width=1080',
        images: [
            'https://images.pexels.com/photos/4489743/pexels-photo-4489743.jpeg?auto=compress&cs=tinysrgb&w=800',
        ],
        description: 'Premium oil filter kit with high-efficiency filtration media. Removes contaminants and protects your engine from wear. Compatible with most vehicle models.',
        sku: 'OIL-0002',
        tags: ['filter', 'maintenance', 'engine'],
        inStock: true,
    },
    {
        id: 3,
        name: 'Sport Alloy Wheels 18"',
        category: 'Wheels',
        price: 899,
        originalPrice: 1299,
        rating: 5,
        image: 'https://www.vanwheels.co.uk/user/products/large/18-calibre-t-sport-gloss-black-5x108-alloy-wheels-390-p.png',
        images: [
            'https://www.vanwheels.co.uk/user/products/large/18-calibre-t-sport-gloss-black-5x108-alloy-wheels-390-p.png',
            'https://www.vanwheels.co.uk/user/products/large/18-calibre-t-sport-gloss-black-5x108-alloy-wheels-390-p.png',
        ],
        description: 'Lightweight 18-inch sport alloy wheels with multi-spoke design. Enhances vehicle appearance and performance with reduced unsprung weight. Includes center caps and lug nuts.',
        sku: 'WHL-0058',
        tags: ['wheels', 'alloy', 'sport'],
        inStock: true,
    },
    {
        id: 4,
        name: 'Car Battery 12V 70Ah',
        category: 'Accessories',
        price: 199,
        originalPrice: 299,
        rating: 4,
        image: 'https://images.tayna.com/prod-images/1200/Powerline/096agm-powerline-70-640.jpg',
        images: [
            'https://images.pexels.com/photos/13243375/pexels-photo-13243375.jpeg?auto=compress&cs=tinysrgb&w=800',
        ],
        description: 'Maintenance-free car battery with 70Ah capacity and 650 cold cranking amps. Reliable starting power in all weather conditions with 3-year warranty.',
        sku: 'BAT-0004',
        tags: ['battery', 'power', 'reliable'],
        inStock: true,
    },
    {
        id: 5,
        name: 'Chrome Alloy Wheel Set',
        category: 'Wheels',
        price: 799,
        originalPrice: 1199,
        rating: 5,
        image: 'https://i5.walmartimages.com/seo/18-Inch-Chrome-Rims-Set-of-4-for-2015-2024-Ford-Mustang-RTX-81092-FC_7bd2d2ea-f970-4222-98fc-a9207500e5fe.2fdbd14badcd6eb8f172339676807e4c.jpeg',
        images: [
            'https://images.pexels.com/photos/3874337/pexels-photo-3874337.jpeg?auto=compress&cs=tinysrgb&w=800',
        ],
        description: 'Premium chrome-finished alloy wheels that add luxury styling to any vehicle. Corrosion-resistant coating ensures long-lasting shine and durability.',
        sku: 'WHL-0005',
        tags: ['chrome', 'luxury', 'wheels'],
        inStock: true,
    },
    {
        id: 6,
        name: 'Leather Steering Wheel Cover',
        category: 'Interior',
        price: 49,
        originalPrice: 89,
        rating: 4,
        image: 'https://www.fhgroupauto.com/cdn/shop/products/88-FH2001_brown-01.jpg?v=1691513721',
        images: [
            'https://images.pexels.com/photos/3802536/pexels-photo-3802536.jpeg?auto=compress&cs=tinysrgb&w=800',
        ],
        description: 'Genuine leather steering wheel cover with ergonomic grip. Provides comfort and style while protecting your steering wheel from wear. Universal fit for most vehicles.',
        sku: 'INT-0006',
        tags: ['leather', 'interior', 'comfort'],
        inStock: true,
    },
    {
        id: 7,
        name: 'Carbon Fiber Hood',
        category: 'Exterior',
        price: 1299,
        originalPrice: 1899,
        rating: 5,
        image: 'https://www.mgdynamic.com/cdn/shop/products/cmst-audi-rs3-s3-a3-8y-carbon-fibre-transparent-hood-bonnet-501006.jpg?v=1703102522&width=1445',
        images: [
            'https://images.pexels.com/photos/3802508/pexels-photo-3802508.jpeg?auto=compress&cs=tinysrgb&w=800',
        ],
        description: 'Lightweight carbon fiber hood reduces front-end weight for improved handling. Features heat-resistant clear coat and OEM fitment for easy installation.',
        sku: 'EXT-0007',
        tags: ['carbon', 'lightweight', 'hood'],
        inStock: true,
    },
    {
        id: 8,
        name: 'LED Headlight Assembly',
        category: 'Exterior',
        price: 599,
        originalPrice: 899,
        rating: 5,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXtZKnTz8i8bI_tsphUhP9dUidxWuUDmGcnQ&s',
        images: [
            'https://images.pexels.com/photos/3807386/pexels-photo-3807386.jpeg?auto=compress&cs=tinysrgb&w=800',
        ],
        description: 'Complete LED headlight assembly with DRL and sequential turn signals. Plug-and-play installation with improved visibility and modern styling.',
        sku: 'EXT-0008',
        tags: ['LED', 'headlights', 'lighting'],
        inStock: true,
    },
    {
        id: 9,
        name: 'Cold Air Intake System',
        category: 'Fuel Systems',
        price: 349,
        originalPrice: 549,
        rating: 5,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzefnhQLwDu6I_DWo2chvSHCDuIjc75mtbPA&s',
        images: [
            'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=800',
        ],
        description: 'Performance cold air intake increases horsepower and torque. Features heat shield and high-flow filter for maximum air flow and engine sound.',
        sku: 'INT-0009',
        tags: ['intake', 'performance', 'horsepower'],
        inStock: true,
    },
    {
        id: 10,
        name: 'Car Subwoofer System',
        category: 'Sound',
        price: 499,
        originalPrice: 799,
        rating: 5,
        image: 'https://content.instructables.com/FFA/92R7/FW5H3H8N/FFA92R7FW5H3H8N.jpg?auto=webp',
        images: [
            'https://images.pexels.com/photos/3806249/pexels-photo-3806249.jpeg?auto=compress&cs=tinysrgb&w=800',
        ],
        description: '12-inch powered subwoofer with built-in amplifier. Delivers deep bass and enhanced audio experience. Compact design fits under most seats.',
        sku: 'SND-0010',
        tags: ['audio', 'subwoofer', 'bass'],
        inStock: true,
    },
    {
        id: 11,
        name: 'Sport Bucket Seats Pair',
        category: 'Interior',
        price: 1499,
        originalPrice: 2299,
        rating: 5,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFSNlI9nUtjhqOf9O8F1Z4xiZiDUZJR98fpA&s',
        images: [
            'https://images.pexels.com/photos/3802536/pexels-photo-3802536.jpeg?auto=compress&cs=tinysrgb&w=800',
        ],
        description: 'Racing-style bucket seats with aggressive bolstering and premium materials. Provides excellent support during spirited driving with universal mounting brackets.',
        sku: 'INT-0011',
        tags: ['seats', 'racing', 'sport'],
        inStock: true,
    },
    {
        id: 12,
        name: 'Front Bumper Lip Spoiler',
        category: 'Body Kit',
        price: 299,
        originalPrice: 499,
        rating: 4,
        image: 'https://i5.walmartimages.com/asr/8e0454bc-bd49-4955-8ccf-e577eacfb21d.ea530e18eda68cf8a9bd93fec49b4112.jpeg',
        images: [
            'https://images.pexels.com/photos/3802508/pexels-photo-3802508.jpeg?auto=compress&cs=tinysrgb&w=800',
        ],
        description: 'Universal front bumper lip spoiler adds aggressive styling. Made from flexible polyurethane for durability. Easy installation with 3M tape included.',
        sku: 'BDY-0012',
        tags: ['spoiler', 'aerodynamic', 'styling'],
        inStock: true,
    },
];
