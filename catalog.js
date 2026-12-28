"use strict";
// Student menu, demo data, prices and delivery fees.

// pricing
// Demo distances to the UIU gate. Runner credits have a separate budget.
const runnerCredit = 15;
const feeFor = (s, pickup = false) =>
  pickup ? 0 : s.km ? Math.min(25, 5 * Math.ceil(s.km)) : s.kitchen ? 15 : 0;
const rewardFor = (o) => (o.pickup ? 0 : runnerCredit);
const feeText = (s, pickup) =>
  pickup
    ? "Free pickup"
    : s.km
      ? "~" + s.km + " km · ৳" + feeFor(s) + " delivery"
      : s.kitchen
        ? "৳15 delivery"
        : "Free delivery";
const extraMinutes = (s, pickup) =>
  pickup ? 0 : 5 + Math.ceil(4 * (s.km || 0));
const near = [
  [
    "Lahore Express",
    "Joty’s Garden · Opposite UIU",
    0.6,
    [23.79512, 90.44995],
    "লাহোর এক্সপ্রেস",
    "Chicken Dum Biryani|320|biryani|0,Plain Naan|60|bread|3,Chicken Tikka|210|chicken|10,Chicken Karahi Gosht|420|curry|3,Tandoori Pasta|390|pasta|10",
  ],
  [
    "Chef’s Table Courtside",
    "Madani Avenue · United City",
    0.8,
    [23.80031, 90.45477],
    "শেফস টেবিল শেফস টেবল chefs table",
    "Wok Way · Egg Fried Rice|245|rice|3,Wok Way · Chicken Spring Roll|195|roll|4,Wok Way · Chicken Suimai|345|momo|2,Afghan Grill · Chicken Tikka|395|chicken|10,Afghan Grill · Afghani Dal|380|dal|3,Afghan Grill · Kabuli Chicken|705|biryani|0",
  ],
  [
    "BFC",
    "North Badda · Rupayan Millennium Square",
    3.9,
    [23.78411, 90.42547],
    "বিএফসি Best Fried Chicken",
    "Crispy Fried Chicken|260|chicken|10,Juicy Cheeseburger|225|burger|1,Hot Wings (8 pcs)|250|chicken|4",
  ],
  [
    "KFC",
    "Bashundhara Gate · Adept NR Complex",
    4.8,
    [23.81218, 90.4152],
    "কেএফসি Kentucky Fried Chicken",
    "Classic Zinger Burger|339|burger|1,Hot & Crispy Chicken (1 pc)|179|chicken|10,Spicy Zinger Burger|359|burger|1",
  ],
];
// Append once. Existing shop IDs, carts and non-sample receipts stay intact.
function ensureNearby(db) {
  if (db.pricingVersion) return db;
  for (const [name, location, km, pin, aliases, menu] of near) {
    const shop = db.shops.length;
    const entries = menu.split(",").map((row, i) => {
      const [name, price, image, cat] = row.split("|");
      return {
        name,
        price: +price,
        image,
        cat: +cat,
        id: 900000 + shop * 100 + i,
        shop,
        stock: 20,
        minutes: 15,
        special: i === 0,
        veg: /Naan|Dal/.test(name),
      };
    });
    db.shops.push({
      id: shop,
      name,
      aliases,
      location,
      description: location.split(" · ")[0],
      km,
      pin,
      active: true,
      image: entries[0].image,
      kitchen: false,
    });
    db.items.push(...entries);
  }
  for (const o of db.orders)
    if (o.sample) {
      o.fee = feeFor(db.shops[o.shop], o.pickup);
      o.total = o.subtotal + o.fee - o.discount;
    }
  db.pricingVersion = 2;
  return db;
}

// data
const zones = [
  "Library Entrance",
  "Main Entrance",
  "Academic Building Lobby",
  "Cafeteria",
  "Football Field",
  "Student Lounge",
  "Department Office Area",
  "Classroom",
];
const categories = [
  "Biryani",
  "Burgers",
  "Momo",
  "Rice & Curry",
  "Snacks",
  "Coffee",
  "Desserts",
  "Breakfast",
  "Drinks",
  "Essentials",
  "Fast Food",
  "Homemade",
];
const images =
  "biryani burger momo curry snacks coffee brownie bread juice water shawarma khichuri".split(
    " ",
  );
const pic = (id) =>
  id?.startsWith("data:")
    ? id
    : globalThis.localPhotos?.["./food/" + id + ".jpg"] ||
      "./food/" + id + ".jpg";
const names = [
  "Khan’s Kitchen",
  "Olympia",
  "Neptune",
  "Toua’s Kitchen",
  "Brew Coffee",
  "Campus Handi",
  "The Momo Corner",
  "Bashar Ranna",
  "The Brownie Lab",
  "Polao Project",
  "Adda & Achar",
  "Mirpur Biryani Box",
];
const covers =
  "biryani burger chicken shawarma coldcoffee khichuri momo fish brownie rice snacks curry".split(
    " ",
  );
const menus = [
  "Chicken Rice Bowl|160|rice|3,Milk Tea|20|tea|8,Chicken Biryani|150|biryani|0,Beef Tehari|160|biryani|0,ভাত ও ডাল|50|dal|3,ভাত ও গরুর মাংস|180|curry|3,ভাত ও মাছ|130|fish|3",
  "Chicken Burger|120|burger|1,Chicken Sandwich|80|sandwich|10,Singara|15|snacks|4,Chicken Roll|50|roll|4,Double Burger|180|burger|1,Orange Juice|70|juice|8",
  "Fried Chicken|110|chicken|10,Chicken Pasta|120|pasta|10,Veg Khichuri|65|khichuri|7,Paratha|15|bread|7,Dal & Paratha|40|dal|7,Mineral Water|20|water|9",
  "Shawarma|110|shawarma|10,Chicken Momo|100|momo|2,Chicken Wrap|90|roll|10,Vegetable Sandwich|65|sandwich|10,Samosa|20|snacks|4,Lemonade|50|juice|8",
  "Cold Coffee|100|coldcoffee|5,Cappuccino|120|coffee|5,Black Coffee|60|coffee|5,Chocolate Cake|90|cake|6,Firni|50|dessert|6,Bottled Water|20|water|9",
  "Bhuna Khichuri|140|khichuri|11,Beef Curry|130|curry|3",
  "Steamed Momo|100|momo|2,Chicken Dumplings|120|momo|2",
  "মাছ ভাত|130|fish|11,Mixed Vegetables|50|vegetables|11",
  "Chocolate Brownie|70|brownie|6,Cake Slice|85|cake|6",
  "Polao & Chicken Korma|190|rice|11,Morog Polao|180|biryani|0",
  "Spicy Singara|20|snacks|4,Payesh|60|dessert|6",
  "Kacchi Biryani|210|biryani|0,Beef Biryani|180|biryani|0",
];
const key = "uiu-express-v1";
const time = () => Date.now();
const day = (t = time()) =>
  new Date(t + 21600000).toISOString().slice(0, 10);
const clock = (t) =>
  new Date(t).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Dhaka",
  });
const runner = "Runner";
const student = "Student";
const owner = "Shop Owner";
const admin = "Admin";
function seed() {
  let shops = names.map((name, id) => ({
    id,
    name,
    image: covers[id],
    active: true,
    kitchen: id >= 5,
    location: id >= 5 ? "Student Lounge" : "Cafeteria",
    rating: [4.8, 4.6, 4.7, 4.5, 4.9][id] || 4.7,
    description:
      [
        "Biryani • Bangla meals",
        "Burgers • Snacks",
        "Fast food • Breakfast",
        "Shawarma • Momo",
        "Coffee • Desserts",
      ][id] || "Student kitchen • Preorder",
    seller: ["Nusrat", "Rafi", "Anika", "Nabil", "Arif", "Asha", "Tamim"][
      id - 5
    ],
  }));
  let items = menus.flatMap((menu, shop) =>
    menu.split(",").map((row, i) => {
      let [name, price, image, cat] = row.split("|");
      return {
        id: shop * 100 + i,
        shop,
        name,
        price: +price,
        image,
        cat: +cat,
        stock: name === "Double Burger" ? 0 : shop >= 5 ? 12 : 40,
        minutes: [4, 5, 6, 7, 8, 9].includes(+cat) ? 5 : 10,
        veg: /Veg|Paratha|Dal|Coffee|Tea|Singara|Juice|Water|ভাত ও ডাল/.test(
          name,
        ),
        special: i === 0,
        ingredients:
          !shop && !i
            ? "Rice, chicken, vegetables"
            : name === "Milk Tea"
              ? "Milk, tea, sugar"
              : "",
        allergens: name === "Milk Tea" ? "Milk" : "",
      };
    }),
  );
  return ensureNearby({
    shops,
    items,
    cart: [],
    likes: [],
    orders: [],
    tickets: [],
    ledger: [],
    messages: [],
    alerts: [],
    balance: 1000,
    applications: [
      { id: 1, name: "Ria", role: runner },
      { id: 2, name: "Ratul", role: owner, shop: "Lunch Club", kitchen: true },
    ].map((a) => ({ ...a, status: "Pending" })),
    profiles: [],
    online: {},
    serial: 41,
  });
}
