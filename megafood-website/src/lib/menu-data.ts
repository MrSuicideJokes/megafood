export type MenuCategory =
  | "burgers"
  | "plats"
  | "box"
  | "souffles"
  | "frites"
  | "salades"
  | "supplements";

export type MenuItem = {
  name: string;
  price: number; // DA
  description?: string;
  badge?: string;
  category: MenuCategory;
};

export const CATEGORIES: { id: MenuCategory; label: string; tagline: string }[] = [
  { id: "burgers", label: "Burgers", tagline: "Fresh & Homemade" },
  { id: "plats", label: "Plats", tagline: "Grillades & spécialités" },
  { id: "box", label: "Box & Snacks", tagline: "À partager ou solo" },
  { id: "souffles", label: "Soufflés", tagline: "Mega Pizza" },
  { id: "frites", label: "Frites", tagline: "Croustillantes" },
  { id: "salades", label: "Salades", tagline: "Fraîches" },
  { id: "supplements", label: "Suppléments", tagline: "Personnalisez" },
];

export const MENU: MenuItem[] = [
  // BURGERS — Pack
  { category: "burgers", name: "Classique Burger", price: 400, badge: "Pack + Frites", description: "80g viande hachée, laitue, tomate, sauce burger. Servi avec une barquette de frites." },
  // Classic
  { category: "burgers", name: "Basic Burger", price: 300, description: "60g viande hachée, laitue, tomate, mayonnaise, ketchup, fromage à tartiner." },
  { category: "burgers", name: "Chicken Burger", price: 300, description: "100g poulet haché, laitue, tomate, 1 slice, sauce moutarde." },
  { category: "burgers", name: "Cheese Burger", price: 350, description: "80g viande hachée, laitue, tomate, oignon caramélisé, 1 slice, mayonnaise." },
  { category: "burgers", name: "Double Cheese Burger", price: 450, description: "120g viande hachée, oignon cru, cornichon, 2 slices, sauce cheddar." },
  { category: "burgers", name: "Double Chicken Burger", price: 450, description: "200g poulet haché, oignon cru, sauce burger, fromage gouda." },
  { category: "burgers", name: "Eggy Burger", price: 450, description: "120g viande hachée, 2 slices, œuf, oignon caramélisé, fromage à tartiner, sauce burger." },
  { category: "burgers", name: "Big Cheese Burger", price: 450, description: "160g viande hachée, fromage gouda, oignon caramélisé, sauce burger." },
  // Premium
  { category: "burgers", name: "Algérien", price: 400, badge: "Premium", description: "80g viande hachée, frite-omelette, fromage à tartiner, mayonnaise, sauce chili." },
  { category: "burgers", name: "Mushroom Cheese", price: 500, badge: "Premium", description: "120g viande hachée, champignon, oignon caramélisé, sauce gruyère, 1 slice, sauce au poivre." },
  { category: "burgers", name: "Luxor", price: 550, badge: "Premium", description: "160g viande hachée, laitue, gouda, poulet fumé, sauce moutarde, oignon caramélisé." },
  { category: "burgers", name: "Biggy", price: 600, badge: "Premium", description: "240g viande hachée, œuf, 2 slices, oignon caramélisé, sauce burger." },
  // Prestige
  { category: "burgers", name: "Black Burger", price: 600, badge: "Prestige · Bun Noir", description: "160g viande hachée, laitue, poulet fumé, 2 slices, sauce fromagère, sauce moutarde, oignon caramélisé." },
  { category: "burgers", name: "Healthy Burger", price: 450, badge: "Prestige · Bun complet", description: "200g poulet haché, laitue, tomate, oignon cru, sauce green." },
  { category: "burgers", name: "Panaché Burger", price: 450, badge: "Prestige", description: "100g poulet haché, 80g viande hachée, laitue, tomate, fromage gouda, sauce burger." },
  { category: "burgers", name: "Panaché Maxi Burger", price: 550, badge: "Prestige", description: "100g poulet haché, 80g viande hachée, laitue, fromage gouda, fromage à tartiner, œuf, oignon caramélisé, sauce burger." },

  // PLATS
  { category: "plats", name: "Fried Chicken", price: 800, description: "Poulet frit croustillant, frites & garnitures." },
  { category: "plats", name: "Chicken Nuggets", price: 900, description: "Nuggets de poulet, frites & garnitures." },
  { category: "plats", name: "Tochka", price: 950, description: "Brochettes Tochka grillées, frites & garnitures." },
  { category: "plats", name: "Shish Kabeb", price: 1000, description: "Brochettes Shish Kabeb, frites & garnitures." },
  { category: "plats", name: "Cordon Bleu", price: 1000, description: "Escalope cordon bleu fondante, frites & garnitures." },
  { category: "plats", name: "Chicken Shop", price: 850, description: "Assortiment de poulet façon Chicken Shop, frites & garnitures." },
  { category: "plats", name: "Shish Taouk", price: 900, description: "Brochettes Shish Taouk marinées, frites & garnitures." },
  { category: "plats", name: "Havana", price: 1000, description: "Spécialité Havana, frites & garnitures." },
  { category: "plats", name: "Escalope Grillée", price: 800, description: "Escalope de poulet grillée, frites & garnitures." },
  { category: "plats", name: "Escalope à la Crème", price: 850, description: "Escalope nappée de sauce crème, frites & garnitures." },
  { category: "plats", name: "Machawi Mega", price: 1300, badge: "Mega Lunch", description: "Assortiment de grillades Mega, frites & garnitures." },
  { category: "plats", name: "Faux Filet", price: 1400, badge: "Premium", description: "Faux filet de bœuf grillé, frites & garnitures." },
  { category: "plats", name: "Plat pour 2 Personnes", price: 2000, badge: "À partager", description: "Assortiment généreux pour deux personnes." },
  { category: "plats", name: "Plat pour 4 Personnes", price: 3800, badge: "Familial", description: "Le grand plat familial, à partager à quatre." },

  // BOX & SNACKS
  { category: "box", name: "Beefy Fries", price: 450, description: "Frites garnies de viande et sauce fromagère." },
  { category: "box", name: "Chicken Fries", price: 390, description: "Frites garnies de poulet et sauce fromagère." },
  { category: "box", name: "Chicken Rice", price: 390, description: "Riz au poulet, sauce fromagère." },
  { category: "box", name: "Bâtons de Fromage", price: 450, description: "Bâtonnets de fromage panés, sauce." },
  { category: "box", name: "Box Wings", price: 850, description: "Ailes de poulet, frites & sauces." },
  { category: "box", name: "Box Nuggets", price: 900, description: "Nuggets, frites & sauces." },
  { category: "box", name: "Box Tenders", price: 900, description: "Tenders de poulet, frites & sauces." },
  { category: "box", name: "Box Pilons", price: 850, description: "Pilons de poulet, frites & sauces." },
  { category: "box", name: "Box 2 Personnes", price: 1500, badge: "À partager", description: "Grande box pour deux, frites & sauces." },
  { category: "box", name: "Box 20 PCS", price: 2650, badge: "Méga", description: "20 pièces de poulet, frites & sauces." },
  { category: "box", name: "Menu Enfants", price: 600, badge: "Kids", description: "Menu spécial enfants avec surprise." },

  // SOUFFLÉS — Mega Pizza
  { category: "souffles", name: "Soufflé Merguez", price: 550, description: "Sauce pizza, fromage, fromage berbère, merguez." },
  { category: "souffles", name: "Soufflé Viande Hachée", price: 500, description: "Sauce pizza, fromage, fromage berbère, viande hachée." },
  { category: "souffles", name: "Soufflé au Thon", price: 500, description: "Sauce pizza, fromage, fromage berbère, thon." },
  { category: "souffles", name: "Soufflé Spécial Poulet", price: 550, description: "Crème fraîche, fromage, fromage berbère, poulet, sauce gruyère." },
  { category: "souffles", name: "Soufflé Spécial Viande Hachée", price: 550, description: "Crème fraîche, fromage, fromage berbère, viande hachée, sauce gruyère." },
  { category: "souffles", name: "Soufflé Spécial Foie", price: 600, description: "Crème fraîche, fromage, fromage berbère, foie, sauce gruyère." },
  { category: "souffles", name: "Soufflé 3 Fromages Panaché", price: 600, badge: "Signature", description: "Crème fraîche, fromage, fromage berbère, poulet, viande hachée, camembert, sauce gruyère." },

  // FRITES
  { category: "frites", name: "Frites Simple", price: 200 },
  { category: "frites", name: "Frites Épicées", price: 220 },
  { category: "frites", name: "Frites Sauce Cheddar", price: 250 },
  { category: "frites", name: "Frites Épicées Sauce Cheddar", price: 280 },
  { category: "frites", name: "Frites Poutine", price: 350 },
  { category: "frites", name: "Frites Épicées Poutine", price: 400 },

  // SALADES
  { category: "salades", name: "Salade au Thon", price: 450, description: "Salade fraîche au thon." },
  { category: "salades", name: "Salade Poulet", price: 450, description: "Salade fraîche au poulet grillé." },
  { category: "salades", name: "Salade Chef", price: 550, description: "La salade signature du chef." },

  // SUPPLÉMENTS
  { category: "supplements", name: "Oignon Caramélisé", price: 30 },
  { category: "supplements", name: "Œuf", price: 30 },
  { category: "supplements", name: "Fromage à Tartiner", price: 50 },
  { category: "supplements", name: "Slice de Fromage", price: 50 },
  { category: "supplements", name: "Fromage Gouda", price: 100 },
  { category: "supplements", name: "Sauce Cheddar", price: 100 },
  { category: "supplements", name: "Sauce Gruyère", price: 100 },
  { category: "supplements", name: "Poulet Fumé", price: 100 },
];
