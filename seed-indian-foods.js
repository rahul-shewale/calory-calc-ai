#!/usr/bin/env node
/**
 * 🍛 Indian Food Database Seeder
 * Seeds ~150 core Indian foods into MongoDB Atlas
 *
 * Usage:
 *   MONGODB_URI="mongodb+srv://..." node seed-indian-foods.js
 *   OR edit MONGODB_URI below and run: node seed-indian-foods.js
 */

const { MongoClient } = require('mongodb');

// ─── CONFIG ────────────────────────────────────────────────────────────────
const MONGODB_URI = process.env.MONGODB_URI || 'PASTE_YOUR_CONNECTION_STRING_HERE';
const DB_NAME     = 'nutrition_db';       // change if needed
const COLLECTION  = 'foods';             // change if needed
// ───────────────────────────────────────────────────────────────────────────

const indianFoods = [

  // ══════════════════════════════════════════════════════
  //  🌅 BREAKFAST
  // ══════════════════════════════════════════════════════
  {
    label: 'Idli (2 pieces)',
    category: 'Breakfast',
    region: 'South Indian',
    calories: 140, protein: 4.5, carbs: 28, fat: 0.5, fiber: 1.2,
    servingSize: '2 idlis (~100g)',
    tags: ['steamed', 'light', 'vegan', 'gluten-free'],
  },
  {
    label: 'Masala Dosa',
    category: 'Breakfast',
    region: 'South Indian',
    calories: 340, protein: 7, carbs: 52, fat: 11, fiber: 3,
    servingSize: '1 dosa (~200g)',
    tags: ['crispy', 'vegan'],
  },
  {
    label: 'Plain Dosa',
    category: 'Breakfast',
    region: 'South Indian',
    calories: 200, protein: 4, carbs: 38, fat: 5, fiber: 1.5,
    servingSize: '1 dosa (~120g)',
    tags: ['crispy', 'vegan'],
  },
  {
    label: 'Uttapam',
    category: 'Breakfast',
    region: 'South Indian',
    calories: 210, protein: 6, carbs: 36, fat: 5, fiber: 2,
    servingSize: '1 piece (~150g)',
    tags: ['soft', 'vegetarian'],
  },
  {
    label: 'Upma',
    category: 'Breakfast',
    region: 'South Indian',
    calories: 220, protein: 5, carbs: 38, fat: 6, fiber: 2.5,
    servingSize: '1 cup (~180g)',
    tags: ['semolina', 'vegetarian'],
  },
  {
    label: 'Poha',
    category: 'Breakfast',
    region: 'Central Indian',
    calories: 180, protein: 3.5, carbs: 35, fat: 4, fiber: 1.8,
    servingSize: '1 cup (~150g)',
    tags: ['flattened-rice', 'light', 'vegan'],
  },
  {
    label: 'Aloo Paratha',
    category: 'Breakfast',
    region: 'North Indian',
    calories: 320, protein: 7, carbs: 48, fat: 11, fiber: 3.5,
    servingSize: '1 paratha (~150g)',
    tags: ['stuffed', 'vegetarian', 'wheat'],
  },
  {
    label: 'Plain Paratha',
    category: 'Breakfast',
    region: 'North Indian',
    calories: 260, protein: 5.5, carbs: 42, fat: 8, fiber: 2.5,
    servingSize: '1 paratha (~100g)',
    tags: ['wheat', 'vegetarian'],
  },
  {
    label: 'Methi Paratha',
    category: 'Breakfast',
    region: 'North Indian',
    calories: 280, protein: 6.5, carbs: 43, fat: 9, fiber: 4,
    servingSize: '1 paratha (~110g)',
    tags: ['fenugreek', 'vegetarian'],
  },
  {
    label: 'Paneer Paratha',
    category: 'Breakfast',
    region: 'North Indian',
    calories: 360, protein: 14, carbs: 44, fat: 14, fiber: 2.5,
    servingSize: '1 paratha (~160g)',
    tags: ['stuffed', 'vegetarian', 'high-protein'],
  },
  {
    label: 'Puri (2 pieces)',
    category: 'Breakfast',
    region: 'North Indian',
    calories: 280, protein: 5, carbs: 36, fat: 13, fiber: 1.5,
    servingSize: '2 puris (~90g)',
    tags: ['deep-fried', 'vegetarian'],
  },
  {
    label: 'Besan Chilla',
    category: 'Breakfast',
    region: 'North Indian',
    calories: 190, protein: 9, carbs: 26, fat: 5, fiber: 3.5,
    servingSize: '2 chillas (~120g)',
    tags: ['chickpea-flour', 'high-protein', 'vegetarian'],
  },
  {
    label: 'Moong Dal Chilla',
    category: 'Breakfast',
    region: 'North Indian',
    calories: 170, protein: 10, carbs: 24, fat: 4, fiber: 4,
    servingSize: '2 chillas (~120g)',
    tags: ['lentil', 'high-protein', 'vegan'],
  },
  {
    label: 'Rava Idli (2 pieces)',
    category: 'Breakfast',
    region: 'South Indian',
    calories: 160, protein: 5, carbs: 30, fat: 2.5, fiber: 1.5,
    servingSize: '2 idlis (~110g)',
    tags: ['semolina', 'steamed', 'vegetarian'],
  },
  {
    label: 'Pesarattu',
    category: 'Breakfast',
    region: 'South Indian',
    calories: 175, protein: 9, carbs: 28, fat: 3, fiber: 3.5,
    servingSize: '1 crepe (~130g)',
    tags: ['green-moong', 'vegan', 'high-protein'],
  },
  {
    label: 'Thepla',
    category: 'Breakfast',
    region: 'Gujarati',
    calories: 245, protein: 6, carbs: 38, fat: 8, fiber: 4,
    servingSize: '2 theplas (~120g)',
    tags: ['fenugreek', 'wheat', 'vegetarian'],
  },
  {
    label: 'Dhokla',
    category: 'Breakfast',
    region: 'Gujarati',
    calories: 160, protein: 6, carbs: 28, fat: 3.5, fiber: 2,
    servingSize: '3 pieces (~100g)',
    tags: ['steamed', 'fermented', 'vegetarian'],
  },
  {
    label: 'Khaman Dhokla',
    category: 'Breakfast',
    region: 'Gujarati',
    calories: 145, protein: 5.5, carbs: 26, fat: 3, fiber: 1.8,
    servingSize: '3 pieces (~100g)',
    tags: ['chickpea-flour', 'steamed', 'vegetarian'],
  },
  {
    label: 'Sabudana Khichdi',
    category: 'Breakfast',
    region: 'Maharashtra',
    calories: 310, protein: 4, carbs: 56, fat: 9, fiber: 1.5,
    servingSize: '1 cup (~200g)',
    tags: ['tapioca', 'vegan', 'gluten-free', 'fasting'],
  },
  {
    label: 'Bread Upma',
    category: 'Breakfast',
    region: 'South Indian',
    calories: 230, protein: 5.5, carbs: 38, fat: 7, fiber: 2,
    servingSize: '1 cup (~160g)',
    tags: ['bread', 'vegetarian'],
  },

  // ══════════════════════════════════════════════════════
  //  🫘 DAL & CURRIES
  // ══════════════════════════════════════════════════════
  {
    label: 'Dal Makhani',
    category: 'Dal & Curries',
    region: 'North Indian',
    calories: 220, protein: 10, carbs: 28, fat: 7.5, fiber: 6,
    servingSize: '1 cup (~200g)',
    tags: ['black-lentil', 'creamy', 'vegetarian'],
  },
  {
    label: 'Dal Tadka',
    category: 'Dal & Curries',
    region: 'North Indian',
    calories: 160, protein: 9, carbs: 24, fat: 4.5, fiber: 5,
    servingSize: '1 cup (~200g)',
    tags: ['yellow-dal', 'vegan'],
  },
  {
    label: 'Chana Masala',
    category: 'Dal & Curries',
    region: 'North Indian',
    calories: 210, protein: 11, carbs: 32, fat: 5, fiber: 8,
    servingSize: '1 cup (~200g)',
    tags: ['chickpea', 'vegan', 'high-fiber'],
  },
  {
    label: 'Rajma',
    category: 'Dal & Curries',
    region: 'North Indian',
    calories: 215, protein: 12, carbs: 34, fat: 4, fiber: 9,
    servingSize: '1 cup (~200g)',
    tags: ['kidney-bean', 'vegan', 'high-protein'],
  },
  {
    label: 'Palak Paneer',
    category: 'Dal & Curries',
    region: 'North Indian',
    calories: 250, protein: 13, carbs: 12, fat: 17, fiber: 3.5,
    servingSize: '1 cup (~200g)',
    tags: ['spinach', 'paneer', 'vegetarian', 'high-protein'],
  },
  {
    label: 'Butter Chicken (Murgh Makhani)',
    category: 'Dal & Curries',
    region: 'North Indian',
    calories: 290, protein: 24, carbs: 12, fat: 17, fiber: 2,
    servingSize: '1 cup (~200g)',
    tags: ['chicken', 'creamy', 'non-veg', 'high-protein'],
  },
  {
    label: 'Chicken Tikka Masala',
    category: 'Dal & Curries',
    region: 'North Indian',
    calories: 280, protein: 26, carbs: 10, fat: 16, fiber: 2,
    servingSize: '1 cup (~200g)',
    tags: ['chicken', 'non-veg', 'high-protein'],
  },
  {
    label: 'Paneer Butter Masala',
    category: 'Dal & Curries',
    region: 'North Indian',
    calories: 310, protein: 14, carbs: 16, fat: 22, fiber: 2.5,
    servingSize: '1 cup (~200g)',
    tags: ['paneer', 'creamy', 'vegetarian'],
  },
  {
    label: 'Sambar',
    category: 'Dal & Curries',
    region: 'South Indian',
    calories: 110, protein: 5.5, carbs: 16, fat: 3, fiber: 4.5,
    servingSize: '1 cup (~200g)',
    tags: ['tamarind', 'toor-dal', 'vegan'],
  },
  {
    label: 'Rasam',
    category: 'Dal & Curries',
    region: 'South Indian',
    calories: 60, protein: 2.5, carbs: 10, fat: 1.5, fiber: 1.5,
    servingSize: '1 cup (~200g)',
    tags: ['tomato', 'tamarind', 'vegan', 'light'],
  },
  {
    label: 'Kadhi Pakora',
    category: 'Dal & Curries',
    region: 'North Indian',
    calories: 220, protein: 7, carbs: 22, fat: 12, fiber: 2.5,
    servingSize: '1 cup (~200g)',
    tags: ['yogurt', 'besan', 'vegetarian'],
  },
  {
    label: 'Egg Curry',
    category: 'Dal & Curries',
    region: 'Pan-Indian',
    calories: 210, protein: 14, carbs: 8, fat: 14, fiber: 2,
    servingSize: '2 eggs + gravy (~200g)',
    tags: ['egg', 'non-veg', 'high-protein'],
  },
  {
    label: 'Fish Curry (Goan)',
    category: 'Dal & Curries',
    region: 'Goan',
    calories: 240, protein: 22, carbs: 8, fat: 13, fiber: 2,
    servingSize: '1 cup (~200g)',
    tags: ['fish', 'coconut', 'non-veg', 'coastal'],
  },
  {
    label: 'Mutton Curry',
    category: 'Dal & Curries',
    region: 'Pan-Indian',
    calories: 320, protein: 28, carbs: 6, fat: 21, fiber: 1.5,
    servingSize: '1 cup (~200g)',
    tags: ['mutton', 'non-veg', 'high-protein'],
  },
  {
    label: 'Aloo Gobi',
    category: 'Dal & Curries',
    region: 'North Indian',
    calories: 130, protein: 3.5, carbs: 20, fat: 5, fiber: 4,
    servingSize: '1 cup (~200g)',
    tags: ['potato', 'cauliflower', 'vegan', 'dry'],
  },
  {
    label: 'Baingan Bharta',
    category: 'Dal & Curries',
    region: 'North Indian',
    calories: 110, protein: 3, carbs: 14, fat: 5, fiber: 5,
    servingSize: '1 cup (~200g)',
    tags: ['eggplant', 'smoked', 'vegan'],
  },
  {
    label: 'Matar Paneer',
    category: 'Dal & Curries',
    region: 'North Indian',
    calories: 240, protein: 12, carbs: 18, fat: 14, fiber: 4,
    servingSize: '1 cup (~200g)',
    tags: ['paneer', 'peas', 'vegetarian'],
  },
  {
    label: 'Shahi Paneer',
    category: 'Dal & Curries',
    region: 'North Indian',
    calories: 330, protein: 13, carbs: 18, fat: 24, fiber: 2,
    servingSize: '1 cup (~200g)',
    tags: ['paneer', 'creamy', 'rich', 'vegetarian'],
  },
  {
    label: 'Chole (Punjabi)',
    category: 'Dal & Curries',
    region: 'North Indian',
    calories: 200, protein: 10, carbs: 30, fat: 4.5, fiber: 8,
    servingSize: '1 cup (~200g)',
    tags: ['chickpea', 'vegan', 'high-fiber'],
  },
  {
    label: 'Moong Dal',
    category: 'Dal & Curries',
    region: 'Pan-Indian',
    calories: 145, protein: 8.5, carbs: 22, fat: 2.5, fiber: 5,
    servingSize: '1 cup (~200g)',
    tags: ['moong', 'light', 'vegan', 'easy-digest'],
  },
  {
    label: 'Arhar Dal (Toor)',
    category: 'Dal & Curries',
    region: 'Pan-Indian',
    calories: 150, protein: 9, carbs: 24, fat: 2, fiber: 5.5,
    servingSize: '1 cup (~200g)',
    tags: ['toor', 'vegan', 'staple'],
  },
  {
    label: 'Masoor Dal',
    category: 'Dal & Curries',
    region: 'Pan-Indian',
    calories: 140, protein: 9.5, carbs: 22, fat: 1.5, fiber: 5,
    servingSize: '1 cup (~200g)',
    tags: ['red-lentil', 'vegan', 'quick-cook'],
  },
  {
    label: 'Pav Bhaji Curry',
    category: 'Dal & Curries',
    region: 'Maharashtra',
    calories: 190, protein: 5, carbs: 28, fat: 7.5, fiber: 5,
    servingSize: '1 cup bhaji (~200g)',
    tags: ['mixed-veg', 'spiced', 'vegetarian'],
  },
  {
    label: 'Chicken Chettinad',
    category: 'Dal & Curries',
    region: 'South Indian',
    calories: 270, protein: 27, carbs: 7, fat: 15, fiber: 2.5,
    servingSize: '1 cup (~200g)',
    tags: ['chicken', 'spicy', 'non-veg'],
  },

  // ══════════════════════════════════════════════════════
  //  🍚 RICE DISHES & BREADS
  // ══════════════════════════════════════════════════════
  {
    label: 'Steamed White Rice',
    category: 'Rice dishes & breads',
    region: 'Pan-Indian',
    calories: 200, protein: 4, carbs: 44, fat: 0.5, fiber: 0.5,
    servingSize: '1 cup cooked (~180g)',
    tags: ['rice', 'vegan', 'gluten-free', 'staple'],
  },
  {
    label: 'Jeera Rice',
    category: 'Rice dishes & breads',
    region: 'North Indian',
    calories: 230, protein: 4.5, carbs: 46, fat: 4, fiber: 0.8,
    servingSize: '1 cup (~180g)',
    tags: ['cumin', 'vegan', 'fragrant'],
  },
  {
    label: 'Vegetable Biryani',
    category: 'Rice dishes & breads',
    region: 'Pan-Indian',
    calories: 300, protein: 7, carbs: 54, fat: 7, fiber: 4,
    servingSize: '1 cup (~250g)',
    tags: ['rice', 'vegetarian', 'spiced'],
  },
  {
    label: 'Chicken Biryani (Hyderabadi)',
    category: 'Rice dishes & breads',
    region: 'Hyderabadi',
    calories: 370, protein: 24, carbs: 48, fat: 10, fiber: 2,
    servingSize: '1 cup (~300g)',
    tags: ['rice', 'chicken', 'non-veg', 'high-protein'],
  },
  {
    label: 'Mutton Biryani',
    category: 'Rice dishes & breads',
    region: 'Hyderabadi',
    calories: 430, protein: 26, carbs: 48, fat: 14, fiber: 2,
    servingSize: '1 cup (~300g)',
    tags: ['rice', 'mutton', 'non-veg'],
  },
  {
    label: 'Pulao (Veg)',
    category: 'Rice dishes & breads',
    region: 'North Indian',
    calories: 250, protein: 5, carbs: 46, fat: 5.5, fiber: 3,
    servingSize: '1 cup (~200g)',
    tags: ['rice', 'vegetarian', 'mild'],
  },
  {
    label: 'Curd Rice',
    category: 'Rice dishes & breads',
    region: 'South Indian',
    calories: 215, protein: 6.5, carbs: 38, fat: 4, fiber: 0.5,
    servingSize: '1 cup (~200g)',
    tags: ['rice', 'yogurt', 'vegetarian', 'cooling'],
  },
  {
    label: 'Lemon Rice',
    category: 'Rice dishes & breads',
    region: 'South Indian',
    calories: 220, protein: 4, carbs: 44, fat: 4.5, fiber: 1,
    servingSize: '1 cup (~180g)',
    tags: ['rice', 'vegan', 'tangy'],
  },
  {
    label: 'Tamarind Rice (Puliyogare)',
    category: 'Rice dishes & breads',
    region: 'South Indian',
    calories: 230, protein: 4, carbs: 46, fat: 5, fiber: 2,
    servingSize: '1 cup (~180g)',
    tags: ['rice', 'vegan', 'tangy'],
  },
  {
    label: 'Roti / Chapati (1 piece)',
    category: 'Rice dishes & breads',
    region: 'Pan-Indian',
    calories: 100, protein: 3, carbs: 18, fat: 1.5, fiber: 2,
    servingSize: '1 roti (~40g)',
    tags: ['wheat', 'whole-wheat', 'vegan', 'staple'],
  },
  {
    label: 'Butter Roti',
    category: 'Rice dishes & breads',
    region: 'North Indian',
    calories: 130, protein: 3, carbs: 18, fat: 5.5, fiber: 2,
    servingSize: '1 roti (~45g)',
    tags: ['wheat', 'vegetarian'],
  },
  {
    label: 'Naan (plain)',
    category: 'Rice dishes & breads',
    region: 'North Indian',
    calories: 260, protein: 7, carbs: 46, fat: 5, fiber: 1.5,
    servingSize: '1 naan (~100g)',
    tags: ['maida', 'oven-baked', 'vegetarian'],
  },
  {
    label: 'Butter Naan',
    category: 'Rice dishes & breads',
    region: 'North Indian',
    calories: 310, protein: 7, carbs: 47, fat: 10, fiber: 1.5,
    servingSize: '1 naan (~110g)',
    tags: ['maida', 'butter', 'vegetarian'],
  },
  {
    label: 'Garlic Naan',
    category: 'Rice dishes & breads',
    region: 'North Indian',
    calories: 300, protein: 7, carbs: 47, fat: 9, fiber: 1.5,
    servingSize: '1 naan (~110g)',
    tags: ['maida', 'garlic', 'vegetarian'],
  },
  {
    label: 'Tandoori Roti',
    category: 'Rice dishes & breads',
    region: 'North Indian',
    calories: 120, protein: 4, carbs: 22, fat: 2, fiber: 3,
    servingSize: '1 roti (~50g)',
    tags: ['whole-wheat', 'tandoor', 'vegan'],
  },
  {
    label: 'Bhakri (Jowar)',
    category: 'Rice dishes & breads',
    region: 'Maharashtra',
    calories: 115, protein: 3.5, carbs: 22, fat: 1.5, fiber: 3,
    servingSize: '1 bhakri (~50g)',
    tags: ['sorghum', 'gluten-free', 'vegan'],
  },
  {
    label: 'Makki di Roti',
    category: 'Rice dishes & breads',
    region: 'Punjabi',
    calories: 130, protein: 3, carbs: 24, fat: 3, fiber: 2.5,
    servingSize: '1 roti (~55g)',
    tags: ['corn-flour', 'gluten-free', 'vegan'],
  },
  {
    label: 'Prawn Biryani',
    category: 'Rice dishes & breads',
    region: 'Coastal',
    calories: 340, protein: 20, carbs: 48, fat: 8, fiber: 1.5,
    servingSize: '1 cup (~280g)',
    tags: ['rice', 'prawn', 'seafood', 'non-veg'],
  },
  {
    label: 'Khichdi',
    category: 'Rice dishes & breads',
    region: 'Pan-Indian',
    calories: 190, protein: 7.5, carbs: 34, fat: 3.5, fiber: 3.5,
    servingSize: '1 cup (~200g)',
    tags: ['rice', 'dal', 'comfort', 'vegan'],
  },
  {
    label: 'Egg Fried Rice (Indian style)',
    category: 'Rice dishes & breads',
    region: 'Indo-Chinese',
    calories: 290, protein: 10, carbs: 46, fat: 8, fiber: 2,
    servingSize: '1 cup (~220g)',
    tags: ['egg', 'rice', 'non-veg'],
  },

  // ══════════════════════════════════════════════════════
  //  🥨 SNACKS & STREET FOOD
  // ══════════════════════════════════════════════════════
  {
    label: 'Samosa (1 piece)',
    category: 'Snacks & street food',
    region: 'North Indian',
    calories: 175, protein: 4, carbs: 22, fat: 8, fiber: 2,
    servingSize: '1 samosa (~80g)',
    tags: ['deep-fried', 'vegetarian', 'popular'],
  },
  {
    label: 'Pani Puri (6 pieces)',
    category: 'Snacks & street food',
    region: 'Pan-Indian',
    calories: 210, protein: 4, carbs: 36, fat: 6, fiber: 3,
    servingSize: '6 puris (~120g)',
    tags: ['street-food', 'tangy', 'vegan'],
  },
  {
    label: 'Bhel Puri',
    category: 'Snacks & street food',
    region: 'Maharashtra',
    calories: 200, protein: 5, carbs: 34, fat: 6, fiber: 3,
    servingSize: '1 cup (~120g)',
    tags: ['puffed-rice', 'street-food', 'vegan'],
  },
  {
    label: 'Pav Bhaji',
    category: 'Snacks & street food',
    region: 'Maharashtra',
    calories: 420, protein: 9, carbs: 62, fat: 15, fiber: 6,
    servingSize: '2 pavs + bhaji (~300g)',
    tags: ['bread', 'butter', 'vegetarian', 'popular'],
  },
  {
    label: 'Vada Pav',
    category: 'Snacks & street food',
    region: 'Maharashtra',
    calories: 290, protein: 7, carbs: 46, fat: 9, fiber: 3.5,
    servingSize: '1 vada pav (~150g)',
    tags: ['potato', 'bread', 'street-food', 'vegan'],
  },
  {
    label: 'Kachori (1 piece)',
    category: 'Snacks & street food',
    region: 'Rajasthani',
    calories: 200, protein: 4.5, carbs: 26, fat: 9, fiber: 2.5,
    servingSize: '1 kachori (~80g)',
    tags: ['deep-fried', 'dal-stuffed', 'vegetarian'],
  },
  {
    label: 'Sev Puri',
    category: 'Snacks & street food',
    region: 'Maharashtra',
    calories: 220, protein: 5, carbs: 32, fat: 8, fiber: 2.5,
    servingSize: '4-5 pieces (~100g)',
    tags: ['street-food', 'crunchy', 'vegetarian'],
  },
  {
    label: 'Aloo Tikki (2 pieces)',
    category: 'Snacks & street food',
    region: 'North Indian',
    calories: 240, protein: 5, carbs: 38, fat: 8, fiber: 3.5,
    servingSize: '2 tikkis (~140g)',
    tags: ['potato', 'shallow-fried', 'vegetarian'],
  },
  {
    label: 'Dahi Vada (2 pieces)',
    category: 'Snacks & street food',
    region: 'North Indian',
    calories: 200, protein: 8, carbs: 26, fat: 6, fiber: 2,
    servingSize: '2 vadas + dahi (~160g)',
    tags: ['yogurt', 'urad-dal', 'vegetarian'],
  },
  {
    label: 'Mirchi Bajji (2 pieces)',
    category: 'Snacks & street food',
    region: 'Andhra',
    calories: 190, protein: 4, carbs: 24, fat: 9, fiber: 2.5,
    servingSize: '2 pieces (~100g)',
    tags: ['chilli', 'deep-fried', 'vegan'],
  },
  {
    label: 'Momos (6 pieces, veg)',
    category: 'Snacks & street food',
    region: 'Northeast Indian',
    calories: 180, protein: 7, carbs: 30, fat: 4, fiber: 2.5,
    servingSize: '6 momos (~150g)',
    tags: ['dumpling', 'steamed', 'vegetarian'],
  },
  {
    label: 'Chicken Momos (6 pieces)',
    category: 'Snacks & street food',
    region: 'Northeast Indian',
    calories: 210, protein: 14, carbs: 28, fat: 5, fiber: 1.5,
    servingSize: '6 momos (~160g)',
    tags: ['dumpling', 'steamed', 'non-veg', 'high-protein'],
  },
  {
    label: 'Pakora / Bhajiya (5 pieces)',
    category: 'Snacks & street food',
    region: 'Pan-Indian',
    calories: 215, protein: 5, carbs: 26, fat: 11, fiber: 2.5,
    servingSize: '5 pieces (~100g)',
    tags: ['deep-fried', 'rainy-day', 'vegetarian'],
  },
  {
    label: 'Roasted Chana (Chaat)',
    category: 'Snacks & street food',
    region: 'Pan-Indian',
    calories: 150, protein: 8, carbs: 22, fat: 3, fiber: 5,
    servingSize: '½ cup (~50g)',
    tags: ['chickpea', 'healthy', 'vegan'],
  },
  {
    label: 'Corn Chaat (Masala Corn)',
    category: 'Snacks & street food',
    region: 'Pan-Indian',
    calories: 145, protein: 4, carbs: 28, fat: 3, fiber: 3,
    servingSize: '1 cup (~120g)',
    tags: ['corn', 'spiced', 'vegan'],
  },
  {
    label: 'Papdi Chaat',
    category: 'Snacks & street food',
    region: 'North Indian',
    calories: 260, protein: 7, carbs: 38, fat: 9, fiber: 3.5,
    servingSize: '1 plate (~150g)',
    tags: ['crispy', 'yogurt', 'street-food', 'vegetarian'],
  },
  {
    label: 'Spring Roll (Veg)',
    category: 'Snacks & street food',
    region: 'Indo-Chinese',
    calories: 195, protein: 4.5, carbs: 28, fat: 8, fiber: 2,
    servingSize: '2 rolls (~100g)',
    tags: ['fried', 'vegetarian'],
  },
  {
    label: 'Idli Sambar (combo)',
    category: 'Snacks & street food',
    region: 'South Indian',
    calories: 230, protein: 8.5, carbs: 38, fat: 4, fiber: 5,
    servingSize: '2 idli + 1 cup sambar (~300g)',
    tags: ['steamed', 'light', 'vegetarian'],
  },
  {
    label: 'Ragda Patties',
    category: 'Snacks & street food',
    region: 'Maharashtra',
    calories: 280, protein: 9, carbs: 44, fat: 7.5, fiber: 6,
    servingSize: '1 plate (~200g)',
    tags: ['white-peas', 'potato', 'street-food', 'vegan'],
  },

  // ══════════════════════════════════════════════════════
  //  🍮 SWEETS & DESSERTS
  // ══════════════════════════════════════════════════════
  {
    label: 'Gulab Jamun (2 pieces)',
    category: 'Sweets & desserts',
    region: 'Pan-Indian',
    calories: 310, protein: 5, carbs: 50, fat: 10, fiber: 0.5,
    servingSize: '2 pieces (~100g)',
    tags: ['milk-solid', 'fried', 'syrup', 'vegetarian'],
  },
  {
    label: 'Rasgulla (2 pieces)',
    category: 'Sweets & desserts',
    region: 'Bengali',
    calories: 200, protein: 5.5, carbs: 38, fat: 3, fiber: 0,
    servingSize: '2 pieces (~120g)',
    tags: ['chenna', 'syrup', 'light', 'vegetarian'],
  },
  {
    label: 'Kheer / Rice Pudding',
    category: 'Sweets & desserts',
    region: 'Pan-Indian',
    calories: 230, protein: 6, carbs: 38, fat: 6.5, fiber: 0.5,
    servingSize: '1 cup (~200g)',
    tags: ['milk', 'rice', 'vegetarian', 'festive'],
  },
  {
    label: 'Halwa (Suji)',
    category: 'Sweets & desserts',
    region: 'North Indian',
    calories: 340, protein: 5, carbs: 52, fat: 13, fiber: 1,
    servingSize: '½ cup (~100g)',
    tags: ['semolina', 'ghee', 'vegetarian'],
  },
  {
    label: 'Gajar Halwa',
    category: 'Sweets & desserts',
    region: 'North Indian',
    calories: 260, protein: 5.5, carbs: 36, fat: 11, fiber: 2.5,
    servingSize: '½ cup (~100g)',
    tags: ['carrot', 'milk', 'ghee', 'vegetarian', 'winter'],
  },
  {
    label: 'Jalebi (100g)',
    category: 'Sweets & desserts',
    region: 'Pan-Indian',
    calories: 380, protein: 3.5, carbs: 74, fat: 7, fiber: 0.5,
    servingSize: '3-4 pieces (~100g)',
    tags: ['deep-fried', 'syrup', 'vegan'],
  },
  {
    label: 'Ladoo (Besan, 2 pieces)',
    category: 'Sweets & desserts',
    region: 'Pan-Indian',
    calories: 370, protein: 7.5, carbs: 48, fat: 17, fiber: 2,
    servingSize: '2 ladoos (~80g)',
    tags: ['chickpea-flour', 'ghee', 'vegetarian', 'festive'],
  },
  {
    label: 'Motichoor Ladoo (2 pieces)',
    category: 'Sweets & desserts',
    region: 'North Indian',
    calories: 340, protein: 5, carbs: 54, fat: 12, fiber: 1,
    servingSize: '2 pieces (~80g)',
    tags: ['besan', 'syrup', 'vegetarian'],
  },
  {
    label: 'Kaju Katli (2 pieces)',
    category: 'Sweets & desserts',
    region: 'Pan-Indian',
    calories: 220, protein: 5, carbs: 34, fat: 8, fiber: 1,
    servingSize: '2 pieces (~50g)',
    tags: ['cashew', 'sugar', 'vegetarian', 'festive'],
  },
  {
    label: 'Barfi (Milk, 2 pieces)',
    category: 'Sweets & desserts',
    region: 'Pan-Indian',
    calories: 240, protein: 6, carbs: 36, fat: 9, fiber: 0.5,
    servingSize: '2 pieces (~60g)',
    tags: ['milk-solid', 'sugar', 'vegetarian'],
  },
  {
    label: 'Rasmalai (2 pieces)',
    category: 'Sweets & desserts',
    region: 'Bengali',
    calories: 215, protein: 7, carbs: 30, fat: 7.5, fiber: 0,
    servingSize: '2 pieces + rabri (~130g)',
    tags: ['chenna', 'cream', 'vegetarian'],
  },
  {
    label: 'Shrikhand',
    category: 'Sweets & desserts',
    region: 'Gujarati / Maharashtrian',
    calories: 250, protein: 8, carbs: 38, fat: 7, fiber: 0,
    servingSize: '½ cup (~100g)',
    tags: ['strained-yogurt', 'saffron', 'vegetarian'],
  },
  {
    label: 'Kulfi (1 stick)',
    category: 'Sweets & desserts',
    region: 'Pan-Indian',
    calories: 175, protein: 4, carbs: 24, fat: 7, fiber: 0,
    servingSize: '1 kulfi (~80g)',
    tags: ['frozen', 'milk', 'vegetarian', 'summer'],
  },
  {
    label: 'Payasam (South Indian Kheer)',
    category: 'Sweets & desserts',
    region: 'South Indian',
    calories: 210, protein: 5, carbs: 36, fat: 6, fiber: 1,
    servingSize: '1 cup (~180g)',
    tags: ['milk', 'jaggery', 'vegetarian', 'festive'],
  },
  {
    label: 'Mysore Pak (2 pieces)',
    category: 'Sweets & desserts',
    region: 'South Indian',
    calories: 290, protein: 5.5, carbs: 38, fat: 14, fiber: 1,
    servingSize: '2 pieces (~60g)',
    tags: ['besan', 'ghee', 'vegetarian', 'Mysore'],
  },

  // ══════════════════════════════════════════════════════
  //  ☕ BEVERAGES
  // ══════════════════════════════════════════════════════
  {
    label: 'Masala Chai (with milk & sugar)',
    category: 'Beverages',
    region: 'Pan-Indian',
    calories: 90, protein: 3, carbs: 14, fat: 2.5, fiber: 0,
    servingSize: '1 cup (~200ml)',
    tags: ['tea', 'spiced', 'vegetarian', 'morning'],
  },
  {
    label: 'Lassi (Sweet)',
    category: 'Beverages',
    region: 'North Indian',
    calories: 180, protein: 6.5, carbs: 28, fat: 5, fiber: 0,
    servingSize: '1 glass (~250ml)',
    tags: ['yogurt', 'cooling', 'vegetarian', 'summer'],
  },
  {
    label: 'Lassi (Salted)',
    category: 'Beverages',
    region: 'North Indian',
    calories: 120, protein: 6, carbs: 12, fat: 5, fiber: 0,
    servingSize: '1 glass (~250ml)',
    tags: ['yogurt', 'salty', 'vegetarian'],
  },
  {
    label: 'Mango Lassi',
    category: 'Beverages',
    region: 'Pan-Indian',
    calories: 220, protein: 5, carbs: 38, fat: 5, fiber: 1.5,
    servingSize: '1 glass (~250ml)',
    tags: ['mango', 'yogurt', 'vegetarian', 'summer'],
  },
  {
    label: 'Buttermilk (Chaas)',
    category: 'Beverages',
    region: 'Pan-Indian',
    calories: 55, protein: 3, carbs: 7, fat: 1.5, fiber: 0,
    servingSize: '1 glass (~250ml)',
    tags: ['yogurt', 'cooling', 'digestive', 'vegetarian'],
  },
  {
    label: 'Nimbu Pani (Lemonade)',
    category: 'Beverages',
    region: 'Pan-Indian',
    calories: 60, protein: 0.2, carbs: 15, fat: 0, fiber: 0.3,
    servingSize: '1 glass (~250ml)',
    tags: ['lemon', 'cooling', 'vegan', 'summer'],
  },
  {
    label: 'Aam Panna',
    category: 'Beverages',
    region: 'Pan-Indian',
    calories: 90, protein: 0.5, carbs: 22, fat: 0, fiber: 1,
    servingSize: '1 glass (~250ml)',
    tags: ['raw-mango', 'cooling', 'vegan', 'summer'],
  },
  {
    label: 'Rose Sharbat',
    category: 'Beverages',
    region: 'Pan-Indian',
    calories: 100, protein: 0.2, carbs: 25, fat: 0, fiber: 0,
    servingSize: '1 glass (~250ml)',
    tags: ['rose', 'sweet', 'vegan'],
  },
  {
    label: 'Badam Milk (Almond Milk)',
    category: 'Beverages',
    region: 'Pan-Indian',
    calories: 170, protein: 7, carbs: 22, fat: 6, fiber: 0.5,
    servingSize: '1 glass (~250ml)',
    tags: ['almond', 'milk', 'nutritious', 'vegetarian'],
  },
  {
    label: 'Thandai',
    category: 'Beverages',
    region: 'North Indian',
    calories: 200, protein: 6, carbs: 28, fat: 7, fiber: 1,
    servingSize: '1 glass (~250ml)',
    tags: ['milk', 'nuts', 'spiced', 'festive', 'vegetarian'],
  },
  {
    label: 'Filter Coffee (South Indian)',
    category: 'Beverages',
    region: 'South Indian',
    calories: 80, protein: 3, carbs: 10, fat: 3, fiber: 0,
    servingSize: '1 cup (~150ml)',
    tags: ['coffee', 'milk', 'vegetarian'],
  },
  {
    label: 'Jal Jeera',
    category: 'Beverages',
    region: 'North Indian',
    calories: 40, protein: 0.5, carbs: 9, fat: 0.5, fiber: 0.5,
    servingSize: '1 glass (~250ml)',
    tags: ['cumin', 'digestive', 'vegan', 'cooling'],
  },
  {
    label: 'Kokum Sherbet',
    category: 'Beverages',
    region: 'Goan / Konkan',
    calories: 70, protein: 0.5, carbs: 17, fat: 0, fiber: 1,
    servingSize: '1 glass (~250ml)',
    tags: ['kokum', 'tangy', 'vegan', 'coastal'],
  },
  {
    label: 'Sugarcane Juice',
    category: 'Beverages',
    region: 'Pan-Indian',
    calories: 120, protein: 0.5, carbs: 30, fat: 0, fiber: 0,
    servingSize: '1 glass (~250ml)',
    tags: ['sugarcane', 'natural', 'vegan', 'street'],
  },
  {
    label: 'Haldi Doodh (Golden Milk)',
    category: 'Beverages',
    region: 'Pan-Indian',
    calories: 150, protein: 6, carbs: 16, fat: 6, fiber: 0.5,
    servingSize: '1 cup (~200ml)',
    tags: ['turmeric', 'milk', 'anti-inflammatory', 'vegetarian'],
  },
];

// ─── SEED FUNCTION ─────────────────────────────────────────────────────────
async function seed() {
  if (!MONGODB_URI || MONGODB_URI === 'PASTE_YOUR_CONNECTION_STRING_HERE') {
    console.error('❌  Please set your MONGODB_URI before running this script.');
    console.error('    Run: MONGODB_URI="mongodb+srv://..." node seed-indian-foods.js');
    process.exit(1);
  }

  const client = new MongoClient(MONGODB_URI);

  try {
    console.log('🔌  Connecting to MongoDB Atlas...');
    await client.connect();
    console.log('✅  Connected!\n');

    const db         = client.db(DB_NAME);
    const collection = db.collection(COLLECTION);

    // Add metadata to every document
    const now = new Date();
    const docs = indianFoods.map((food) => ({
      ...food,
      source:    'indian_diet_seed_v1',
      createdAt: now,
      updatedAt: now,
    }));

    // Drop old seed data to avoid duplicates on re-run
    const deleteResult = await collection.deleteMany({ source: 'indian_diet_seed_v1' });
    if (deleteResult.deletedCount > 0) {
      console.log(`🗑️   Removed ${deleteResult.deletedCount} old seed records.`);
    }

    // Insert fresh data
    const result = await collection.insertMany(docs);
    console.log(`🍛  Successfully inserted ${result.insertedCount} Indian foods!\n`);

    // Print category breakdown
    const categories = {};
    docs.forEach((d) => {
      categories[d.category] = (categories[d.category] || 0) + 1;
    });
    console.log('📊  Category breakdown:');
    Object.entries(categories).forEach(([cat, count]) => {
      console.log(`    ${cat.padEnd(30)} → ${count} items`);
    });

    // Create indexes for fast search
    console.log('\n🔍  Creating indexes...');
    await collection.createIndex({ label: 'text', tags: 'text', region: 'text' });
    await collection.createIndex({ category: 1 });
    await collection.createIndex({ calories: 1 });
    await collection.createIndex({ protein: -1 });
    console.log('✅  Indexes created!\n');

    console.log(`🎉  Done! Database: "${DB_NAME}", Collection: "${COLLECTION}"`);
    console.log(`    Total foods in collection: ${await collection.countDocuments()}`);

  } catch (err) {
    console.error('❌  Seeding failed:', err.message);
    process.exit(1);
  } finally {
    await client.close();
    console.log('\n🔌  Connection closed.');
  }
}

seed();
