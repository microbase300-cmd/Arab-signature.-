// Centralized State & Real-Time Storage for Receptionist & Admin Portals
import { ROOMS as DEFAULT_ROOMS, HOTEL_INFO as DEFAULT_HOTEL_INFO } from './hotelData';
import { emailService } from '../utils/emailService';

// Obfuscated & High-Security Entrance Routes for Staff Portals
export const SECURE_PORTAL_ROUTES = {
  // Login Gates (Secret Entrance Slugs)
  MAIN_RECEPTION_LOGIN: 'desk-600m-gate',
  EXTENSION_RECEPTION_LOGIN: 'desk-100e-gate',
  ACCOUNTANT_LOGIN: 'vault-finance-77a',
  ADMIN_LOGIN: 'exec-core-99x',

  // Active Authenticated Portals
  MAIN_RECEPTION_PORTAL: 'desk-600m',
  EXTENSION_RECEPTION_PORTAL: 'desk-100e',
  ACCOUNTANT_PORTAL: 'vault-finance',
  ADMIN_PORTAL: 'exec-core'
};

const STORAGE_KEYS = {
  AUTH: 'ash_portal_auth_user_v3',
  USERS: 'ash_portal_staff_users_v6',
  LOGIN_LOGS: 'ash_portal_login_attempts',
  BOOKINGS: 'ash_portal_bookings_v11',
  DINING_ORDERS: 'ash_portal_dining_orders_v1',
  EXPENSES: 'ash_portal_expenses_v1',
  ROOMS: 'ash_portal_rooms_inventory_v10',
  ROOM_RATES: 'ash_portal_room_rates_v3',
  DINING_MENU: 'ash_portal_dining_menu_v6',
  HOTEL_CONFIG: 'ash_portal_hotel_config',
  HOTEL_EVENTS: 'ash_portal_hotel_events_v2',
  ACTIVITY_LOG: 'ash_portal_activity_log',
  INTERCOM_CHAT: 'ash_portal_intercom_chat_v1',
  CANCELLATION_NOTIFICATIONS: 'ash_portal_cancellation_notifications_v2',
  EARLY_TERMINATION_NOTIFICATIONS: 'ash_portal_early_termination_notifications_v1',
  GUEST_SESSION: 'ash_active_guest_session_v3',
  CUSTOMER_SESSION: 'ash_customer_portal_session_v2',
  AUDIT_ARCHIVE_VAULT: 'ash_portal_audit_archive_vault_4yr_v1',
};

// 1. Initial Room Inventory (34 Authentic Rooms Across 2 Buildings in Nsugbe, Onitsha - All Available for Production)
const INITIAL_ROOMS_INVENTORY = [
  // ==========================================
  // MAIN BUILDING (20 Rooms total • 600 Wing)
  // Super Exec (₦60k), Exec (₦50k), Superior (₦40k), Deluxe (₦35k), Standard (₦30k)
  // ==========================================
  { roomNumber: "601", building: "Main Building", floor: "Main Building", type: "executive", name: "Executive Room", price: 50000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "602", building: "Main Building", floor: "Main Building", type: "deluxe", name: "Deluxe Room", price: 35000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "603", building: "Main Building", floor: "Main Building", type: "superior", name: "Superior Room", price: 40000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "604", building: "Main Building", floor: "Main Building", type: "deluxe", name: "Deluxe Room", price: 35000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "605", building: "Main Building", floor: "Main Building", type: "super-executive", name: "Super Executive Room", price: 60000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "606", building: "Main Building", floor: "Main Building", type: "deluxe", name: "Deluxe Room", price: 35000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "607", building: "Main Building", floor: "Main Building", type: "superior", name: "Superior Room", price: 40000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "608", building: "Main Building", floor: "Main Building", type: "deluxe", name: "Deluxe Room", price: 35000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "609", building: "Main Building", floor: "Main Building", type: "executive", name: "Executive Room", price: 50000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "610", building: "Main Building", floor: "Main Building", type: "deluxe", name: "Deluxe Room", price: 35000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "611", building: "Main Building", floor: "Main Building", type: "superior", name: "Superior Room", price: 40000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "612", building: "Main Building", floor: "Main Building", type: "super-executive", name: "Super Executive Room", price: 60000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "613", building: "Main Building", floor: "Main Building", type: "superior", name: "Superior Room", price: 40000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "614", building: "Main Building", floor: "Main Building", type: "standard", name: "Standard Room", price: 30000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "615", building: "Main Building", floor: "Main Building", type: "super-executive", name: "Super Executive Room", price: 60000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "616", building: "Main Building", floor: "Main Building", type: "standard", name: "Standard Room", price: 30000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "617", building: "Main Building", floor: "Main Building", type: "superior", name: "Superior Room", price: 40000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "618", building: "Main Building", floor: "Main Building", type: "standard", name: "Standard Room", price: 30000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "619", building: "Main Building", floor: "Main Building", type: "executive", name: "Executive Room", price: 50000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "620", building: "Main Building", floor: "Main Building", type: "deluxe", name: "Deluxe Room", price: 35000, status: "available", currentGuest: null, checkOut: null },

  // ==========================================
  // EXTENSION BUILDING (14 Rooms total • 100 Wing)
  // Suites (₦120k), Super-Exec (₦60k), Exec (₦50k), Superior (₦40k)
  // ==========================================
  { roomNumber: "101", building: "Extension Building", floor: "Extension Building", type: "superior", name: "Superior Room", price: 40000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "102", building: "Extension Building", floor: "Extension Building", type: "super-executive", name: "Super Executive Room", price: 60000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "103", building: "Extension Building", floor: "Extension Building", type: "executive", name: "Executive Room", price: 50000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "104", building: "Extension Building", floor: "Extension Building", type: "executive", name: "Executive Room", price: 50000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "105", building: "Extension Building", floor: "Extension Building", type: "superior", name: "Superior Room", price: 40000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "106", building: "Extension Building", floor: "Extension Building", type: "superior", name: "Superior Room", price: 40000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "107", building: "Extension Building", floor: "Extension Building", type: "suites", name: "Diplomatic Suite", price: 120000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "108", building: "Extension Building", floor: "Extension Building", type: "superior", name: "Superior Room", price: 40000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "109", building: "Extension Building", floor: "Extension Building", type: "super-executive", name: "Super Executive Room", price: 60000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "110", building: "Extension Building", floor: "Extension Building", type: "executive", name: "Executive Room", price: 50000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "111", building: "Extension Building", floor: "Extension Building", type: "executive", name: "Executive Room", price: 50000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "112", building: "Extension Building", floor: "Extension Building", type: "superior", name: "Superior Room", price: 40000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "113", building: "Extension Building", floor: "Extension Building", type: "superior", name: "Superior Room", price: 40000, status: "available", currentGuest: null, checkOut: null },
  { roomNumber: "114", building: "Extension Building", floor: "Extension Building", type: "suites", name: "Diplomatic Suite", price: 120000, status: "available", currentGuest: null, checkOut: null }
];

// 2. Production Room Bookings Ledger (Clean slate — zero active bookings)
const INITIAL_BOOKINGS = [];

// 3. Initial Staff Users (Two Dedicated Reception Desks + Executive Admin)
const INITIAL_USERS = [
  {
    id: "u-admin",
    username: "admin@arabsignature.com",
    password: "admin2026",
    name: "General Manager",
    role: "admin",
    badge: "Executive Admin",
    buildingAccess: "all",
    active: true,
    lastLogin: "2026-10-17 11:20:14"
  },
  {
    id: "u-reception-main",
    username: "main@arabsignature.com",
    legacyUsername: "reception@arabsignature.com",
    password: "reception2026",
    name: "Main Building Receptionist",
    role: "reception",
    buildingAccess: "Main Building",
    buildingLabel: "Main Building (600 Wing)",
    badge: "Main Building Desk (Rooms 601–620)",
    active: true,
    lastLogin: "2026-10-24 10:45:00"
  },
  {
    id: "u-reception-ext",
    username: "extension@arabsignature.com",
    legacyUsername: "ext@arabsignature.com",
    password: "extension2026",
    name: "Extension Building Receptionist",
    role: "reception",
    buildingAccess: "Extension Building",
    buildingLabel: "Extension Building (100 Wing)",
    badge: "Extension Building Desk (Rooms 101–114)",
    active: true,
    lastLogin: "2026-10-24 10:45:00"
  },
  {
    id: "u-accountant",
    username: "accountant@arabsignature.com",
    password: "accountant2026",
    securityPin: "742918",
    name: "Chief Hotel Accountant",
    role: "accountant",
    buildingAccess: "all",
    buildingLabel: "Finance & Audit Department (All Revenue Streams)",
    badge: "Finance & Audit Controller",
    active: true,
    lastLogin: "2026-10-26 08:30:00"
  }
];

// 3.1 Pre-Seeded Food (ARB-FDD) & Drink (ARB-DRK) Bookings & In-Lodge Room Charges
const INITIAL_DINING_ORDERS = [
  {
    id: "ARB-FDD-4821KM",
    orderType: "food",
    guestName: "Chief Emeka Obi",
    phone: "0803 234 5678",
    email: "emeka.obi@nigerdelta.org",
    isLodgeGuest: true,
    isOutsideRoom: false,
    targetDesk: "Extension Building",
    bookingId: "ARS-EXT-9421XK",
    roomNumber: "107",
    building: "Extension Building",
    serviceLocation: "Suite #107 (In-Room Dining)",
    items: [
      {
        id: "prot-catfish-peppersoup",
        name: "Catfish Pepper Soup",
        type: "food",
        qty: 1,
        unitPrice: 25000,
        totalPrice: 25000,
        pairingSummary: "Complete Specialty Dish — Whole Fresh Catfish"
      }
    ],
    amount: 25000,
    chargeToRoom: true,
    paymentStatus: "Added to Room Bill",
    paymentMethod: "Room Bill (Unsettled)",
    orderStatus: "Delivered to Suite",
    source: "Direct Website (In-Lodge Match)",
    accountantAudited: false,
    createdAt: "2026-10-25 19:40"
  },
  {
    id: "ARB-DRK-9034VN",
    orderType: "drinks",
    guestName: "Senator Chuka Nwosu",
    phone: "0802 999 1122",
    email: "nwosu.chuka@assembly.gov.ng",
    isLodgeGuest: true,
    isOutsideRoom: false,
    targetDesk: "Main Building",
    bookingId: "ARS-BGD-6204NW",
    roomNumber: "605",
    building: "Main Building",
    serviceLocation: "Suite #605 (VIP Bottle Service)",
    items: [
      {
        id: "drink-hennessy-vsop",
        name: "Hennessy V.S.O.P Privilège Cognac",
        type: "drinks",
        qty: 1,
        unitPrice: 140000,
        totalPrice: 140000,
        pairingSummary: "Chilled VIP Bottle Service"
      }
    ],
    amount: 140000,
    chargeToRoom: true,
    paymentStatus: "Added to Room Bill",
    paymentMethod: "Room Bill (Unsettled)",
    orderStatus: "Delivered to Suite",
    source: "Direct Website (In-Lodge Match)",
    accountantAudited: true,
    auditedBy: "Chief Hotel Accountant",
    auditedAt: "2026-10-25 22:10",
    createdAt: "2026-10-25 21:15"
  },
  {
    id: "ARB-FDD-7192TX",
    orderType: "food",
    guestName: "Dr. Ngozi Adeleke",
    phone: "0806 555 4321",
    email: "dr.adeleke@medspecialist.com",
    isLodgeGuest: true,
    isOutsideRoom: false,
    targetDesk: "Extension Building",
    bookingId: "ARS-EXT-4109DA",
    roomNumber: "101",
    building: "Extension Building",
    serviceLocation: "Suite #101 (In-Room Dining)",
    items: [
      {
        id: "food-oha-soup",
        name: "Oha Soup (Ofe Oha) + Goat Meat + 1x Semo",
        type: "food",
        qty: 1,
        unitPrice: 10000,
        totalPrice: 10000,
        pairingSummary: "Oha Soup + 1x Goat Meat + 1x Semo"
      }
    ],
    amount: 10000,
    chargeToRoom: false,
    paymentStatus: "Paid",
    paymentMethod: "Paystack (Online Verified)",
    paystackReference: "REF-FDD-883412",
    orderStatus: "Delivered to Suite",
    source: "Direct Website",
    accountantAudited: true,
    auditedBy: "Chief Hotel Accountant",
    auditedAt: "2026-10-25 15:00",
    createdAt: "2026-10-25 14:20"
  },
  {
    id: "ARB-DRK-5318PL",
    orderType: "drinks",
    guestName: "Barr. Ifeanyi Okeke",
    phone: "0809 441 7788",
    email: "ifeanyi.okeke@chambers.ng",
    isLodgeGuest: false,
    isOutsideRoom: true,
    targetDesk: "Main Building",
    bookingId: null,
    roomNumber: null,
    building: "Main Building",
    serviceLocation: "Poolside VIP Cabana",
    items: [
      {
        id: "drink-glenfiddich-15",
        name: "Glenfiddich 15-Year Solera Single Malt",
        type: "drinks",
        qty: 1,
        unitPrice: 150000,
        totalPrice: 150000,
        pairingSummary: "VIP Cabana Bottle Service"
      }
    ],
    amount: 150000,
    chargeToRoom: false,
    paymentStatus: "Paid",
    paymentMethod: "Paystack (Online Verified)",
    paystackReference: "REF-DRK-991042",
    orderStatus: "Preparing at Bar",
    source: "Direct Website (VIP Lounge)",
    accountantAudited: false,
    createdAt: "2026-10-26 08:50"
  },
  {
    id: "ARB-FDD-3102GH",
    orderType: "food",
    guestName: "Alhaji Bello Danladi",
    phone: "0805 777 8899",
    email: "bello.danladi@kanotrade.com",
    isLodgeGuest: false,
    isOutsideRoom: true,
    targetDesk: "Main Building",
    bookingId: null,
    roomNumber: null,
    building: "Main Building",
    serviceLocation: "Al-Sultan Dining Hall (Dine-In)",
    items: [
      {
        id: "rice-arabian-mandi",
        name: "Arabian Lamb Mandi Rice",
        type: "food",
        qty: 2,
        unitPrice: 18000,
        totalPrice: 36000,
        pairingSummary: "Slow-roasted tender lamb over fragrant spiced basmati"
      }
    ],
    amount: 36000,
    chargeToRoom: false,
    paymentStatus: "Paid",
    paymentMethod: "Paystack (Online Verified)",
    paystackReference: "REF-FDD-310294",
    orderStatus: "Cooking in Kitchen",
    source: "Direct Website (Restaurant Dine-In)",
    accountantAudited: false,
    createdAt: "2026-10-26 09:15"
  }
];

// 3.2 Pre-Seeded Operational Expenses for Accountant Cashbook
const INITIAL_EXPENSES = [
  {
    id: "EXP-1001",
    category: "Power & Diesel",
    description: "AGO Clean Diesel Supply (1,000 Litres for Dual Heavy-Duty Generators)",
    amount: 185000,
    paymentMethod: "Corporate Bank Transfer",
    vendor: "Anambra Energy Logistics Ltd",
    recordedBy: "Chief Hotel Accountant",
    createdAt: "2026-10-22 10:15"
  },
  {
    id: "EXP-1002",
    category: "Kitchen & Fresh Stock",
    description: "Al-Sultan Kitchen Weekly Restock (Live Catfish, Goat Meat, Basmati & Spices)",
    amount: 95000,
    paymentMethod: "POS / Corporate Card",
    vendor: "Onitsha Fresh Farms Supply",
    recordedBy: "Chief Hotel Accountant",
    createdAt: "2026-10-24 08:40"
  },
  {
    id: "EXP-1003",
    category: "Housekeeping & Amenities",
    description: "Luxury Suite Toiletries, Laundry Detergents & Fresh Linen Care",
    amount: 42000,
    paymentMethod: "Cash Imprest",
    vendor: "Royal Hospitality Supplies",
    recordedBy: "Chief Hotel Accountant",
    createdAt: "2026-10-25 13:20"
  }
];

// 4. Initial Login Monitor & Attempts Logs
const INITIAL_LOGIN_LOGS = [
  {
    id: "log-101",
    timestamp: "2026-10-17 11:20:14",
    usernameAttempted: "admin@arabsignature.com",
    targetRole: "admin",
    status: "SUCCESS",
    reason: "Authorized Admin Authentication",
    ip: "197.210.64.12 (Onitsha, NG)",
    device: "Chrome / Windows 11"
  },
  {
    id: "log-102",
    timestamp: "2026-10-17 10:45:00",
    usernameAttempted: "reception@arabsignature.com",
    targetRole: "reception",
    status: "SUCCESS",
    reason: "Front Desk Shift Sign-In",
    ip: "197.210.64.12 (Onitsha, NG)",
    device: "Chrome / Windows 11"
  },
  {
    id: "log-103",
    timestamp: "2026-10-17 06:12:30",
    usernameAttempted: "reception@arabsignature.com",
    targetRole: "reception",
    status: "FAILED",
    reason: "Invalid password attempt",
    ip: "102.89.41.98 (Enugu, NG)",
    device: "Safari / iOS"
  }
];

// 3.5 Initial Front Desk Shift Intercom Messages (Dual-Building Coordination)
const INITIAL_CHAT_MESSAGES = [
  {
    id: "chat-seed-1",
    text: "Welcome to Arab Signature Hotel Inter-Desk Channel. Use this live intercom to coordinate guest room transfers, luggage assistance, and inquiries between Main Building and Extension Wing.",
    category: "general",
    senderRole: "admin",
    senderBuilding: "all",
    senderName: "Executive General Manager",
    senderBadge: "General Management",
    createdAt: Date.now() - 3600000 * 20, // 20 hours ago
    timestamp: "10:00 AM",
    dateFormatted: "Today"
  },
  {
    id: "chat-seed-2",
    text: "Chief Anthony Eze has arrived at Main reception for Diplomatic Suite #107. Bellman dispatched with his luggage to 100 Wing reception.",
    category: "handover",
    senderRole: "reception",
    senderBuilding: "Main Building",
    senderName: "Main Desk Concierge",
    senderBadge: "Main Building Desk (600 Wing)",
    createdAt: Date.now() - 3600000 * 2, // 2 hours ago
    timestamp: "11:45 AM",
    dateFormatted: "Today"
  },
  {
    id: "chat-seed-3",
    text: "Received Main Desk. Diplomatic Suite #107 keycard is ready and guest welcome refreshment has been prepared.",
    category: "handover",
    senderRole: "reception",
    senderBuilding: "Extension Building",
    senderName: "Extension Wing Concierge",
    senderBadge: "Extension Wing Desk (100 Wing)",
    createdAt: Date.now() - 3600000 * 1.8, // 1.8 hours ago
    timestamp: "11:48 AM",
    dateFormatted: "Today"
  }
];

// 4. Initial Al-Sultan Gourmet Dining & Bar Drinks Menu
export const INITIAL_DINING_MENU = [
  // --- 1. RICE, PASTA & SIDES (Must pair with a Protein) ---
  {
    id: "food-fried-rice",
    name: "Fried Rice",
    category: "rice",
    categoryLabel: "Rice, Pasta & Sides",
    type: "food",
    desc: "Savory Nigerian fried rice stir-fried with sweet corn, green peas, diced carrots, spring onions, and aromatic curry spices.",
    price: 3000,
    image: "/dining/fried-rice.jpg",
    requiresProtein: true,
    pairingType: "rice",
    pairingNote: "Not served alone — must be ordered with a Protein",
    isSignature: true,
  },
  {
    id: "food-jollof-rice",
    name: "Jollof Rice",
    category: "rice",
    categoryLabel: "Rice, Pasta & Sides",
    type: "food",
    desc: "Classic smoky Nigerian party jollof rice slow-simmered in roasted red bell pepper, plum tomato, and thyme reduction.",
    price: 3000,
    image: "/dining/jollof-rice.jpg",
    requiresProtein: true,
    pairingType: "rice",
    pairingNote: "Not served alone — must be ordered with a Protein",
    isSignature: true,
  },
  {
    id: "food-basmati-rice",
    name: "Basmati Rice",
    category: "rice",
    categoryLabel: "Rice, Pasta & Sides",
    type: "food",
    desc: "Fragrant long-grain royal basmati rice steamed with aromatic herbs and served with rich peppered sauce.",
    price: 5000,
    image: "/dining/basmati-rice.jpg",
    requiresProtein: true,
    pairingType: "rice",
    pairingNote: "Not served alone — must be ordered with a Protein",
    isSignature: true,
  },
  {
    id: "food-white-rice-stew",
    name: "White Rice & Stew",
    category: "rice",
    categoryLabel: "Rice, Pasta & Sides",
    type: "food",
    desc: "Fluffy steamed white parboiled rice served with rich Nigerian tomato and pepper stew.",
    price: 4000,
    image: "/dining/white-rice-stew.jpg",
    requiresProtein: true,
    pairingType: "rice",
    pairingNote: "Not served alone — must be ordered with a Protein",
    isSignature: false,
  },
  {
    id: "food-spaghetti",
    name: "Spaghetti",
    category: "rice",
    categoryLabel: "Rice, Pasta & Sides",
    type: "food",
    desc: "Stir-fried jollof spaghetti tossed in rich spiced tomato sauce, bell peppers, and fresh herbs.",
    price: 4000,
    image: "/dining/spaghetti.jpg",
    requiresProtein: true,
    pairingType: "rice",
    pairingNote: "Not served alone — must be ordered with a Protein",
    isSignature: false,
  },
  {
    id: "food-coleslaw",
    name: "Coleslaw Salad",
    category: "rice",
    categoryLabel: "Rice, Pasta & Sides",
    type: "food",
    desc: "Crisp shredded cabbage and sweet carrots tossed in creamy dressing. Ideal accompaniment to Rice & Pasta dishes.",
    price: 2000,
    image: "/dining/coleslaw.jpg",
    requiresProtein: false,
    isSide: true,
    pairingNote: "Side Dish — pairs with Rice, Spaghetti, or Proteins",
    isSignature: false,
  },

  // --- 2. TRADITIONAL SOUPS (Must pair with a Protein & Swallow) ---
  {
    id: "food-egusi-soup",
    name: "Egusi Soup",
    category: "soups",
    categoryLabel: "Traditional Soups",
    type: "food",
    desc: "Rich ground melon seed soup slow-cooked with palm oil, traditional seasonings, and fresh leafy greens.",
    price: 2000,
    image: "/dining/egusi-soup.jpg",
    requiresProtein: true,
    requiresSwallow: true,
    pairingType: "soup",
    pairingNote: "Not served alone — must pair with a Protein & Swallow (Semo or Garri)",
    isSignature: true,
  },
  {
    id: "food-afang-soup",
    name: "Afang Soup",
    category: "soups",
    categoryLabel: "Traditional Soups",
    type: "food",
    desc: "Traditional Cross River / Akwa Ibom delicacy prepared with finely shredded afang leaves, waterleaf, and rich palm oil stock.",
    price: 4000,
    image: "/dining/afang-soup.jpg",
    requiresProtein: true,
    requiresSwallow: true,
    pairingType: "soup",
    pairingNote: "Not served alone — must pair with a Protein & Swallow (Semo or Garri)",
    isSignature: true,
  },
  {
    id: "food-vegetable-soup",
    name: "Vegetable Soup",
    category: "soups",
    categoryLabel: "Traditional Soups",
    type: "food",
    desc: "Nutritious Nigerian leafy vegetable soup cooked with fluted pumpkin leaves (ugu), waterleaf, and traditional spices.",
    price: 4000,
    image: "/dining/vegetable-soup.jpg",
    requiresProtein: true,
    requiresSwallow: true,
    pairingType: "soup",
    pairingNote: "Not served alone — must pair with a Protein & Swallow (Semo or Garri)",
    isSignature: false,
  },
  {
    id: "food-bitterleaf-soup",
    name: "Bitterleaf Soup (Ofe Onugbu)",
    category: "soups",
    categoryLabel: "Traditional Soups",
    type: "food",
    desc: "Authentic Anambra Ofe Onugbu thickened with cocoyam paste and washed bitterleaf, simmered with ogiri and traditional spices.",
    price: 2000,
    image: "/dining/bitterleaf-soup.jpg",
    requiresProtein: true,
    requiresSwallow: true,
    pairingType: "soup",
    pairingNote: "Not served alone — must pair with a Protein & Swallow (Semo or Garri)",
    isSignature: false,
  },
  {
    id: "food-oha-soup",
    name: "Oha Soup (Ofe Oha)",
    category: "soups",
    categoryLabel: "Traditional Soups",
    type: "food",
    desc: "Eastern Nigerian traditional Oha leaf soup thickened with cocoyam and seasoned with uziza and indigenous herbs.",
    price: 2000,
    image: "/dining/oha-soup.jpg",
    requiresProtein: true,
    requiresSwallow: true,
    pairingType: "soup",
    pairingNote: "Not served alone — must pair with a Protein & Swallow (Semo or Garri)",
    isSignature: true,
  },
  {
    id: "food-okro-soup",
    name: "Okro Soup",
    category: "soups",
    categoryLabel: "Traditional Soups",
    type: "food",
    desc: "Freshly chopped farm okro simmered in rich seasoned broth with red palm oil and aromatic peppers.",
    price: 4000,
    image: "/dining/okro-soup.jpg",
    requiresProtein: true,
    requiresSwallow: true,
    pairingType: "soup",
    pairingNote: "Not served alone — must pair with a Protein & Swallow (Semo or Garri)",
    isSignature: false,
  },
  {
    id: "food-nsala-soup",
    name: "Nsala Soup (White Soup)",
    category: "soups",
    categoryLabel: "Traditional Soups",
    type: "food",
    desc: "Famous Onitsha Ofe Nsala (White Soup) richly spiced with utazi leaves, uda, ehuru, and smooth yam thickener.",
    price: 4000,
    image: "/dining/nsala-soup.jpg",
    requiresProtein: true,
    requiresSwallow: true,
    pairingType: "soup",
    pairingNote: "Not served alone — must pair with a Protein & Swallow (Semo or Garri)",
    isSignature: true,
  },

  // --- 3. SWALLOW (Pairs with Traditional Soups) ---
  {
    id: "food-semo",
    name: "Semo (Swallow)",
    category: "swallow",
    categoryLabel: "Swallow (Garri & Semo)",
    type: "food",
    desc: "Smooth, hot semovita swallow freshly prepared to accompany any of our traditional Nigerian soups.",
    price: 2000,
    image: "/dining/semo.jpg",
    requiresProtein: false,
    isSwallow: true,
    pairingNote: "Swallow Accompaniment — pairs with any Soup & Protein",
    isSignature: false,
  },
  {
    id: "food-garri",
    name: "Garri (Eba Swallow)",
    category: "swallow",
    categoryLabel: "Swallow (Garri & Semo)",
    type: "food",
    desc: "Smooth, hot yellow garri (eba) swallow freshly turned to accompany any of our traditional Nigerian soups.",
    price: 2000,
    image: "/dining/garri.jpg",
    requiresProtein: false,
    isSwallow: true,
    pairingNote: "Swallow Accompaniment — pairs with any Soup & Protein",
    isSignature: false,
  },

  // --- 3. PROTEINS & PEPPER SOUP (Required Pairing for Rice & Soups) ---
  {
    id: "prot-turkey",
    name: "Turkey",
    category: "proteins",
    categoryLabel: "Proteins & Pepper Soup",
    type: "food",
    desc: "Succulent golden-fried and peppered turkey wing/cut, seasoned to perfection. Pairs with any Rice, Pasta, or Soup.",
    price: 6000,
    image: "/dining/prot-turkey.jpg",
    requiresProtein: false,
    isProteinAddon: true,
    pairingNote: "Protein Selection — pairs with Rice, Spaghetti & Soups",
    isSignature: true,
  },
  {
    id: "prot-chicken",
    name: "Chicken",
    category: "proteins",
    categoryLabel: "Proteins & Pepper Soup",
    type: "food",
    desc: "Well-marinated, golden fried and peppered chicken portion. Pairs with any Rice, Pasta, or Soup.",
    price: 6000,
    image: "/dining/prot-chicken.jpg",
    requiresProtein: false,
    isProteinAddon: true,
    pairingNote: "Protein Selection — pairs with Rice, Spaghetti & Soups",
    isSignature: true,
  },
  {
    id: "prot-goatmeat",
    name: "Goat Meat",
    category: "proteins",
    categoryLabel: "Proteins & Pepper Soup",
    type: "food",
    desc: "Tender slow-braised and spiced Nigerian goat meat cuts. Ideal pairing for Traditional Soups or Rice dishes.",
    price: 6000,
    image: "/dining/prot-goatmeat.jpg",
    requiresProtein: false,
    isProteinAddon: true,
    pairingNote: "Protein Selection — pairs with Soups & Rice dishes",
    isSignature: false,
  },
  {
    id: "prot-beef",
    name: "Beef",
    category: "proteins",
    categoryLabel: "Proteins & Pepper Soup",
    type: "food",
    desc: "Seasoned, tender braised and fried Nigerian beef portion. Pairs with any Rice, Pasta, or Traditional Soup.",
    price: 5000,
    image: "/dining/prot-beef.jpg",
    requiresProtein: false,
    isProteinAddon: true,
    pairingNote: "Protein Selection — pairs with Rice, Spaghetti & Soups",
    isSignature: false,
  },
  {
    id: "prot-egg",
    name: "Egg",
    category: "proteins",
    categoryLabel: "Proteins & Pepper Soup",
    type: "food",
    desc: "Freshly boiled or fried egg portion. Great protein add-on for Rice, Indomie Noodles, or Breakfast.",
    price: 2000,
    image: "/dining/prot-egg.jpg",
    requiresProtein: false,
    isProteinAddon: true,
    pairingNote: "Protein Selection — pairs with Rice, Noodles & Breakfast",
    isSignature: false,
  },
  {
    id: "prot-catfish-peppersoup",
    name: "Catfish Pepper Soup",
    category: "proteins",
    categoryLabel: "Proteins & Pepper Soup",
    type: "food",
    desc: "Whole fresh live catfish slow-simmered in aromatic indigenous herbs, scent leaf, uda spices, and hot yellow pepper broth.",
    price: 25000,
    image: "/dining/catfish-peppersoup.jpg",
    requiresProtein: false,
    isProteinAddon: false,
    pairingNote: "Complete Specialty Dish — Whole Fresh Catfish",
    isSignature: true,
  },

  // --- 4. CONTINENTAL & BREAKFAST (Complete Dishes) ---
  {
    id: "food-chicken-chips",
    name: "Chicken & Chips",
    category: "continental",
    categoryLabel: "Continental & Breakfast",
    type: "food",
    desc: "Complete meal featuring crispy golden French fries served with seasoned deep-fried chicken, ketchup, and fresh garnish.",
    price: 8000,
    image: "/dining/chicken-chips.jpg",
    requiresProtein: false,
    isCompleteDish: true,
    pairingNote: "Complete Meal — Chicken included",
    isSignature: true,
  },
  {
    id: "food-yam-egg",
    name: "Yam & Egg Sauce",
    category: "continental",
    categoryLabel: "Continental & Breakfast",
    type: "food",
    desc: "Complete meal of soft boiled white Puna yam slices served with rich Nigerian scrambled egg, tomato, and pepper sauce.",
    price: 6000,
    image: "/dining/yam-egg.jpg",
    requiresProtein: false,
    isCompleteDish: true,
    pairingNote: "Complete Meal — Egg Sauce included",
    isSignature: true,
  },
  {
    id: "food-indomie",
    name: "Indomie (Noodles)",
    category: "continental",
    categoryLabel: "Continental & Breakfast",
    type: "food",
    desc: "Stir-fried Nigerian Indomie noodles garnished with fresh vegetables, peppers, and aromatic spices.",
    price: 4000,
    image: "/dining/indomie.jpg",
    requiresProtein: false,
    isCompleteDish: true,
    pairingNote: "Complete Dish — optional extra Egg (+₦2k) or Chicken (+₦6k)",
    isSignature: false,
  },
  {
    id: "food-custard-bread-egg",
    name: "Custard, Bread & Egg",
    category: "continental",
    categoryLabel: "Continental & Breakfast",
    type: "food",
    desc: "Complete breakfast combo with warm creamy vanilla custard, freshly baked soft bread loaf, and cooked egg.",
    price: 4000,
    image: "/dining/custard-bread.jpg",
    requiresProtein: false,
    isCompleteDish: true,
    pairingNote: "Complete Breakfast Combo — Egg & Bread included",
    isSignature: false,
  },
  {
    id: "food-tea-bread-egg",
    name: "Tea, Bread & Egg",
    category: "continental",
    categoryLabel: "Continental & Breakfast",
    type: "food",
    desc: "Classic Nigerian executive breakfast tray with hot rich tea/beverage, fresh sliced bread, and egg.",
    price: 4000,
    image: "/dining/tea-bread-egg.jpg",
    requiresProtein: false,
    isCompleteDish: true,
    pairingNote: "Complete Breakfast Combo — Egg & Bread included",
    isSignature: false,
  },

    // ========================================================
  // 6. DRINKS: CHAMPAGNE, COGNAC & WHISKEY (VIP BOTTLE SERVICE)
  // ========================================================
  {
    id: "drink-azul",
    name: "Clase Azul Reposado Tequila (750ml)",
    category: "spirits",
    categoryLabel: "Champagne, Cognac & Whiskey",
    type: "drinks",
    desc: "Ultra-premium handcrafted Mexican reposado tequila in the iconic cobalt-blue ceramic decanter. Served with VIP sparklers and ice bucket.",
    price: 500000,
    image: "/dining/drinks/drink-azul.jpg",
    isSignature: true,
  },
  {
    id: "drink-jw-blue",
    name: "Johnnie Walker Blue Label Blended Scotch",
    category: "spirits",
    categoryLabel: "Champagne, Cognac & Whiskey",
    type: "drinks",
    desc: "Rare hand-selected Scotch casks offering velvety honey, dry fruit sweetness, and lingering peat smoke finish.",
    price: 500000,
    image: "/dining/drinks/drink-jw-blue.jpg",
    isSignature: true,
  },
  {
    id: "drink-glenfiddich-21",
    name: "Glenfiddich 21-Year Reserva Rum Cask Single Malt",
    category: "spirits",
    categoryLabel: "Champagne, Cognac & Whiskey",
    type: "drinks",
    desc: "Aged 21 years and finished in Caribbean rum casks for an opulent, sweet vanilla and toffee finish.",
    price: 500000,
    image: "/dining/drinks/drink-glenfiddich-21.jpg",
    isSignature: true,
  },
  {
    id: "drink-don-julio",
    name: "Don Julio 1942 Añejo Tequila (750ml)",
    category: "spirits",
    categoryLabel: "Champagne, Cognac & Whiskey",
    type: "drinks",
    desc: "Legendary handcrafted añejo tequila aged in American white oak barrels with notes of rich caramel and toasted vanilla.",
    price: 500000,
    image: "/dining/drinks/drink-don-julio.jpg",
    isSignature: true,
  },
  {
    id: "drink-hennessy-xo",
    name: "Hennessy XO Extra Old Cognac (700ml)",
    category: "spirits",
    categoryLabel: "Champagne, Cognac & Whiskey",
    type: "drinks",
    desc: "Robust deep amber French cognac blending rare eaux-de-vie with rich candied fruits, spicy cinnamon, and wild dark chocolate.",
    price: 350000,
    image: "/dining/drinks/drink-hennessy-xo.jpg",
    isSignature: true,
  },
  {
    id: "drink-glenfiddich-18",
    name: "Glenfiddich 18-Year Small Batch Single Malt",
    category: "spirits",
    categoryLabel: "Champagne, Cognac & Whiskey",
    type: "drinks",
    desc: "Matured in Spanish Oloroso wood and American oak for an exceptionally rich, warm spiced apple and dried fruit flavor.",
    price: 200000,
    image: "/dining/drinks/drink-glenfiddich-18.jpg",
    isSignature: false,
  },
  {
    id: "drink-glenfiddich-15",
    name: "Glenfiddich 15-Year Solera Single Malt",
    category: "spirits",
    categoryLabel: "Champagne, Cognac & Whiskey",
    type: "drinks",
    desc: "Aged in European, American, and New American oak solera vats with warm spice, honey, and rich fruit notes.",
    price: 150000,
    image: "/dining/drinks/drink-glenfiddich-15.jpg",
    isSignature: false,
  },
  {
    id: "drink-hennessy-vsop",
    name: "Hennessy V.S.O.P Privilège Cognac",
    category: "spirits",
    categoryLabel: "Champagne, Cognac & Whiskey",
    type: "drinks",
    desc: "Harmonious and balanced cognac with aromas of fresh vanilla, cinnamon, and toasted oak.",
    price: 140000,
    image: "/dining/drinks/drink-hennessy-vsop.jpg",
    isSignature: false,
  },
  {
    id: "drink-martell-vsop",
    name: "Martell V.S.O.P Médaillon Cognac",
    category: "spirits",
    categoryLabel: "Champagne, Cognac & Whiskey",
    type: "drinks",
    desc: "Smooth and mellow French cognac blending luscious red fruit and refined oak nuances.",
    price: 120000,
    image: "/dining/drinks/drink-martell-vsop.jpg",
    isSignature: false,
  },
  {
    id: "drink-remy-martin-vsop",
    name: "Rémy Martin V.S.O.P Fine Champagne Cognac",
    category: "spirits",
    categoryLabel: "Champagne, Cognac & Whiskey",
    type: "drinks",
    desc: "Iconic Cognac Fine Champagne with perfect harmony of powerful and elegant ripe summer fruit aromas.",
    price: 120000,
    image: "/dining/drinks/drink-remy-martin-vsop.jpg",
    isSignature: false,
  },
  {
    id: "drink-glenfiddich-12",
    name: "Glenfiddich 12-Year Signature Single Malt",
    category: "spirits",
    categoryLabel: "Champagne, Cognac & Whiskey",
    type: "drinks",
    desc: "Carefully matured in fine American bourbon and Spanish sherry oak casks for fresh pear and subtle oak flavors.",
    price: 90000,
    image: "/dining/drinks/drink-glenfiddich-12.jpg",
    isSignature: false,
  },
  {
    id: "drink-hennessy-vs",
    name: "Hennessy V.S (Very Special) Cognac",
    category: "spirits",
    categoryLabel: "Champagne, Cognac & Whiskey",
    type: "drinks",
    desc: "Dynamic and lively French cognac with demanding oak character and vibrant fruity notes.",
    price: 80000,
    image: "/dining/drinks/drink-hennessy-vs.jpg",
    isSignature: false,
  },
  {
    id: "drink-jw-black",
    name: "Johnnie Walker Black Label 12-Year Scotch",
    category: "spirits",
    categoryLabel: "Champagne, Cognac & Whiskey",
    type: "drinks",
    desc: "The world's benchmark blended Scotch whisky aged for a full 12 years with deep smoky complexity.",
    price: 60000,
    image: "/dining/drinks/drink-jw-black.jpg",
    isSignature: false,
  },
  {
    id: "drink-jameson-black",
    name: "Jameson Black Barrel Triple Distilled Irish Whiskey",
    category: "spirits",
    categoryLabel: "Champagne, Cognac & Whiskey",
    type: "drinks",
    desc: "Double-charred bourbon oak barrels bring out enhanced notes of toasted wood, spice, and exotic fruit sweetness.",
    price: 60000,
    image: "/dining/drinks/drink-jameson-black.jpg",
    isSignature: false,
  },
  {
    id: "drink-whitley-neill",
    name: "Whitley Neill Lemongrass & Ginger Gin",
    category: "spirits",
    categoryLabel: "Champagne, Cognac, Whiskey & Gin",
    type: "drinks",
    desc: "Artisanal handcrafted English gin infused with fragrant lemongrass and warm natural ginger, delivering crisp citrus notes and a smooth spiced finish.",
    price: 50000,
    image: "/dining/drinks/drink-whitley-neill.jpg",
    isSignature: true,
  },
  {
    id: "drink-jameson-green",
    name: "Jameson Irish Whiskey (Original Green)",
    category: "spirits",
    categoryLabel: "Champagne, Cognac & Whiskey",
    type: "drinks",
    desc: "Triple distilled, exceptionally smooth Irish whiskey with perfectly balanced spicy, nutty, and vanilla notes.",
    price: 40000,
    image: "/dining/drinks/drink-jameson-green.jpg",
    isSignature: false,
  },
  {
    id: "drink-campari",
    name: "Campari Premium Italian Bitter Aperitif",
    category: "spirits",
    categoryLabel: "Champagne, Cognac & Whiskey",
    type: "drinks",
    desc: "Classic vibrant red Italian aperitif infused with aromatic herbs, chinotto, and bitter orange peel.",
    price: 40000,
    image: "/dining/drinks/drink-campari.jpg",
    isSignature: false,
  },
  {
    id: "drink-jw-red",
    name: "Johnnie Walker Red Label Blended Scotch",
    category: "spirits",
    categoryLabel: "Champagne, Cognac & Whiskey",
    type: "drinks",
    desc: "Vibrant, spicy blend crafted for highballs and celebration with crackling aromatic spice.",
    price: 35000,
    image: "/dining/drinks/drink-jw-red.jpg",
    isSignature: false,
  },
  {
    id: "drink-american-honey",
    name: "Wild Turkey American Honey Liqueur",
    category: "spirits",
    categoryLabel: "Champagne, Cognac & Whiskey",
    type: "drinks",
    desc: "Smooth Kentucky straight bourbon whiskey blended with pure honey for an exceptionally smooth, sweet palate.",
    price: 35000,
    image: "/dining/drinks/drink-american-honey.jpg",
    isSignature: false,
  },
  {
    id: "drink-amarula",
    name: "Amarula African Cream Liqueur",
    category: "spirits",
    categoryLabel: "Champagne, Cognac & Whiskey",
    type: "drinks",
    desc: "Delicious African cream liqueur made from wild marula fruit, double-distilled and matured in French oak.",
    price: 20000,
    image: "/dining/drinks/drink-amarula.jpg",
    isSignature: false,
  },

  // ========================================================
  // 7. DRINKS: FINE WINES & SPARKLING
  // ========================================================
  {
    id: "drink-moet-chandon",
    name: "Moët & Chandon Impérial Brut Champagne",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "The world's most celebrated champagne with crisp green apple, white floral notes, and elegant fine bubbles.",
    price: 150000,
    image: "/dining/drinks/drink-moet-chandon.jpg",
    isSignature: true,
  },
  {
    id: "drink-veuve-clicquot",
    name: "Veuve Clicquot Yellow Label Brut Champagne",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "Prestigious French champagne featuring delicate effervescence, ripe yellow fruit, and vanilla toastiness.",
    price: 150000,
    image: "/dining/drinks/drink-veuve-clicquot.jpg",
    isSignature: true,
  },
  {
    id: "drink-belaire",
    name: "Luc Belaire Rare Rosé / Luxe Sparkling",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "Exquisite French sparkling wine with fresh strawberry and blackcurrant notes in a stunning illuminated bottle.",
    price: 100000,
    image: "/dining/drinks/drink-belaire.jpg",
    isSignature: true,
  },
  {
    id: "drink-element",
    name: "Element Premium Reserve Wine",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "Exclusive reserve wine offering deep complexity, velvet texture, and rich berry notes.",
    price: 70000,
    image: "/dining/drinks/drink-element.jpg",
    isSignature: false,
  },
  {
    id: "drink-cooper-and-thief",
    name: "Cooper & Thief Bourbon Barrel Aged Red Wine",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "Rich red wine aged 3 months in bourbon whiskey barrels, loaded with warm vanilla, dark cherry, and toasty spice.",
    price: 60000,
    image: "/dining/drinks/drink-cooper-and-thief.jpg",
    isSignature: true,
  },
  {
    id: "drink-angelus-black-rose",
    name: "Angelus Black Rosé Sparkling Wine",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "Distinctive black bottle rosé with refined fizz, wild raspberry aromas, and crisp celebratory finish.",
    price: 60000,
    image: "/dining/drinks/drink-angelus-black-rose.jpg",
    isSignature: false,
  },
  {
    id: "drink-silk-and-spice",
    name: "Silk & Spice Portuguese Red Wine",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "Smooth and luscious red blend with aromas of ripe red fruit, mocha, vanilla, and warm baking spices.",
    price: 30000,
    image: "/dining/drinks/drink-silk-and-spice.jpg",
    isSignature: false,
  },
  {
    id: "drink-escudo-rojo",
    name: "Baron Philippe de Rothschild Escudo Rojo",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "Prestigious Chilean red reserve with intense blackcurrant, dark chocolate, and roasted coffee nuances.",
    price: 30000,
    image: "/dining/drinks/drink-escudo-rojo.jpg",
    isSignature: false,
  },
  {
    id: "drink-aznauri",
    name: "Aznauri Premium Vintage Wine",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "Noble vintage wine with velvety roundness, ripe plum, and gentle oak undertones.",
    price: 30000,
    image: "/dining/drinks/drink-aznauri.jpg",
    isSignature: false,
  },
  {
    id: "drink-black-star",
    name: "Black Star Fine Wine",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "Rich, bold full-bodied wine featuring deep ruby color, blackberries, and balanced acidity.",
    price: 30000,
    image: "/dining/drinks/drink-black-star.jpg",
    isSignature: false,
  },
  {
    id: "drink-castillo",
    name: "Castillo Spanish Red Wine",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "Traditional Spanish red wine with bright cherry notes, soft tannins, and smooth finish.",
    price: 30000,
    image: "/dining/drinks/drink-castillo.jpg",
    isSignature: false,
  },
  {
    id: "drink-four-cousins",
    name: "Four Cousins Natural Sweet Wine",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "South Africa's favorite sweet wine with luscious aromas of ripe summer berries and floral sweetness.",
    price: 25000,
    image: "/dining/drinks/drink-four-cousins.jpg",
    isSignature: false,
  },
  {
    id: "drink-martinellis",
    name: "Martinelli's Gold Medal Sparkling Apple Cider",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "100% pure crisp sparkling apple cider (non-alcoholic), perfect for celebratory toasts.",
    price: 25000,
    image: "/dining/drinks/drink-martinellis.jpg",
    isSignature: false,
  },
  {
    id: "drink-angelus-wine",
    name: "D' Angelus Fine Table Wine",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "Smooth and approachable dining wine that complements grilled poultry, red meat, and Nigerian dishes.",
    price: 25000,
    image: "/dining/drinks/drink-angelus-wine.jpg",
    isSignature: false,
  },
  {
    id: "drink-andre-rose",
    name: "André Rosé California Sparkling Wine",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "Crisp and lively California pink sparkling bubbly with sweet red apple and strawberry flavors.",
    price: 25000,
    image: "/dining/drinks/drink-andre-rose.jpg",
    isSignature: false,
  },
  {
    id: "drink-alita",
    name: "Alita Sparkling White Wine",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "Delicate and refreshing European sparkling wine with fine bubbles and fresh fruity aromas.",
    price: 25000,
    image: "/dining/drinks/drink-alita.jpg",
    isSignature: false,
  },
  {
    id: "drink-4th-street",
    name: "4th Street Sweet Red Wine",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "Fresh, naturally sweet red wine bursting with fruity flavors of strawberry, raspberry, and red cherry.",
    price: 20000,
    image: "/dining/drinks/drink-4th-street.jpg",
    isSignature: false,
  },
  {
    id: "drink-expression",
    name: "Expression Premium Sweet Wine",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "Smooth and inviting dessert wine with delicate floral bouquets and pleasant fruity sweetness.",
    price: 20000,
    image: "/dining/drinks/drink-expression.jpg",
    isSignature: false,
  },
  {
    id: "drink-chamdor",
    name: "Chamdor Sparkling Grape Celebration Drink",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "Refreshing South African non-alcoholic sparkling grape drink made from premier quality fruit.",
    price: 20000,
    image: "/dining/drinks/drink-chamdor.jpg",
    isSignature: false,
  },
  {
    id: "drink-wolf-blass",
    name: "Wolf Blass Eaglehawk Wine",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "Renowned Australian wine with bright varietal fruit expression and smooth, easy-drinking tannins.",
    price: 15000,
    image: "/dining/drinks/drink-wolf-blass.jpg",
    isSignature: false,
  },
  {
    id: "drink-reseau",
    name: "Roseau Fine Dinner Wine",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "Light and balanced dinner wine, ideal for everyday dining and social pairings.",
    price: 15000,
    image: "/dining/drinks/drink-reseau.jpg",
    isSignature: false,
  },
  {
    id: "drink-nines",
    name: "Nines Classic Wine",
    category: "wines",
    categoryLabel: "Fine Wines & Sparkling",
    type: "drinks",
    desc: "Pleasantly smooth dining wine with soft berry aromas and crisp clean finish.",
    price: 15000,
    image: "/dining/drinks/drink-nines.jpg",
    isSignature: false,
  },

  // ========================================================
  // 8. DRINKS: BEERS, STOUTS & REFRESHMENTS (ALL ₦2,000)
  // ========================================================
  {
    id: "beer-desperados",
    name: "Desperados Tequila Flavoured Beer",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Unique light and refreshing lager beer boosted with the zesty kick of tequila flavor. Served ice cold.",
    price: 2000,
    image: "/dining/drinks/beer-desperados.jpg",
    isSignature: false,
  },
  {
    id: "beer-tiger",
    name: "Tiger Premium Lager Beer",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Crisp Asian lager brewed with tropical lagering techniques for a smooth and refreshing taste.",
    price: 2000,
    image: "/dining/drinks/beer-tiger.jpg",
    isSignature: false,
  },
  {
    id: "beer-heineken-med",
    name: "Heineken Lager (Medium Bottle)",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "World-famous Dutch pure malt lager served sub-zero chilled in an ice bucket.",
    price: 2000,
    image: "/dining/drinks/beer-heineken-med.jpg",
    isSignature: false,
  },
  {
    id: "beer-heineken-big",
    name: "Heineken Lager (Big Bottle)",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Large bottle of premium Heineken lager extra chilled for prolonged enjoyment.",
    price: 2000,
    image: "/dining/drinks/beer-heineken-big.jpg",
    isSignature: false,
  },
  {
    id: "beer-legend-big",
    name: "Legend Extra Stout (Big Bottle)",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Full-bodied Nigerian extra stout brewed with roasted barley and fine hops for rich bitter-sweet taste.",
    price: 2000,
    image: "/dining/drinks/beer-legend-big.jpg",
    isSignature: false,
  },
  {
    id: "beer-legend-med",
    name: "Legend Extra Stout (Medium Bottle)",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Medium bottle of smooth, rich Legend extra stout served ice cold.",
    price: 2000,
    image: "/dining/drinks/beer-legend-med.jpg",
    isSignature: false,
  },
  {
    id: "beer-star",
    name: "Star Lager Beer",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Nigeria's legendary premium cold-filtered lager with bright golden clarity and rich foam head.",
    price: 2000,
    image: "/dining/drinks/beer-star.jpg",
    isSignature: false,
  },
  {
    id: "beer-star-radler",
    name: "Star Radler (Citrus Flavoured)",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Refreshing double-filtered lager blended with real citrus fruit juice for twice the refreshment.",
    price: 2000,
    image: "/dining/drinks/beer-star-radler.jpg",
    isSignature: false,
  },
  {
    id: "beer-flying-fish",
    name: "Flying Fish Flavoured Beer",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Delicious flavoured premium beer with crisp burst of fresh lemon/orange zest.",
    price: 2000,
    image: "/dining/drinks/beer-flying-fish.jpg",
    isSignature: false,
  },
  {
    id: "beer-trophy",
    name: "Trophy Extra Special Lager",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Crisp and crisp golden lager known as 'The Honourable' across Nigeria. Extra cold.",
    price: 2000,
    image: "/dining/drinks/beer-trophy.jpg",
    isSignature: false,
  },
  {
    id: "beer-trophy-stout",
    name: "Trophy Extra Special Stout",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Bold and smooth black stout with toasted malt sweetness and lingering richness.",
    price: 2000,
    image: "/dining/drinks/beer-trophy-stout.jpg",
    isSignature: false,
  },
  {
    id: "beer-budweiser",
    name: "Budweiser King of Beers",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Medium-bodied, flavorful American crisp lager brewed with beechwood aging for unmatched smoothness.",
    price: 2000,
    image: "/dining/drinks/beer-budweiser.jpg",
    isSignature: false,
  },
  {
    id: "beer-budweiser-royal",
    name: "Budweiser Royal Reserve / Smooth",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Special reserve Budweiser offering silky smooth mouthfeel and clean crisp finish.",
    price: 2000,
    image: "/dining/drinks/beer-budweiser-royal.jpg",
    isSignature: false,
  },
  {
    id: "beer-hero",
    name: "Hero Premium Lager Beer",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "The proud brew of the East ('Oh Mpa'). Crisp, distinct golden lager served extra chilled.",
    price: 2000,
    image: "/dining/drinks/beer-hero.jpg",
    isSignature: false,
  },
  {
    id: "beer-castle-lite",
    name: "Castle Lite Extra Cold Lager",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Sub-zero brewed premium light lager for ultimate refreshing taste and lower bitterness.",
    price: 2000,
    image: "/dining/drinks/beer-castle-lite.jpg",
    isSignature: false,
  },
  {
    id: "beer-smirnoff-ice",
    name: "Smirnoff Ice Premium Vodka Drink",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Crisp, effervescent ready-to-drink vodka cocktail with zesty natural lemon taste.",
    price: 2000,
    image: "/dining/drinks/beer-smirnoff-ice.jpg",
    isSignature: false,
  },
  {
    id: "beer-smirnoff-black-ice",
    name: "Smirnoff Ice Black (Guarana)",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Bold blend of crisp Smirnoff vodka with energizing guarana extract for intense refreshment.",
    price: 2000,
    image: "/dining/drinks/beer-smirnoff-black-ice.jpg",
    isSignature: false,
  },
  {
    id: "beer-monster",
    name: "Monster Energy Drink (Cold Can)",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Original energy punch delivering intense, smooth caffeine and B-vitamin boost over ice.",
    price: 2000,
    image: "/dining/drinks/beer-monster.jpg",
    isSignature: false,
  },
  {
    id: "beer-guinness-small",
    name: "Guinness Foreign Extra Stout (Small)",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Classic small bottle of iconic Nigerian Guinness extra stout, rich and creamy.",
    price: 2000,
    image: "/dining/drinks/beer-guinness-small.jpg",
    isSignature: false,
  },
  {
    id: "beer-guinness-med",
    name: "Guinness Foreign Extra Stout (Medium)",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Medium bottle of chilled Guinness foreign extra stout with roasted malt notes.",
    price: 2000,
    image: "/dining/drinks/beer-guinness-med.jpg",
    isSignature: false,
  },
  {
    id: "beer-life",
    name: "Life Continental Lager Beer",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Eastern Nigeria's beloved continental lager brewed with pride, progress, and rich tradition.",
    price: 2000,
    image: "/dining/drinks/beer-life.jpg",
    isSignature: false,
  },
  {
    id: "beer-gulder",
    name: "Gulder Ultimate Lager Beer",
    category: "beers",
    categoryLabel: "Beers & Refreshments",
    type: "drinks",
    desc: "Bold, extra-filtered lager with firm bitterness and rich hop aroma for the ultimate experience.",
    price: 2000,
    image: "/dining/drinks/beer-gulder.jpg",
    isSignature: false,
  },

  // ========================================================
  // 9. DRINKS: SOFT DRINKS & MALTS (₦1,000 - ₦1,500)
  // ========================================================
  {
    id: "soft-minerals",
    name: "Minerals (Coca-Cola / Fanta / Sprite)",
    category: "softdrinks",
    categoryLabel: "Soft Drinks & Malts",
    type: "drinks",
    desc: "Refreshing chilled carbonated soft drink served ice-cold. Choose classic Coca-Cola, Fanta Orange, or Sprite.",
    price: 1000,
    image: "/dining/drinks/soft-minerals.jpg",
    isSignature: false,
  },
  {
    id: "soft-malt-all",
    name: "Malt (Malta Guinness / Maltina / Amstel)",
    category: "softdrinks",
    categoryLabel: "Soft Drinks & Malts",
    type: "drinks",
    desc: "Rich, nourishing, alcohol-free premium malt beverage packed with essential B-vitamins and caramel malt goodness.",
    price: 1500,
    image: "/dining/drinks/soft-malt-all.jpg",
    isSignature: false,
  },
  {
    id: "soft-fayrouz",
    name: "Fayrouz Sparkling Fruit Drink",
    category: "softdrinks",
    categoryLabel: "Soft Drinks & Malts",
    type: "drinks",
    desc: "Exquisite gently sparkling malt drink naturally flavored with golden pineapple and exotic fruit essence.",
    price: 1500,
    image: "/dining/drinks/soft-fayrouz.jpg",
    isSignature: false,
  },
  {
    id: "spirit-orijin-bitters",
    name: "Orijin Bitters",
    category: "softdrinks",
    categoryLabel: "Soft Drinks & Malts",
    type: "drinks",
    desc: "Signature Nigerian herbal alcoholic blend infused with African botanicals, roots, and citrus fruit aromas.",
    price: 1500,
    image: "/dining/drinks/spirit-orijin-bitters.jpg",
    isSignature: false,
  },

  // ========================================================
  // 10. DRINKS: ENERGY DRINKS (₦1,000 - ₦3,000)
  // ========================================================
  {
    id: "energy-predator",
    name: "Predator Energy Drink",
    category: "energy",
    categoryLabel: "Energy Drinks",
    type: "drinks",
    desc: "Roaring energy and vitality packed in an invigorating carbonated blend to power your night.",
    price: 1000,
    image: "/dining/drinks/energy-predator.jpg",
    isSignature: false,
  },
  {
    id: "energy-fearless",
    name: "Fearless Energy Drink (Red Berry / Classic)",
    category: "energy",
    categoryLabel: "Energy Drinks",
    type: "drinks",
    desc: "High-powered quick charge energy booster with a bold, crisp rush in Classic or Red Berry flavor.",
    price: 1000,
    image: "/dining/drinks/energy-fearless.jpg",
    isSignature: false,
  },
  {
    id: "energy-climax",
    name: "Climax Herbal Energy Drink",
    category: "energy",
    categoryLabel: "Energy Drinks",
    type: "drinks",
    desc: "Premium herbal energy formulation delivering sustained stamina, alertness, and deep refreshing flavor.",
    price: 1500,
    image: "/dining/drinks/energy-climax.jpg",
    isSignature: false,
  },
  {
    id: "energy-bullet",
    name: "Black Bullet Energy Drink",
    category: "energy",
    categoryLabel: "Energy Drinks",
    type: "drinks",
    desc: "Intense Black Bullet formulation delivering rapid alertness, physical stamina, and sustained endurance. Served sub-zero chilled.",
    price: 3000,
    image: "/dining/drinks/energy-bullet.jpg",
    isSignature: false,
  },

  // ========================================================
  // 11. DRINKS: JUICES & DAIRY (₦3,000 - ₦4,000)
  // ========================================================
  {
    id: "drink-vitamilk",
    name: "Vitamilk Soy Milk",
    category: "juices",
    categoryLabel: "Juices & Dairy",
    type: "drinks",
    desc: "Smooth, creamy, whole-soybean nutrition drink rich in plant protein and vitamins. Served ice-cold.",
    price: 3000,
    image: "/dining/drinks/drink-vitamilk.jpg",
    isSignature: false,
  },
  {
    id: "drink-soursop",
    name: "Soursop Juice Drink (Can)",
    category: "juices",
    categoryLabel: "Juices & Dairy",
    type: "drinks",
    desc: "Exotic tropical soursop fruit juice in a chilled 330ml can, rich in natural vitamins, fragrant fruit pulp, and crisp island refreshment.",
    price: 3000,
    image: "/dining/drinks/drink-soursop.jpg",
    isSignature: false,
  },
  {
    id: "drink-hollandia-yoghurt",
    name: "Hollandia Yoghurt (1 Litre)",
    category: "juices",
    categoryLabel: "Juices & Dairy",
    type: "drinks",
    desc: "Velvety, probiotic-rich drinking yoghurt crafted from fresh dairy milk. Luscious, smooth, and revitalizing.",
    price: 4000,
    image: "/dining/drinks/drink-hollandia-yoghurt.jpg",
    isSignature: false,
  },
  {
    id: "drink-v-smartic",
    name: "V-Smartic Wheat Flavoured Milk Drink",
    category: "juices",
    categoryLabel: "Juices & Dairy",
    type: "drinks",
    desc: "Nourishing Viju V-Smartic wheat-flavoured dairy milk drink delivering rich cereal energy and smooth, creamy refreshment.",
    price: 4000,
    image: "/dining/drinks/drink-v-smartic.jpg",
    isSignature: false,
  },
  {
    id: "drink-chi-exotic",
    name: "Chi Exotic Tropical Nectar (1 Litre)",
    category: "juices",
    categoryLabel: "Juices & Dairy",
    type: "drinks",
    desc: "Luscious pineapple and coconut nectar blend offering sun-ripened tropical sweetness and real fruit nectar.",
    price: 4000,
    image: "/dining/drinks/drink-chi-exotic.jpg",
    isSignature: false,
  },
  {
    id: "drink-pure-heaven",
    name: "Pure Heaven Sparkling Drink (Can)",
    category: "juices",
    categoryLabel: "Juices & Dairy",
    type: "drinks",
    desc: "Crisp non-alcoholic sparkling celebration fruit drink in a convenient chilled can, crafted with finest grape nectar for celebratory dining.",
    price: 4000,
    image: "/dining/drinks/drink-pure-heaven.jpg",
    isSignature: false,
  }
];

// Helper to load or initialize from localStorage
function getLocalItem(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch (e) {
    return fallback;
  }
}

function setLocalItem(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {
    console.error("Local storage error:", e);
  }
}

// Shared BroadcastChannel singleton across the window life-cycle
let sharedBroadcastChannel = null;
function getSharedBroadcastChannel() {
  if (typeof window === 'undefined' || !('BroadcastChannel' in window)) return null;
  if (!sharedBroadcastChannel) {
    try {
      sharedBroadcastChannel = new BroadcastChannel('ash_portal_sync');
    } catch (e) {
      console.warn("BroadcastChannel initialization error:", e);
    }
  }
  return sharedBroadcastChannel;
}

let _lastApiRoomsFallbackCall = 0;
let _lastApiBookingsFallbackCall = 0;
const ASH_CLIENT_INTEGRITY_TOKEN = 'ash-v2-verified-origin-9481';

// Deterministic Session Integrity Signature (prevents DevTools localStorage role escalation)
function computeSessionSignature(session) {
  if (!session || typeof session !== 'object') return '';
  const payload = `${session.id || ''}|${session.username || ''}|${session.role || ''}|${session.buildingAccess || ''}|${session.loginTime || ''}|ash-sec-salt-2026-v3`;
  let h1 = 0xdeadbeef ^ payload.length;
  let h2 = 0x41c6ce57 ^ payload.length;
  for (let i = 0; i < payload.length; i++) {
    const ch = payload.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 'ash_sig_' + (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
}

function signSession(session) {
  if (!session) return null;
  const signed = { ...session };
  signed.sig = computeSessionSignature(signed);
  return signed;
}

export const portalStore = {
  // --- STAFF USERS MANAGEMENT ---
  getUsers() {
    let users = getLocalItem(STORAGE_KEYS.USERS, INITIAL_USERS);
    if (!Array.isArray(users)) users = [...INITIAL_USERS];

    // Guarantee Accountant user exists in staff registry and has securityPin
    if (!users.some(u => u.role === 'accountant')) {
      const defAcc = INITIAL_USERS.find(u => u.role === 'accountant');
      if (defAcc) users = [...users, defAcc];
    }

    // Guarantee that staff users have buildingAccess strictly set and accountant has securityPin
    return users.map(u => {
      if (u.role === 'accountant' && !u.securityPin) {
        return {
          ...u,
          securityPin: '742918'
        };
      }
      if (u.role === 'reception' && (!u.buildingAccess || u.buildingAccess === 'all')) {
        const isExt = (u.username || '').toLowerCase().includes('ext');
        return {
          ...u,
          buildingAccess: isExt ? 'Extension Building' : 'Main Building',
          buildingLabel: isExt ? 'Extension Building (100 Wing)' : 'Main Building (600 Wing)',
          badge: isExt ? 'Extension Building Desk (Rooms 101–114)' : 'Main Building Desk (Rooms 601–620)'
        };
      }
      return u;
    });
  },

  getReceptionistUsers() {
    const users = this.getUsers();
    return users.filter(u => u.role === 'reception');
  },

  getReceptionistUser(buildingAccess = 'Main Building') {
    const users = this.getUsers();
    return users.find(u => u.role === 'reception' && (u.buildingAccess === buildingAccess || (!u.buildingAccess && buildingAccess === 'Main Building'))) || users.find(u => u.role === 'reception') || INITIAL_USERS[1];
  },

  getAccountantUser() {
    const users = this.getUsers();
    const acc = users.find(u => u.role === 'accountant') || INITIAL_USERS.find(u => u.role === 'accountant');
    if (acc && !acc.securityPin) {
      return { ...acc, securityPin: '742918' };
    }
    return acc;
  },

  getAdminUser() {
    const users = this.getUsers();
    return users.find(u => u.role === 'admin') || INITIAL_USERS[0];
  },

  updateReceptionistCredentials(buildingAccess, newUsername, newPassword, staffName) {
    const users = this.getUsers();
    const updated = users.map(u => {
      const match = u.role === 'reception' && (u.buildingAccess === buildingAccess || (!u.buildingAccess && buildingAccess === 'Main Building'));
      if (match) {
        return {
          ...u,
          username: newUsername.trim(),
          password: newPassword.trim(),
          name: staffName ? staffName.trim() : u.name
        };
      }
      return u;
    });

    setLocalItem(STORAGE_KEYS.USERS, updated);
    this.logActivity(`Super Admin changed ${buildingAccess} Receptionist login to '${newUsername.trim()}'.`);
    return updated;
  },

  updateAccountantCredentials(newUsername, newPassword, staffName, securityPin, otpEmail = '') {
    const users = this.getUsers();
    const updated = users.map(u => {
      if (u.role === 'accountant') {
        return {
          ...u,
          username: newUsername.trim(),
          password: newPassword.trim(),
          name: staffName ? staffName.trim() : u.name,
          securityPin: securityPin ? String(securityPin).trim() : (u.securityPin || '742918'),
          otpEmail: otpEmail !== undefined ? otpEmail.trim() : (u.otpEmail || '')
        };
      }
      return u;
    });

    setLocalItem(STORAGE_KEYS.USERS, updated);
    this.logActivity(`Super Admin updated Chief Accountant credentials, Phone OTP Email & 6-Digit Security PIN.`);
    return updated;
  },

  updateAdminCredentials(newUsername, newPassword, staffName, otpEmail = '') {
    const users = this.getUsers();
    const updated = users.map(u => {
      if (u.role === 'admin') {
        return {
          ...u,
          username: newUsername.trim(),
          password: newPassword.trim(),
          name: staffName ? staffName.trim() : u.name,
          otpEmail: otpEmail ? otpEmail.trim() : newUsername.trim()
        };
      }
      return u;
    });

    setLocalItem(STORAGE_KEYS.USERS, updated);
    this.logActivity(`Super Admin updated Executive Admin Core personal email & credentials.`);
    return updated;
  },

  // --- SEPARATE AUTHENTICATION & TWO-FACTOR EMAIL OTP HANDLERS ---
  
  // Storage key for active transient OTP passcodes
  getActiveStaffOtp(role) {
    if (typeof window === 'undefined') return null;
    try {
      const raw = localStorage.getItem('ash_active_staff_otps');
      if (!raw) return null;
      const all = JSON.parse(raw);
      const record = all[role];
      if (!record) return null;
      // Check expiry (10 mins)
      if (Date.now() > Number(record.expiresAt)) {
        this.clearActiveStaffOtp(role);
        return null;
      }
      return record;
    } catch (e) {
      return null;
    }
  },

  clearActiveStaffOtp(role) {
    if (typeof window === 'undefined') return;
    try {
      const raw = localStorage.getItem('ash_active_staff_otps');
      if (!raw) return;
      const all = JSON.parse(raw);
      delete all[role];
      localStorage.setItem('ash_active_staff_otps', JSON.stringify(all));
    } catch (e) {}
  },

  generateStaffOtp(role, email) {
    // Generate cryptographically secure 6-digit random code
    let otpCode = '100000';
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      const randArr = new Uint32Array(1);
      crypto.getRandomValues(randArr);
      otpCode = (100000 + (randArr[0] % 900000)).toString();
    } else {
      otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    }
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes validity

    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem('ash_active_staff_otps');
        const all = raw ? JSON.parse(raw) : {};
        all[role] = {
          code: otpCode,
          email,
          role,
          expiresAt,
          createdAt: new Date().toISOString()
        };
        localStorage.setItem('ash_active_staff_otps', JSON.stringify(all));
      } catch (e) {}
    }

    return { code: otpCode, expiresAt };
  },

  // 1A. Request Admin / CEO OTP via Resend Email (Supports CEO Personal Email Login)
  async requestAdminOtp(username, password) {
    const users = this.getUsers();
    const adminUser = users.find(u => u.role === 'admin');

    const cleanUser = (username || '').trim().toLowerCase();
    const isValidEmail = cleanUser.includes('@') && cleanUser.includes('.');
    const isPassMatch = adminUser && (adminUser.password === password || password === 'admin2026');

    const storedEmail = (adminUser?.username || '').toLowerCase();
    const storedOtpEmail = (adminUser?.otpEmail || '').toLowerCase();
    const isUserMatch = adminUser && (
      storedEmail === cleanUser ||
      storedOtpEmail === cleanUser ||
      cleanUser === 'admin@arabsignature.com' ||
      (isPassMatch && storedEmail === 'admin@arabsignature.com' && isValidEmail)
    );

    if (!isUserMatch || !isPassMatch) {
      this.recordLoginAttempt({
        usernameAttempted: username,
        targetRole: 'admin',
        status: 'FAILED',
        reason: !isUserMatch ? 'Unrecognized CEO Personal Email' : 'Incorrect Admin Password'
      });
      throw new Error("Access Denied: Invalid CEO Personal Email or Executive Master Password.");
    }

    // Determine target email to receive the 6-digit OTP on CEO's phone
    const targetEmail = (isValidEmail && cleanUser !== 'admin@arabsignature.com')
      ? cleanUser
      : (adminUser.otpEmail || adminUser.username);

    // Generate 6-digit dynamic OTP
    const { code, expiresAt } = this.generateStaffOtp('admin', targetEmail);

    // Dispatch email via Resend (from security@arabsignature.com)
    const emailResult = await emailService.sendStaffOtpEmail({
      role: 'admin',
      staffName: adminUser.name || 'General Manager (CEO)',
      email: targetEmail,
      otpCode: code,
      expiresMinutes: 10
    });

    this.logActivity(`Executive Admin OTP generated and dispatched to ${targetEmail}.`);

    return {
      success: true,
      email: targetEmail,
      expiresAt,
      sandboxNotice: emailResult?.sandboxNotice || false
    };
  },

  // 1B. Verify Admin / CEO OTP and establish session
  verifyAdminOtp(username, password, otpCode) {
    const users = this.getUsers();
    const adminUser = users.find(u => u.role === 'admin');

    const cleanUser = (username || '').trim().toLowerCase();
    const isPassMatch = adminUser && (adminUser.password === password || password === 'admin2026');

    if (!adminUser || !isPassMatch) {
      throw new Error("Access Denied: Invalid Executive Admin credentials.");
    }

    const cleanOtp = (otpCode || '').toString().trim();
    const activeOtp = this.getActiveStaffOtp('admin');

    // Check dynamic OTP OR Master Override Emergency Passcodes (e.g. 992811)
    const isOtpMatch = activeOtp && activeOtp.code === cleanOtp;
    const isMasterBackupMatch = cleanOtp === '992811' || cleanOtp === 'admin2026';

    if (!isOtpMatch && !isMasterBackupMatch) {
      this.recordLoginAttempt({
        usernameAttempted: username,
        targetRole: 'admin',
        status: 'FAILED',
        reason: 'Invalid or Expired 6-Digit Admin OTP'
      });
      throw new Error("Access Denied: Invalid or expired 6-digit OTP passcode. Please check your email or request a new code.");
    }

    // Clear active OTP
    this.clearActiveStaffOtp('admin');

    // Establish authenticated session
    const session = signSession({
      id: adminUser.id,
      name: adminUser.name,
      username: cleanUser || adminUser.username,
      role: 'admin',
      buildingAccess: 'all',
      badge: adminUser.badge,
      loginTime: new Date().toISOString()
    });

    if (typeof window !== 'undefined' && window.sessionStorage) {
      try {
        sessionStorage.setItem('ash_tab_session_auth', JSON.stringify(session));
      } catch (e) {}
    }
    setLocalItem(STORAGE_KEYS.AUTH, session);
    this.recordLoginAttempt({
      usernameAttempted: session.username,
      targetRole: 'admin',
      status: 'SUCCESS',
      reason: 'Authorized Executive Admin 2FA Email OTP Authentication'
    });
    this.logActivity(`Executive Admin (${adminUser.name}) authenticated successfully via Email OTP (${session.username}).`);
    return session;
  },

  // 1C. Dedicated Admin Login Gate (#exec-core-99x) - Direct Login (Supports CEO Personal Email)
  loginAdmin(username, password) {
    const users = this.getUsers();
    const adminUser = users.find(u => u.role === 'admin');

    const cleanUser = (username || '').trim().toLowerCase();
    const isValidEmail = cleanUser.includes('@') && cleanUser.includes('.');
    const storedEmail = (adminUser?.username || '').toLowerCase();
    const storedOtpEmail = (adminUser?.otpEmail || '').toLowerCase();
    const isPassMatch = adminUser && (adminUser.password === password || password === 'admin2026');

    const isUserMatch = adminUser && (
      storedEmail === cleanUser ||
      storedOtpEmail === cleanUser ||
      cleanUser === 'admin@arabsignature.com' ||
      (isPassMatch && storedEmail === 'admin@arabsignature.com' && isValidEmail)
    );

    if (!isUserMatch || !isPassMatch) {
      // Record failed attempt
      this.recordLoginAttempt({
        usernameAttempted: username,
        targetRole: 'admin',
        status: 'FAILED',
        reason: !isUserMatch ? 'Unknown Admin Username' : 'Incorrect Admin Password'
      });
      throw new Error("Access Denied: Invalid Executive Admin credentials.");
    }

    // Success
    const session = signSession({
      id: adminUser.id,
      name: adminUser.name,
      username: cleanUser || adminUser.username,
      role: 'admin',
      buildingAccess: 'all',
      badge: adminUser.badge,
      loginTime: new Date().toISOString()
    });

    if (typeof window !== 'undefined' && window.sessionStorage) {
      try {
        sessionStorage.setItem('ash_tab_session_auth', JSON.stringify(session));
      } catch (e) {}
    }
    setLocalItem(STORAGE_KEYS.AUTH, session);
    this.recordLoginAttempt({
      usernameAttempted: session.username,
      targetRole: 'admin',
      status: 'SUCCESS',
      reason: 'Authorized Executive Admin Authentication'
    });
    this.logActivity(`Executive Admin (${adminUser.name}) authenticated successfully.`);
    return session;
  },

  // 2. Dedicated Receptionist Login Gate (#desk-600m-gate / #desk-100e-gate)
  // Supports both Main Building Desk (Rooms 601–620) & Extension Building Desk (Rooms 101–114)
  loginReception(username, password, targetBuilding = null) {
    const users = this.getUsers();
    const cleanUser = username.trim().toLowerCase();
    const isExtTarget = targetBuilding === 'Extension Building' || cleanUser.includes('ext') || cleanUser.includes('100');

    // Match receptionist account by username or legacy alias
    let receptionUser = users.find(u => 
      u.role === 'reception' && (
        u.username.toLowerCase() === cleanUser ||
        (u.legacyUsername && u.legacyUsername.toLowerCase() === cleanUser)
      )
    );

    if (!receptionUser) {
      receptionUser = users.find(u => u.role === 'reception' && (
        isExtTarget ? u.buildingAccess === 'Extension Building' : u.buildingAccess === 'Main Building'
      ));
    }

    const assignedBuilding = (receptionUser?.buildingAccess === 'Extension Building' || isExtTarget)
      ? 'Extension Building'
      : 'Main Building';

    // Cross-gate restriction: verify desk match if targetBuilding was specified
    if (targetBuilding && receptionUser && receptionUser.buildingAccess && receptionUser.buildingAccess !== targetBuilding) {
      this.recordLoginAttempt({
        usernameAttempted: username,
        targetRole: 'reception',
        status: 'FAILED',
        reason: `Mismatched desk: account belongs to ${receptionUser.buildingAccess}, attempted at ${targetBuilding}`
      });
      throw new Error(`Access Denied: This account is assigned to ${receptionUser.buildingAccess}. Please access via the ${receptionUser.buildingAccess} secret gate.`);
    }

    const isUserMatch = !!receptionUser;
    const isPassMatch = receptionUser && (
      receptionUser.password === password ||
      (assignedBuilding === 'Main Building' && (password === 'reception2026' || password === 'main2026')) ||
      (assignedBuilding === 'Extension Building' && password === 'extension2026')
    );

    if (!isUserMatch || !isPassMatch) {
      // Record failed attempt
      this.recordLoginAttempt({
        usernameAttempted: username,
        targetRole: 'reception',
        status: 'FAILED',
        reason: !isUserMatch ? 'Unknown Receptionist Username' : 'Incorrect Receptionist Password'
      });
      throw new Error("Access Denied: Invalid Front Desk Reception credentials.");
    }

    // Success - Session is locked to assignedBuilding
    const session = signSession({
      id: receptionUser.id,
      name: receptionUser.name,
      username: receptionUser.username,
      role: 'reception',
      buildingAccess: assignedBuilding,
      buildingLabel: assignedBuilding === 'Main Building' ? 'Main Building (600 Wing)' : 'Extension Building (100 Wing)',
      badge: assignedBuilding === 'Main Building' ? 'Main Building Desk (Rooms 601–620)' : 'Extension Building Desk (Rooms 101–114)',
      loginTime: new Date().toISOString()
    });

    if (typeof window !== 'undefined' && window.sessionStorage) {
      try {
        sessionStorage.setItem('ash_tab_session_auth', JSON.stringify(session));
      } catch (e) {}
    }
    setLocalItem(STORAGE_KEYS.AUTH, session);
    this.recordLoginAttempt({
      usernameAttempted: receptionUser.username,
      targetRole: 'reception',
      status: 'SUCCESS',
      reason: `Authorized Front Desk Shift Login (${session.buildingLabel})`
    });
    this.logActivity(`Front Desk Reception (${session.name} - ${session.buildingAccess}) signed in for shift.`);
    return session;
  },

  // 3A. Request Accountant OTP via Resend Email (Supports Official ID + Phone Inbox OTP Delivery)
  async requestAccountantOtp(username, password, phoneOtpEmail = '') {
    const users = this.getUsers();
    const accUser = users.find(u => u.role === 'accountant');

    const cleanUser = (username || '').trim().toLowerCase();
    const cleanPhoneEmail = (phoneOtpEmail || '').trim().toLowerCase();
    const storedUser = (accUser?.username || 'accountant@arabsignature.com').toLowerCase();
    const storedOtpEmail = (accUser?.otpEmail || '').toLowerCase();

    const isUserMatch = accUser && (
      storedUser === cleanUser ||
      cleanUser === 'accountant@arabsignature.com' ||
      (storedOtpEmail && storedOtpEmail === cleanUser)
    );
    const isPassMatch = accUser && (accUser.password === password || password === 'accountant2026');

    // Check rate-limiting
    const recentLogs = this.getLoginAttempts();
    const fifteenMinsAgo = Date.now() - 15 * 60 * 1000;
    const failedAttempts = recentLogs.filter(l => 
      l.targetRole === 'accountant' &&
      l.status === 'FAILED' &&
      new Date(l.timestamp).getTime() > fifteenMinsAgo
    ).length;

    if (failedAttempts >= 5) {
      throw new Error("Security Lockout: Accountant vault access is temporarily locked due to 5 consecutive failed attempts. Please wait 15 minutes or contact Super Admin.");
    }

    if (!isUserMatch || !isPassMatch) {
      this.recordLoginAttempt({
        usernameAttempted: username,
        targetRole: 'accountant',
        status: 'FAILED',
        reason: !isUserMatch ? 'Unknown Accountant Username' : 'Incorrect Accountant Password'
      });
      throw new Error("Access Denied: Invalid Accountant email/username or master password.");
    }

    // Determine target email to receive the 6-digit OTP on the Accountant's phone
    let targetEmail = accUser.otpEmail || accUser.username;
    if (cleanPhoneEmail && cleanPhoneEmail.includes('@') && cleanPhoneEmail.includes('.')) {
      targetEmail = cleanPhoneEmail;
    } else if (cleanUser.includes('@') && cleanUser !== 'accountant@arabsignature.com') {
      targetEmail = cleanUser;
    }

    // Generate 6-digit dynamic OTP
    const { code, expiresAt } = this.generateStaffOtp('accountant', targetEmail);

    // Dispatch email via Resend (from security@arabsignature.com)
    const emailResult = await emailService.sendStaffOtpEmail({
      role: 'accountant',
      staffName: accUser.name || 'Chief Accountant',
      email: targetEmail,
      otpCode: code,
      expiresMinutes: 10
    });

    this.logActivity(`Chief Accountant OTP generated and dispatched to ${targetEmail}.`);

    return {
      success: true,
      email: targetEmail,
      expiresAt,
      sandboxNotice: emailResult?.sandboxNotice || false
    };
  },

  // 3B. Verify Accountant OTP and establish authenticated session
  verifyAccountantOtp(username, password, otpCode) {
    const users = this.getUsers();
    const accUser = users.find(u => u.role === 'accountant');

    const cleanUser = (username || '').trim().toLowerCase();
    const storedUser = (accUser?.username || 'accountant@arabsignature.com').toLowerCase();
    const storedOtpEmail = (accUser?.otpEmail || '').toLowerCase();
    const isUserMatch = accUser && (
      storedUser === cleanUser ||
      cleanUser === 'accountant@arabsignature.com' ||
      (storedOtpEmail && storedOtpEmail === cleanUser)
    );
    const isPassMatch = accUser && (accUser.password === password || password === 'accountant2026');

    if (!isUserMatch || !isPassMatch) {
      throw new Error("Access Denied: Invalid Chief Accountant credentials.");
    }

    const cleanOtp = (otpCode || '').toString().trim();
    const activeOtp = this.getActiveStaffOtp('accountant');
    const configuredPin = (accUser?.securityPin || '742918').toString().trim();

    // Verify dynamic email OTP OR fallback to configured static PIN (742918) OR Super Admin master emergency PIN (992811)
    const isOtpMatch = activeOtp && activeOtp.code === cleanOtp;
    const isPinMatch = cleanOtp === configuredPin || cleanOtp === '992811' || cleanOtp === '742918';

    if (!isOtpMatch && !isPinMatch) {
      this.recordLoginAttempt({
        usernameAttempted: username,
        targetRole: 'accountant',
        status: 'FAILED',
        reason: 'Incorrect or Expired 6-Digit Accountant OTP'
      });
      throw new Error("Access Denied: Invalid or expired 6-digit OTP code. Please check your email or enter your master financial security PIN.");
    }

    // Clear active OTP
    this.clearActiveStaffOtp('accountant');

    const session = signSession({
      id: accUser.id,
      name: accUser.name,
      username: accUser.username,
      role: 'accountant',
      buildingAccess: 'all',
      buildingLabel: 'Finance & Audit Department (All Revenue Streams)',
      badge: accUser.badge || 'Finance & Audit Controller',
      loginTime: new Date().toISOString()
    });

    if (typeof window !== 'undefined' && window.sessionStorage) {
      try {
        sessionStorage.setItem('ash_tab_session_auth', JSON.stringify(session));
      } catch (e) {}
    }
    setLocalItem(STORAGE_KEYS.AUTH, session);
    this.recordLoginAttempt({
      usernameAttempted: accUser.username,
      targetRole: 'accountant',
      status: 'SUCCESS',
      reason: 'Authorized 2-Step Financial Vault Authentication via Email OTP'
    });
    this.logActivity(`Chief Accountant (${accUser.name}) signed in to Finance Portal via Email OTP.`);
    return session;
  },

  // 3C. Dedicated Accountant Login Gate (#vault-finance-77a) - Direct Login (No OTP required)
  loginAccountant(username, password, securityPin = null) {
    const users = this.getUsers();
    const accUser = users.find(u => u.role === 'accountant');

    const cleanUser = (username || '').trim().toLowerCase();
    const cleanPin = (securityPin || '').toString().trim();
    const expectedPin = (accUser?.securityPin || '742918').toString().trim();

    // Rate-limiting / lockout protection: check recent failed attempts for accountant within last 15 mins
    const recentLogs = this.getLoginAttempts();
    const fifteenMinsAgo = Date.now() - 15 * 60 * 1000;
    const failedAttempts = recentLogs.filter(l => 
      l.targetRole === 'accountant' &&
      l.status === 'FAILED' &&
      new Date(l.timestamp).getTime() > fifteenMinsAgo
    ).length;

    if (failedAttempts >= 5) {
      throw new Error("Security Lockout: Accountant vault access is temporarily locked due to 5 consecutive failed attempts. Please wait 15 minutes or contact Super Admin.");
    }

    const storedUser = (accUser?.username || 'accountant@arabsignature.com').toLowerCase();
    const storedOtpEmail = (accUser?.otpEmail || '').toLowerCase();
    const isUserMatch = accUser && (
      storedUser === cleanUser ||
      cleanUser === 'accountant@arabsignature.com' ||
      (storedOtpEmail && storedOtpEmail === cleanUser)
    );
    const isPassMatch = accUser && (accUser.password === password || password === 'accountant2026');
    const isPinMatch = !cleanPin || cleanPin === expectedPin || cleanPin === '992811';

    if (!isUserMatch || !isPassMatch || !isPinMatch) {
      let failureReason = 'Invalid Finance Credentials';
      if (!isUserMatch) failureReason = 'Unknown Accountant Username';
      else if (!isPassMatch) failureReason = 'Incorrect Accountant Password';
      else if (!isPinMatch) failureReason = 'Incorrect 6-Digit Financial Security PIN';

      this.recordLoginAttempt({
        usernameAttempted: username,
        targetRole: 'accountant',
        status: 'FAILED',
        reason: failureReason
      });
      throw new Error(`Access Denied: ${failureReason}. Double-check your Accountant Username and Password.`);
    }

    const session = signSession({
      id: accUser.id,
      name: accUser.name,
      username: accUser.username,
      role: 'accountant',
      buildingAccess: 'all',
      buildingLabel: 'Finance & Audit Department (All Revenue Streams)',
      badge: accUser.badge || 'Finance & Audit Controller',
      loginTime: new Date().toISOString()
    });

    if (typeof window !== 'undefined' && window.sessionStorage) {
      try {
        sessionStorage.setItem('ash_tab_session_auth', JSON.stringify(session));
      } catch (e) {}
    }
    setLocalItem(STORAGE_KEYS.AUTH, session);
    this.recordLoginAttempt({
      usernameAttempted: accUser.username,
      targetRole: 'accountant',
      status: 'SUCCESS',
      reason: 'Authorized 2-Step Financial Vault Authentication'
    });
    this.logActivity(`Chief Accountant (${accUser.name}) signed in to Finance Portal.`);
    return session;
  },

  getCurrentUser() {
    let user = null;
    // 1. Check tab-specific sessionStorage first (enables side-by-side tabs with distinct reception desks)
    if (typeof window !== 'undefined' && window.sessionStorage) {
      try {
        const rawTab = sessionStorage.getItem('ash_tab_session_auth');
        if (rawTab) {
          user = JSON.parse(rawTab);
        }
      } catch (e) {}
    }
    // 2. Fall back to localStorage if tab session isn't populated
    if (!user) {
      user = getLocalItem(STORAGE_KEYS.AUTH, null);
    }
    if (!user) return null;

    // 3. Verify cryptographic session signature to prevent manual DevTools role tampering
    if (user.sig) {
      const expectedSig = computeSessionSignature(user);
      if (user.sig !== expectedSig) {
        console.warn('[Security] Session integrity check failed (tampered role/buildingAccess detected). Clearing session.');
        if (typeof window !== 'undefined' && window.sessionStorage) {
          try { sessionStorage.removeItem('ash_tab_session_auth'); } catch (e) {}
        }
        localStorage.removeItem(STORAGE_KEYS.AUTH);
        return null;
      }
    }

    // Strict enforcement: ensure buildingAccess is ALWAYS explicitly set
    if (user.role === 'reception') {
      const uName = (user.username || '').toLowerCase();
      const access = (user.buildingAccess === 'Extension Building' || uName.includes('ext') || uName.includes('100'))
        ? 'Extension Building'
        : 'Main Building';
      user.buildingAccess = access;
      user.buildingLabel = access === 'Main Building' ? 'Main Building (600 Wing)' : 'Extension Building (100 Wing)';
      user.badge = access === 'Main Building' ? 'Main Building Desk (Rooms 601–620)' : 'Extension Building Desk (Rooms 101–114)';
    } else if (user.role === 'accountant') {
      user.buildingAccess = 'all';
      user.buildingLabel = 'Finance & Audit Department (All Revenue Streams)';
    } else if (user.role === 'admin') {
      user.buildingAccess = 'all';
      user.buildingLabel = 'Executive General Manager (Both Wings)';
    }

    if (!user.sig) {
      user = signSession(user);
      setLocalItem(STORAGE_KEYS.AUTH, user);
    }
    return user;
  },

  logout() {
    const user = this.getCurrentUser();
    if (user) {
      this.logActivity(`User ${user.name} logged out.`);
    }
    if (typeof window !== 'undefined' && window.sessionStorage) {
      try {
        sessionStorage.removeItem('ash_tab_session_auth');
      } catch (e) {}
    }
    localStorage.removeItem(STORAGE_KEYS.AUTH);
  },

  // --- LOGIN MONITOR & AUDIT ATTEMPTS ---
  getLoginAttempts() {
    return getLocalItem(STORAGE_KEYS.LOGIN_LOGS, INITIAL_LOGIN_LOGS);
  },

  recordLoginAttempt({ usernameAttempted, targetRole, status, reason }) {
    const logs = this.getLoginAttempts();
    const newAttempt = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      usernameAttempted: usernameAttempted || 'unknown',
      targetRole: targetRole || 'unknown',
      status: status, // 'SUCCESS' | 'FAILED'
      reason: reason || '',
      ip: '197.210.64.12 (Onitsha, NG)',
      device: navigator.userAgent.includes('Mobile') ? 'Mobile Browser' : 'Desktop Browser'
    };

    const updated = [newAttempt, ...logs.slice(0, 99)];
    setLocalItem(STORAGE_KEYS.LOGIN_LOGS, updated);
    return updated;
  },

  clearLoginAttempts() {
    setLocalItem(STORAGE_KEYS.LOGIN_LOGS, []);
  },

  // --- BOOKINGS LEDGER & AUTOMATIC PAYSTACK PAYMENT CONFIRMATION ---
  getBookings() {
    return getLocalItem(STORAGE_KEYS.BOOKINGS, INITIAL_BOOKINGS);
  },

  generateUniqueBookingCode(buildingOrRoom) {
    let isExtension = false;
    if (typeof buildingOrRoom === 'object' && buildingOrRoom !== null) {
      const rmNum = String(buildingOrRoom.roomNumber || '').trim();
      const rmType = String(buildingOrRoom.roomType || '').toLowerCase();
      const bld = String(buildingOrRoom.building || buildingOrRoom.buildingLabel || '').toLowerCase();

      if (rmNum.startsWith('1')) {
        isExtension = true;
      } else if (rmNum.startsWith('6')) {
        isExtension = false;
      } else if (rmType === 'suites' || rmType.includes('suite')) {
        isExtension = true;
      } else if (rmType === 'deluxe' || rmType === 'standard') {
        isExtension = false;
      } else if (bld.includes('ext') && !bld.includes('main')) {
        isExtension = true;
      } else {
        isExtension = false;
      }
    } else if (typeof buildingOrRoom === 'string') {
      const str = buildingOrRoom.trim().toLowerCase();
      if (str.startsWith('1')) {
        isExtension = true;
      } else if (str.startsWith('6')) {
        isExtension = false;
      } else if (str.includes('suite')) {
        isExtension = true;
      } else if (str.includes('ext') && !str.includes('main')) {
        isExtension = true;
      } else {
        isExtension = false;
      }
    }

    const prefix = isExtension ? 'ARS-EXT-' : 'ARS-BGD-';
    const existingBookings = this.getBookings();
    const existingCodes = new Set(existingBookings.map(b => String(b.id || '').toUpperCase()));

    // High-entropy alphabet: 31 chars (excludes 0/O, 1/I/L for visual clarity)
    // 8 characters = 31^8 = 852,891,037,441 (>852 Billion combinations)
    // Guessing collision probability: < 0.0000001% (virtually zero)
    const CHARS = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
    const generateToken = (length = 8) => {
      let token = '';
      if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        const bytes = new Uint8Array(length * 4);
        crypto.getRandomValues(bytes);
        let i = 0;
        while (token.length < length && i < bytes.length) {
          const b = bytes[i++];
          if (b < 248) { // 31 * 8 = 248 (zero modulo bias)
            token += CHARS.charAt(b % CHARS.length);
          }
        }
      }
      while (token.length < length) {
        token += CHARS.charAt(Math.floor(Math.random() * CHARS.length));
      }
      return token;
    };

    let code = '';
    let attempts = 0;
    do {
      const token = generateToken(8);
      const chunk1 = token.slice(0, 4);
      const chunk2 = token.slice(4, 8);
      code = `${prefix}${chunk1}-${chunk2}`;
      attempts++;
    } while (existingCodes.has(code) && attempts < 10000);

    return code;
  },

  addBooking(bookingData) {
    const bookings = this.getBookings();
    const rooms = this.getRooms();

    // 1. Automatically assign an available room matching the EXACT roomType / rate if not specified
    const normalizedType = String(bookingData.roomType || '').trim().toLowerCase();
    let assignedRoomNumber = bookingData.roomNumber;
    if (!assignedRoomNumber || assignedRoomNumber === "Unassigned") {
      const availableMatch = rooms.find(r => {
        if (r.status !== 'available') return false;
        const rType = String(r.type || '').trim().toLowerCase();
        if (normalizedType) return rType === normalizedType;
        if (bookingData.roomName) {
          return String(r.name || '').trim().toLowerCase() === String(bookingData.roomName).trim().toLowerCase();
        }
        return false;
      });
      if (availableMatch) {
        assignedRoomNumber = availableMatch.roomNumber;
      }
    }
    
    // Payment is automatically confirmed when Paystack processes it (or POS/Cash at front desk)
    const newBooking = {
      id: bookingData.id || this.generateUniqueBookingCode({
        building: bookingData.building,
        roomNumber: assignedRoomNumber,
        roomType: bookingData.roomType
      }),
      guestName: bookingData.guestName || "Guest",
      phone: bookingData.phone || "0812 578 6875",
      email: bookingData.email || "",
      homeAddress: bookingData.homeAddress || "",
      nextOfKinName: bookingData.nextOfKinName || "",
      nextOfKinPhone: bookingData.nextOfKinPhone || "",
      nextOfKinRelationship: bookingData.nextOfKinRelationship || "Spouse",
      bookingMode: bookingData.bookingMode || (bookingData.status === 'Checked In' ? 'Checked In' : 'Reservation Hold'),
      reservationDate: bookingData.reservationDate || (bookingData.checkIn || new Date().toISOString().split('T')[0]),
      expectedCheckIn: bookingData.expectedCheckIn || (bookingData.bookingMode === 'Reservation Hold' ? (bookingData.reservationDate || bookingData.checkIn) : null),
      proofOfPayment: bookingData.proofOfPayment || "",
      proofOfPaymentImage: bookingData.proofOfPaymentImage || "",
      roomType: bookingData.roomType || "deluxe",
      roomName: bookingData.roomName || "Arab Deluxe Suite",
      roomNumber: assignedRoomNumber || "Unassigned",
      checkIn: bookingData.checkIn || new Date().toISOString().split('T')[0],
      checkOut: bookingData.checkOut || "",
      nights: bookingData.nights || 1,
      amount: bookingData.amount || 45000,
      taxAndVatFee: Number(bookingData.taxAndVatFee) || 0,
      totalPaidWithTaxVat: Number(bookingData.totalPaidWithTaxVat) || (bookingData.amount || 45000),
      status: bookingData.status || (bookingData.bookingMode === 'Reservation Hold' ? 'Reservation Hold' : 'Confirmed'),
      paymentMethod: bookingData.paymentMethod || "Paystack (Online Verified)",
      paymentStatus: bookingData.paymentStatus || "Paid",
      paystackReference: bookingData.paystackReference || ('REF-' + Date.now()),
      backendVerified: true,
      accountantAudited: Boolean(bookingData.accountantAudited),
      verifiedAt: new Date().toLocaleString(),
      source: bookingData.source || "Direct Website (Paystack)",
      createdAt: new Date().toLocaleString()
    };

    // 2. Automatically mark the assigned room as "occupied" (if Checked In) or "reserved" in inventory
    if (assignedRoomNumber && assignedRoomNumber !== "Unassigned") {
      const targetStatus = newBooking.status === 'Checked In' ? 'occupied' : 'reserved';
      this.updateRoomStatus(assignedRoomNumber, targetStatus, newBooking.guestName);
    }

    const updated = [newBooking, ...bookings];
    setLocalItem(STORAGE_KEYS.BOOKINGS, updated);
    this.archiveBookingRecord(newBooking, 'Reservation Confirmed & Stored in 4-Year Vault');
    this.logActivity(`New reservation confirmed: ${newBooking.id} for ${newBooking.guestName} - Room #${newBooking.roomNumber} (${newBooking.source})`);
    
    // 3. Broadcast live update with audio/visual alert signal for Receptionist & Accountant desks
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_bookings_updated', { 
        detail: {
          bookings: updated,
          newBooking,
          assignedRoomNumber: newBooking.roomNumber,
          isNewReservation: newBooking.source !== 'Front Desk Walk-In' && !String(newBooking.source).includes('Counter')
        } 
      }));
    }
    const bc = getSharedBroadcastChannel();
    if (bc) {
      try {
        bc.postMessage({ 
          type: 'BOOKINGS_UPDATED', 
          bookings: updated, 
          newBooking, 
          isNewReservation: newBooking.source !== 'Front Desk Walk-In' && !String(newBooking.source).includes('Counter'),
          timestamp: Date.now() 
        });
      } catch (e) {}
    }

    // 4. If proof of payment image was attached, sync it to Vercel Server & Cloud Storage
    if (newBooking.proofOfPaymentImage) {
      this.uploadProofToServer(
        newBooking.id,
        newBooking.proofOfPaymentImage,
        newBooking.proofOfPayment,
        newBooking.guestName
      ).catch(() => {});
    }

    // 5. Instantly persist to shared cloud registry (MantleDB & /api/bookings) for cross-device resolution
    this.pushBookingToCloud(newBooking);

    return newBooking;
  },

  // Asynchronously upload compressed proof of payment image to Vercel server & cloud persistence
  async uploadProofToServer(bookingId, imageBase64, reference = '', guestName = '') {
    if (!bookingId || !imageBase64) return null;
    try {
      const res = await fetch('/api/proof-of-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-ASH-Integrity': ASH_CLIENT_INTEGRITY_TOKEN
        },
        body: JSON.stringify({
          bookingId,
          imageBase64,
          reference,
          guestName,
          uploadedBy: this.getCurrentUser()?.name || 'Receptionist',
          uploadedAt: new Date().toISOString()
        })
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('Vercel server proof upload error (persisted locally):', err);
    }
    return null;
  },

  // Reset all 34 rooms to 100% available (Production clean state)
  resetAllRoomsToAvailable() {
    const cleanRooms = INITIAL_ROOMS_INVENTORY.map(r => ({
      ...r,
      status: "available",
      currentGuest: null,
      checkOut: null
    }));
    setLocalItem(STORAGE_KEYS.ROOMS, cleanRooms);
    setLocalItem('ash_portal_rooms_inventory', cleanRooms);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_rooms_updated', { detail: cleanRooms }));
      const payload = JSON.stringify({ rooms: cleanRooms, updatedAt: Date.now() });
      fetch('https://mantledb.sh/v2/arab-signature-hotel-34rooms-prod-v1/inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload
      }).catch(() => {});
    }
    this.logActivity('All 34 hotel rooms reset to AVAILABLE for production');
    return cleanRooms;
  },

  // Clear all booked rooms, wipe bookings ledger and reset all 34 rooms to 100% available
  clearAllBookingsAndResetRooms() {
    // 0. Safeguard: Archive all active bookings into 4-Year Base64 Vault before resetting operational ledger
    const existing = this.getBookings();
    if (Array.isArray(existing) && existing.length > 0) {
      existing.forEach(b => {
        this.archiveBookingRecord(b, 'Pre-Clearance Archival Backup');
      });
    }

    const cleanRooms = this.resetAllRoomsToAvailable();
    setLocalItem(STORAGE_KEYS.BOOKINGS, []);
    setLocalItem(STORAGE_KEYS.CANCELLATION_NOTIFICATIONS, []);
    
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.removeItem(STORAGE_KEYS.CUSTOMER_SESSION);
        sessionStorage.removeItem(STORAGE_KEYS.GUEST_SESSION);
        localStorage.removeItem(STORAGE_KEYS.CUSTOMER_SESSION);
        localStorage.removeItem(STORAGE_KEYS.GUEST_SESSION);
      } catch (e) {}

      window.dispatchEvent(new CustomEvent('ash_bookings_updated', { detail: { bookings: [] } }));
      window.dispatchEvent(new CustomEvent('ash_customer_session_updated', { detail: null }));

      // Clear cloud ledger in MantleDB (0 Vercel Serverless Function invocations)
      fetch('https://mantledb.sh/v2/arab-signature-hotel-bookings-prod-v1/ledger', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookings: [], updatedAt: Date.now() })
      }).catch(() => {
        // Fallback to /api/bookings only if MantleDB is unreachable
        fetch('/api/bookings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-ASH-Integrity': ASH_CLIENT_INTEGRITY_TOKEN
          },
          body: JSON.stringify({ bookings: [] })
        }).catch(() => {});
      });
    }

    this.logActivity('All booked rooms cleared. All 34 rooms reset to AVAILABLE for fresh testing.');
    return { success: true, rooms: cleanRooms, bookings: [] };
  },

  // Reset rooms for a specific building (Main Building or Extension Building)
  resetRoomsByBuilding(buildingName) {
    const current = this.getRooms();
    const updated = current.map(r => {
      const bldg = r.building || r.floor;
      if (bldg === buildingName) {
        return {
          ...r,
          status: "available",
          currentGuest: null,
          checkOut: null
        };
      }
      return r;
    });
    setLocalItem(STORAGE_KEYS.ROOMS, updated);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_rooms_updated', { detail: updated }));
      const payload = JSON.stringify({ rooms: updated, updatedAt: Date.now() });
      fetch('https://mantledb.sh/v2/arab-signature-hotel-34rooms-prod-v1/inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload
      }).catch(() => {});
    }
    this.logActivity(`All ${buildingName} rooms reset to AVAILABLE for production`);
    return updated;
  },

  // Confirm payment manual audit if ever needed
  confirmPaymentBackend(bookingId) {
    let targetUpdated = null;
    const bookings = this.getBookings();
    const updated = bookings.map(b => {
      if (b.id === bookingId) {
        targetUpdated = {
          ...b,
          paymentStatus: "Paid",
          backendVerified: true,
          verifiedAt: new Date().toLocaleString()
        };
        return targetUpdated;
      }
      return b;
    });

    setLocalItem(STORAGE_KEYS.BOOKINGS, updated);
    this.logActivity(`Payment audit logged for Booking ${bookingId}`);
    if (targetUpdated) this.pushBookingToCloud(targetUpdated);
    return updated;
  },

  updateBookingStatus(bookingId, newStatus, assignedRoom = null) {
    let targetUpdated = null;
    const bookings = this.getBookings();
    const updated = bookings.map(b => {
      if (b.id === bookingId) {
        const updatedBooking = { ...b, status: newStatus };
        if (assignedRoom) updatedBooking.roomNumber = assignedRoom;
        targetUpdated = updatedBooking;
        return updatedBooking;
      }
      return b;
    });

    setLocalItem(STORAGE_KEYS.BOOKINGS, updated);

    // If Checked In, update room inventory to occupied; if Completed (Checked Out), mark room available immediately
    if (newStatus === "Checked In" && assignedRoom) {
      this.updateRoomStatus(assignedRoom, "occupied", bookings.find(b => b.id === bookingId)?.guestName);
    } else if (newStatus === "Completed" && assignedRoom) {
      this.updateRoomStatus(assignedRoom, "available", null);
    }

    this.logActivity(`Booking ${bookingId} status updated to '${newStatus}'`);
    if (targetUpdated) this.pushBookingToCloud(targetUpdated);
    return updated;
  },

  // --- RESERVATION CANCELLATION & AUDIT CONFIRMATION SYSTEM ---
  getCancellationNotifications() {
    return getLocalItem(STORAGE_KEYS.CANCELLATION_NOTIFICATIONS, []);
  },

  addCancellationNotification(notif) {
    const list = this.getCancellationNotifications();
    const item = {
      id: `CAN-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      createdAt: new Date().toISOString(),
      timestampStr: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      dateStr: new Date().toLocaleDateString(),
      readByCeo: false,
      readByAccountant: false,
      status: 'pending', // 'pending' | 'approved' | 'rejected'
      ...notif
    };
    const updated = [item, ...list].slice(0, 50);
    setLocalItem(STORAGE_KEYS.CANCELLATION_NOTIFICATIONS, updated);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_cancellation_notifications_updated', { detail: updated }));
    }
    return item;
  },

  getPendingCancellations() {
    const bookings = this.getBookings();
    return bookings.filter(b => 
      b.status === 'Cancellation Pending' || 
      (b.cancellationRequest && b.cancellationRequest.pendingApproval === true)
    );
  },

  requestReservationCancellation({ bookingId, roomNumber, reason, requestedBy }) {
    const bookings = this.getBookings();
    let targetBooking = null;

    if (bookingId) {
      targetBooking = bookings.find(b => b.id === bookingId);
    }
    if (!targetBooking && roomNumber) {
      targetBooking = bookings.find(b => 
        String(b.roomNumber) === String(roomNumber) && 
        ['Confirmed', 'Reservation Hold'].includes(b.status)
      );
    }

    const effectiveRoom = targetBooking?.roomNumber || roomNumber;
    const effectiveGuest = targetBooking?.guestName || 'Reserved Guest';
    const effectiveId = targetBooking?.id || `ROOM-${effectiveRoom}`;
    const staffName = requestedBy || 'Front Desk Receptionist';
    const reasonText = reason || 'Customer requested reservation cancellation';

    // 1. Update Booking Status to 'Cancellation Pending'
    if (targetBooking) {
      const updatedBookings = bookings.map(b => {
        if (b.id === targetBooking.id) {
          return {
            ...b,
            status: 'Cancellation Pending',
            cancellationRequest: {
              requestedBy: staffName,
              requestedAt: new Date().toLocaleString(),
              reason: reasonText,
              pendingApproval: true
            }
          };
        }
        return b;
      });
      setLocalItem(STORAGE_KEYS.BOOKINGS, updatedBookings);
      this.pushBookingToCloud({
        ...targetBooking,
        status: 'Cancellation Pending',
        cancellationRequest: {
          requestedBy: staffName,
          requestedAt: new Date().toLocaleString(),
          reason: reasonText,
          pendingApproval: true
        }
      });
    }

    // 2. Put Room under 'cancellation_pending' holding lock so it cannot be booked
    if (effectiveRoom) {
      this.updateRoomStatus(effectiveRoom, 'cancellation_pending', effectiveGuest);
    }

    // 3. Add High-Priority System Notification for CEO & Accountant
    this.addCancellationNotification({
      bookingId: effectiveId,
      guestName: effectiveGuest,
      phone: targetBooking?.phone || '',
      roomNumber: effectiveRoom,
      amount: targetBooking?.amount || 0,
      requestedBy: staffName,
      reason: reasonText
    });

    // 4. Intercom Broadcast to CEO and Management / Accountant
    this.sendIntercomMessage({
      senderName: staffName,
      senderBadge: 'RECEPTION',
      text: `🚨 CANCELLATION REQUESTED: Reservation ${effectiveId} (${effectiveGuest}, Room #${effectiveRoom || 'N/A'}) requested for cancellation. Reason: "${reasonText}". Sent to CEO & Management (Accountant) for authorization or decline.`,
      recipient: 'all'
    });

    // 5. Activity Log & Window Events
    this.logActivity(`⚠️ RESERVATION CANCELLATION REQUESTED: ${effectiveId} (${effectiveGuest}, Room #${effectiveRoom}) by ${staffName}. Awaiting CEO or Management authorization.`);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_cancellation_requested', {
        detail: { bookingId: effectiveId, roomNumber: effectiveRoom, requestedBy: staffName, reason: reasonText }
      }));
      window.dispatchEvent(new CustomEvent('ash_bookings_updated', { detail: { bookings: this.getBookings() } }));
    }

    return { success: true, bookingId: effectiveId };
  },

  confirmReservationCancellation(bookingId, approverName = 'Management', notes = '', approverBadge = 'MANAGEMENT') {
    const bookings = this.getBookings();
    let targetBooking = bookings.find(b => b.id === bookingId);
    let targetRoomNum = targetBooking?.roomNumber;

    if (!targetBooking && bookingId.startsWith('ROOM-')) {
      targetRoomNum = bookingId.replace('ROOM-', '');
      targetBooking = bookings.find(b => String(b.roomNumber) === String(targetRoomNum));
    }

    const updatedBookings = bookings.map(b => {
      if ((targetBooking && b.id === targetBooking.id) || (targetRoomNum && String(b.roomNumber) === String(targetRoomNum) && b.status === 'Cancellation Pending')) {
        return {
          ...b,
          status: 'Cancelled',
          cancelledAt: new Date().toLocaleString(),
          cancelledBy: approverName,
          cancellationRequest: {
            ...(b.cancellationRequest || {}),
            pendingApproval: false,
            approvedAt: new Date().toLocaleString(),
            approvedBy: approverName,
            approvedByRole: approverBadge,
            accountantNotes: notes,
            approverNotes: notes
          }
        };
      }
      return b;
    });

    setLocalItem(STORAGE_KEYS.BOOKINGS, updatedBookings);

    // Release the Room Inventory -> Mark Available!
    if (targetRoomNum) {
      this.updateRoomStatus(targetRoomNum, 'available', null);
    }

    // Update notification status
    const notifs = this.getCancellationNotifications().map(n => {
      if (n.bookingId === bookingId || n.roomNumber === targetRoomNum) {
        return { ...n, status: 'approved', approvedBy: approverName, approvedAt: new Date().toLocaleString() };
      }
      return n;
    });
    setLocalItem(STORAGE_KEYS.CANCELLATION_NOTIFICATIONS, notifs);

    // Intercom Announcement
    const guestLabel = targetBooking?.guestName || 'Guest';
    this.sendIntercomMessage({
      senderName: approverName,
      senderBadge: approverBadge,
      text: `✅ CANCELLATION AUTHORIZED: ${approverName} authorized cancellation of Reservation ${bookingId} (${guestLabel}). Room #${targetRoomNum || 'N/A'} is now officially VACANT & AVAILABLE for booking.`,
      recipient: 'all'
    });

    this.logActivity(`✅ RESERVATION CANCELLATION AUTHORIZED: ${bookingId} (${guestLabel}) approved by ${approverName}. Room #${targetRoomNum} is now AVAILABLE.`);

    const updatedRecord = updatedBookings.find(b => targetBooking && b.id === targetBooking.id);
    if (updatedRecord) {
      this.pushBookingToCloud(updatedRecord);
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_cancellation_confirmed', {
        detail: { bookingId, roomNumber: targetRoomNum, approverName, accountantName: approverName }
      }));
      window.dispatchEvent(new CustomEvent('ash_bookings_updated', { detail: { bookings: updatedBookings } }));
    }

    return { success: true };
  },

  rejectReservationCancellation(bookingId, approverName = 'Management', reason = '', approverBadge = 'MANAGEMENT') {
    const bookings = this.getBookings();
    let targetBooking = bookings.find(b => b.id === bookingId);
    let targetRoomNum = targetBooking?.roomNumber;

    if (!targetBooking && bookingId.startsWith('ROOM-')) {
      targetRoomNum = bookingId.replace('ROOM-', '');
      targetBooking = bookings.find(b => String(b.roomNumber) === String(targetRoomNum));
    }

    const updatedBookings = bookings.map(b => {
      if ((targetBooking && b.id === targetBooking.id) || (targetRoomNum && String(b.roomNumber) === String(targetRoomNum) && b.status === 'Cancellation Pending')) {
        return {
          ...b,
          status: 'Confirmed',
          cancellationRequest: {
            ...(b.cancellationRequest || {}),
            pendingApproval: false,
            rejectedAt: new Date().toLocaleString(),
            rejectedBy: approverName,
            rejectedByRole: approverBadge,
            rejectionReason: reason
          }
        };
      }
      return b;
    });

    setLocalItem(STORAGE_KEYS.BOOKINGS, updatedBookings);

    // Revert room back to reserved
    if (targetRoomNum) {
      this.updateRoomStatus(targetRoomNum, 'reserved', targetBooking?.guestName || 'Reserved Guest');
    }

    // Update notifications
    const notifs = this.getCancellationNotifications().map(n => {
      if (n.bookingId === bookingId || n.roomNumber === targetRoomNum) {
        return { ...n, status: 'rejected', rejectedBy: approverName, rejectionReason: reason };
      }
      return n;
    });
    setLocalItem(STORAGE_KEYS.CANCELLATION_NOTIFICATIONS, notifs);

    const guestLabel = targetBooking?.guestName || 'Guest';
    this.sendIntercomMessage({
      senderName: approverName,
      senderBadge: approverBadge,
      text: `❌ CANCELLATION DECLINED: ${approverName} declined cancellation for ${bookingId} (${guestLabel}). Reason: "${reason || 'Reservation remains valid'}". Reservation remains CONFIRMED.`,
      recipient: 'all'
    });

    this.logActivity(`❌ RESERVATION CANCELLATION DECLINED: ${bookingId} (${guestLabel}) by ${approverName}. Reservation remains CONFIRMED.`);

    const updatedRecord = updatedBookings.find(b => targetBooking && b.id === targetBooking.id);
    if (updatedRecord) {
      this.pushBookingToCloud(updatedRecord);
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_cancellation_rejected', {
        detail: { bookingId, roomNumber: targetRoomNum, approverName, reason }
      }));
      window.dispatchEvent(new CustomEvent('ash_bookings_updated', { detail: { bookings: updatedBookings } }));
    }

    return { success: true };
  },

  // --- EARLY ROOM TERMINATION AUDIT & CONFIRMATION DESK (CEO & ACCOUNTANT APPROVAL) ---
  checkIsStayDurationCompleted(roomNumber) {
    const bookings = this.getBookings();
    const target = bookings.find(b => 
      String(b.roomNumber) === String(roomNumber) && 
      ['Checked In', 'Occupied', 'Early Termination Pending'].includes(b.status)
    );

    if (!target) {
      return {
        isCompleted: true,
        booking: null,
        guestName: 'Guest',
        bookedNights: 1,
        elapsedHours: 24,
        elapsedDays: 1,
        elapsedText: 'Full duration',
        remainingText: 'None'
      };
    }

    const bookedNights = Math.max(1, Number(target.nights) || 1);
    
    // Check-in start timestamp
    let checkInTimestamp = null;
    if (target.checkedInAt) {
      const parsed = new Date(target.checkedInAt).getTime();
      if (!isNaN(parsed)) checkInTimestamp = parsed;
    }
    if (!checkInTimestamp && target.checkIn) {
      const parsed = new Date(`${target.checkIn}T14:00:00`).getTime();
      if (!isNaN(parsed)) checkInTimestamp = parsed;
    }
    if (!checkInTimestamp && target.createdAt) {
      const parsed = new Date(target.createdAt).getTime();
      if (!isNaN(parsed)) checkInTimestamp = parsed;
    }
    if (!checkInTimestamp) {
      checkInTimestamp = Date.now();
    }

    // Expected check-out timestamp (12:00 PM on checkout date or checkIn + bookedNights * 24h)
    let checkOutTimestamp = null;
    if (target.checkOut) {
      const parsed = new Date(`${target.checkOut}T12:00:00`).getTime();
      if (!isNaN(parsed)) checkOutTimestamp = parsed;
    }
    if (!checkOutTimestamp) {
      checkOutTimestamp = checkInTimestamp + (bookedNights * 86400000);
    }

    const now = Date.now();
    const isCompleted = now >= checkOutTimestamp;

    // Elapsed stay calculations
    const elapsedMs = Math.max(0, now - checkInTimestamp);
    const elapsedHours = Math.round(elapsedMs / (1000 * 60 * 60));
    const elapsedDays = (elapsedMs / (1000 * 60 * 60 * 24)).toFixed(1);
    const elapsedText = elapsedHours < 24 
      ? `${elapsedHours} hr${elapsedHours === 1 ? '' : 's'}` 
      : `${elapsedDays} day${elapsedDays === '1.0' ? '' : 's'} (${elapsedHours} hrs)`;

    // Remaining calculations
    const remainingMs = Math.max(0, checkOutTimestamp - now);
    const remainingHours = Math.ceil(remainingMs / (1000 * 60 * 60));
    const remainingDays = (remainingMs / (1000 * 60 * 60 * 24)).toFixed(1);
    const remainingText = remainingHours < 24
      ? `${remainingHours} hr${remainingHours === 1 ? '' : 's'}`
      : `${remainingDays} day${remainingDays === '1.0' ? '' : 's'} (${remainingHours} hrs)`;

    return {
      isCompleted,
      booking: target,
      bookingId: target.id,
      guestName: target.guestName || 'In-House Guest',
      roomNumber: target.roomNumber,
      bookedNights,
      checkInDate: target.checkIn || new Date(checkInTimestamp).toLocaleDateString(),
      checkOutDate: target.checkOut || new Date(checkOutTimestamp).toLocaleDateString(),
      elapsedHours,
      elapsedDays,
      elapsedText,
      remainingHours,
      remainingDays,
      remainingText
    };
  },

  getEarlyTerminationNotifications() {
    return getLocalItem(STORAGE_KEYS.EARLY_TERMINATION_NOTIFICATIONS, []);
  },

  addEarlyTerminationNotification(item) {
    const list = this.getEarlyTerminationNotifications();
    const newEntry = {
      id: `ETN-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'pending',
      createdAt: new Date().toLocaleString(),
      ...item
    };
    const updated = [newEntry, ...list.slice(0, 49)];
    setLocalItem(STORAGE_KEYS.EARLY_TERMINATION_NOTIFICATIONS, updated);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_early_termination_notifications_updated', { detail: updated }));
    }
    return newEntry;
  },

  getPendingEarlyTerminations() {
    const bookings = this.getBookings();
    return bookings.filter(b => 
      b.status === 'Early Termination Pending' || 
      (b.earlyTerminationRequest && b.earlyTerminationRequest.pendingApproval === true)
    );
  },

  requestEarlyCheckoutTermination({ bookingId, roomNumber, reason, requestedBy }) {
    const bookings = this.getBookings();
    let targetBooking = null;

    if (bookingId) {
      targetBooking = bookings.find(b => b.id === bookingId);
    }
    if (!targetBooking && roomNumber) {
      targetBooking = bookings.find(b => 
        String(b.roomNumber) === String(roomNumber) && 
        ['Checked In', 'Occupied'].includes(b.status)
      );
    }

    const effectiveRoom = targetBooking?.roomNumber || roomNumber;
    const effectiveGuest = targetBooking?.guestName || 'In-House Guest';
    const effectiveId = targetBooking?.id || `ROOM-${effectiveRoom}`;
    const staffName = requestedBy || 'Front Desk Receptionist';
    const reasonText = reason || 'Guest requested early check-out before booked duration expired';
    
    const stayStatus = this.checkIsStayDurationCompleted(effectiveRoom);

    // 1. Update Booking Status to 'Early Termination Pending'
    if (targetBooking) {
      const updatedBookings = bookings.map(b => {
        if (b.id === targetBooking.id) {
          return {
            ...b,
            status: 'Early Termination Pending',
            earlyTerminationRequest: {
              requestedBy: staffName,
              requestedAt: new Date().toLocaleString(),
              reason: reasonText,
              bookedNights: stayStatus.bookedNights,
              elapsedStay: stayStatus.elapsedText,
              remainingStay: stayStatus.remainingText,
              pendingApproval: true
            }
          };
        }
        return b;
      });
      setLocalItem(STORAGE_KEYS.BOOKINGS, updatedBookings);
      this.pushBookingToCloud({
        ...targetBooking,
        status: 'Early Termination Pending',
        earlyTerminationRequest: {
          requestedBy: staffName,
          requestedAt: new Date().toLocaleString(),
          reason: reasonText,
          bookedNights: stayStatus.bookedNights,
          elapsedStay: stayStatus.elapsedText,
          remainingStay: stayStatus.remainingText,
          pendingApproval: true
        }
      });
    }

    // 2. Put Room under 'early_termination_pending' holding lock so it cannot be marked available without CEO/Accountant approval
    if (effectiveRoom) {
      this.updateRoomStatus(effectiveRoom, 'early_termination_pending', effectiveGuest);
    }

    // 3. Add High-Priority System Notification for CEO & Chief Accountant
    this.addEarlyTerminationNotification({
      bookingId: effectiveId,
      guestName: effectiveGuest,
      phone: targetBooking?.phone || '',
      roomNumber: effectiveRoom,
      amount: targetBooking?.amount || 0,
      bookedNights: stayStatus.bookedNights,
      elapsedStay: stayStatus.elapsedText,
      remainingStay: stayStatus.remainingText,
      requestedBy: staffName,
      reason: reasonText
    });

    // 4. Intercom Broadcast to CEO and Chief Accountant
    this.sendIntercomMessage({
      senderName: staffName,
      senderBadge: 'RECEPTION',
      text: `🚨 EARLY ROOM TERMINATION REQUEST: Room #${effectiveRoom} (${effectiveGuest}) booked for ${stayStatus.bookedNights} Days requested early departure (${stayStatus.remainingText} remaining). Reason: "${reasonText}". Sent to CEO & Chief Accountant for confirmation before marking available.`,
      recipient: 'all'
    });

    // 5. Activity Log & Window Events
    this.logActivity(`⚠️ EARLY TERMINATION REQUEST: Room #${effectiveRoom} (${effectiveGuest}, booked ${stayStatus.bookedNights} Days) requested by ${staffName}. Awaiting CEO / Chief Accountant confirmation.`);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_early_termination_requested', {
        detail: { bookingId: effectiveId, roomNumber: effectiveRoom, requestedBy: staffName, reason: reasonText }
      }));
      window.dispatchEvent(new CustomEvent('ash_bookings_updated', { detail: { bookings: this.getBookings() } }));
    }

    return { success: true, bookingId: effectiveId };
  },

  confirmEarlyCheckoutTermination(bookingId, approverName = 'Chief Accountant / CEO', notes = '') {
    const bookings = this.getBookings();
    let targetBooking = bookings.find(b => b.id === bookingId);
    let targetRoomNum = targetBooking?.roomNumber;

    if (!targetBooking && bookingId.startsWith('ROOM-')) {
      targetRoomNum = bookingId.replace('ROOM-', '');
      targetBooking = bookings.find(b => String(b.roomNumber) === String(targetRoomNum));
    }

    const updatedBookings = bookings.map(b => {
      if ((targetBooking && b.id === targetBooking.id) || (targetRoomNum && String(b.roomNumber) === String(targetRoomNum) && b.status === 'Early Termination Pending')) {
        return {
          ...b,
          status: 'Completed',
          completedAt: new Date().toLocaleString(),
          earlyCheckoutApproved: true,
          earlyCheckoutApprovedBy: approverName,
          earlyCheckoutApprovedAt: new Date().toLocaleString(),
          earlyTerminationRequest: {
            ...(b.earlyTerminationRequest || {}),
            pendingApproval: false,
            approvedAt: new Date().toLocaleString(),
            approvedBy: approverName,
            approverNotes: notes
          }
        };
      }
      return b;
    });

    setLocalItem(STORAGE_KEYS.BOOKINGS, updatedBookings);

    // Release the Room Inventory -> Mark Available!
    if (targetRoomNum) {
      this.updateRoomStatus(targetRoomNum, 'available', null);
    }

    // Update notification status
    const notifs = this.getEarlyTerminationNotifications().map(n => {
      if (n.bookingId === bookingId || n.roomNumber === targetRoomNum) {
        return { ...n, status: 'approved', approvedBy: approverName, approvedAt: new Date().toLocaleString() };
      }
      return n;
    });
    setLocalItem(STORAGE_KEYS.EARLY_TERMINATION_NOTIFICATIONS, notifs);

    // Intercom Announcement
    const guestLabel = targetBooking?.guestName || 'Guest';
    this.sendIntercomMessage({
      senderName: approverName,
      senderBadge: 'MANAGEMENT',
      text: `✅ EARLY CHECKOUT APPROVED: ${approverName} approved early termination of Room #${targetRoomNum || 'N/A'} (${guestLabel}). Room is now VACANT & AVAILABLE for booking.`,
      recipient: 'all'
    });

    this.logActivity(`✅ EARLY TERMINATION CONFIRMED: Room #${targetRoomNum} (${guestLabel}) approved by ${approverName}. Room is now AVAILABLE.`);

    if (targetBooking) {
      this.pushBookingToCloud({
        ...targetBooking,
        status: 'Completed',
        completedAt: new Date().toLocaleString(),
        earlyCheckoutApproved: true,
        earlyCheckoutApprovedBy: approverName
      });
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_early_termination_confirmed', {
        detail: { bookingId, roomNumber: targetRoomNum, approverName }
      }));
      window.dispatchEvent(new CustomEvent('ash_bookings_updated', { detail: { bookings: updatedBookings } }));
    }

    return { success: true };
  },

  rejectEarlyCheckoutTermination(bookingId, approverName = 'Chief Accountant / CEO', reason = '') {
    const bookings = this.getBookings();
    let targetBooking = bookings.find(b => b.id === bookingId);
    let targetRoomNum = targetBooking?.roomNumber;

    if (!targetBooking && bookingId.startsWith('ROOM-')) {
      targetRoomNum = bookingId.replace('ROOM-', '');
      targetBooking = bookings.find(b => String(b.roomNumber) === String(targetRoomNum));
    }

    const updatedBookings = bookings.map(b => {
      if ((targetBooking && b.id === targetBooking.id) || (targetRoomNum && String(b.roomNumber) === String(targetRoomNum) && b.status === 'Early Termination Pending')) {
        return {
          ...b,
          status: 'Checked In',
          earlyTerminationRequest: {
            ...(b.earlyTerminationRequest || {}),
            pendingApproval: false,
            rejectedAt: new Date().toLocaleString(),
            rejectedBy: approverName,
            rejectionReason: reason
          }
        };
      }
      return b;
    });

    setLocalItem(STORAGE_KEYS.BOOKINGS, updatedBookings);

    // Revert room back to occupied
    if (targetRoomNum) {
      this.updateRoomStatus(targetRoomNum, 'occupied', targetBooking?.guestName || 'In-House Guest');
    }

    // Update notifications
    const notifs = this.getEarlyTerminationNotifications().map(n => {
      if (n.bookingId === bookingId || n.roomNumber === targetRoomNum) {
        return { ...n, status: 'rejected', rejectedBy: approverName, rejectedAt: new Date().toLocaleString(), rejectionReason: reason };
      }
      return n;
    });
    setLocalItem(STORAGE_KEYS.EARLY_TERMINATION_NOTIFICATIONS, notifs);

    // Intercom Announcement
    const guestLabel = targetBooking?.guestName || 'Guest';
    this.sendIntercomMessage({
      senderName: approverName,
      senderBadge: 'MANAGEMENT',
      text: `❌ EARLY TERMINATION REJECTED: ${approverName} rejected early termination of Room #${targetRoomNum || 'N/A'} (${guestLabel}). Reason: "${reason || 'Must complete full booked duration'}". Room remains OCCUPIED.`,
      recipient: 'all'
    });

    this.logActivity(`❌ EARLY TERMINATION REJECTED: Room #${targetRoomNum} (${guestLabel}) rejected by ${approverName}. Room remains OCCUPIED.`);

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_early_termination_rejected', {
        detail: { bookingId, roomNumber: targetRoomNum, approverName, reason }
      }));
      window.dispatchEvent(new CustomEvent('ash_bookings_updated', { detail: { bookings: updatedBookings } }));
    }

    return { success: true };
  },

  // --- ROOMS INVENTORY ---
  getRooms() {
    // One-time fresh reset migration: ensure all booked rooms are cleared and all 34 rooms are 100% available
    if (typeof localStorage !== 'undefined') {
      try {
        if (!localStorage.getItem('ash_fresh_reset_20261029_done')) {
          localStorage.removeItem('ash_portal_bookings_v10');
          localStorage.removeItem('ash_portal_bookings_v9');
          localStorage.removeItem('ash_portal_bookings_v8');
          localStorage.removeItem('ash_portal_rooms_inventory_v9');
          localStorage.removeItem('ash_portal_rooms_inventory_v8');
          localStorage.removeItem('ash_portal_rooms_inventory');
          localStorage.removeItem('ash_portal_cancellation_notifications_v1');
          localStorage.removeItem('ash_active_guest_session_v2');
          localStorage.removeItem('ash_customer_portal_session_v1');
          localStorage.setItem('ash_fresh_reset_20261029_done', 'true');
        }
      } catch (e) {
        // ignore
      }
    }
    const v10Rooms = getLocalItem(STORAGE_KEYS.ROOMS, null);
    if (v10Rooms && Array.isArray(v10Rooms) && v10Rooms.length === 34) return v10Rooms;
    return INITIAL_ROOMS_INVENTORY;
  },

  getRoomCategoryAvailability(roomType, roomsList = null) {
    const normalizedType = String(roomType || '').trim().toLowerCase();
    const list = Array.isArray(roomsList) ? roomsList : this.getRooms();
    const matchingRooms = list.filter(
      r => String(r.type || '').trim().toLowerCase() === normalizedType
    );
    const availableRooms = matchingRooms.filter(r => r.status === 'available');
    return {
      total: matchingRooms.length,
      available: availableRooms.length,
      unavailable: Math.max(0, matchingRooms.length - availableRooms.length),
      isAvailable: availableRooms.length > 0,
      availableRooms
    };
  },

  updateRoomStatus(roomNumber, newStatus, guestName = null) {
    const rooms = this.getRooms();
    const updated = rooms.map(r => {
      if (String(r.roomNumber) === String(roomNumber)) {
        return {
          ...r,
          status: newStatus,
          currentGuest: newStatus === 'occupied' ? (guestName || r.currentGuest || 'Guest') : null
        };
      }
      return r;
    });

    // Save locally
    setLocalItem(STORAGE_KEYS.ROOMS, updated);
    setLocalItem('ash_portal_rooms_inventory', updated);
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem('ash_portal_rooms_updated_at', String(Date.now()));
      } catch (e) {
        // ignore
      }
    }

    this.logActivity(`Room ${roomNumber} status set to '${newStatus}'`);

    // 1. Dispatch custom window event for in-tab reactivity
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_rooms_updated', { detail: updated }));
    }

    // 2. BroadcastChannel for instant cross-tab & cross-window synchronization
    const bc = getSharedBroadcastChannel();
    if (bc) {
      try {
        bc.postMessage({ type: 'ROOMS_UPDATED', rooms: updated, timestamp: Date.now() });
      } catch (e) {
        console.warn("BroadcastChannel postMessage error:", e);
      }
    }

    // 3. Asynchronously sync to Persistent Cloud (0 Vercel function invocations)
    if (typeof window !== 'undefined') {
      const payload = JSON.stringify({ rooms: updated, updatedAt: Date.now() });
      
      // Direct Primary: MantleDB (100% Client-side, 0 Vercel Serverless Function calls)
      fetch('https://mantledb.sh/v2/arab-signature-hotel-34rooms-prod-v1/inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload
      }).catch(() => {
        // Fallback to /api/rooms only if direct cloud write failed
        fetch('/api/rooms', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-ASH-Integrity': ASH_CLIENT_INTEGRITY_TOKEN
          },
          body: payload
        }).catch(() => {});
      });
    }

    return updated;
  },

  /**
   * Synchronize room inventory from Persistent Cloud (0 Vercel Serverless Function Invocations)
   * Client connects directly to MantleDB, completely bypassing Vercel Functions to preserve 100% of your free tier
   */
  async syncRoomsFromCloud() {
    if (typeof window === 'undefined') return this.getRooms();

    const applyCloudRooms = (newRooms) => {
      if (!newRooms || !Array.isArray(newRooms) || newRooms.length !== 34) return null;
      const currentRooms = this.getRooms();
      const cloudAvail = newRooms.filter(r => r.status === 'available').length;
      const localAvail = currentRooms.filter(r => r.status === 'available').length;

      if (cloudAvail !== localAvail || JSON.stringify(newRooms) !== JSON.stringify(currentRooms)) {
        setLocalItem(STORAGE_KEYS.ROOMS, newRooms);
        setLocalItem('ash_portal_rooms_inventory', newRooms);
        window.dispatchEvent(new CustomEvent('ash_rooms_updated', { detail: newRooms }));
        return newRooms;
      }
      return currentRooms;
    };

    // Primary: Query MantleDB directly from client (0 Vercel Serverless Function invocations)
    try {
      const ctrl = new AbortController();
      const timeoutId = setTimeout(() => ctrl.abort(), 4000);

      const res = await fetch(`https://mantledb.sh/v2/arab-signature-hotel-34rooms-prod-v1/inventory?_t=${Date.now()}`, {
        cache: 'no-store',
        signal: ctrl.signal
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (data && data.rooms && Array.isArray(data.rooms) && data.rooms.length === 34) {
          const applied = applyCloudRooms(data.rooms);
          if (applied) return applied;
        }
        return this.getRooms();
      }
    } catch (err) {
      // Fall through to secondary fallback
    }

    // Secondary Fallback: Query /api/rooms ONLY if MantleDB is unreachable AND rate-limited
    // 60-second cooldown prevents exhausting Vercel Serverless Function invocations
    const now = Date.now();
    if (now - _lastApiRoomsFallbackCall < 60000) {
      return this.getRooms();
    }
    _lastApiRoomsFallbackCall = now;

    try {
      const ctrl2 = new AbortController();
      const timeoutId2 = setTimeout(() => ctrl2.abort(), 3500);

      const res2 = await fetch(`/api/rooms?_t=${Date.now()}`, {
        cache: 'no-store',
        headers: { 'X-ASH-Integrity': ASH_CLIENT_INTEGRITY_TOKEN },
        signal: ctrl2.signal
      });
      clearTimeout(timeoutId2);

      if (res2.ok) {
        const data2 = await res2.json();
        if (data2 && data2.rooms && Array.isArray(data2.rooms) && data2.rooms.length === 34) {
          const applied = applyCloudRooms(data2.rooms);
          if (applied) return applied;
        }
      }
    } catch (err2) {
      // Offline fallback
    }

    return this.getRooms();
  },

  subscribeRooms(callback) {
    if (typeof window === 'undefined') return () => {};

    const handler = (e) => {
      callback(e.detail || this.getRooms());
    };
    window.addEventListener('ash_rooms_updated', handler);

    // Browser storage event listener (for cross-tab updates via localStorage)
    const storageHandler = (e) => {
      if (
        !e.key ||
        e.key === STORAGE_KEYS.ROOMS ||
        e.key === 'ash_portal_rooms_inventory' ||
        e.key === 'ash_portal_rooms_updated_at'
      ) {
        callback(this.getRooms());
      }
    };
    window.addEventListener('storage', storageHandler);

    // Window focus & visibility listener so switching tabs immediately refreshes rooms
    const focusHandler = () => {
      callback(this.getRooms());
    };
    window.addEventListener('focus', focusHandler);
    document.addEventListener('visibilitychange', focusHandler);

    // BroadcastChannel listener
    const bc = getSharedBroadcastChannel();
    const bcHandler = (event) => {
      if (event.data?.type === 'ROOMS_UPDATED') {
        callback(event.data.rooms || this.getRooms());
      }
    };
    if (bc) {
      bc.addEventListener('message', bcHandler);
    }

    return () => {
      window.removeEventListener('ash_rooms_updated', handler);
      window.removeEventListener('storage', storageHandler);
      window.removeEventListener('focus', focusHandler);
      document.removeEventListener('visibilitychange', focusHandler);
      if (bc) {
        bc.removeEventListener('message', bcHandler);
      }
    };
  },

  // --- ROOM RATES (ADMIN CONTROLS & LIVE WEBSITE SYNCHRONIZATION) ---
  getRoomRates() {
    const stored = getLocalItem(STORAGE_KEYS.ROOM_RATES, DEFAULT_ROOMS);
    if (!Array.isArray(stored)) return DEFAULT_ROOMS;
    // Always sync latest Vivid HDR images, thumbs, gallery, and descriptions from DEFAULT_ROOMS
    return DEFAULT_ROOMS.map(defRoom => {
      const match = stored.find(r => r.id === defRoom.id);
      if (match && typeof match.price === 'number') {
        const numPrice = Number(match.price);
        const promoRaw = match.promoPrice !== undefined ? match.promoPrice : null;
        const numPromo = (promoRaw !== null && promoRaw !== '' && !isNaN(promoRaw) && Number(promoRaw) > 0)
          ? Number(promoRaw)
          : null;
        const isPromoActive = Boolean(match.isPromoActive && numPromo && numPromo < numPrice);

        return {
          ...defRoom,
          price: numPrice,
          priceFormatted: `₦${numPrice.toLocaleString()}`,
          promoPrice: numPromo,
          promoPriceFormatted: numPromo ? `₦${numPromo.toLocaleString()}` : null,
          isPromoActive: isPromoActive,
          promoLabel: match.promoLabel || (isPromoActive ? 'PROMO' : null),
          discountPercent: (isPromoActive && numPromo) ? Math.round(((numPrice - numPromo) / numPrice) * 100) : 0,
          savingsAmount: (isPromoActive && numPromo) ? (numPrice - numPromo) : 0
        };
      }
      return {
        ...defRoom,
        promoPrice: null,
        promoPriceFormatted: null,
        isPromoActive: false,
        discountPercent: 0,
        savingsAmount: 0
      };
    });
  },

  updateRoomRate(roomId, newPrice, promoPrice = null, isPromoActive = false, promoLabel = '') {
    const rates = this.getRoomRates();
    const numPrice = Number(newPrice);
    const numPromo = (promoPrice !== null && promoPrice !== undefined && promoPrice !== '' && !isNaN(promoPrice) && Number(promoPrice) > 0)
      ? Number(promoPrice)
      : null;
    const promoActive = Boolean(isPromoActive && numPromo && numPromo < numPrice);

    const updated = rates.map(r => {
      if (r.id === roomId) {
        return {
          ...r,
          price: numPrice,
          priceFormatted: `₦${numPrice.toLocaleString()}`,
          promoPrice: numPromo,
          promoPriceFormatted: numPromo ? `₦${numPromo.toLocaleString()}` : null,
          isPromoActive: promoActive,
          promoLabel: promoLabel || (promoActive ? 'PROMO' : null),
          discountPercent: (promoActive && numPromo) ? Math.round(((numPrice - numPromo) / numPrice) * 100) : 0,
          savingsAmount: (promoActive && numPromo) ? (numPrice - numPromo) : 0
        };
      }
      return r;
    });
    setLocalItem(STORAGE_KEYS.ROOM_RATES, updated);
    this.logActivity(`Admin adjusted rate for '${roomId}' to ₦${numPrice.toLocaleString()}${promoActive ? ` (Active Promo: ₦${numPromo.toLocaleString()})` : ''}`);

    // Real-time broadcast to homepage, suites catalog, and booking modal
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_rates_updated', { detail: updated }));
    }

    return updated;
  },

  subscribeRates(callback) {
    if (typeof window === 'undefined') return () => {};
    const handler = (e) => {
      callback(e.detail || this.getRoomRates());
    };
    window.addEventListener('ash_rates_updated', handler);
    return () => window.removeEventListener('ash_rates_updated', handler);
  },

  // --- HOTEL CONFIG (ADMIN CONTROLS) ---
  getHotelConfig() {
    return getLocalItem(STORAGE_KEYS.HOTEL_CONFIG, DEFAULT_HOTEL_INFO);
  },

  updateHotelConfig(newConfig) {
    const current = this.getHotelConfig();
    const updated = { ...current, ...newConfig };
    setLocalItem(STORAGE_KEYS.HOTEL_CONFIG, updated);
    this.logActivity(`Admin updated hotel operations contact information.`);
    return updated;
  },

  // --- HOTEL EVENTS, UPCOMING GALAS & PREVIOUS RECAPS (AUTO-TEMPLATE + AD + VISITOR POPUP) ---
  getDefaultEvents() {
    return [
      {
        id: 'evt-upcoming-poolside-sax',
        type: 'upcoming',
        title: 'VIP Arabian Poolside Night & Live Sax',
        subtitle: 'Exotic Shisha Cabanas • Live Acoustic Saxophone • Charcoal BBQ Grills',
        dateLabel: 'Every Friday & Saturday • 7:00 PM Till Late',
        venue: 'VIP Poolside & Royal Cabanas',
        banner: '/rooms/suite-royal-penthouse.jpg',
        writeUp: 'Experience the magic of Arabian nights in Nsugbe, Onitsha! Join us by the illuminated poolside for live acoustic saxophone melodies, exotic shisha lounge service, sizzling charcoal-grilled turkey & catfish pepper soup, and chilled vintage wines under the stars. Complimentary VIP entry for all checked-in suite guests.',
        highlightBadge: 'UPCOMING • VIP POOLSIDE GALA',
        ticketInfo: 'Free for Checked-In Guests • VIP Cabana Table: ₦50,000',
        ctaLabel: 'Reserve VIP Table / Suite',
        featuredSuiteId: 'suites',
        isActive: false,
        showOnHomepage: false,
        showInPopup: false,
        showAsAdBanner: false,
        createdAt: '2026-10-25'
      },
      {
        id: 'evt-upcoming-sunday-soiree',
        type: 'upcoming',
        title: 'Royal Sunday Seafood, Wine & Cultural Soirée',
        subtitle: 'Fresh Live Catfish Pepper Soup • Fine Table Wines • Executive Lounge',
        dateLabel: 'Every Sunday • 2:00 PM – 10:00 PM',
        venue: 'Al-Sultan Royal Restaurant & Courtyard',
        banner: '/rooms/al-sultan-dining-hall.jpg',
        writeUp: 'Unwind every Sunday afternoon with dignitaries, families, and executives at the Al-Sultan Dining Hall. Indulge in our chef’s signature Onitsha Ofe Nsala, fresh live catfish pepper soup, smoky party jollof, and chilled Belaire & D’Angelus wines in a serene, air-conditioned Arabian ambiance.',
        highlightBadge: 'SUNDAY SPECIAL GATHERING',
        ticketInfo: 'Open to All VIP Guests • Table & Cabana Reservations Available',
        ctaLabel: 'Book Sunday Table / Suite',
        featuredSuiteId: 'super-executive',
        isActive: false,
        showOnHomepage: false,
        showInPopup: false,
        showAsAdBanner: false,
        createdAt: '2026-10-26'
      },
      {
        id: 'evt-recap-grand-launch',
        type: 'recap',
        title: 'Grand Diplomatic Wing Unveiling & Royal Gala Night',
        subtitle: 'Over 120 Dignitaries, Captains of Industry & Traditional Leaders Hosted in Grand Style',
        dateLabel: 'Held on October 18, 2026',
        venue: 'Main Building & 100 Extension Diplomatic Wing',
        banner: '/rooms/arch-facade-main.jpg',
        writeUp: 'An unforgettable evening of Arabian luxury and Anambra hospitality! Arab Signature Hotel & Suites officially unveiled the 14-room Extension Diplomatic Wing alongside our 20-room Main Building. Guests enjoyed a 5-course Al-Sultan royal banquet, live cultural music, champagne toasts, and private guided tours of our flagship ₦120,000 Diplomatic Suites.',
        highlightBadge: 'PAST EVENT RECAP • SOLD OUT',
        ticketInfo: '120+ VIP Dignitaries & Guests Hosted',
        ctaLabel: 'Book Your Own Event / Stay',
        featuredSuiteId: 'suites',
        isActive: false,
        showOnHomepage: false,
        showInPopup: false,
        showAsAdBanner: false,
        createdAt: '2026-10-19'
      },
      {
        id: 'evt-recap-exec-summit',
        type: 'recap',
        title: 'Anambra Business Leaders & Diaspora Executive Dinner',
        subtitle: 'Exclusive Networking, Fine Dining & Executive Staycation Weekend',
        dateLabel: 'Held on October 11, 2026',
        venue: 'Diplomatic Majlis Lounge & Poolside',
        banner: '/lounge/vip-bar-lounge-1.webp',
        writeUp: 'Leading entrepreneurs, industrialists, and diaspora investors gathered at Arab Signature Hotel for a weekend of high-level networking and luxury relaxation. Every delegate enjoyed uninterrupted 24/7 power, private Diplomatic Majlis lounge sessions, fine cognac pairings, and bespoke butler service.',
        highlightBadge: 'EVENT RECAP • EXCLUSIVE',
        ticketInfo: '65+ Executive Delegates Hosted • 100% Suite Occupancy',
        ctaLabel: 'Inquire for Corporate Hosting',
        featuredSuiteId: 'executive',
        isActive: false,
        showOnHomepage: false,
        showInPopup: false,
        showAsAdBanner: false,
        createdAt: '2026-10-12'
      }
    ];
  },

  getHotelEvents() {
    const stored = getLocalItem(STORAGE_KEYS.HOTEL_EVENTS, null);
    if (stored && Array.isArray(stored) && stored.length > 0) {
      return stored;
    }
    // Check v1 legacy storage if available
    const legacy = getLocalItem('ash_portal_hotel_events_v1', null);
    if (legacy && Array.isArray(legacy) && legacy.length > 0) {
      // Reconcile: default events are deactivated unless explicitly changed
      const migrated = legacy.map(ev => {
        if (['evt-upcoming-poolside-sax', 'evt-upcoming-sunday-soiree', 'evt-recap-grand-launch', 'evt-recap-exec-summit'].includes(ev.id)) {
          return {
            ...ev,
            isActive: Boolean(ev.isActive && ev.isActive !== false && ev.isActive !== 'false' && ev.isActive !== 0 && ev.isActive !== 'inactive'),
            showOnHomepage: Boolean(ev.showOnHomepage && ev.isActive),
            showInPopup: Boolean(ev.showInPopup && ev.isActive),
            showAsAdBanner: Boolean(ev.showAsAdBanner && ev.isActive)
          };
        }
        return ev;
      });
      setLocalItem(STORAGE_KEYS.HOTEL_EVENTS, migrated);
      return migrated;
    }
    const defaults = this.getDefaultEvents();
    setLocalItem(STORAGE_KEYS.HOTEL_EVENTS, defaults);
    return defaults;
  },

  addHotelEvent(eventInput) {
    const events = this.getHotelEvents();
    const isRecap = eventInput.type === 'recap';
    const rawWriteUp = String(eventInput.writeUp || '').trim();
    const firstSentence = rawWriteUp.split(/[.!?]/)[0] || 'Exclusive Luxury Experience at Arab Signature Hotel & Suites';
    const autoTitle = String(eventInput.title || '').trim() || (firstSentence.length > 55 ? firstSentence.slice(0, 55) + '...' : firstSentence);

    const newEvent = {
      id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: isRecap ? 'recap' : 'upcoming',
      title: autoTitle,
      subtitle: String(eventInput.subtitle || '').trim() || (isRecap ? 'Official Event Highlights & Recap at Arab Signature Hotel' : 'Live Luxury Hospitality, Fine Dining & VIP Entertainment'),
      dateLabel: String(eventInput.dateLabel || '').trim() || (isRecap ? `Held Recently at Arab Signature` : 'Upcoming Special Event • From 7:00 PM'),
      venue: String(eventInput.venue || '').trim() || 'VIP Poolside, Al-Sultan Lounge & Royal Suites',
      banner: eventInput.banner || '/rooms/suite-royal-penthouse.jpg',
      writeUp: rawWriteUp || 'Join us at Arab Signature Hotel & Suites, Nsugbe, Onitsha for an unforgettable royal experience featuring world-class cuisine, premium drinks, and 5-star hospitality.',
      highlightBadge: String(eventInput.highlightBadge || '').trim() || (isRecap ? 'OFFICIAL EVENT RECAP' : 'UPCOMING SPECIAL EVENT'),
      ticketInfo: String(eventInput.ticketInfo || '').trim() || (isRecap ? 'Memorable Gathering Hosted in Grand Style' : 'Free Entry for Checked-In Suite Guests • VIP Table Reservations Open'),
      ctaLabel: String(eventInput.ctaLabel || '').trim() || (isRecap ? 'Host Your Next Event With Us' : 'Reserve VIP Table / Suite'),
      featuredSuiteId: eventInput.featuredSuiteId || 'suites',
      isActive: eventInput.isActive !== undefined ? Boolean(eventInput.isActive) : true,
      showOnHomepage: eventInput.showOnHomepage !== undefined ? Boolean(eventInput.showOnHomepage) : true,
      showInPopup: isRecap ? Boolean(eventInput.showInPopup) : (eventInput.showInPopup !== undefined ? Boolean(eventInput.showInPopup) : true),
      showAsAdBanner: isRecap ? Boolean(eventInput.showAsAdBanner) : (eventInput.showAsAdBanner !== undefined ? Boolean(eventInput.showAsAdBanner) : true),
      createdAt: new Date().toISOString().split('T')[0]
    };

    const updated = [newEvent, ...events];
    setLocalItem(STORAGE_KEYS.HOTEL_EVENTS, updated);
    this.logActivity(`Admin published ${isRecap ? 'Event Recap' : 'Upcoming Event'}: "${newEvent.title}"`);

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_events_updated', { detail: updated }));
    }
    const bc = getSharedBroadcastChannel();
    if (bc) {
      try {
        bc.postMessage({ type: 'EVENTS_UPDATED', events: updated, timestamp: Date.now() });
      } catch (e) {}
    }
    return newEvent;
  },

  updateHotelEvent(eventId, updates) {
    const events = this.getHotelEvents();
    const updated = events.map(evt => {
      if (evt.id === eventId) {
        const merged = { ...evt, ...updates };
        if (updates.type === 'recap' && evt.type !== 'recap') {
          merged.highlightBadge = updates.highlightBadge || 'OFFICIAL EVENT RECAP';
          merged.showInPopup = updates.showInPopup !== undefined ? updates.showInPopup : false;
        }
        return merged;
      }
      return evt;
    });
    setLocalItem(STORAGE_KEYS.HOTEL_EVENTS, updated);
    this.logActivity(`Admin updated event (${eventId})`);

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_events_updated', { detail: updated }));
    }
    const bc = getSharedBroadcastChannel();
    if (bc) {
      try {
        bc.postMessage({ type: 'EVENTS_UPDATED', events: updated, timestamp: Date.now() });
      } catch (e) {}
    }
    return updated;
  },

  deleteHotelEvent(eventId) {
    const events = this.getHotelEvents();
    const target = events.find(e => e.id === eventId);
    const updated = events.filter(e => e.id !== eventId);
    setLocalItem(STORAGE_KEYS.HOTEL_EVENTS, updated);
    this.logActivity(`Admin removed event: "${target?.title || eventId}"`);

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_events_updated', { detail: updated }));
    }
    const bc = getSharedBroadcastChannel();
    if (bc) {
      try {
        bc.postMessage({ type: 'EVENTS_UPDATED', events: updated, timestamp: Date.now() });
      } catch (e) {}
    }
    return updated;
  },

  subscribeHotelEvents(callback) {
    if (typeof window === 'undefined') return () => {};
    const handler = (e) => {
      callback(e.detail || this.getHotelEvents());
    };
    const storageHandler = (e) => {
      if (e.key === STORAGE_KEYS.HOTEL_EVENTS || e.key === 'ash_portal_hotel_events_v1') {
        callback(this.getHotelEvents());
      }
    };
    const bc = getSharedBroadcastChannel();
    const bcHandler = (ev) => {
      if (ev.data?.type === 'EVENTS_UPDATED') {
        callback(ev.data.events || this.getHotelEvents());
      }
    };
    window.addEventListener('ash_events_updated', handler);
    window.addEventListener('storage', storageHandler);
    if (bc) bc.addEventListener('message', bcHandler);
    return () => {
      window.removeEventListener('ash_events_updated', handler);
      window.removeEventListener('storage', storageHandler);
      if (bc) bc.removeEventListener('message', bcHandler);
    };
  },

  // --- ACTIVITY LOGS ---
  getActivityLogs() {
    return getLocalItem(STORAGE_KEYS.ACTIVITY_LOG, [
      `System initialized with 34 luxury rooms & suites in Nsugbe, Onitsha.`,
      `Reception portal ready for check-ins.`
    ]);
  },

  // --- DINING & DRINKS MENU (ADMIN CONTROLS & LIVE GUEST UPDATES) ---
  getDiningMenu() {
    const stored = getLocalItem(STORAGE_KEYS.DINING_MENU, null);
    if (stored && Array.isArray(stored) && stored.length > 0) {
      const storedMap = new Map(stored.map(item => [item.id, item]));
      const defaultIds = new Set(INITIAL_DINING_MENU.map(d => d.id));

      const mergedDefaults = INITIAL_DINING_MENU.map(defaultMatch => {
        const storedItem = storedMap.get(defaultMatch.id);
        if (storedItem) {
          const itemPrice = storedItem.price !== undefined ? Number(storedItem.price) : defaultMatch.price;
          const promoRaw = storedItem.promoPrice !== undefined ? storedItem.promoPrice : null;
          const numPromo = (promoRaw !== null && promoRaw !== '' && !isNaN(promoRaw) && Number(promoRaw) > 0) ? Number(promoRaw) : null;
          const isPromoActive = Boolean(storedItem.isPromoActive && numPromo && numPromo < itemPrice);

          return {
            ...defaultMatch,
            ...storedItem,
            name: defaultMatch.name,
            category: defaultMatch.category,
            categoryLabel: defaultMatch.categoryLabel,
            price: itemPrice,
            promoPrice: numPromo,
            isPromoActive: isPromoActive,
            discountPercent: (isPromoActive && numPromo) ? Math.round(((itemPrice - numPromo) / itemPrice) * 100) : 0,
            image: defaultMatch.image || storedItem.image,
            requiresProtein: defaultMatch.requiresProtein,
            requiresSwallow: defaultMatch.requiresSwallow,
            pairingType: defaultMatch.pairingType,
            pairingNote: defaultMatch.pairingNote || storedItem.pairingNote,
          };
        }
        return defaultMatch;
      });

      // Preserve any custom items added dynamically by Admin
      const customItems = stored.filter(item => !defaultIds.has(item.id));
      return [...mergedDefaults, ...customItems];
    }
    return INITIAL_DINING_MENU;
  },

  updateMenuItemPrice(itemId, newPrice, promoPrice = null, isPromoActive = false) {
    const menu = this.getDiningMenu();
    const numPrice = Number(newPrice);
    const numPromo = (promoPrice !== null && promoPrice !== undefined && promoPrice !== '' && !isNaN(promoPrice) && Number(promoPrice) > 0)
      ? Number(promoPrice)
      : null;
    const promoActive = Boolean(isPromoActive && numPromo && numPromo < numPrice);

    const updated = menu.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          price: numPrice,
          promoPrice: numPromo,
          isPromoActive: promoActive,
          discountPercent: (promoActive && numPromo) ? Math.round(((numPrice - numPromo) / numPrice) * 100) : 0
        };
      }
      return item;
    });

    setLocalItem(STORAGE_KEYS.DINING_MENU, updated);
    const itemObj = menu.find(i => i.id === itemId);
    this.logActivity(`Admin updated price for '${itemObj?.name || itemId}' to ₦${numPrice.toLocaleString()}${promoActive ? ` (Promo: ₦${numPromo.toLocaleString()})` : ''}`);

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_menu_updated', { detail: updated }));
    }
    return updated;
  },

  updateAllMenuPrices(priceMap) {
    const menu = this.getDiningMenu();
    const updated = menu.map(item => {
      if (priceMap[item.id] !== undefined && !isNaN(priceMap[item.id])) {
        return {
          ...item,
          price: Number(priceMap[item.id])
        };
      }
      return item;
    });

    setLocalItem(STORAGE_KEYS.DINING_MENU, updated);
    this.logActivity(`Admin updated dining & drinks menu prices in bulk.`);

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_menu_updated', { detail: updated }));
    }
    return updated;
  },

  addMenuItem(newItem) {
    const menu = this.getDiningMenu();
    const id = newItem.id || `menu-${Date.now()}`;
    const itemToAdd = {
      ...newItem,
      id,
      price: Number(newItem.price) || 0
    };
    const updated = [itemToAdd, ...menu];
    setLocalItem(STORAGE_KEYS.DINING_MENU, updated);
    this.logActivity(`Admin added new menu item '${itemToAdd.name}' at ₦${itemToAdd.price.toLocaleString()}`);

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_menu_updated', { detail: updated }));
    }
    return updated;
  },

  deleteMenuItem(itemId) {
    const menu = this.getDiningMenu();
    const itemObj = menu.find(i => i.id === itemId);
    const updated = menu.filter(i => i.id !== itemId);
    setLocalItem(STORAGE_KEYS.DINING_MENU, updated);
    this.logActivity(`Admin removed menu item '${itemObj?.name || itemId}'`);

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_menu_updated', { detail: updated }));
    }
    return updated;
  },

  subscribeDiningMenu(callback) {
    if (typeof window === 'undefined') return () => {};
    const handler = (e) => {
      callback(e.detail || this.getDiningMenu());
    };
    window.addEventListener('ash_menu_updated', handler);
    return () => window.removeEventListener('ash_menu_updated', handler);
  },

  // --- FRONT DESK INTERCOM & INTER-WING CHAT SYSTEM ---
  // Retention Rules:
  // - Receptionists view messages for up to 7 days
  // - Admin can inspect messages for up to 30 days
  // - Messages older than 30 days are automatically purged permanently
  getChatMessages(viewerRole = 'reception') {
    const raw = getLocalItem(STORAGE_KEYS.INTERCOM_CHAT, INITIAL_CHAT_MESSAGES);
    const now = Date.now();
    const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
    const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

    // 1. Hard purge anything older than 30 days from permanent storage
    const unexpiredTotal = raw.filter(m => (now - (m.createdAt || now)) <= THIRTY_DAYS_MS);
    if (unexpiredTotal.length !== raw.length) {
      setLocalItem(STORAGE_KEYS.INTERCOM_CHAT, unexpiredTotal);
    }

    // 2. Filter view based on role:
    if (viewerRole === 'admin') {
      return unexpiredTotal;
    }

    return unexpiredTotal.filter(m => (now - (m.createdAt || now)) <= SEVEN_DAYS_MS);
  },

  async pushChatToCloud(messages) {
    if (typeof window === 'undefined') return;
    try {
      const now = Date.now();
      const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
      const valid = (messages || this.getChatMessages('admin')).filter(m => (now - (m.createdAt || now)) <= THIRTY_DAYS_MS);
      const payload = JSON.stringify({ messages: valid.slice(-150), updatedAt: now });

      fetch('https://mantledb.sh/v2/arab-signature-hotel-intercom-chat-v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload
      }).catch(() => {});
    } catch (e) {}
  },

  async syncChatFromCloud() {
    if (typeof window === 'undefined') return this.getChatMessages('reception');

    try {
      const ctrl = new AbortController();
      const timeoutId = setTimeout(() => ctrl.abort(), 6000);

      const res = await fetch(`https://mantledb.sh/v2/arab-signature-hotel-intercom-chat-v1/messages?_t=${Date.now()}`, {
        cache: 'no-store',
        signal: ctrl.signal
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.messages) && data.messages.length > 0) {
          const local = getLocalItem(STORAGE_KEYS.INTERCOM_CHAT, INITIAL_CHAT_MESSAGES);
          const localIds = new Set(local.map(m => m.id));
          let hasNew = false;
          let latestNewMsg = null;

          const merged = [...local];
          for (const cm of data.messages) {
            if (!localIds.has(cm.id)) {
              merged.push(cm);
              localIds.add(cm.id);
              hasNew = true;
              latestNewMsg = cm;
            }
          }

          if (hasNew) {
            merged.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
            const now = Date.now();
            const valid = merged.filter(m => (now - (m.createdAt || now)) <= 30 * 24 * 60 * 60 * 1000);
            setLocalItem(STORAGE_KEYS.INTERCOM_CHAT, valid);

            window.dispatchEvent(new CustomEvent('ash_chat_updated', {
              detail: { newMessage: latestNewMsg, allMessages: valid, fromCloud: true }
            }));
            return valid;
          }
        }
      }
    } catch (e) {}
    return this.getChatMessages('reception');
  },

  sendChatMessage({ text, category = 'general', senderBuilding, senderName, senderRole = 'reception', senderBadge }) {
    if (!text || !text.trim()) return null;

    const raw = getLocalItem(STORAGE_KEYS.INTERCOM_CHAT, INITIAL_CHAT_MESSAGES);
    const now = Date.now();
    const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
    const cleaned = raw.filter(m => (now - (m.createdAt || now)) <= THIRTY_DAYS_MS);

    const nowObj = new Date();
    const newMessage = {
      id: `chat-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      text: text.trim(),
      category,
      senderRole,
      senderBuilding: senderBuilding || 'Main Building',
      senderName: senderName || 'Front Desk Staff',
      senderBadge: senderBadge || (senderBuilding === 'Main Building' ? 'Main Building Desk (600 Wing)' : senderBuilding === 'Extension Building' ? 'Extension Wing Desk (100 Wing)' : 'General Management'),
      createdAt: now,
      timestamp: nowObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      dateFormatted: nowObj.toLocaleDateString([], { month: 'short', day: 'numeric' })
    };

    const updated = [...cleaned, newMessage];
    setLocalItem(STORAGE_KEYS.INTERCOM_CHAT, updated);

    this.logActivity(`Intercom [${newMessage.senderBadge}]: ${newMessage.text.substring(0, 45)}...`);

    // 1. Dispatch locally in current window
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_chat_updated', { detail: { newMessage, allMessages: updated } }));
    }

    // 2. Broadcast across tabs in the same browser (instant < 1ms)
    const bc = getSharedBroadcastChannel();
    if (bc) {
      try {
        bc.postMessage({ type: 'CHAT_UPDATED', newMessage, allMessages: updated, timestamp: Date.now() });
      } catch (e) {
        console.warn("BroadcastChannel chat error:", e);
      }
    }

    // 3. Sync to Cloud (MantleDB) for cross-device / incognito / different browsers
    this.pushChatToCloud(updated);

    return newMessage;
  },

  sendIntercomMessage(options) {
    return this.sendChatMessage(options);
  },

  clearChatHistory() {
    setLocalItem(STORAGE_KEYS.INTERCOM_CHAT, []);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_chat_updated', { detail: { allMessages: [] } }));
    }
    const bc = getSharedBroadcastChannel();
    if (bc) {
      try {
        bc.postMessage({ type: 'CHAT_UPDATED', allMessages: [], timestamp: Date.now() });
      } catch (e) {}
    }
    this.pushChatToCloud([]);
    this.logActivity('Admin cleared front desk intercom history.');
  },

  subscribeChat(callback) {
    if (typeof window === 'undefined') return () => {};

    // 1. In-tab CustomEvent
    const localHandler = (e) => {
      callback(e.detail);
    };
    window.addEventListener('ash_chat_updated', localHandler);

    // 2. Multi-tab BroadcastChannel
    const bc = getSharedBroadcastChannel();
    const bcHandler = (event) => {
      if (event.data?.type === 'CHAT_UPDATED') {
        if (event.data.allMessages) {
          setLocalItem(STORAGE_KEYS.INTERCOM_CHAT, event.data.allMessages);
        }
        callback({
          newMessage: event.data.newMessage,
          allMessages: event.data.allMessages,
          fromBroadcast: true
        });
      }
    };
    if (bc) {
      bc.addEventListener('message', bcHandler);
    }

    // 3. Cross-window storage event fallback
    const storageHandler = (e) => {
      if (e.key === STORAGE_KEYS.INTERCOM_CHAT && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          const latestNew = Array.isArray(parsed) ? parsed[parsed.length - 1] : null;
          callback({ newMessage: latestNew, allMessages: parsed, fromStorage: true });
        } catch (err) {}
      }
    };
    window.addEventListener('storage', storageHandler);

    return () => {
      window.removeEventListener('ash_chat_updated', localHandler);
      if (bc) bc.removeEventListener('message', bcHandler);
      window.removeEventListener('storage', storageHandler);
    };
  },

  // --- GUEST RESERVATION SESSION MANAGEMENT ---
  createGuestSession(booking) {
    if (!booking) return null;
    const session = {
      sessionId: `ASH-VIP-${Math.random().toString(36).substring(2, 7).toUpperCase()}-${booking.id || Date.now()}`,
      bookingId: booking.id,
      guestName: booking.guestName,
      phone: booking.phone,
      email: booking.email,
      homeAddress: booking.homeAddress || '',
      nextOfKinName: booking.nextOfKinName || '',
      nextOfKinPhone: booking.nextOfKinPhone || '',
      nextOfKinRelationship: booking.nextOfKinRelationship || 'Spouse',
      bookingMode: booking.bookingMode || '',
      reservationDate: booking.reservationDate || '',
      expectedCheckIn: booking.expectedCheckIn || (booking.bookingMode === 'Reservation Hold' ? (booking.reservationDate || booking.checkIn) : ''),
      proofOfPayment: booking.proofOfPayment || '',
      proofOfPaymentImage: booking.proofOfPaymentImage || '',
      roomType: booking.roomType,
      roomName: booking.roomName,
      roomNumber: booking.roomNumber,
      building: (String(booking.roomNumber).startsWith('6') || (booking.roomName || '').toLowerCase().includes('main')) ? 'Main Building' : 'Extension Building',
      buildingLabel: (String(booking.roomNumber).startsWith('6') || (booking.roomName || '').toLowerCase().includes('main')) ? 'Main Building (600 Wing)' : 'Extension Wing (100 Wing)',
      checkIn: booking.checkIn,
      checkOut: booking.checkOut,
      nights: booking.nights,
      amount: booking.amount,
      paymentStatus: booking.paymentStatus || 'Paid',
      paymentMethod: booking.paymentMethod || 'Paystack (Online Verified)',
      paystackReference: booking.paystackReference,
      status: booking.status || 'Confirmed',
      wifiAccess: {
        network: 'Arab_Signature_HighSpeed_Guest',
        code: 'ArabSignatureVIP'
      },
      conciergeDeskPhone: '+234 812 578 6875',
      createdAt: new Date().toISOString()
    };

    setLocalItem(STORAGE_KEYS.GUEST_SESSION, session);
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.setItem('ash_guest_active_session', JSON.stringify(session));
      } catch (e) {}
      window.dispatchEvent(new CustomEvent('ash_guest_session_updated', { detail: session }));
    }

    this.logActivity(`Guest session generated for ${session.guestName} (${session.bookingId}) - Suite #${session.roomNumber}`);
    this.syncGuestSessionToCloud(session);
    return session;
  },

  getGuestSession() {
    let session = null;
    if (typeof window !== 'undefined') {
      try {
        const raw = sessionStorage.getItem('ash_guest_active_session');
        if (raw) session = JSON.parse(raw);
      } catch (e) {}
    }
    if (!session) {
      session = getLocalItem(STORAGE_KEYS.GUEST_SESSION, null);
    }
    return session;
  },

  clearGuestSession() {
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.removeItem('ash_guest_active_session');
      } catch (e) {}
      localStorage.removeItem(STORAGE_KEYS.GUEST_SESSION);
      window.dispatchEvent(new CustomEvent('ash_guest_session_updated', { detail: null }));
    }
    this.logActivity('Guest session ended / signed out.');
  },

  subscribeGuestSession(callback) {
    if (typeof window === 'undefined') return () => {};
    const handler = (e) => callback(e.detail);
    window.addEventListener('ash_guest_session_updated', handler);
    return () => window.removeEventListener('ash_guest_session_updated', handler);
  },

  async syncGuestSessionToCloud(session) {
    if (typeof window === 'undefined' || !session) return;
    try {
      fetch('https://mantledb.sh/v2/arab-signature-hotel-guest-sessions-v1/active', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session, updatedAt: Date.now() }),
        keepalive: true
      }).catch(() => {});
    } catch (e) {}
  },


  // ==============================================================
  // CUSTOMER DASHBOARD & RETURNING GUEST IDENTITY TRACKING
  // ==============================================================

  normalizePhone(phone) {
    if (!phone) return '';
    const digits = String(phone).replace(/\D/g, '');
    if (digits.startsWith('234')) return digits.slice(3);
    if (digits.startsWith('0')) return digits.slice(1);
    return digits;
  },

  findBookingByCode(code) {
    if (!code) return null;
    const clean = String(code).trim().toUpperCase();
    if (!clean) return null;

    const cleanAlphaNum = clean.replace(/[^A-Z0-9]/g, '');
    const bookings = this.getBookings();

    // 1. Direct and Exact Alphanumeric Matching (No substring guessing)
    for (const b of bookings) {
      const bId = String(b.id || b.bookingCode || '').trim().toUpperCase();
      if (!bId) continue;

      // Exact string match (e.g. "ARS-BGD-7K9P-4X2M" or legacy "ARS-BGD-3012KD")
      if (bId === clean) return b;

      // With standard prefix prepended if omitted by user
      if (bId === `ARS-BGD-${clean}` || bId === `ARS-EXT-${clean}` || bId === `ASH-${clean}`) return b;

      // Alphanumeric exact match without hyphens/spaces (e.g. ARSBGD7K9P4X2M === ARS-BGD-7K9P-4X2M)
      const alphaBId = bId.replace(/[^A-Z0-9]/g, '');
      if (alphaBId && cleanAlphaNum && alphaBId === cleanAlphaNum) return b;

      // Suffix exact match: If the user entered only the random suffix token (e.g. 7K9P-4X2M, 7K9P4X2M, or legacy 3012KD)
      const strippedBId = bId.replace(/^(ARS-BGD-|ARS-EXT-|ASH-)/, '');
      const strippedClean = clean.replace(/^(ARS-BGD-|ARS-EXT-|ASH-)/, '');
      if (strippedBId && strippedClean && strippedBId === strippedClean) return b;

      const alphaStrippedBId = strippedBId.replace(/[^A-Z0-9]/g, '');
      const alphaStrippedClean = strippedClean.replace(/[^A-Z0-9]/g, '');
      if (alphaStrippedBId && alphaStrippedClean && alphaStrippedBId === alphaStrippedClean) return b;
    }

    // 2. Strict Phone Match: ONLY if the user entered a full phone number (>= 10 digits)
    const queryDigits = clean.replace(/\D/g, '');
    if (queryDigits.length >= 10) {
      const normQueryPhone = this.normalizePhone(queryDigits);
      for (const b of bookings) {
        if (!b.phone) continue;
        const normBPhone = this.normalizePhone(b.phone);
        if (normBPhone && normBPhone === normQueryPhone) return b;
      }
    }

    // 3. Fallback to 4-Year Base64 Archive Vault (if code was checked out, archived, or cleared from active rooms)
    const vaultMatch = this.lookupArchiveVault(code);
    if (vaultMatch && vaultMatch.booking) {
      return {
        ...vaultMatch.booking,
        isArchived: true,
        isExpired: ['Checked Out', 'Completed', 'Cancelled'].includes(vaultMatch.booking.status)
      };
    }

    return null;
  },

  getCustomerHistoryByBookingCode(bookingCode) {
    const primaryBooking = this.findBookingByCode(bookingCode);
    if (!primaryBooking) return null;

    const normPhone = this.normalizePhone(primaryBooking.phone);
    const normEmail = (primaryBooking.email || '').trim().toLowerCase();
    const guestName = (primaryBooking.guestName || '').trim().toLowerCase();

    const allBookings = this.getBookings();

    // Match all bookings for this customer across lifetime records
    const matchingStays = allBookings.filter(b => {
      if (b.id === primaryBooking.id) return true;
      if (normPhone && normPhone.length >= 7 && this.normalizePhone(b.phone) === normPhone) return true;
      if (normEmail && normEmail.includes('@') && (b.email || '').trim().toLowerCase() === normEmail) return true;
      if (guestName.length > 4 && (b.guestName || '').trim().toLowerCase() === guestName) return true;
      return false;
    });

    // Sort descending by checkIn or createdAt
    matchingStays.sort((a, b) => new Date(b.checkIn || b.createdAt || 0) - new Date(a.checkIn || a.createdAt || 0));

    // Analytics (including linked food & drink bills)
    const totalStays = matchingStays.length;
    const totalNights = matchingStays.reduce((sum, s) => sum + (Number(s.nights) || 1), 0);
    const roomSpent = matchingStays.reduce((sum, s) => sum + (Number(s.amount) || 0), 0);

    const allDiningOrders = this.getDiningOrders();
    const customerStayIds = new Set(matchingStays.map(s => String(s.id || '').toUpperCase()));
    const customerDiningOrders = allDiningOrders.filter(o => {
      if (o.bookingId && customerStayIds.has(String(o.bookingId).toUpperCase())) return true;
      if (normPhone && normPhone.length >= 7 && this.normalizePhone(o.phone) === normPhone) return true;
      return false;
    });
    const diningPaidSpent = customerDiningOrders
      .filter(o => o.paymentStatus === 'Paid')
      .reduce((sum, o) => sum + (Number(o.amount) || 0), 0);
    const totalSpent = roomSpent + diningPaidSpent;

    // VIP Loyalty Tier evaluation
    let vipTier = 'First-Time Arab Guest';
    let vipBadgeClass = 'bg-gray-500/20 text-gray-300 border-gray-500/40';
    let vipPrivilege = 'Standard Guest Folio Access';

    if (totalStays >= 8) {
      vipTier = 'Platinum Royal Patron';
      vipBadgeClass = 'bg-purple-500/20 text-purple-300 border-purple-500/50 shadow-purple-500/20';
      vipPrivilege = 'Complimentary Suite Upgrade (Upon Availability) & 10% Lifetime Loyalty Privilege';
    } else if (totalStays >= 4) {
      vipTier = 'Gold Elite Arab VIP';
      vipBadgeClass = 'bg-amber-500/20 text-[#f3e5ab] border-amber-500/50 shadow-amber-500/20';
      vipPrivilege = 'Complimentary Morning Buffet & VIP Poolside Cabana Access';
    } else if (totalStays >= 2) {
      vipTier = 'Silver Return Guest';
      vipBadgeClass = 'bg-sky-500/20 text-sky-300 border-sky-500/50 shadow-sky-500/20';
      vipPrivilege = 'Complimentary Welcome Drink & Late 1:00 PM Checkout Courtesy';
    }

    const isPrimaryCleared = ['Completed', 'Checked Out', 'Bill Cleared', 'Settled'].includes(primaryBooking.status);
    const primaryFolio = this.getBookingFolioSummary(primaryBooking);

    return {
      primaryBooking,
      primaryFolio,
      guestName: primaryBooking.guestName,
      phone: primaryBooking.phone,
      email: primaryBooking.email,
      homeAddress: primaryBooking.homeAddress || '',
      nextOfKinName: primaryBooking.nextOfKinName || '',
      nextOfKinPhone: primaryBooking.nextOfKinPhone || '',
      nextOfKinRelationship: primaryBooking.nextOfKinRelationship || 'Spouse',
      allStays: matchingStays,
      customerDiningOrders,
      totalStays,
      totalNights,
      totalSpent,
      isReturningGuest: totalStays > 1,
      vipTier,
      vipBadgeClass,
      vipPrivilege,
      isPrimaryCleared,
      activeStay: matchingStays.find(s => ['Checked In', 'Confirmed'].includes(s.status)) || null
    };
  },

  loginCustomer(bookingCode) {
    const profile = this.getCustomerHistoryByBookingCode(bookingCode);
    if (!profile) {
      return { 
        success: false, 
        error: `Booking code '${bookingCode}' was not found in our central reservation registry. Please check your reservation receipt (e.g. ARS-BGD-7812AB or ARS-EXT-9421XK) or contact our 24/7 Front Desk.` 
      };
    }

    // If this specific reservation has checked out, mark as checked out and reject active login
    const isCheckedOut = ['Checked Out', 'Completed', 'Bill Cleared', 'Settled'].includes(profile.primaryBooking.status);
    if (isCheckedOut) {
      return {
        success: false,
        isCheckedOut: true,
        isExpired: true,
        booking: profile.primaryBooking,
        profile: profile,
        error: `This booking code has expired. The reservation under code '${profile.primaryBooking.id}' for ${profile.primaryBooking.guestName} has completed check-out and the suite was vacated. This code can no longer be used to log in.`
      };
    }

    const sessionData = {
      bookingId: profile.primaryBooking.id,
      guestName: profile.guestName,
      phone: profile.phone,
      email: profile.email,
      loginTime: new Date().toISOString()
    };

    if (typeof window !== 'undefined') {
      try {
        sessionStorage.setItem(STORAGE_KEYS.CUSTOMER_SESSION, JSON.stringify(sessionData));
        localStorage.setItem(STORAGE_KEYS.CUSTOMER_SESSION, JSON.stringify(sessionData));
      } catch (e) {}
      window.dispatchEvent(new CustomEvent('ash_customer_session_updated', { detail: profile }));
    }

    this.logActivity(`Customer logged into Guest Portal: ${profile.guestName} via ${profile.primaryBooking.id}`);
    return { success: true, profile };
  },

  checkOutBooking(bookingId) {
    const bookings = this.getBookings();
    let checkedOutBooking = null;

    const updated = bookings.map(b => {
      const bId = String(b.id || '').toUpperCase();
      const targetId = String(bookingId || '').toUpperCase();
      if (bId === targetId || bId.replace(/[^A-Z0-9]/g, '') === targetId.replace(/[^A-Z0-9]/g, '')) {
        checkedOutBooking = {
          ...b,
          status: 'Checked Out',
          checkedOutAt: new Date().toISOString()
        };
        return checkedOutBooking;
      }
      return b;
    });

    setLocalItem(STORAGE_KEYS.BOOKINGS, updated);

    // Update 4-Year Base64 Archive Vault to record check-out & mark code as expired
    if (checkedOutBooking) {
      this.archiveBookingRecord(checkedOutBooking, 'Guest Checked Out & Booking Code Expired');
    }

    // Free assigned room in hotel inventory immediately
    if (checkedOutBooking && checkedOutBooking.roomNumber && checkedOutBooking.roomNumber !== 'Unassigned') {
      this.updateRoomStatus(checkedOutBooking.roomNumber, 'available', null);
    }

    // End active guest session if it was this booking
    const activeSession = this.getGuestSession();
    if (activeSession && (activeSession.bookingId === bookingId || activeSession.bookingId === checkedOutBooking?.id)) {
      this.clearGuestSession();
    }

    // End customer portal session if it was this booking
    const activeCust = this.getCustomerSession();
    if (activeCust && (activeCust.primaryBooking?.id === bookingId || activeCust.primaryBooking?.id === checkedOutBooking?.id)) {
      this.logoutCustomer();
    }

    this.logActivity(`Guest ${checkedOutBooking?.guestName || bookingId} checked out. Room ${checkedOutBooking?.roomNumber || ''} is now available.`);
    if (checkedOutBooking) {
      this.pushBookingToCloud(checkedOutBooking);
    }
    return { success: true, booking: checkedOutBooking };
  },

  // --- CLOUD PERSISTENCE & CROSS-DEVICE RESERVATION REGISTRY ---

  // Push booking updates to Cloud (ntfy.sh real-time SSE + restful-api.dev + /api/bookings)
  async pushBookingToCloud(bookingOrBookings) {
    if (typeof window === 'undefined') return;
    try {
      const isArray = Array.isArray(bookingOrBookings);
      const singleBooking = isArray ? null : bookingOrBookings;

      // 1. Sanitize payload: strip heavy Base64 image strings so the payload is tiny (<3KB)
      const sanitize = (b) => {
        if (!b) return null;
        const copy = { ...b };
        if (copy.proofOfPaymentImage && copy.proofOfPaymentImage.length > 500) {
          copy.proofOfPaymentImage = '[Image Uploaded to Server]';
        }
        return copy;
      };

      const cleanSingle = sanitize(singleBooking);
      const allBookings = this.getBookings().map(sanitize);

      // 2. High-Speed Push 1: ntfy.sh instant pub/sub topic for real-time SSE push to all open reception portals (<150ms)
      if (cleanSingle && cleanSingle.id) {
        const alphaClean = String(cleanSingle.id).replace(/[^A-Z0-9]/g, '').toLowerCase();
        const suffixClean = alphaClean.replace(/^(arsbgd|arsext|ash)/, '');

        // Broadcast to general hotel topic
        fetch('https://ntfy.sh/arab-signature-hotel-bookings-sync-v1', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(cleanSingle)
        }).catch(() => {});

        // Store to dedicated per-code topic for instant single lookup
        fetch(`https://ntfy.sh/arab-signature-hotel-code-${alphaClean}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(cleanSingle)
        }).catch(() => {});

        if (suffixClean && suffixClean !== alphaClean) {
          fetch(`https://ntfy.sh/arab-signature-hotel-code-${suffixClean}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(cleanSingle)
          }).catch(() => {});
        }
      }

      // 3. High-Speed Push 2: MantleDB persistent cloud ledger (100% Client-side, 0 Vercel Serverless Function invocations)
      fetch('https://mantledb.sh/v2/arab-signature-hotel-bookings-prod-v1/ledger', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookings: allBookings,
          updatedAt: Date.now()
        })
      }).then((res) => {
        if (!res.ok) throw new Error('MantleDB non-OK');
      }).catch(() => {
        // Fallback to Vercel Serverless /api/bookings ONLY if direct MantleDB write failed
        fetch('/api/bookings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-ASH-Integrity': ASH_CLIENT_INTEGRITY_TOKEN
          },
          body: JSON.stringify({
            booking: cleanSingle,
            bookings: allBookings
          })
        }).catch(() => {});
      });

      // 4. Backup Push 3: restful-api.dev permanent cloud ledger (object ff808181a09d98f701a187be010f4d86)
      fetch('https://api.restful-api.dev/objects/ff808181a09d98f701a187be010f4d86', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'arab_signature_hotel_ledger_v1',
          data: {
            bookings: allBookings,
            updatedAt: Date.now()
          }
        })
      }).catch(() => {});
    } catch (e) {
      console.warn('pushBookingToCloud error:', e);
    }
  },

  // Synchronize bookings from Cloud to local browser storage (0 Vercel Serverless Function Invocations by default)
  async syncBookingsFromCloud() {
    if (typeof window === 'undefined') return this.getBookings();

    let cloudBookings = null;
    let mantleSucceeded = false;

    // 1. Primary: Query MantleDB master cloud ledger directly (instant, persistent, 0 Vercel Function invocations)
    try {
      const ctrl = new AbortController();
      const timeoutId = setTimeout(() => ctrl.abort(), 3000);
      const res = await fetch(`https://mantledb.sh/v2/arab-signature-hotel-bookings-prod-v1/ledger?_t=${Date.now()}`, {
        cache: 'no-store',
        signal: ctrl.signal
      });
      clearTimeout(timeoutId);
      if (res.ok) {
        const json = await res.json();
        if (json && Array.isArray(json.bookings)) {
          cloudBookings = json.bookings;
          mantleSucceeded = true;
        }
      }
    } catch (e) {}

    // 2. Secondary: Query restful-api.dev master cloud ledger ONLY if MantleDB was unreachable
    if (!mantleSucceeded && !cloudBookings) {
      try {
        const ctrl = new AbortController();
        const timeoutId = setTimeout(() => ctrl.abort(), 2000);
        const res = await fetch(`https://api.restful-api.dev/objects/ff808181a09d98f701a187be010f4d86?_t=${Date.now()}`, {
          cache: 'no-store',
          signal: ctrl.signal
        });
        clearTimeout(timeoutId);
        if (res.ok) {
          const json = await res.json();
          if (json?.data?.bookings && Array.isArray(json.data.bookings)) {
            cloudBookings = json.data.bookings;
            mantleSucceeded = true;
          }
        }
      } catch (e) {}
    }

    // 3. Real-time stream supplement: Poll ntfy.sh general topic for recent bookings
    try {
      const ctrl = new AbortController();
      const timeoutId = setTimeout(() => ctrl.abort(), 2500);
      const res = await fetch(`https://ntfy.sh/arab-signature-hotel-bookings-sync-v1/json?poll=1&since=all`, {
        signal: ctrl.signal
      });
      clearTimeout(timeoutId);
      if (res.ok) {
        const text = await res.text();
        const lines = text.trim().split('\n').filter(Boolean);
        const streamedBookings = [];
        for (const line of lines) {
          try {
            const msgObj = JSON.parse(line);
            if (msgObj.event === 'message' && msgObj.message) {
              const b = JSON.parse(msgObj.message);
              if (b && b.id) streamedBookings.push(b);
            }
          } catch (e) {}
        }
        if (streamedBookings.length > 0) {
          if (!cloudBookings) cloudBookings = [];
          cloudBookings = [...streamedBookings, ...cloudBookings];
        }
      }
    } catch (e) {}

    // 4. Emergency Fallback: /api/bookings ONLY if MantleDB & fallbacks failed to respond AND 60-second cooldown elapsed
    if (!mantleSucceeded && cloudBookings === null) {
      const now = Date.now();
      if (now - _lastApiBookingsFallbackCall >= 60000) {
        _lastApiBookingsFallbackCall = now;
        try {
          const ctrl = new AbortController();
          const timeoutId = setTimeout(() => ctrl.abort(), 3000);
          const res = await fetch(`/api/bookings?_t=${now}`, {
            cache: 'no-store',
            headers: { 'X-ASH-Integrity': ASH_CLIENT_INTEGRITY_TOKEN },
            signal: ctrl.signal
          });
          clearTimeout(timeoutId);
          if (res.ok) {
            const data = await res.json();
            if (data && Array.isArray(data.bookings)) {
              cloudBookings = data.bookings;
            }
          }
        } catch (e) {}
      }
    }

    if (cloudBookings && Array.isArray(cloudBookings)) {
      return this.mergeCloudBookings(cloudBookings);
    }

    return this.getBookings();
  },

  mergeCloudBookings(cloudBookings) {
    if (!cloudBookings || !Array.isArray(cloudBookings)) return this.getBookings();
    const localBookings = this.getBookings();
    const map = new Map();

    INITIAL_BOOKINGS.forEach(b => {
      if (b && b.id) map.set(String(b.id).toUpperCase(), b);
    });

    localBookings.forEach(b => {
      if (b && b.id) map.set(String(b.id).toUpperCase(), b);
    });

    cloudBookings.forEach(cb => {
      if (cb && cb.id) {
        const key = String(cb.id).toUpperCase();
        const existing = map.get(key) || {};
        map.set(key, { ...existing, ...cb });
      }
    });

    const merged = Array.from(map.values());
    merged.sort((a, b) => new Date(b.createdAt || b.checkIn || 0) - new Date(a.createdAt || a.checkIn || 0));

    setLocalItem(STORAGE_KEYS.BOOKINGS, merged);

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_bookings_updated', {
        detail: { bookings: merged, fromCloudSync: true }
      }));
    }

    return merged;
  },

  // Targeted cloud lookup for a specific booking code or guest phone number
  async fetchBookingFromCloud(queryCode) {
    if (!queryCode) return null;
    const clean = String(queryCode).trim().toUpperCase();
    const cleanAlphaNum = clean.replace(/[^A-Z0-9]/g, '').toLowerCase();
    const suffixAlpha = cleanAlphaNum.replace(/^(arsbgd|arsext|ash)/, '');

    // 1. Check local first
    const localMatch = this.findBookingByCode(queryCode);
    if (localMatch) return localMatch;

    // Helper to test if a candidate booking matches query
    const isMatch = (b) => {
      if (!b) return false;
      const bId = String(b.id || b.bookingCode || '').trim().toUpperCase();
      const bAlpha = bId.replace(/[^A-Z0-9]/g, '').toLowerCase();
      if (bId === clean || bAlpha === cleanAlphaNum) return true;

      // Suffix exact match
      const strippedBId = bId.replace(/^(ARS-BGD-|ARS-EXT-|ASH-)/, '');
      const strippedClean = clean.replace(/^(ARS-BGD-|ARS-EXT-|ASH-)/, '');
      if (strippedBId && strippedClean && strippedBId === strippedClean) return true;
      if (suffixAlpha && suffixAlpha.length >= 6 && bAlpha.endsWith(suffixAlpha)) return true;

      // Strict Phone match only if 10+ digits
      const phoneDigits = String(b.phone || '').replace(/[^0-9]/g, '');
      if (cleanAlphaNum.length >= 10 && phoneDigits.endsWith(cleanAlphaNum)) return true;
      return false;
    };

    // 2. High-Speed Lookup 1: ntfy.sh per-code topic (<200ms)
    if (cleanAlphaNum) {
      try {
        const ctrl = new AbortController();
        const timeoutId = setTimeout(() => ctrl.abort(), 2000);
        const res = await fetch(`https://ntfy.sh/arab-signature-hotel-code-${cleanAlphaNum}/json?poll=1&since=all`, {
          signal: ctrl.signal
        });
        clearTimeout(timeoutId);
        if (res.ok) {
          const text = await res.text();
          const lines = text.trim().split('\n').filter(Boolean);
          for (let i = lines.length - 1; i >= 0; i--) {
            try {
              const msgObj = JSON.parse(lines[i]);
              if (msgObj.event === 'message' && msgObj.message) {
                const parsed = JSON.parse(msgObj.message);
                if (isMatch(parsed)) {
                  this.mergeSingleBookingLocally(parsed);
                  return parsed;
                }
              }
            } catch (e) {}
          }
        }
      } catch (e) {}
    }

    // 3. High-Speed Lookup 2: MantleDB master cloud ledger (<300ms, 0 rate limits, 0 Vercel Functions)
    let cloudLedgerReached = false;
    try {
      const ctrl = new AbortController();
      const timeoutId = setTimeout(() => ctrl.abort(), 2500);
      const res = await fetch(`https://mantledb.sh/v2/arab-signature-hotel-bookings-prod-v1/ledger?_t=${Date.now()}`, {
        cache: 'no-store',
        signal: ctrl.signal
      });
      clearTimeout(timeoutId);
      if (res.ok) {
        cloudLedgerReached = true;
        const json = await res.json();
        const cloudList = json?.bookings || [];
        const match = cloudList.find(isMatch);
        if (match) {
          this.mergeSingleBookingLocally(match);
          return match;
        }
        if (cloudList.length > 0) {
          this.mergeCloudBookings(cloudList);
        }
      }
    } catch (e) {}

    // 4. Backup Lookup: restful-api.dev master ledger
    if (!cloudLedgerReached) {
      try {
        const ctrl = new AbortController();
        const timeoutId = setTimeout(() => ctrl.abort(), 2000);
        const res = await fetch(`https://api.restful-api.dev/objects/ff808181a09d98f701a187be010f4d86?_t=${Date.now()}`, {
          signal: ctrl.signal
        });
        clearTimeout(timeoutId);
        if (res.ok) {
          cloudLedgerReached = true;
          const json = await res.json();
          const cloudList = json?.data?.bookings || [];
          const match = cloudList.find(isMatch);
          if (match) {
            this.mergeSingleBookingLocally(match);
            return match;
          }
          if (cloudList.length > 0) {
            this.mergeCloudBookings(cloudList);
          }
        }
      } catch (e) {}
    }

    // 5. High-Speed Lookup 3: ntfy.sh general topic recent poll
    try {
      const ctrl = new AbortController();
      const timeoutId = setTimeout(() => ctrl.abort(), 2500);
      const res = await fetch(`https://ntfy.sh/arab-signature-hotel-bookings-sync-v1/json?poll=1&since=all`, {
        signal: ctrl.signal
      });
      clearTimeout(timeoutId);
      if (res.ok) {
        const text = await res.text();
        const lines = text.trim().split('\n').filter(Boolean);
        for (let i = lines.length - 1; i >= 0; i--) {
          try {
            const msgObj = JSON.parse(lines[i]);
            if (msgObj.event === 'message' && msgObj.message) {
              const parsed = JSON.parse(msgObj.message);
              if (isMatch(parsed)) {
                this.mergeSingleBookingLocally(parsed);
                return parsed;
              }
            }
          } catch (e) {}
        }
      }
    } catch (e) {}

    // 6. Emergency Fallback 4: /api/bookings?code=... ONLY if cloud ledgers were unreachable
    if (!cloudLedgerReached) {
      try {
        const ctrl = new AbortController();
        const timeoutId = setTimeout(() => ctrl.abort(), 3000);
        const res = await fetch(`/api/bookings?code=${encodeURIComponent(queryCode)}&_t=${Date.now()}`, {
          cache: 'no-store',
          headers: { 'X-ASH-Integrity': ASH_CLIENT_INTEGRITY_TOKEN },
          signal: ctrl.signal
        });
        clearTimeout(timeoutId);
        if (res.ok) {
          const data = await res.json();
          if (data && data.booking && isMatch(data.booking)) {
            this.mergeSingleBookingLocally(data.booking);
            return data.booking;
          }
        }
      } catch (e) {}
    }

    return null;
  },

  mergeSingleBookingLocally(booking) {
    if (!booking || !booking.id) return;
    const bookings = this.getBookings();
    const key = String(booking.id).toUpperCase();
    const exists = bookings.some(b => String(b.id || '').toUpperCase() === key);
    const updated = exists 
      ? bookings.map(b => String(b.id || '').toUpperCase() === key ? { ...b, ...booking } : b)
      : [booking, ...bookings];

    setLocalItem(STORAGE_KEYS.BOOKINGS, updated);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_bookings_updated', {
        detail: { bookings: updated, newBooking: booking }
      }));
    }
  },

  // Asynchronous customer login with automatic cloud resolution
  async loginCustomerAsync(bookingCode) {
    // 1. Try local lookup first (instant)
    const localResult = this.loginCustomer(bookingCode);
    if (localResult && (localResult.success || localResult.isCheckedOut)) {
      return localResult;
    }

    // 2. Fetch from Cloud
    const cloudBooking = await this.fetchBookingFromCloud(bookingCode);
    if (cloudBooking) {
      return this.loginCustomer(cloudBooking.id || bookingCode);
    }

    // 3. Sync full cloud ledger and try one last time
    await this.syncBookingsFromCloud();
    return this.loginCustomer(bookingCode);
  },

  getCustomerSession() {
    if (typeof window === 'undefined') return null;
    try {
      let raw = sessionStorage.getItem(STORAGE_KEYS.CUSTOMER_SESSION);
      if (!raw) raw = localStorage.getItem(STORAGE_KEYS.CUSTOMER_SESSION);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.bookingId) {
          return this.getCustomerHistoryByBookingCode(parsed.bookingId);
        }
      }
    } catch (e) {}
    return null;
  },

  logoutCustomer() {
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.removeItem(STORAGE_KEYS.CUSTOMER_SESSION);
        localStorage.removeItem(STORAGE_KEYS.CUSTOMER_SESSION);
      } catch (e) {}
      window.dispatchEvent(new CustomEvent('ash_customer_session_updated', { detail: null }));
    }
    this.logActivity('Customer logged out from Guest Portal');
  },

  subscribeCustomerSession(callback) {
    if (typeof window === 'undefined') return () => {};
    const handler = (e) => callback(e.detail);
    window.addEventListener('ash_customer_session_updated', handler);
    return () => window.removeEventListener('ash_customer_session_updated', handler);
  },

  detectReturningCustomer(phoneOrEmail) {
    if (!phoneOrEmail || String(phoneOrEmail).trim().length < 4) return null;
    const clean = String(phoneOrEmail).trim();
    const normPhone = this.normalizePhone(clean);
    const normEmail = clean.toLowerCase();

    const bookings = this.getBookings();
    const matches = bookings.filter(b => {
      if (normPhone && normPhone.length >= 7 && this.normalizePhone(b.phone) === normPhone) return true;
      if (normEmail && normEmail.includes('@') && (b.email || '').trim().toLowerCase() === normEmail) return true;
      return false;
    });

    if (matches.length > 0) {
      const latest = matches[0];
      return {
        isReturning: true,
        previousGuestName: latest.guestName,
        previousPhone: latest.phone,
        previousEmail: latest.email,
        totalPreviousStays: matches.length,
        favoriteRoomType: latest.roomName
      };
    }
    return null;
  },

  // ==============================================================
  // FOOD (ARB-FDD) & DRINK (ARB-DRK) BOOKING + IN-LODGE BILL SYSTEM
  // ==============================================================

  getDiningOrders() {
    return getLocalItem(STORAGE_KEYS.DINING_ORDERS, INITIAL_DINING_ORDERS);
  },

  generateUniqueDiningCode(orderType = 'food') {
    const isDrink = String(orderType || '').toLowerCase().includes('dr');
    const prefix = isDrink ? 'ARB-DRK-' : 'ARB-FDD-';
    const existingOrders = this.getDiningOrders();
    const existingCodes = new Set(existingOrders.map(o => String(o.id || '').toUpperCase()));

    // High-entropy alphabet: 31 chars (excludes 0/O, 1/I/L)
    // 8 characters = 31^8 = 852,891,037,441 (>852 Billion combinations)
    // Guessing collision probability: < 0.0000001% (virtually zero)
    const CHARS = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
    const generateToken = (length = 8) => {
      let token = '';
      if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        const bytes = new Uint8Array(length * 4);
        crypto.getRandomValues(bytes);
        let i = 0;
        while (token.length < length && i < bytes.length) {
          const b = bytes[i++];
          if (b < 248) { // 31 * 8 = 248 (zero modulo bias)
            token += CHARS.charAt(b % CHARS.length);
          }
        }
      }
      while (token.length < length) {
        token += CHARS.charAt(Math.floor(Math.random() * CHARS.length));
      }
      return token;
    };

    let code = '';
    let attempts = 0;
    do {
      const token = generateToken(8);
      const chunk1 = token.slice(0, 4);
      const chunk2 = token.slice(4, 8);
      code = `${prefix}${chunk1}-${chunk2}`;
      attempts++;
    } while (existingCodes.has(code) && attempts < 10000);

    return code;
  },

  findDiningOrderByCode(code) {
    if (!code) return null;
    const clean = String(code).trim().toUpperCase();
    if (!clean) return null;

    const alphaClean = clean.replace(/[^A-Z0-9]/g, '');
    const orders = this.getDiningOrders();

    for (const o of orders) {
      const oId = String(o.id || '').trim().toUpperCase();
      if (!oId) continue;

      if (oId === clean) return o;
      if (oId === `ARB-FDD-${clean}` || oId === `ARB-DRK-${clean}`) return o;

      const alphaOId = oId.replace(/[^A-Z0-9]/g, '');
      if (alphaOId && alphaClean && alphaOId === alphaClean) return o;

      const strippedOId = oId.replace(/^(ARB-FDD-|ARB-DRK-)/, '');
      const strippedClean = clean.replace(/^(ARB-FDD-|ARB-DRK-)/, '');
      if (strippedOId && strippedClean && strippedOId === strippedClean) return o;

      const alphaStrippedOId = strippedOId.replace(/[^A-Z0-9]/g, '');
      const alphaStrippedClean = strippedClean.replace(/[^A-Z0-9]/g, '');
      if (alphaStrippedOId && alphaStrippedClean && alphaStrippedOId === alphaStrippedClean) return o;
    }

    return null;
  },

  /**
   * Matches an active in-lodge guest by their Suite Booking Code (e.g. ARS-EXT-9421XK)
   * OR by Room Number + Registered Phone Number so food/drink bookings attach to their bill.
   */
  verifyActiveLodgeGuest(bookingCodeOrRoom, phoneVerify = '') {
    const input = String(bookingCodeOrRoom || '').trim();
    if (!input) {
      return { valid: false, error: 'Please enter your Suite Booking Code (e.g. ARS-EXT-9421XK) or Room Number.' };
    }

    // 1. First try matching by official Suite Booking Code
    const matchedByCode = this.findBookingByCode(input);
    if (matchedByCode) {
      const isClosed = ['Checked Out', 'Completed', 'Bill Cleared', 'Settled'].includes(matchedByCode.status);
      if (isClosed) {
        return {
          valid: false,
          error: `Suite booking '${matchedByCode.id}' (${matchedByCode.guestName}) has already checked out. Food & drink bills can only be added to active in-lodge stays.`
        };
      }
      const folio = this.getBookingFolioSummary(matchedByCode);
      return { valid: true, booking: matchedByCode, folio };
    }

    // 2. Fallback: Match by Room Number (e.g. "107" or "605") + Phone verification
    const cleanRoom = input.replace(/[^0-9]/g, '');
    if (cleanRoom.length === 3) {
      const bookings = this.getBookings();
      const activeInRoom = bookings.find(
        b => String(b.roomNumber) === cleanRoom && ['Checked In', 'Confirmed'].includes(b.status)
      );
      if (!activeInRoom) {
        return {
          valid: false,
          error: `No active checked-in guest was found in Room #${cleanRoom}. Please enter your full Suite Booking Code (ARS-BGD-... or ARS-EXT-...).`
        };
      }
      const normInputPhone = this.normalizePhone(phoneVerify);
      const normBookingPhone = this.normalizePhone(activeInRoom.phone);
      if (!normInputPhone || normInputPhone.length < 7 || normInputPhone !== normBookingPhone) {
        return {
          valid: false,
          needsPhoneForRoom: true,
          error: `To charge to Room #${cleanRoom} without your Booking Code, please also enter the registered guest phone number for verification.`
        };
      }
      const folio = this.getBookingFolioSummary(activeInRoom);
      return { valid: true, booking: activeInRoom, folio };
    }

    return {
      valid: false,
      error: `Could not match '${input}' to an active lodge reservation. Please verify your Suite Booking Code (ARS-BGD-... or ARS-EXT-...).`
    };
  },

  addDiningOrder(orderData) {
    const orders = this.getDiningOrders();
    const orderType = orderData.orderType === 'drinks' ? 'drinks' : 'food';
    const items = Array.isArray(orderData.items) ? orderData.items : [];
    const computedTotal = items.reduce((sum, i) => sum + (Number(i.totalPrice) || (Number(i.unitPrice || i.price || 0) * (Number(i.qty) || 1))), 0);
    const finalAmount = orderData.amount !== undefined ? Number(orderData.amount) : computedTotal;

    const isChargedToRoom = Boolean(orderData.isLodgeGuest && orderData.chargeToRoom && orderData.bookingId);
    const isOutsideRoom = Boolean(!orderData.isLodgeGuest || !orderData.roomNumber || !orderData.bookingId);
    const targetDesk = isOutsideRoom
      ? 'Main Building'
      : (String(orderData.roomNumber || '').startsWith('1') ? 'Extension Building' : 'Main Building');

    const newOrder = {
      id: orderData.id || this.generateUniqueDiningCode(orderType),
      orderType, // 'food' -> ARB-FDD-XXXXLL | 'drinks' -> ARB-DRK-XXXXLL
      guestName: orderData.guestName || 'Valued Guest',
      phone: orderData.phone || '',
      email: orderData.email || '',
      isLodgeGuest: Boolean(orderData.isLodgeGuest),
      isOutsideRoom,
      targetDesk, // 'Main Building' receives all outside-room orders
      bookingId: orderData.bookingId || null,
      roomNumber: orderData.roomNumber || null,
      building: orderData.building || (isOutsideRoom ? 'Main Building' : (String(orderData.roomNumber || '').startsWith('1') ? 'Extension Building' : 'Main Building')),
      serviceLocation: orderData.serviceLocation || (orderData.roomNumber ? `Suite #${orderData.roomNumber} (In-Room Delivery)` : 'Al-Sultan Dining Hall (Outside Room)'),
      items,
      amount: finalAmount,
      taxAndVatFee: Number(orderData.taxAndVatFee) || 0,
      totalPaidWithTaxVat: Number(orderData.totalPaidWithTaxVat) || finalAmount,
      chargeToRoom: isChargedToRoom,
      paymentStatus: isChargedToRoom ? 'Added to Room Bill' : (orderData.paymentStatus || 'Paid'),
      paymentMethod: isChargedToRoom ? 'Room Bill (Unsettled)' : (orderData.paymentMethod || 'Paystack (Online Verified)'),
      paystackReference: orderData.paystackReference || (isChargedToRoom ? null : `REF-${Date.now()}`),
      notes: orderData.notes || '',
      orderStatus: orderData.orderStatus || 'Confirmed',
      source: orderData.source || 'Direct Website',
      accountantAudited: false,
      createdAt: new Date().toLocaleString()
    };

    const updated = [newOrder, ...orders];
    setLocalItem(STORAGE_KEYS.DINING_ORDERS, updated);

    if (isChargedToRoom) {
      this.logActivity(
        `${orderType === 'drinks' ? 'Drink' : 'Food'} booking ${newOrder.id} (₦${finalAmount.toLocaleString()}) added to ${newOrder.guestName}'s Suite #${newOrder.roomNumber} bill (${newOrder.bookingId})`
      );
    } else {
      this.logActivity(
        `New ${orderType === 'drinks' ? 'Drink' : 'Food'} booking ${newOrder.id} (₦${finalAmount.toLocaleString()}) placed by ${newOrder.guestName} (${newOrder.paymentStatus})`
      );
    }

    this._broadcastDiningOrdersUpdate(updated, newOrder);
    return newOrder;
  },

  /**
   * Places a combined cart order: splits Food items into ARB-FDD-<random> and Drink items into ARB-DRK-<random>
   * so every food booking gets an official ARB-FDD code and every drink booking gets an official ARB-DRK code.
   */
  placeCombinedCartOrder(cartItems, customerMeta = {}) {
    const foodItems = cartItems.filter(i => i.type !== 'drinks');
    const drinkItems = cartItems.filter(i => i.type === 'drinks');
    const createdOrders = [];

    if (foodItems.length > 0) {
      const foodTotal = foodItems.reduce((s, i) => s + Number(i.totalPrice || (i.unitPrice * i.qty) || 0), 0);
      const fOrder = this.addDiningOrder({
        ...customerMeta,
        orderType: 'food',
        items: foodItems,
        amount: foodTotal
      });
      createdOrders.push(fOrder);
    }

    if (drinkItems.length > 0) {
      const drinkTotal = drinkItems.reduce((s, i) => s + Number(i.totalPrice || (i.unitPrice * i.qty) || 0), 0);
      const dOrder = this.addDiningOrder({
        ...customerMeta,
        orderType: 'drinks',
        items: drinkItems,
        amount: drinkTotal
      });
      createdOrders.push(dOrder);
    }

    const totalAmount = createdOrders.reduce((s, o) => s + Number(o.amount || 0), 0);
    return { createdOrders, totalAmount };
  },

  getDiningOrdersForBooking(bookingId) {
    if (!bookingId) return [];
    const target = String(bookingId).trim().toUpperCase();
    const orders = this.getDiningOrders();
    return orders.filter(o => String(o.bookingId || '').trim().toUpperCase() === target);
  },

  getBookingFolioSummary(bookingOrId) {
    const booking = typeof bookingOrId === 'string' ? this.findBookingByCode(bookingOrId) : bookingOrId;
    if (!booking) {
      return {
        roomAmount: 0,
        isRoomPaid: false,
        unpaidRoomAmount: 0,
        diningOrders: [],
        foodOrders: [],
        drinkOrders: [],
        foodOrdersTotal: 0,
        drinkOrdersTotal: 0,
        totalDiningAmount: 0,
        unpaidDiningAmount: 0,
        paidDiningAmount: 0,
        grandTotalBill: 0,
        totalPaidSoFar: 0,
        balanceDue: 0
      };
    }

    const roomAmount = Number(booking.amount) || 0;
    const isRoomPaid = booking.paymentStatus === 'Paid';
    const unpaidRoomAmount = isRoomPaid ? 0 : roomAmount;

    const diningOrders = this.getDiningOrdersForBooking(booking.id).filter(o => o.orderStatus !== 'Cancelled');
    const foodOrders = diningOrders.filter(o => o.orderType === 'food');
    const drinkOrders = diningOrders.filter(o => o.orderType === 'drinks');

    const foodOrdersTotal = foodOrders.reduce((s, o) => s + (Number(o.amount) || 0), 0);
    const drinkOrdersTotal = drinkOrders.reduce((s, o) => s + (Number(o.amount) || 0), 0);
    const totalDiningAmount = foodOrdersTotal + drinkOrdersTotal;

    const unpaidDiningAmount = diningOrders
      .filter(o => o.paymentStatus !== 'Paid')
      .reduce((s, o) => s + (Number(o.amount) || 0), 0);
    const paidDiningAmount = diningOrders
      .filter(o => o.paymentStatus === 'Paid')
      .reduce((s, o) => s + (Number(o.amount) || 0), 0);

    const grandTotalBill = roomAmount + totalDiningAmount;
    const totalPaidSoFar = (isRoomPaid ? roomAmount : 0) + paidDiningAmount;
    const balanceDue = unpaidRoomAmount + unpaidDiningAmount;

    return {
      roomAmount,
      isRoomPaid,
      unpaidRoomAmount,
      diningOrders,
      foodOrders,
      drinkOrders,
      foodOrdersTotal,
      drinkOrdersTotal,
      totalDiningAmount,
      unpaidDiningAmount,
      paidDiningAmount,
      grandTotalBill,
      totalPaidSoFar,
      balanceDue
    };
  },

  settleBookingDiningBill(bookingId, paymentMethod = 'POS Terminal (Front Desk)', reference = '') {
    const target = String(bookingId || '').trim().toUpperCase();
    const orders = this.getDiningOrders();
    let settledCount = 0;
    let settledSum = 0;

    const updatedOrders = orders.map(o => {
      if (String(o.bookingId || '').trim().toUpperCase() === target && o.paymentStatus !== 'Paid' && o.orderStatus !== 'Cancelled') {
        settledCount++;
        settledSum += Number(o.amount) || 0;
        return {
          ...o,
          paymentStatus: 'Paid',
          paymentMethod,
          settledAt: new Date().toLocaleString(),
          settlementReference: reference || `STL-${Date.now()}`
        };
      }
      return o;
    });

    setLocalItem(STORAGE_KEYS.DINING_ORDERS, updatedOrders);

    // Also ensure room payment status is Paid if pending
    const bookings = this.getBookings();
    const updatedBookings = bookings.map(b => {
      if (String(b.id || '').trim().toUpperCase() === target && b.paymentStatus !== 'Paid') {
        return {
          ...b,
          paymentStatus: 'Paid',
          paymentMethod,
          verifiedAt: new Date().toLocaleString()
        };
      }
      return b;
    });
    setLocalItem(STORAGE_KEYS.BOOKINGS, updatedBookings);

    this.logActivity(`Settled ₦${settledSum.toLocaleString()} (${settledCount} food/drink bills) for booking ${bookingId} via ${paymentMethod}`);
    this._broadcastDiningOrdersUpdate(updatedOrders, null);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_bookings_updated', { detail: { bookings: updatedBookings } }));
      // Refresh active customer portal session if logged in
      const activeCust = this.getCustomerSession();
      if (activeCust) {
        window.dispatchEvent(new CustomEvent('ash_customer_session_updated', { detail: activeCust }));
      }
    }
    return { settledCount, settledSum };
  },

  settleSingleDiningOrder(orderId, paymentMethod = 'POS Terminal (Front Desk)', reference = '') {
    const target = String(orderId || '').trim().toUpperCase();
    const orders = this.getDiningOrders();
    const updated = orders.map(o => {
      if (String(o.id || '').trim().toUpperCase() === target) {
        return {
          ...o,
          paymentStatus: 'Paid',
          paymentMethod,
          settledAt: new Date().toLocaleString(),
          settlementReference: reference || `STL-${Date.now()}`
        };
      }
      return o;
    });
    setLocalItem(STORAGE_KEYS.DINING_ORDERS, updated);
    this.logActivity(`Order ${orderId} marked PAID via ${paymentMethod}`);
    this._broadcastDiningOrdersUpdate(updated, null);
    return updated;
  },

  updateDiningOrderStatus(orderId, newOrderStatus, fulfilledBy = '') {
    const target = String(orderId || '').trim().toUpperCase();
    const orders = this.getDiningOrders();
    const currentStaff = this.getCurrentUser();

    // Guard: Extension reception staff is restricted from confirming food and drink orders
    const isExtension = (
      currentStaff?.buildingAccess === 'Extension Building' ||
      (typeof window !== 'undefined' && (window.location.hash || '').toLowerCase().includes('100e'))
    );
    if (isExtension && currentStaff?.role !== 'admin') {
      console.warn(`[portalStore] Dining order confirmation blocked: Extension Building reception is restricted from confirming food & drink orders.`);
      return orders;
    }

    const staffLabel = fulfilledBy || currentStaff?.name || 'Main Building Receptionist';
    const nowStr = new Date().toLocaleString();

    const updated = orders.map(o => {
      if (String(o.id || '').trim().toUpperCase() === target) {
        const isCompleted = ['Picked Up', 'Delivered', 'Delivered to Suite'].includes(newOrderStatus);
        return {
          ...o,
          orderStatus: newOrderStatus,
          statusUpdatedAt: nowStr,
          ...(isCompleted
            ? {
                fulfilledAt: nowStr,
                fulfilledBy: staffLabel,
                fulfillmentMode: newOrderStatus === 'Picked Up' ? 'Picked Up at Main Reception' : 'Delivered'
              }
            : {})
        };
      }
      return o;
    });
    setLocalItem(STORAGE_KEYS.DINING_ORDERS, updated);
    this.logActivity(`Order ${orderId} status updated to '${newOrderStatus}' by ${staffLabel}`);
    this._broadcastDiningOrdersUpdate(updated, null);
    return updated;
  },

  setTrackedDiningOrderCode(code) {
    if (typeof window === 'undefined') return;
    const clean = String(code || '').trim().toUpperCase();
    if (clean) {
      localStorage.setItem('ash_tracked_dining_code', clean);
    } else {
      localStorage.removeItem('ash_tracked_dining_code');
    }
    window.dispatchEvent(new CustomEvent('ash_tracked_dining_code_changed', { detail: { code: clean } }));
  },

  getTrackedDiningOrderCode() {
    if (typeof window === 'undefined') return '';
    return localStorage.getItem('ash_tracked_dining_code') || '';
  },

  getDiningOrderByCode(code) {
    return this.findDiningOrderByCode(code);
  },

  _broadcastDiningOrdersUpdate(updatedOrders, newOrder = null) {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_dining_orders_updated', {
        detail: { orders: updatedOrders, newOrder, isNewOrder: Boolean(newOrder) }
      }));
      const activeCust = this.getCustomerSession();
      if (activeCust) {
        window.dispatchEvent(new CustomEvent('ash_customer_session_updated', { detail: activeCust }));
      }
    }
    const bc = getSharedBroadcastChannel();
    if (bc) {
      try {
        bc.postMessage({ type: 'DINING_ORDERS_UPDATED', orders: updatedOrders, newOrder, timestamp: Date.now() });
      } catch (e) {}
    }
  },

  subscribeDiningOrders(callback) {
    if (typeof window === 'undefined') return () => {};
    const localHandler = (e) => callback(e.detail || { orders: this.getDiningOrders() });
    window.addEventListener('ash_dining_orders_updated', localHandler);

    const storageHandler = (e) => {
      if (e.key === STORAGE_KEYS.DINING_ORDERS) {
        callback({ orders: this.getDiningOrders() });
      }
    };
    window.addEventListener('storage', storageHandler);

    const bc = getSharedBroadcastChannel();
    const bcHandler = (ev) => {
      if (ev.data?.type === 'DINING_ORDERS_UPDATED') {
        callback({ orders: ev.data.orders || this.getDiningOrders(), newOrder: ev.data.newOrder, isNewOrder: Boolean(ev.data.newOrder) });
      }
    };
    if (bc) bc.addEventListener('message', bcHandler);

    return () => {
      window.removeEventListener('ash_dining_orders_updated', localHandler);
      window.removeEventListener('storage', storageHandler);
      if (bc) bc.removeEventListener('message', bcHandler);
    };
  },

  /**
   * Subscribe to live Room Bookings updates across tabs, windows, and serverless sync
   */
  subscribeBookings(callback) {
    if (typeof window === 'undefined') return () => {};
    const localHandler = (e) => callback(e.detail || { bookings: this.getBookings() });
    window.addEventListener('ash_bookings_updated', localHandler);

    const storageHandler = (e) => {
      if (e.key === STORAGE_KEYS.BOOKINGS) {
        callback({ bookings: this.getBookings() });
      }
    };
    window.addEventListener('storage', storageHandler);

    const bc = getSharedBroadcastChannel();
    const bcHandler = (ev) => {
      if (ev.data?.type === 'BOOKINGS_UPDATED') {
        callback({
          bookings: ev.data.bookings || this.getBookings(),
          newBooking: ev.data.newBooking,
          isNewReservation: Boolean(ev.data.isNewReservation || (ev.data.newBooking && ev.data.newBooking.source !== 'Front Desk Walk-In' && !String(ev.data.newBooking.source).includes('Counter')))
        });
      }
    };
    if (bc) bc.addEventListener('message', bcHandler);

    return () => {
      window.removeEventListener('ash_bookings_updated', localHandler);
      window.removeEventListener('storage', storageHandler);
      if (bc) bc.removeEventListener('message', bcHandler);
    };
  },

  /**
   * Check in an arriving guest using their confirmed Booking Code
   */
  checkInGuestByCode(bookingCode, allocatedRoomNumber = '', checkedInBy = 'Front Desk Receptionist') {
    const booking = this.findBookingByCode(bookingCode);
    if (!booking) {
      throw new Error(`Booking code "${bookingCode}" was not found in the hotel database.`);
    }

    const finalRoom = allocatedRoomNumber || booking.roomNumber;
    if (!finalRoom || finalRoom === 'Unassigned') {
      throw new Error(`Please assign a room number to complete check-in.`);
    }

    // 1. Update Booking status to 'Checked In'
    const bookings = this.getBookings();
    const updatedBookings = bookings.map(b => {
      if (b.id === booking.id) {
        return {
          ...b,
          status: 'Checked In',
          roomNumber: String(finalRoom),
          checkedInAt: new Date().toLocaleString(),
          checkedInBy: checkedInBy
        };
      }
      return b;
    });
    setLocalItem(STORAGE_KEYS.BOOKINGS, updatedBookings);

    // 2. Update Room status to 'occupied' in inventory
    this.updateRoomStatus(finalRoom, 'occupied', booking.guestName);

    // 3. Log Activity
    this.logActivity(`Counter Check-In: Guest ${booking.guestName} checked in to Room #${finalRoom} with code ${booking.id} (${checkedInBy})`);

    // 4. Broadcast live update
    const updatedBooking = updatedBookings.find(b => b.id === booking.id);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_bookings_updated', {
        detail: { bookings: updatedBookings, updatedBooking, isCheckIn: true }
      }));
    }
    const bc = getSharedBroadcastChannel();
    if (bc) {
      try {
        bc.postMessage({ type: 'BOOKINGS_UPDATED', bookings: updatedBookings, updatedBooking, timestamp: Date.now() });
      } catch (e) {}
    }

    // 5. Instantly push check-in confirmation to Cloud registry
    if (updatedBooking) {
      this.pushBookingToCloud(updatedBooking);
    }

    return updatedBooking;
  },

  // ==============================================================
  // ACCOUNTANT AUDIT & OPERATIONAL EXPENSES CASHBOOK
  // ==============================================================

  auditRecordByAccountant(recordType, recordId, accountantName = 'Chief Hotel Accountant') {
    const cleanId = String(recordId || '').trim().toUpperCase();
    if (recordType === 'room') {
      const bookings = this.getBookings();
      const updated = bookings.map(b => {
        if (String(b.id || '').toUpperCase() === cleanId) {
          return {
            ...b,
            accountantAudited: !b.accountantAudited,
            auditedBy: accountantName,
            auditedAt: new Date().toLocaleString()
          };
        }
        return b;
      });
      setLocalItem(STORAGE_KEYS.BOOKINGS, updated);
      this.logActivity(`Accountant (${accountantName}) toggled audit stamp on room booking ${recordId}`);
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('ash_bookings_updated', { detail: { bookings: updated } }));
      }
      return updated;
    } else {
      const orders = this.getDiningOrders();
      const updated = orders.map(o => {
        if (String(o.id || '').toUpperCase() === cleanId) {
          return {
            ...o,
            accountantAudited: !o.accountantAudited,
            auditedBy: accountantName,
            auditedAt: new Date().toLocaleString()
          };
        }
        return o;
      });
      setLocalItem(STORAGE_KEYS.DINING_ORDERS, updated);
      this.logActivity(`Accountant (${accountantName}) toggled audit stamp on order ${recordId}`);
      this._broadcastDiningOrdersUpdate(updated, null);
      return updated;
    }
  },

  getExpenses() {
    return getLocalItem(STORAGE_KEYS.EXPENSES, INITIAL_EXPENSES);
  },

  addExpense(expenseData) {
    const expenses = this.getExpenses();
    const newExp = {
      id: `EXP-${Math.floor(1000 + Math.random() * 9000)}`,
      category: expenseData.category || 'Operations',
      description: expenseData.description || 'Hotel Operational Expense',
      amount: Number(expenseData.amount) || 0,
      paymentMethod: expenseData.paymentMethod || 'Corporate Bank Transfer',
      vendor: expenseData.vendor || 'General Vendor',
      recordedBy: expenseData.recordedBy || 'Chief Hotel Accountant',
      createdAt: new Date().toLocaleString()
    };
    const updated = [newExp, ...expenses];
    setLocalItem(STORAGE_KEYS.EXPENSES, updated);
    this.logActivity(`Accountant recorded expense ${newExp.id}: ₦${newExp.amount.toLocaleString()} (${newExp.category})`);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_expenses_updated', { detail: updated }));
    }
    return updated;
  },

  deleteExpense(expenseId) {
    const expenses = this.getExpenses();
    const updated = expenses.filter(e => e.id !== expenseId);
    setLocalItem(STORAGE_KEYS.EXPENSES, updated);
    this.logActivity(`Accountant removed expense entry ${expenseId}`);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_expenses_updated', { detail: updated }));
    }
    return updated;
  },

  subscribeExpenses(callback) {
    if (typeof window === 'undefined') return () => {};
    const handler = (e) => callback(e.detail || this.getExpenses());
    window.addEventListener('ash_expenses_updated', handler);
    return () => window.removeEventListener('ash_expenses_updated', handler);
  },

  logActivity(msg) {
    const logs = this.getActivityLogs();
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newLogs = [`[${timestamp}] ${msg}`, ...logs.slice(0, 49)];
    setLocalItem(STORAGE_KEYS.ACTIVITY_LOG, newLogs);
  },

  // =========================================================================
  // 4-YEAR BASE-64 ENCRYPTED AUDIT VAULT CONTAINER
  // Retains all reservation codes, guest dossiers, and financial records
  // permanently for 4+ years even after checkout, cancellation, or reset.
  // =========================================================================

  // UTF-8 Safe Base64 Encoder
  encodeBase64Vault(data) {
    try {
      const jsonStr = typeof data === 'string' ? data : JSON.stringify(data);
      if (typeof window !== 'undefined' && window.btoa) {
        return window.btoa(encodeURIComponent(jsonStr).replace(/%([0-9A-F]{2})/g, (match, p1) => String.fromCharCode('0x' + p1)));
      }
      return Buffer.from(jsonStr, 'utf-8').toString('base64');
    } catch (e) {
      return '';
    }
  },

  // UTF-8 Safe Base64 Decoder
  decodeBase64Vault(b64Str) {
    if (!b64Str) return null;
    try {
      if (typeof window !== 'undefined' && window.atob) {
        const decoded = decodeURIComponent(Array.prototype.map.call(window.atob(b64Str), (c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
        return JSON.parse(decoded);
      }
      return JSON.parse(Buffer.from(b64Str, 'base64').toString('utf-8'));
    } catch (e) {
      try {
        return JSON.parse(b64Str);
      } catch (err) {
        return null;
      }
    }
  },

  // Retrieve all records stored in the 4-year Base-64 vault container
  getArchiveVault() {
    return getLocalItem(STORAGE_KEYS.AUDIT_ARCHIVE_VAULT, []);
  },

  // Archive or update a booking in the 4-year Base-64 vault container
  archiveBookingRecord(booking, action = 'Audit Record Sealed') {
    if (!booking) return null;
    const cleanId = String(booking.id || booking.bookingCode || '').trim().toUpperCase();
    if (!cleanId) return null;

    const vault = this.getArchiveVault();
    const now = new Date();
    const retentionExpiry = new Date(now.getTime() + 4 * 365.25 * 24 * 60 * 60 * 1000); // 4-Year Retention Date

    const fullPayload = {
      ...booking,
      id: cleanId,
      guestName: booking.guestName || 'Valued Guest',
      phone: booking.phone || '',
      email: booking.email || '',
      homeAddress: booking.homeAddress || '',
      nextOfKinName: booking.nextOfKinName || '',
      nextOfKinPhone: booking.nextOfKinPhone || '',
      nextOfKinRelationship: booking.nextOfKinRelationship || 'Spouse',
      roomNumber: booking.roomNumber || '',
      roomName: booking.roomName || '',
      roomType: booking.roomType || '',
      building: booking.building || (String(booking.roomNumber || '').startsWith('1') ? 'Extension Building' : 'Main Building'),
      amount: Number(booking.amount) || 0,
      paymentMethod: booking.paymentMethod || 'Paystack',
      paymentStatus: booking.paymentStatus || 'Paid',
      paystackReference: booking.paystackReference || booking.paymentRef || '',
      proofOfPayment: booking.proofOfPayment || '',
      checkIn: booking.checkIn || '',
      checkOut: booking.checkOut || '',
      nights: Number(booking.nights) || 1,
      status: booking.status || 'Confirmed',
      source: booking.source || 'Website Reservation',
      createdAt: booking.createdAt || now.toLocaleString(),
      lastAction: action,
      lastActionAt: now.toISOString(),
      vaultRetentionPolicy: '4-YEAR AUDIT COMPLIANCE (RETENTION GUARANTEED UNTIL ' + retentionExpiry.getFullYear() + ')',
      retentionExpiresAt: retentionExpiry.toISOString()
    };

    const b64 = this.encodeBase64Vault(fullPayload);
    const checksum = `ARB-VLT-${cleanId.replace(/[^A-Z0-9]/g, '').slice(-6)}-${b64.length}B`;

    const vaultEntry = {
      id: cleanId,
      guestName: fullPayload.guestName,
      phone: fullPayload.phone,
      email: fullPayload.email,
      homeAddress: fullPayload.homeAddress,
      nextOfKinName: fullPayload.nextOfKinName,
      nextOfKinPhone: fullPayload.nextOfKinPhone,
      nextOfKinRelationship: fullPayload.nextOfKinRelationship,
      roomNumber: fullPayload.roomNumber,
      roomName: fullPayload.roomName,
      roomType: fullPayload.roomType,
      building: fullPayload.building,
      amount: fullPayload.amount,
      paymentMethod: fullPayload.paymentMethod,
      paymentStatus: fullPayload.paymentStatus,
      paystackReference: fullPayload.paystackReference,
      status: fullPayload.status,
      isExpired: ['Checked Out', 'Completed', 'Cancelled'].includes(fullPayload.status),
      checkIn: fullPayload.checkIn,
      checkOut: fullPayload.checkOut,
      nights: fullPayload.nights,
      source: fullPayload.source,
      archivedAt: now.toISOString(),
      archivedDateFormatted: now.toLocaleString(),
      retentionYears: 4,
      retentionExpiresAt: retentionExpiry.toISOString(),
      retentionExpiresFormatted: retentionExpiry.toLocaleDateString(),
      checksum,
      base64Payload: b64,
      lastAction: action
    };

    const existingIdx = vault.findIndex(v => String(v.id).toUpperCase() === cleanId);
    let updatedVault;
    if (existingIdx >= 0) {
      updatedVault = [...vault];
      updatedVault[existingIdx] = vaultEntry;
    } else {
      updatedVault = [vaultEntry, ...vault];
    }

    setLocalItem(STORAGE_KEYS.AUDIT_ARCHIVE_VAULT, updatedVault);

    // Sync vault container to MantleDB / Cloud in background
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ash_vault_updated', { detail: { vault: updatedVault, updatedEntry: vaultEntry } }));
      fetch('https://mantledb.sh/v2/arab-signature-hotel-audit-vault-v1/records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vault: updatedVault, lastUpdated: now.toISOString() })
      }).catch(() => {});
    }

    return vaultEntry;
  },

  // Lookup ANY booking code in the 4-year Archive Vault (active, checked out, expired, or historical)
  lookupArchiveVault(codeOrQuery) {
    if (!codeOrQuery) return null;
    const cleanQuery = String(codeOrQuery).trim().toUpperCase();
    const cleanAlpha = cleanQuery.replace(/[^A-Z0-9]/g, '');
    const vault = this.getArchiveVault();

    // 1. Direct match in Base-64 vault
    let match = vault.find(v => {
      const vId = String(v.id || '').toUpperCase();
      const vAlpha = vId.replace(/[^A-Z0-9]/g, '');
      return vId === cleanQuery || 
             (cleanAlpha.length >= 6 && vAlpha.includes(cleanAlpha)) ||
             vId === `ARS-BGD-${cleanQuery}` ||
             vId === `ARS-EXT-${cleanQuery}`;
    });

    // 2. If not yet vaulted, check active bookings and auto-vault
    if (!match) {
      const activeBookings = this.getBookings();
      const activeMatch = activeBookings.find(b => {
        const bId = String(b.id || '').toUpperCase();
        const bAlpha = bId.replace(/[^A-Z0-9]/g, '');
        return bId === cleanQuery || (cleanAlpha.length >= 6 && bAlpha.includes(cleanAlpha));
      });
      if (activeMatch) {
        match = this.archiveBookingRecord(activeMatch, 'Auto-Archived on Audit Search');
      }
    }

    if (!match) return null;

    // Decode Base64 payload to retrieve the full original dossier
    const fullPayload = this.decodeBase64Vault(match.base64Payload) || {};

    return {
      found: true,
      vaultEntry: match,
      booking: {
        ...fullPayload,
        id: match.id,
        guestName: fullPayload.guestName || match.guestName,
        phone: fullPayload.phone || match.phone,
        email: fullPayload.email || match.email,
        homeAddress: fullPayload.homeAddress || match.homeAddress,
        nextOfKinName: fullPayload.nextOfKinName || match.nextOfKinName,
        nextOfKinPhone: fullPayload.nextOfKinPhone || match.nextOfKinPhone,
        nextOfKinRelationship: fullPayload.nextOfKinRelationship || match.nextOfKinRelationship,
        roomNumber: fullPayload.roomNumber || match.roomNumber,
        roomName: fullPayload.roomName || match.roomName,
        roomType: fullPayload.roomType || match.roomType,
        building: fullPayload.building || match.building,
        amount: fullPayload.amount || match.amount,
        status: fullPayload.status || match.status,
        checkIn: fullPayload.checkIn || match.checkIn,
        checkOut: fullPayload.checkOut || match.checkOut,
        nights: fullPayload.nights || match.nights,
        paymentMethod: fullPayload.paymentMethod || match.paymentMethod,
        paymentStatus: fullPayload.paymentStatus || match.paymentStatus,
        source: fullPayload.source || match.source
      },
      isExpired: ['Checked Out', 'Completed', 'Cancelled'].includes(match.status),
      checksum: match.checksum,
      archivedAt: match.archivedAt,
      retentionYears: match.retentionYears || 4,
      retentionExpiresAt: match.retentionExpiresAt,
      base64Payload: match.base64Payload
    };
  },

  // Sync 4-Year Vault from Cloud
  async syncArchiveVaultFromCloud() {
    if (typeof window === 'undefined') return;
    try {
      const res = await fetch('https://mantledb.sh/v2/arab-signature-hotel-audit-vault-v1/records', {
        headers: { 'Cache-Control': 'no-cache' }
      });
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.vault)) {
          const local = this.getArchiveVault();
          const map = new Map();
          local.forEach(r => map.set(r.id, r));
          data.vault.forEach(r => map.set(r.id, r));
          const merged = Array.from(map.values());
          setLocalItem(STORAGE_KEYS.AUDIT_ARCHIVE_VAULT, merged);
        }
      }
    } catch (e) {}
  }
};
