/**
 * Free Image Library - Curated Unsplash/Pexels URLs
 * No API keys required - these are stable CDN URLs
 */

export type ImageCategory =
    | "ux-design"
    | "dashboard"
    | "mobile-app"
    | "team"
    | "abstract-gradient"
    | "abstract-dark"
    | "workspace"
    | "saas"
    | "portfolio"
    | "technology"
    | "restaurant-interior"
    | "food-plating"
    | "chef-cooking"
    | "restaurant-exterior"
    | "cocktails-drinks"
    | "clinic-medical"
    | "ecommerce-product"
    | "real-estate";

interface ImageLibrary {
    [key: string]: string[];
}

export const freeImageLibrary: ImageLibrary = {
    "ux-design": [
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80", // UI design workspace
        "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=80", // Design mockups
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80", // Wireframes
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80", // Design tools
        "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&q=80", // Color palettes
        "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=800&q=80", // Design studio
        "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=800&q=80", // UI components
        "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80", // Design process
    ],

    "dashboard": [
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", // Analytics dashboard
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80", // Data visualization
        "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80", // Charts and graphs
        "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=800&q=80", // Business analytics
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", // Dashboard UI
        "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=800&q=80", // Metrics display
        "https://images.unsplash.com/photo-1590650153855-d9e808231d41?w=800&q=80", // Data analysis
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", // Performance metrics
    ],

    "mobile-app": [
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80", // iPhone mockup
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80", // App interface
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80", // Mobile UI
        "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&q=80", // App design
        "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?w=800&q=80", // Mobile screens
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80", // App mockup
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80", // Phone UI
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80", // Mobile design
    ],

    "team": [
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80", // Team collaboration
        "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80", // Office teamwork
        "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80", // Remote team
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80", // Team meeting
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80", // Collaboration
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80", // Team discussion
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80", // Diverse team
        "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&q=80", // Professional team
    ],

    "abstract-gradient": [
        "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=800&q=80", // Purple gradient
        "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&q=80", // Blue gradient
        "https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=800&q=80", // Colorful gradient
        "https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?w=800&q=80", // Vibrant gradient
        "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&q=80", // Smooth gradient
        "https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=800&q=80", // Abstract colors
        "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=800&q=80", // Gradient flow
        "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&q=80", // Color blend
    ],

    "abstract-dark": [
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80", // Dark abstract
        "https://images.unsplash.com/photo-1557682260-96773eb01377?w=800&q=80", // Black texture
        "https://images.unsplash.com/photo-1557682268-e3955ed5d83f?w=800&q=80", // Dark pattern
        "https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?w=800&q=80", // Dark gradient
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80", // Minimal dark
        "https://images.unsplash.com/photo-1557682260-96773eb01377?w=800&q=80", // Dark waves
        "https://images.unsplash.com/photo-1557682268-e3955ed5d83f?w=800&q=80", // Dark abstract
        "https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?w=800&q=80", // Dark flow
    ],

    "workspace": [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80", // Modern office
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80", // Workspace desk
        "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80", // Office space
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80", // Work environment
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80", // Clean workspace
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80", // Desk setup
        "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80", // Office interior
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80", // Professional space
    ],

    "saas": [
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80", // SaaS dashboard
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", // Analytics
        "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80", // Software interface
        "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80", // Data platform
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80", // Cloud software
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", // Platform UI
        "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80", // SaaS product
        "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80", // Web app
    ],

    "portfolio": [
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80", // Creative work
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80", // Design project
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80", // Portfolio piece
        "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=80", // Case study
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80", // Project showcase
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80", // Work sample
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80", // Design work
        "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=80", // Creative project
    ],

    "technology": [
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80", // Tech abstract
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80", // Digital tech
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80", // Circuit board
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80", // Tech background
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80", // Technology
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80", // Digital
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80", // Tech pattern
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80", // Tech visual
    ],

    "restaurant-interior": [
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80", // Restaurant interior
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80", // Fine dining room
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80", // Modern restaurant
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80", // Restaurant ambiance
        "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80", // Dining area
        "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=800&q=80", // Restaurant seating
        "https://images.unsplash.com/photo-1592861956120-e524fc739696?w=800&q=80", // Elegant dining
        "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80", // Restaurant atmosphere
        "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=800&q=80", // Cozy restaurant
        "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&q=80", // Bar area
    ],

    "food-plating": [
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80", // Gourmet dish
        "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80", // Food plating
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80", // Pizza
        "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80", // Pancakes
        "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80", // Burger
        "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&q=80", // Sushi
        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80", // Steak
        "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80", // Pasta
        "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80", // Salad
        "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80", // Dessert
        "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=800&q=80", // Fine dining plate
        "https://images.unsplash.com/photo-1559847844-5315695dadae?w=800&q=80", // Seafood
        "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80", // Breakfast
        "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80", // Appetizer
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80", // Italian food
    ],

    "chef-cooking": [
        "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80", // Chef cooking
        "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80", // Chef in kitchen
        "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=800&q=80", // Professional chef
        "https://images.unsplash.com/photo-1571805529673-0f56b922b359?w=800&q=80", // Chef preparing
        "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800&q=80", // Kitchen action
        "https://images.unsplash.com/photo-1559847844-5315695dadae?w=800&q=80", // Cooking process
        "https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=800&q=80", // Chef portrait
        "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80", // Cooking flames
    ],

    "restaurant-exterior": [
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80", // Restaurant exterior
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80", // Restaurant front
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80", // Outdoor seating
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80", // Restaurant patio
        "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80", // Restaurant entrance
        "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=800&q=80", // Night exterior
    ],

    "cocktails-drinks": [
        "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80", // Cocktail
        "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80", // Drinks
        "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80", // Bar drinks
        "https://images.unsplash.com/photo-1560512823-829485b8bf24?w=800&q=80", // Cocktail glass
        "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80", // Wine
        "https://images.unsplash.com/photo-1509669803555-fd5d83d6d7f8?w=800&q=80", // Coffee
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80", // Espresso
        "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&q=80", // Latte art
    ],

    "clinic-medical": [
        "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80", // Medical professional
        "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80", // Clinic interior
        "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=800&q=80", // Doctor consultation
        "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80", // Medical equipment
        "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800&q=80", // Healthcare team
        "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=800&q=80", // Modern clinic
        "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&q=80", // Patient care
        "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&q=80", // Medical office
    ],

    "ecommerce-product": [
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80", // Product photography
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80", // Headphones
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80", // Sunglasses
        "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&q=80", // Watch
        "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80", // Sneakers
        "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800&q=80", // Perfume
        "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80", // Camera
        "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80", // Clothing
    ],

    "real-estate": [
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80", // Modern house
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", // House exterior
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80", // Living room
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80", // Kitchen interior
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80", // Bedroom
        "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80", // Property
        "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800&q=80", // Apartment
        "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80", // Home interior
    ],
};

/**
 * Resolve an image query to a curated URL
 */
export function resolveImageQuery(query: string, index: number = 0): string {
    const lowerQuery = query.toLowerCase();

    // Match query to category
    let category: ImageCategory = "abstract-gradient"; // default

    // Restaurant keywords
    if (lowerQuery.includes("restaurant interior") || lowerQuery.includes("dining room") || lowerQuery.includes("restaurant ambiance")) {
        category = "restaurant-interior";
    } else if (lowerQuery.includes("food") || lowerQuery.includes("plating") || lowerQuery.includes("dish") || lowerQuery.includes("gourmet") ||
        lowerQuery.includes("cuisine") || lowerQuery.includes("meal") || lowerQuery.includes("pizza") || lowerQuery.includes("burger") ||
        lowerQuery.includes("sushi") || lowerQuery.includes("steak") || lowerQuery.includes("pasta") || lowerQuery.includes("salad")) {
        category = "food-plating";
    } else if (lowerQuery.includes("chef") || lowerQuery.includes("cooking") || lowerQuery.includes("kitchen")) {
        category = "chef-cooking";
    } else if (lowerQuery.includes("restaurant exterior") || lowerQuery.includes("restaurant front") || lowerQuery.includes("outdoor seating")) {
        category = "restaurant-exterior";
    } else if (lowerQuery.includes("cocktail") || lowerQuery.includes("drink") || lowerQuery.includes("bar") || lowerQuery.includes("wine") || lowerQuery.includes("coffee")) {
        category = "cocktails-drinks";
    }
    // Medical keywords
    else if (lowerQuery.includes("clinic") || lowerQuery.includes("medical") || lowerQuery.includes("doctor") || lowerQuery.includes("healthcare") || lowerQuery.includes("hospital")) {
        category = "clinic-medical";
    }
    // E-commerce keywords
    else if (lowerQuery.includes("product") || lowerQuery.includes("ecommerce") || lowerQuery.includes("shopping") || lowerQuery.includes("retail")) {
        category = "ecommerce-product";
    }
    // Real estate keywords
    else if (lowerQuery.includes("house") || lowerQuery.includes("home") || lowerQuery.includes("property") || lowerQuery.includes("real estate") || lowerQuery.includes("apartment")) {
        category = "real-estate";
    }
    // Tech keywords
    else if (lowerQuery.includes("dashboard") || lowerQuery.includes("analytics")) {
        category = "dashboard";
    } else if (lowerQuery.includes("mobile") || lowerQuery.includes("app") || lowerQuery.includes("phone")) {
        category = "mobile-app";
    } else if (lowerQuery.includes("team") || lowerQuery.includes("people") || lowerQuery.includes("collaboration")) {
        category = "team";
    } else if (lowerQuery.includes("ux") || lowerQuery.includes("design") || lowerQuery.includes("ui")) {
        category = "ux-design";
    } else if (lowerQuery.includes("workspace") || lowerQuery.includes("office") || lowerQuery.includes("desk")) {
        category = "workspace";
    } else if (lowerQuery.includes("saas") || lowerQuery.includes("software") || lowerQuery.includes("platform")) {
        category = "saas";
    } else if (lowerQuery.includes("portfolio") || lowerQuery.includes("project") || lowerQuery.includes("case study")) {
        category = "portfolio";
    } else if (lowerQuery.includes("tech") || lowerQuery.includes("digital") || lowerQuery.includes("circuit")) {
        category = "technology";
    } else if (lowerQuery.includes("dark") || lowerQuery.includes("minimal") || lowerQuery.includes("black")) {
        category = "abstract-dark";
    } else if (lowerQuery.includes("gradient") || lowerQuery.includes("abstract") || lowerQuery.includes("color")) {
        category = "abstract-gradient";
    }

    const images = freeImageLibrary[category];
    return images[index % images.length];
}

/**
 * Get a random image from a category
 */
export function getRandomImage(category: ImageCategory): string {
    const images = freeImageLibrary[category];
    const randomIndex = Math.floor(Math.random() * images.length);
    return images[randomIndex];
}
