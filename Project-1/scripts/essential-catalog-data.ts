// Seed dataset generator for 120+ top authentic Indian daily essential FMCG items
// Covering Kirana / Supermarket staples: Atta, Rice, Dal, Edible Oil, Spices, Dairy, Tea/Coffee, Biscuits/Snacks, Personal Care, Home Cleaning.

export interface SeedProduct {
  name: string;
  name_te: string;
  description: string;
  price: number;
  mrp: number;
  unit: string;
  stock_status: 'in_stock' | 'call_to_confirm' | 'out_of_stock';
  is_featured: boolean;
  image_url: string;
}

export const ESSENTIAL_PRODUCTS: SeedProduct[] = [
  // ==========================================
  // 1. FLOURS, ATTA & GRAINS (Daily Kitchen Core)
  // ==========================================
  {
    name: "Aashirvaad Superior MP Sharbati Whole Wheat Atta 5kg",
    name_te: "ఆశీర్వాద్ ఎంపీ శర్బతి గోధుమ పిండి 5 కేజీలు",
    description: "100% pure whole wheat grain flour with 0% maida. Made from MP Sehore grains ensuring soft rotis.",
    price: 245,
    mrp: 275,
    unit: "5 kg",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Aashirvaad Superior MP Whole Wheat Atta 10kg",
    name_te: "ఆశీర్వాద్ గోధుమ పిండి 10 కేజీలు",
    description: "Peshawari style soft wheat grain flour for daily family consumption.",
    price: 470,
    mrp: 510,
    unit: "10 kg",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Pillsbury Chakki Fresh Whole Wheat Atta 5kg",
    name_te: "పిల్స్‌బరీ చక్కి ఫ్రెష్ గోధుమ పిండి 5 కేజీలు",
    description: "Traditional stone ground whole wheat flour locking in natural nutrients and fiber.",
    price: 235,
    mrp: 260,
    unit: "5 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Fortune Chakki Fresh Pure Wheat Atta 5kg",
    name_te: "ఫార్చ్యూన్ చక్కి ఫ్రెష్ గోధుమ పిండి 5 కేజీలు",
    description: "Rich in fiber and made from chosen Golden Amber wheat grains.",
    price: 230,
    mrp: 255,
    unit: "5 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Tata Sampann 100% Chana Dal Besan 1kg",
    name_te: "టాటా సంపన్ శనగపిండి 1 కేజీ",
    description: "Rich in natural protein, prepared from unpolished pure chana dal.",
    price: 110,
    mrp: 130,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Fortune Fine Maida All Purpose Flour 1kg",
    name_te: "ఫార్చ్యూన్ మైదా పిండి 1 కేజీ",
    description: "Finely milled wheat flour perfect for baking, parathas, samosas and snacks.",
    price: 48,
    mrp: 55,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Double Horse Roasted Rava Sooji 1kg",
    name_te: "డబుల్ హార్స్ బొంబాయి రవ్వ 1 కేజీ",
    description: "Premium roasted semolina for crispy upma, rava dosa, and halwa.",
    price: 65,
    mrp: 75,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Nirapara Idli Rava Broken Rice 1kg",
    name_te: "ఇడ్లీ రవ్వ 1 కేజీ",
    description: "Specially milled parboiled rice semolina for spongy soft Andhra idlis.",
    price: 52,
    mrp: 60,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=80"
  },

  // ==========================================
  // 2. RICE & SPECIALTY GRAINS (South Indian Staples)
  // ==========================================
  {
    name: "India Gate Basmati Rice Feast Rozzana 5kg",
    name_te: "ఇండియా గేట్ బాస్మతి బియ్యం 5 కేజీలు",
    description: "Aged long grain aromatic basmati rice for daily pulao and biryani.",
    price: 420,
    mrp: 495,
    unit: "5 kg",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Daawat Rozana Gold Basmati Rice 5kg",
    name_te: "దావత్ రోజానా గోల్డ్ బాస్మతి బియ్యం 5 కేజీలు",
    description: "Fluffy and non-sticky authentic Himalayan basmati grains.",
    price: 395,
    mrp: 460,
    unit: "5 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Fortune HMT Sona Masoori Raw Rice 10kg",
    name_te: "ఫార్చ్యూన్ హెచ్‌ఎమ్‌టీ సోనా మసూరి బియ్యం 10 కేజీలు",
    description: "Lightweight and aromatic medium grain rice staple across Telangana & Andhra.",
    price: 640,
    mrp: 720,
    unit: "10 kg",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "BPT Andhra Sona Masoori Rice Bag 25kg",
    name_te: "బీపీటీ ఆంధ్ర సోనా మసూరి బియ్యం బస్తా 25 కేజీలు",
    description: "Old crop aged fine grain Andhra Sona Masoori premium dining rice.",
    price: 1550,
    mrp: 1750,
    unit: "25 kg",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Organic Tattva Unpolished Brown Rice 1kg",
    name_te: "ఆర్గానిక్ బ్రౌన్ రైస్ 1 కేజీ",
    description: "High fiber, diabetic-friendly whole grain unpolished brown rice.",
    price: 135,
    mrp: 160,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Quaker Rolled Oats 100% Wholegrain 1kg",
    name_te: "క్వేకర్ ఓట్స్ 1 కేజీ",
    description: "Healthy breakfast oats rich in beta-glucan soluble fiber for heart health.",
    price: 175,
    mrp: 205,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Kellogg's Real Almond & Honey Corn Flakes 1kg",
    name_te: "కెల్లాగ్స్ కార్న్ ఫ్లేక్స్ 1 కేజీ",
    description: "Crunchy golden corn flakes with roasted almonds and natural honey.",
    price: 360,
    mrp: 410,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1521483451569-e33803c0330c?w=600&auto=format&fit=crop&q=80"
  },

  // ==========================================
  // 3. DALS, PULSES & LEGUMES (Daily Protein)
  // ==========================================
  {
    name: "Tata Sampann Unpolished Toor Dal (Arhar) 1kg",
    name_te: "టాటా సంపన్ కందిపప్పు 1 కేజీ",
    description: "5-step tested unpolished toor dal without water or chemical polish for pure taste and sambar.",
    price: 185,
    mrp: 215,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1585994192701-512cb5ea7519?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Premium Desi Toor Dal Yellow 1kg",
    name_te: "దేశీ కందిపప్పు 1 కేజీ",
    description: "Traditional local farm toor dal with deep aroma and quick cooking quality.",
    price: 175,
    mrp: 198,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1585994192701-512cb5ea7519?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Tata Sampann Unpolished Moong Dal Split 1kg",
    name_te: "టాటా సంపన్ పెసరపప్పు 1 కేజీ",
    description: "Naturally protein-rich yellow split moong dal, easy on stomach digestion.",
    price: 165,
    mrp: 185,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1585994192701-512cb5ea7519?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Whole Green Moong Dal (Sabut) 1kg",
    name_te: "ఆకుపచ్చ పెసలు 1 కేజీ",
    description: "High sprout yield whole green mung beans for healthy salads and pesarattu.",
    price: 145,
    mrp: 165,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1585994192701-512cb5ea7519?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Tata Sampann Unpolished Urad Dal Gota (Whole White) 1kg",
    name_te: "టాటా సంపన్ మినప గుండ్లు 1 కేజీ",
    description: "Superior quality whole black gram skinless gota for fluffy idli and crispy dosa batter.",
    price: 175,
    mrp: 200,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1585994192701-512cb5ea7519?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Fortune Chana Dal Split Bengal Gram 1kg",
    name_te: "ఫార్చ్యూన్ పచ్చి శనగపప్పు 1 కేజీ",
    description: "Crisp and nutritious split chickpeas for dal fry, vadai and puran poli.",
    price: 105,
    mrp: 120,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1585994192701-512cb5ea7519?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Tata Sampann Premium Kabuli Chana Chickpeas 1kg",
    name_te: "కాబూలీ శనగలు 1 కేజీ",
    description: "Jumbo sized smooth chickpeas for restaurant style Punjabi chole masala.",
    price: 180,
    mrp: 210,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1585994192701-512cb5ea7519?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Desi Kala Chana (Brown Chickpeas) 1kg",
    name_te: "నల్ల శనగలు 1 కేజీ",
    description: "Iron-rich brown chickpeas ideal for sundal, morning boiled sprouts and curries.",
    price: 95,
    mrp: 110,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1585994192701-512cb5ea7519?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Tata Sampann Kashmiri Rajma (Red Kidney Beans) 1kg",
    name_te: "రాజ్మా ఎరుపు గింజలు 1 కేజీ",
    description: "Authentic small red kidney beans known for melt-in-mouth texture in gravies.",
    price: 190,
    mrp: 220,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1585994192701-512cb5ea7519?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Red Masoor Dal (Split Red Lentils) 1kg",
    name_te: "ఎర్ర కందిపప్పు / మసూర్ దాల్ 1 కేజీ",
    description: "Fast-cooking pink-red split lentils rich in dietary fiber and essential minerals.",
    price: 110,
    mrp: 125,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1585994192701-512cb5ea7519?w=600&auto=format&fit=crop&q=80"
  },

  // ==========================================
  // 4. EDIBLE OILS & DESI GHEE (Daily Cooking Medium)
  // ==========================================
  {
    name: "Fortune Sunlite Refined Sunflower Oil Pouch 1L",
    name_te: "ఫార్చ్యూన్ సన్‌లైట్ సన్‌ఫ్లవర్ నూనె 1 లీటర్",
    description: "Light cooking oil enriched with Vitamins A & D, ideal for deep frying and daily sauté.",
    price: 135,
    mrp: 155,
    unit: "1 L",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Fortune Sunlite Refined Sunflower Oil Jar 5L",
    name_te: "ఫార్చ్యూన్ సన్‌ఫ్లవర్ నూనె 5 లీటర్ల క్యాన్",
    description: "Economical 5-liter family pack sunflower oil with ergonomic grip handle.",
    price: 665,
    mrp: 750,
    unit: "5 L",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Freedom Refined Sunflower Oil 1L Pouch",
    name_te: "ఫ్రీడం రిఫైన్డ్ సన్‌ఫ్లవర్ నూనె 1 లీటర్",
    description: "Fortified with Vitamins A, D & E. Low absorb technology keeping fried foods light.",
    price: 132,
    mrp: 150,
    unit: "1 L",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Gold Winner Refined Sunflower Oil 1L Pouch",
    name_te: "గోల్డ్ విన్నర్ సన్‌ఫ్లవర్ నూనె 1 లీటర్",
    description: "Refined sunflower oil enriched with D3 for active cardiovascular health.",
    price: 130,
    mrp: 148,
    unit: "1 L",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Fortune Premium Kachi Ghani Mustard Oil 1L",
    name_te: "ఫార్చ్యూన్ ఆవ నూనె 1 లీటర్",
    description: "Strong pungent cold-pressed mustard oil for authentic pickles and pungent curries.",
    price: 155,
    mrp: 180,
    unit: "1 L",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Vijaya Andhra Groundnut Oil (Filtered) 1L",
    name_te: "విజయ వేరుశనగ నూనె 1 లీటర్",
    description: "Traditional filtered peanut oil with rich nutty aroma, a Telangana household favorite.",
    price: 175,
    mrp: 195,
    unit: "1 L",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Saffola Gold Pro Healthy Heart Edible Oil 1L",
    name_te: "సఫోలా గోల్డ్ ఆయిల్ 1 లీటర్",
    description: "Dual seed blend of Rice Bran and Sunflower oil with antioxidant Oryzanol.",
    price: 170,
    mrp: 195,
    unit: "1 L",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Amul Pure Cow Ghee Tin 1L",
    name_te: "అమూల్ స్వచ్ఛమైన ఆవు నెయ్యి 1 లీటర్",
    description: "Aromatic granular cow ghee made from fresh cream, boosting immunity and digestion.",
    price: 610,
    mrp: 650,
    unit: "1 L",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1589927986089-35812388d1f4?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Nandini Pure Cow Ghee 500ml Pouch",
    name_te: "నందిని ఆవు నెయ్యి 500 మి.లీ",
    description: "Pure and traditional Karnataka dairy cow ghee with rich golden granulate texture.",
    price: 295,
    mrp: 320,
    unit: "500 ml",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1589927986089-35812388d1f4?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Patanjali Cow's Ghee Jar 1L",
    name_te: "పతంజలి ఆవు నెయ్యి 1 లీటర్",
    description: "Prepared from indigenous cow milk cream using traditional bilona-inspired methods.",
    price: 630,
    mrp: 680,
    unit: "1 L",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1589927986089-35812388d1f4?w=600&auto=format&fit=crop&q=80"
  },

  // ==========================================
  // 5. SPICES, MASALAS & CONDIMENTS (Kitchen Essentials)
  // ==========================================
  {
    name: "Tata Salt Vacuum Evaporated Iodized Salt 1kg",
    name_te: "టాటా ఉప్పు 1 కేజీ",
    description: "Desh Ka Namak. Pure vacuum-evaporated salt with guaranteed iodine content.",
    price: 28,
    mrp: 30,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Aashirvaad Crystal Sea Salt 1kg",
    name_te: "ఆశీర్వాద్ దొడ్డు ఉప్పు / కల్లుప్పు 1 కేజీ",
    description: "Naturally evaporated crystal sea salt, essential for South Indian rasam and pickles.",
    price: 22,
    mrp: 25,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Tata Sampann Pure Turmeric Powder (Haldi) 500g",
    name_te: "టాటా సంపన్ పసుపు పొడి 500 గ్రాములు",
    description: "With minimum 3% natural curcumin content, ensuring rich golden hue and antiseptic value.",
    price: 135,
    mrp: 155,
    unit: "500 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Everest Tikhalal Hot Red Chilli Powder 500g",
    name_te: "ఎవరెస్ట్ కారం పొడి 500 గ్రాములు",
    description: "Finely ground fiery red pepper powder delivering fiery punch and bright red curry color.",
    price: 220,
    mrp: 250,
    unit: "500 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Guntur Teja Spicy Dry Red Chillies 250g",
    name_te: "గుంటూరు ఎండు మిరపకాయలు 250 గ్రాములు",
    description: "Famous fiery Andhra dry red chillies with bold stem for tempering and chutneys.",
    price: 110,
    mrp: 130,
    unit: "250 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Tata Sampann Coriander Powder (Dhania) 500g",
    name_te: "టాటా సంపన్ ధనియాల పొడి 500 గ్రాములు",
    description: "Aromatic ground coriander seeds with natural essential oils retained.",
    price: 125,
    mrp: 145,
    unit: "500 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Catch Whole Cumin Seeds (Jeera) 200g",
    name_te: "జీలకర్ర 200 గ్రాములు",
    description: "Cleaned bold cumin seeds with intense earthy flavor, perfect for tadka.",
    price: 120,
    mrp: 145,
    unit: "200 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Catch Whole Black Mustard Seeds (Rai/Avalu) 200g",
    name_te: "ఆవాలు 200 గ్రాములు",
    description: "Tiny popping black mustard seeds indispensable for South Indian seasoning.",
    price: 45,
    mrp: 55,
    unit: "200 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Catch Whole Black Pepper Peppercorns 100g",
    name_te: "మిరియాలు 100 గ్రాములు",
    description: "Malabar bold whole black peppercorns for authentic pongal, rasam and marinades.",
    price: 110,
    mrp: 130,
    unit: "100 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "MTR South Indian Sambar Powder 200g",
    name_te: "ఎంటీఆర్ సాంబార్ పొడి 200 గ్రాములు",
    description: "Traditional spice mix with roasted dals and spices for authentic hotel-style sambar.",
    price: 88,
    mrp: 100,
    unit: "200 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "MTR Traditional Rasam Powder 200g",
    name_te: "ఎంటీఆర్ రసం పొడి 200 గ్రాములు",
    description: "Authentic blend of pepper, cumin, and coriander for soul-soothing steaming rasam.",
    price: 85,
    mrp: 98,
    unit: "200 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Everest Garam Masala Powder 100g",
    name_te: "ఎవరెస్ట్ గరం మసాలా 100 గ్రాములు",
    description: "Exotic warm spices blend including cloves, cinnamon, cardamom and star anise.",
    price: 92,
    mrp: 105,
    unit: "100 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Catch Ginger Garlic Paste 200g Pouch",
    name_te: "అల్లం వెల్లుల్లి పేస్ట్ 200 గ్రాములు",
    description: "Freshly ground thick aromatic ginger-garlic paste without artificial colors.",
    price: 48,
    mrp: 55,
    unit: "200 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "MDH Kitchen King Super Masala 100g",
    name_te: "కిచెన్ కింగ్ మసాలా 100 గ్రాములు",
    description: "All-in-one rich vegetarian curry powder for paneer, mix-veg and koftas.",
    price: 86,
    mrp: 96,
    unit: "100 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "LG Compounded Asafoetida Hing Powder 50g",
    name_te: "ఎల్ జీ ఇంగువ పొడి 50 గ్రాములు",
    description: "Strong aromatic asafoetida resin powder aiding digestion in dals and rasams.",
    price: 68,
    mrp: 75,
    unit: "50 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Seedless Wet Sour Tamarind (Imli) 500g",
    name_te: "చింతపండు 500 గ్రాములు",
    description: "Cleaned dark tangy tamarind block, a culinary staple for South Indian cooking.",
    price: 110,
    mrp: 130,
    unit: "500 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Madhur Pure & Hygienic Refined Sugar 1kg",
    name_te: "మధుర్ స్వచ్ఛమైన పంచదార 1 కేజీ",
    description: "100% sulphurless sparkling white crystal sugar untouched by hands.",
    price: 52,
    mrp: 58,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Organic Natural Jaggery Cubes (Bellam) 1kg",
    name_te: "సేంద్రీయ బెల్లం ముక్కలు 1 కేజీ",
    description: "Unrefined mineral-rich brown jaggery without chemical bleaching.",
    price: 85,
    mrp: 100,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=600&auto=format&fit=crop&q=80"
  },

  // ==========================================
  // 6. DAIRY & REFRIGERATED STAPLES (Daily Morning)
  // ==========================================
  {
    name: "Amul Taaza Homogenised Toned Milk 1L Tetra",
    name_te: "అమూల్ తాజా టోన్డ్ పాలు 1 లీటర్ టెట్రా",
    description: "UHT treated long life toned milk with 3.0% fat and 8.5% SNF, no boiling required.",
    price: 74,
    mrp: 75,
    unit: "1 L",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Amul Gold Full Cream Milk 1L Tetra",
    name_te: "అమూల్ గోల్డ్ ఫుల్ క్రీమ్ పాలు 1 లీటర్",
    description: "Rich full cream milk with 6.0% fat, best for thick tea, curd, and homemade sweets.",
    price: 82,
    mrp: 84,
    unit: "1 L",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Amul Pasteurized Salted Butter 500g",
    name_te: "అమూల్ వెన్న 500 గ్రాములు",
    description: "The classic Utterly Butterly Delicious creamy salted dairy butter block.",
    price: 275,
    mrp: 290,
    unit: "500 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Amul Pasteurized Salted Butter 100g",
    name_te: "అమూల్ వెన్న 100 గ్రాములు",
    description: "Compact salted butter pack ideal for breakfast toast, pav bhaji and dosas.",
    price: 58,
    mrp: 60,
    unit: "100 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Amul Fresh Malai Paneer Block 200g",
    name_te: "అమూల్ ఫ్రెష్ మలై పన్నీర్ 200 గ్రాములు",
    description: "Soft, rich cottage cheese cubes with high protein for curries and tikkas.",
    price: 90,
    mrp: 95,
    unit: "200 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Milky Mist Thick Set Curd Tub 1kg",
    name_te: "మిల్కీ మిస్ట్ గడ్డ పెరుగు 1 కేజీ",
    description: "Pasteurized farm fresh thick natural set dahi, packed with active probiotics.",
    price: 95,
    mrp: 105,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Amul Processed Cheese Slices Pack of 10 (200g)",
    name_te: "అమూల్ చీజ్ స్లైసెస్ 200 గ్రాములు",
    description: "Individually wrapped creamy cheese slices for quick sandwiches and burgers.",
    price: 145,
    mrp: 155,
    unit: "200 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Amul Cheese Block 200g",
    name_te: "అమూల్ చీజ్ బ్లాక్ 200 గ్రాములు",
    description: "Firm meltable cheese block for grating over pizza, dosas and pastas.",
    price: 130,
    mrp: 140,
    unit: "200 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600&auto=format&fit=crop&q=80"
  },

  // ==========================================
  // 7. TEA, COFFEE & BEVERAGES (Morning Fuel)
  // ==========================================
  {
    name: "Red Label Strong Black Tea Leaves 1kg",
    name_te: "రెడ్ లేబుల్ టీ పొడి 1 కేజీ",
    description: "Taste of Togetherness. CTC tea leaves infused with natural aroma for rich kadak chai.",
    price: 490,
    mrp: 550,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Taj Mahal Long Leaf Premium Tea 500g",
    name_te: "తాజ్ మహల్ టీ 500 గ్రాములు",
    description: "Wah Taj! Premium selection of tender Assam tea leaves delivering unmatched exquisite aroma.",
    price: 360,
    mrp: 410,
    unit: "500 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Tata Tea Gold Fine CTC & Long Leaves 500g",
    name_te: "టాటా టీ గోల్డ్ 500 గ్రాములు",
    description: "A rich combination of gently rolled aromatic long leaves and rich Assam CTC granules.",
    price: 310,
    mrp: 350,
    unit: "500 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Wagh Bakri Strong CTC Premium Tea 1kg",
    name_te: "వాఘ్ బక్రీ టీ 1 కేజీ",
    description: "Renowned strong liquor tea crafted for intense flavor and satisfying colour.",
    price: 480,
    mrp: 530,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Bru Instant Coffee Chicory Mix 200g Pouch",
    name_te: "బ్రూ ఇన్‌స్టంట్ కాఫీ 200 గ్రాములు",
    description: "India's favorite roasted coffee and chicory blend for rich South Indian morning coffee.",
    price: 340,
    mrp: 385,
    unit: "200 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Nescafe Classic 100% Pure Instant Coffee Jar 100g",
    name_te: "నెస్కాఫే క్లాసిక్ కాఫీ 100 గ్రాములు",
    description: "100% pure Robusta coffee beans slow-roasted to bring out authentic intense coffee taste.",
    price: 320,
    mrp: 355,
    unit: "100 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Narasu's Udhayam Filter Coffee Powder 500g",
    name_te: "నరసుస్ ఉదయం ఫిల్టర్ కాఫీ 500 గ్రాములు",
    description: "Authentic Kumbakonam decoction blend with 80% coffee and 20% chicory.",
    price: 240,
    mrp: 275,
    unit: "500 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Horlicks Classic Malt Health Drink 1kg Jar",
    name_te: "హార్లిక్స్ మాల్ట్ హెల్త్ డ్రింక్ 1 కేజీ",
    description: "Clinically proven to make kids taller, stronger and sharper with bio-available nutrients.",
    price: 435,
    mrp: 485,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Boost Energy Drink Nutrition Powder 1kg Refill",
    name_te: "బూస్ట్ ఎనర్జీ డ్రింక్ 1 కేజీ",
    description: "Secret of our energy! Enriched with Envita nutrients helping stamina and athletic focus.",
    price: 460,
    mrp: 510,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Cadbury Bournvita Chocolate Health Drink 1kg Jar",
    name_te: "బోర్న్‌విటా చాక్లెట్ డ్రింక్ 1 కేజీ",
    description: "Tasty chocolate malt nutrition drink power-packed with Vitamin D, iron and zinc.",
    price: 440,
    mrp: 490,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80"
  },

  // ==========================================
  // 8. SNACKS, BISCUITS & CONFECTIONERY (Daily Tea Accompaniments)
  // ==========================================
  {
    name: "Parle-G Original Glucose Biscuits 800g Mega Pack",
    name_te: "పార్లే-జి గ్లూకోజ్ బిస్కెట్లు 800 గ్రాములు",
    description: "The nation's tea companion for generations. Wholesome glucose nutrition in every bite.",
    price: 75,
    mrp: 85,
    unit: "800 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Britannia Marie Gold Crisp Tea Biscuits 1kg Value Pack",
    name_te: "బ్రిటానియా మేరీ గోల్డ్ బిస్కెట్లు 1 కేజీ",
    description: "Light and crispy tea-time biscuits infused with 10 essential vitamins and minerals.",
    price: 135,
    mrp: 155,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Britannia Good Day Butter Cookies 600g Party Pack",
    name_te: "బ్రిటానియా గుడ్ డే బటర్ కుకీస్ 600 గ్రాములు",
    description: "Spread smiles with rich buttery taste and classic crunchy cookie ridges.",
    price: 120,
    mrp: 140,
    unit: "600 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Britannia Good Day Cashew Cookies 600g",
    name_te: "బ్రిటానియా గుడ్ డే జీడిపప్పు కుకీస్ 600 గ్రాములు",
    description: "Crunchy golden baked cookies loaded with toasted cashew pieces.",
    price: 130,
    mrp: 150,
    unit: "600 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Sunfeast Dark Fantasy Choco Fills Cookies 300g",
    name_te: "డార్క్ ఫాంటసీ చాకో ఫిల్స్ 300 గ్రాములు",
    description: "Crispy dark baked crust containing molten decadent Belgian-style chocolate core.",
    price: 140,
    mrp: 160,
    unit: "300 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Oreo Original Vanilla Creme Sandwich Biscuits 300g",
    name_te: "ఓరియో వెనిలా బిస్కెట్లు 300 గ్రాములు",
    description: "Twist, lick and dunk! Rich chocolate cookies hugging smooth vanilla cream.",
    price: 90,
    mrp: 100,
    unit: "300 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Maggi 2-Minute Masala Instant Noodles 12-Pack (840g)",
    name_te: "మ్యాగీ మసాలా నూడుల్స్ 12 ప్యాక్",
    description: "India's favorite instant snack enriched with iron and roasted signature spice mix.",
    price: 168,
    mrp: 180,
    unit: "840 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1612927601601-6638404737ce?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Yippee! Magic Masala Instant Noodles 8-Pack (520g)",
    name_te: "యిప్పీ మ్యాజిక్ మసాలా నూడుల్స్ 8 ప్యాక్",
    description: "Non-sticky round noodle block packed with dehydrated vegetables and spices.",
    price: 105,
    mrp: 120,
    unit: "520 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1612927601601-6638404737ce?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Haldiram's Nagpur Aloo Bhujia Namkeen 400g",
    name_te: "హల్దీరామ్స్ ఆలూ భుజియా 400 గ్రాములు",
    description: "Spicy crisp gram flour and mashed potato noodles flavored with garden mint and spices.",
    price: 110,
    mrp: 125,
    unit: "400 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Haldiram's Khatta Meetha Savory Snack 400g",
    name_te: "హల్దీరామ్స్ ఖట్టా మీఠా 400 గ్రాములు",
    description: "Sweet and tangy blend of chickpea noodles, rice flakes, green peas and peanuts.",
    price: 105,
    mrp: 120,
    unit: "400 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Lay's India's Magic Masala Potato Chips 115g",
    name_te: "లేస్ మ్యాజిక్ మసాలా చిప్స్ 115 గ్రాములు",
    description: "Thin sliced crispy ridged potato chips seasoned with aromatic Indian spices.",
    price: 48,
    mrp: 50,
    unit: "115 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Kurkure Masala Munch Crispy Snack 150g",
    name_te: "కుర్కురే మసాలా మంచ్ 150 గ్రాములు",
    description: "Tedha hai par mera hai! Crispy puffed rice-corn curls coated in punchy chatpata masala.",
    price: 40,
    mrp: 45,
    unit: "150 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600&auto=format&fit=crop&q=80"
  },

  // ==========================================
  // 9. PERSONAL CARE & HYGIENE (Daily Bath & Grooming)
  // ==========================================
  {
    name: "Dettol Original Germ Protection Bathing Soap (Pack of 5 x 125g)",
    name_te: "డెటాల్ సబ్బు 5 ప్యాక్ (ఒక్కొక్కటి 125 గ్రా)",
    description: "Trusted 99.9% germ defense formula with classic pine fragrance for whole family hygiene.",
    price: 245,
    mrp: 280,
    unit: "625 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1607006314695-177b9d62888c?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Lifebuoy Total 10 Antibacterial Soap (Pack of 4 x 125g)",
    name_te: "లైఫ్‌బాయ్ సబ్బు 4 ప్యాక్",
    description: "Advanced Silver Shield formula providing active germ protection in 10 seconds.",
    price: 160,
    mrp: 185,
    unit: "500 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1607006314695-177b9d62888c?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Dove Cream Beauty Bathing Bar (Pack of 3 x 100g)",
    name_te: "డవ్ క్రీమ్ బ్యూటీ బార్ 3 ప్యాక్",
    description: "Formulated with 1/4th moisturizing cream, leaving skin deeply hydrated and soft.",
    price: 195,
    mrp: 225,
    unit: "300 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1607006314695-177b9d62888c?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Mysore Sandal Pure Sandalwood Oil Soap (Pack of 3 x 150g)",
    name_te: "మైసూర్ శాండల్ సబ్బు 3 ప్యాక్",
    description: "Heritage luxury soap enriched with genuine distilled natural sandalwood oil.",
    price: 285,
    mrp: 315,
    unit: "450 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1607006314695-177b9d62888c?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Santoor Sandal and Turmeric Soap (Pack of 4 x 125g)",
    name_te: "సంతూర్ సబ్బు 4 ప్యాక్",
    description: "Time-tested beauty formula with sandalwood and turmeric for glowing young-looking skin.",
    price: 170,
    mrp: 195,
    unit: "500 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1607006314695-177b9d62888c?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Colgate Strong Teeth Anticavity Toothpaste 500g Saver Pack",
    name_te: "కోల్గేట్ స్ట్రాంగ్ టీత్ పేస్ట్ 500 గ్రాములు",
    description: "Calcium Boost technology strengthens enamel, fights cavities and keeps breath fresh all day.",
    price: 245,
    mrp: 280,
    unit: "500 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1559591937-e1032b4b4556?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Close Up Red Hot Gel Toothpaste 300g Value Pack",
    name_te: "క్లోజ్ అప్ రెడ్ హాట్ జెల్ పేస్ట్ 300 గ్రాములు",
    description: "Invigorating anti-bacterial zinc mouthwash infused gel for 12-hour intensely fresh breath.",
    price: 175,
    mrp: 200,
    unit: "300 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1559591937-e1032b4b4556?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Sensodyne Fresh Mint Sensitive Toothpaste 150g",
    name_te: "సెన్సోడైన్ సెన్సిటివ్ పేస్ట్ 150 గ్రాములు",
    description: "Dentist recommended daily sensitivity relief paste for tingling tooth pain.",
    price: 210,
    mrp: 240,
    unit: "150 g",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1559591937-e1032b4b4556?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Head & Shoulders Anti-Dandruff Cool Menthol Shampoo 650ml",
    name_te: "హెడ్ & షోల్డర్స్ కూల్ మెంథాల్ షాంపూ 650 మి.లీ",
    description: "Cleanses scalp with tingling icy fresh menthol while removing up to 100% visible dandruff.",
    price: 495,
    mrp: 575,
    unit: "650 ml",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Clinic Plus Strong & Long Shampoo 650ml",
    name_te: "క్లినిక్ ప్లస్ స్ట్రాంగ్ & లాంగ్ షాంపూ 650 మి.లీ",
    description: "Infused with milk protein peptides making hair up to 35x stronger from roots to tip.",
    price: 360,
    mrp: 410,
    unit: "650 ml",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Parachute 100% Pure Coconut Hair Oil 500ml",
    name_te: "పారాచూట్ స్వచ్ఛమైన కొబ్బరి నూనె 500 మి.లీ",
    description: "Made from sun-dried ripe coconuts. Triple filtered pure coconut oil deep conditioning hair roots.",
    price: 185,
    mrp: 210,
    unit: "500 ml",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Bajaj Almond Drops Non-Sticky Hair Oil 300ml",
    name_te: "బజాజ్ ఆల్మండ్ డ్రాప్స్ నూనె 300 మి.లీ",
    description: "Enriched with 6x Vitamin E and sweet almond oil, reducing hair fall naturally.",
    price: 180,
    mrp: 215,
    unit: "300 ml",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Dettol Antiseptic Liquid Disinfectant 550ml",
    name_te: "డెటాల్ యాంటీసెప్టిక్ లిక్విడ్ 550 మి.లీ",
    description: "First aid disinfectant for cuts, bites, shaving, laundry and surface sanitization.",
    price: 215,
    mrp: 240,
    unit: "550 ml",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Dettol Liquid Handwash Refill Pouch 1500ml",
    name_te: "డెటాల్ హ్యాండ్‌వాష్ రీఫిల్ 1500 మి.లీ",
    description: "Original pine germ defense liquid hand soap in value refill pouch.",
    price: 199,
    mrp: 235,
    unit: "1.5 L",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=600&auto=format&fit=crop&q=80"
  },

  // ==========================================
  // 10. LAUNDRY & HOUSEHOLD CLEANING (Daily Housekeeping)
  // ==========================================
  {
    name: "Surf Excel Easy Wash Detergent Powder 3kg",
    name_te: "సర్ఫ్ ఎక్సెల్ ఈజీ వాష్ పౌడర్ 3 కేజీలు",
    description: "Ultra stain removing power with engineered granules that dissolve tough dried dirt in bucket wash.",
    price: 395,
    mrp: 450,
    unit: "3 kg",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Surf Excel Matic Front & Top Load Liquid Detergent 2L",
    name_te: "సర్ఫ్ ఎక్సెల్ మ్యాటిక్ లిక్విడ్ 2 లీటర్లు",
    description: "100% stain removal in washing machines without leaving chalky residues on fabric.",
    price: 399,
    mrp: 460,
    unit: "2 L",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Ariel Matic Detergent Powder 3kg",
    name_te: "ఏరియల్ మ్యాటిక్ డిటర్జెంట్ 3 కేజీలు",
    description: "Brightguard technology keeps whites dazzling white and prevents colors from fading.",
    price: 430,
    mrp: 495,
    unit: "3 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Rin Advanced Detergent Bar (Pack of 4 x 250g)",
    name_te: "రిన్ సబ్బు 4 ప్యాక్",
    description: "Dazzling bright clothes with deep fabric collar cleaning and fresh fragrance.",
    price: 85,
    mrp: 96,
    unit: "1 kg",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Comfort After Wash Fabric Conditioner Lily 860ml",
    name_te: "కంఫర్ట్ ఫ్యాబ్రిక్ కండిషనర్ 860 మి.లీ",
    description: "Gives clothes extraordinary softness, smooth fiber shine and long-lasting floral fragrance.",
    price: 195,
    mrp: 230,
    unit: "860 ml",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Vim Lemon Dishwash Gel Bottle 750ml",
    name_te: "విమ్ లెమన్ డిష్‌వాష్ జెల్ 750 మి.లీ",
    description: "Power of 100 lemons cuts through stubborn grease on stainless steel, non-stick and glass.",
    price: 155,
    mrp: 180,
    unit: "750 ml",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1585832770485-e68a5dbfad52?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Vim Dishwash Bar with Polycoat (Pack of 3 x 200g)",
    name_te: "విమ్ డిష్‌వాష్ బార్ 3 ప్యాక్",
    description: "Lemon power scrub bar with special waterproof coating preventing soggy melting.",
    price: 52,
    mrp: 60,
    unit: "600 g",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1585832770485-e68a5dbfad52?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Lizol Citrus Floor Cleaner Surface Disinfectant 2L",
    name_te: "లైజాల్ ఫ్లోర్ క్లీనర్ 2 లీటర్లు",
    description: "Kills 99.9% germs, removes sticky grime and leaves sparkling streak-free citrus scented tiles.",
    price: 340,
    mrp: 395,
    unit: "2 L",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1585832770485-e68a5dbfad52?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Harpic Power Plus Disinfectant Toilet Cleaner 1L",
    name_te: "హార్పిక్ టాయిలెట్ క్లీనర్ 1 లీటర్",
    description: "Thick blue liquid clings to bowl removing 100% limescale, stains and eliminates germs.",
    price: 195,
    mrp: 220,
    unit: "1 L",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1585832770485-e68a5dbfad52?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Colin Glass and Multi-Surface Cleaner Spray 500ml",
    name_te: "కోలిన్ గ్లాస్ క్లీనర్ 500 మి.లీ",
    description: "With shine boosters for crystal-clear sparkling glass, mirrors, tabletops and refrigerators.",
    price: 95,
    mrp: 110,
    unit: "500 ml",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1585832770485-e68a5dbfad52?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "Good Knight Gold Flash Liquid Mosquito Vaporizer (Machine + Refill)",
    name_te: "గుడ్ నైట్ లిక్విడ్ వేపరైజర్ మెషిన్ + రీఫిల్",
    description: "Automatic flash mode release eliminates hidden mosquitoes keeping family safe from dengue.",
    price: 115,
    mrp: 130,
    unit: "45 ml",
    stock_status: "in_stock",
    is_featured: true,
    image_url: "https://images.unsplash.com/photo-1585832770485-e68a5dbfad52?w=600&auto=format&fit=crop&q=80"
  },
  {
    name: "All Out Ultra Power+ Mosquito Refill Twin Pack (2 x 45ml)",
    name_te: "ఆల్ అవుట్ రీఫిల్ ట్విన్ ప్యాక్",
    description: "Long lasting dual repellent refill pack providing uncompromised 120-night protection.",
    price: 145,
    mrp: 165,
    unit: "90 ml",
    stock_status: "in_stock",
    is_featured: false,
    image_url: "https://images.unsplash.com/photo-1585832770485-e68a5dbfad52?w=600&auto=format&fit=crop&q=80"
  }
];

