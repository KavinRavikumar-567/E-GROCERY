import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const FALLBACK_DB_PATH = path.join(__dirname, 'db-fallback.json');

// Mongoose Schemas
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  unit: { type: String, required: true },
  stock: { type: Number, required: true },
  image: { type: String, required: true },
  description: { type: String },
  popular: { type: Boolean, default: false }
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  isAdmin: { type: Boolean, default: false }
});

const orderSchema = new mongoose.Schema({
  user: {
    name: { type: String, required: true },
    email: { type: String, required: true }
  },
  items: [{
    productName: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    image: { type: String }
  }],
  totalAmount: { type: Number, required: true },
  shippingAddress: {
    address: { type: String, required: true },
    city: { type: String, required: true },
    postalCode: { type: String, required: true }
  },
  paymentMethod: { type: String, required: true },
  status: { type: String, default: 'Pending' },
  createdAt: { type: Date, default: Date.now }
});

let Product, User, Order;
try {
  Product = mongoose.model('Product', productSchema);
  User = mongoose.model('User', userSchema);
  Order = mongoose.model('Order', orderSchema);
} catch (e) {
  Product = mongoose.models.Product;
  User = mongoose.models.User;
  Order = mongoose.models.Order;
}

let isMongoConnected = false;

// Default Seed Data
const DEFAULT_PRODUCTS = [
  {
    name: "Aashirvaad Shudh Chakki Atta",
    category: "Pantry & Grains",
    price: 260.00,
    unit: "5 kg",
    stock: 40,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80",
    description: "🌾 100% whole wheat chakki Atta for soft and nutritious rotis.",
    popular: true
  },
  {
    name: "India Gate Basmati Rice",
    category: "Pantry & Grains",
    price: 110.00,
    unit: "1 kg",
    stock: 50,
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80",
    description: "🍚 Premium aromatic long-grain Basmati rice, perfect for biryani.",
    popular: true
  },
  {
    name: "Amul Pure Cow Ghee",
    category: "Dairy & Eggs",
    price: 310.00,
    unit: "500ml",
    stock: 30,
    image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&q=80",
    description: "🧈 Rich and traditional pure cow ghee, full of aroma.",
    popular: true
  },
  {
    name: "Amul Fresh Paneer",
    category: "Dairy & Eggs",
    price: 90.00,
    unit: "200g",
    stock: 25,
    image: "https://images.unsplash.com/photo-1628191139360-4083564d03fd?w=400&q=80",
    description: "🧀 Soft, hygienic, and delicious fresh cottage cheese blocks.",
    popular: true
  },
  {
    name: "Tata Tea Premium",
    category: "Beverages",
    price: 140.00,
    unit: "500g",
    stock: 45,
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&q=80",
    description: "☕ Desh ki Chai—rich taste, strong body, and refreshing aroma.",
    popular: false
  },
  {
    name: "Fresh Alphonso Mangoes",
    category: "Fruits",
    price: 350.00,
    unit: "1 kg",
    stock: 15,
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&q=80",
    description: "🥭 Sweet, juicy, and highly aromatic premium Alphonso mangoes.",
    popular: true
  },
  {
    name: "Fresh Coriander Leaves",
    category: "Vegetables",
    price: 15.00,
    unit: "1 bunch",
    stock: 35,
    image: "https://images.unsplash.com/photo-1608797178974-15b35a61d121?w=400&q=80",
    description: "🌿 Fresh, crisp green coriander leaves for garnishing and chutney.",
    popular: false
  },
  {
    name: "Organic Potatoes (Aloo)",
    category: "Vegetables",
    price: 40.00,
    unit: "1 kg",
    stock: 60,
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&q=80",
    description: "🥔 Farm fresh organic potatoes, staple for every kitchen.",
    popular: false
  },
  {
    name: "Haldiram's Bhujia Sev",
    category: "Snacks & Sweets",
    price: 110.00,
    unit: "400g",
    stock: 40,
    image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=400&q=80",
    description: "🥨 Crispy and spicy tepary bean flour noodle snack, perfect tea partner.",
    popular: true
  },
  {
    name: "Cadbury Dairy Milk Silk",
    category: "Snacks & Sweets",
    price: 80.00,
    unit: "60g",
    stock: 50,
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&q=80",
    description: "🍫 Rich, smooth, and creamy milk chocolate bar.",
    popular: false
  },
  {
    name: "Haldiram's Frozen Paneer Samosas",
    category: "Frozen Foods",
    price: 180.00,
    unit: "8 pcs",
    stock: 20,
    image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=400&q=80",
    description: "🥟 Crispy, frozen ready-to-fry samosas filled with spiced cottage cheese.",
    popular: false
  },
  {
    name: "Pears Pure & Gentle Soap",
    category: "Personal Care",
    price: 135.00,
    unit: "3 pack",
    stock: 30,
    image: "https://images.unsplash.com/photo-1607006342411-91f11f022faf?w=400&q=80",
    description: "🧼 Transparent glycerin bar soap for clean, soft, and glowing skin.",
    popular: false
  },
  {
    name: "Colgate MaxFresh Toothpaste",
    category: "Personal Care",
    price: 95.00,
    unit: "150g",
    stock: 35,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&q=80",
    description: "🪥 Blue gel toothpaste with cooling crystals for intense minty freshness.",
    popular: false
  },
  {
    name: "Tata Sampann Masoor Dal",
    category: "Pantry & Grains",
    price: 120.00,
    unit: "1 kg",
    stock: 25,
    image: "https://images.unsplash.com/photo-1547825407-2d060104b7f8?w=400&q=80",
    description: "🌾 Unpolished, high-protein organic split red lentils (Masoor Dal).",
    popular: false
  }
];

const DEFAULT_USERS = [
  {
    _id: "u1",
    name: "Admin User",
    email: "admin@yoursgrocery.com",
    password: "adminpassword", // In a real app we'd hash, but keeping simple for local demo
    isAdmin: true
  },
  {
    _id: "u2",
    name: "Guest User",
    email: "guest@yoursgrocery.com",
    password: "guestpassword",
    isAdmin: false
  }
];

// Read/Write Local DB helper
function readLocalDB() {
  if (!fs.existsSync(FALLBACK_DB_PATH)) {
    const initialData = {
      products: DEFAULT_PRODUCTS.map((p, idx) => ({ ...p, _id: `p${idx + 1}` })),
      users: DEFAULT_USERS,
      orders: []
    };
    fs.writeFileSync(FALLBACK_DB_PATH, JSON.stringify(initialData, null, 2));
    return initialData;
  }
  try {
    const data = fs.readFileSync(FALLBACK_DB_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (e) {
    console.error("Error reading local DB, resetting...", e);
    const initialData = {
      products: DEFAULT_PRODUCTS.map((p, idx) => ({ ...p, _id: `p${idx + 1}` })),
      users: DEFAULT_USERS,
      orders: []
    };
    fs.writeFileSync(FALLBACK_DB_PATH, JSON.stringify(initialData, null, 2));
    return initialData;
  }
}

function writeLocalDB(data) {
  fs.writeFileSync(FALLBACK_DB_PATH, JSON.stringify(data, null, 2));
}

// Connect Database Function
export async function connectDB() {
  const mongoURI = process.env.MONGODB_URI;
  if (!mongoURI) {
    console.warn("⚠️ MONGODB_URI environment variable not found. Using local JSON fallback database.");
    isMongoConnected = false;
    readLocalDB(); // Init the file
    return;
  }

  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000
    });
    isMongoConnected = true;
    console.log("⚡ Connected to MongoDB successfully.");
    
    // Seed default products if MongoDB is empty
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      await Product.insertMany(DEFAULT_PRODUCTS);
      console.log("🌱 Seeded default products in MongoDB.");
    }

    const userCount = await User.countDocuments();
    if (userCount === 0) {
      await User.insertMany(DEFAULT_USERS);
      console.log("🌱 Seeded default users in MongoDB.");
    }
  } catch (err) {
    console.error("⚠️ Failed to connect to MongoDB:", err.message);
    console.warn("⚠️ Falling back to local JSON database.");
    isMongoConnected = false;
    readLocalDB(); // Init the file
  }
}

// Unified CRUD interface (Repository Pattern)
export const db = {
  // PRODUCTS
  async getProducts() {
    if (isMongoConnected) {
      return await Product.find({});
    } else {
      const data = readLocalDB();
      return data.products;
    }
  },

  async getProductById(id) {
    if (isMongoConnected) {
      return await Product.findById(id);
    } else {
      const data = readLocalDB();
      return data.products.find(p => p._id === id);
    }
  },

  async createProduct(productData) {
    if (isMongoConnected) {
      const newProduct = new Product(productData);
      return await newProduct.save();
    } else {
      const data = readLocalDB();
      const newProduct = {
        ...productData,
        _id: 'p' + (data.products.length + 1) + Math.random().toString(36).substring(2, 5),
        popular: productData.popular || false
      };
      data.products.push(newProduct);
      writeLocalDB(data);
      return newProduct;
    }
  },

  async updateProduct(id, productData) {
    if (isMongoConnected) {
      return await Product.findByIdAndUpdate(id, productData, { new: true });
    } else {
      const data = readLocalDB();
      const idx = data.products.findIndex(p => p._id === id);
      if (idx !== -1) {
        data.products[idx] = { ...data.products[idx], ...productData };
        writeLocalDB(data);
        return data.products[idx];
      }
      return null;
    }
  },

  async deleteProduct(id) {
    if (isMongoConnected) {
      return await Product.findByIdAndDelete(id);
    } else {
      const data = readLocalDB();
      const idx = data.products.findIndex(p => p._id === id);
      if (idx !== -1) {
        const deleted = data.products.splice(idx, 1)[0];
        writeLocalDB(data);
        return deleted;
      }
      return null;
    }
  },

  // USERS
  async getUsers() {
    if (isMongoConnected) {
      return await User.find({});
    } else {
      const data = readLocalDB();
      return data.users;
    }
  },

  async findUserByEmail(email) {
    if (isMongoConnected) {
      return await User.findOne({ email });
    } else {
      const data = readLocalDB();
      return data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    }
  },

  async createUser(userData) {
    if (isMongoConnected) {
      const newUser = new User(userData);
      return await newUser.save();
    } else {
      const data = readLocalDB();
      const existing = data.users.find(u => u.email.toLowerCase() === userData.email.toLowerCase());
      if (existing) throw new Error("Email already registered");
      
      const newUser = {
        ...userData,
        _id: 'u' + (data.users.length + 1) + Math.random().toString(36).substring(2, 5),
        isAdmin: userData.isAdmin || false
      };
      data.users.push(newUser);
      writeLocalDB(data);
      return newUser;
    }
  },

  // ORDERS
  async getOrders() {
    if (isMongoConnected) {
      return await Order.find({}).sort({ createdAt: -1 });
    } else {
      const data = readLocalDB();
      return data.orders.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
  },

  async createOrder(orderData) {
    if (isMongoConnected) {
      const newOrder = new Order(orderData);
      return await newOrder.save();
    } else {
      const data = readLocalDB();
      const newOrder = {
        ...orderData,
        _id: 'o' + (data.orders.length + 1) + Math.random().toString(36).substring(2, 5),
        status: 'Pending',
        createdAt: new Date().toISOString()
      };
      data.orders.push(newOrder);
      writeLocalDB(data);
      return newOrder;
    }
  },

  async updateOrderStatus(id, status) {
    if (isMongoConnected) {
      return await Order.findByIdAndUpdate(id, { status }, { new: true });
    } else {
      const data = readLocalDB();
      const idx = data.orders.findIndex(o => o._id === id);
      if (idx !== -1) {
        data.orders[idx].status = status;
        writeLocalDB(data);
        return data.orders[idx];
      }
      return null;
    }
  }
};
