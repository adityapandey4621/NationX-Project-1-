#!/usr/bin/env node
import dns from "node:dns";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const envText = fs.readFileSync(path.join(root, ".env.local"), "utf8");
const env = {};
for (const line of envText.split(/\r?\n/)) {
  const m = /^([^#=]+)=(.*)$/.exec(line.trim());
  if (m) env[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, "");
}

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
const BUCKET = "public-storefront-assets";

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

function isValidImageBuffer(buf) {
  if (!buf || buf.length < 8000 || buf.length > 4 * 1024 * 1024) return null;
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  // PNG: 89 50 4E 47
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return "image/png";
  // WebP: RIFF....WEBP
  if (
    buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 &&
    buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50
  ) {
    return "image/webp";
  }
  return null;
}

async function downloadBestImage(url) {
  if (!url) return null;
  const candidates = [];
  if (url.includes(".400.jpg")) {
    candidates.push(url.replace(".400.jpg", ".full.jpg"), url);
  } else {
    candidates.push(url);
  }

  for (const candidate of candidates) {
    try {
      const res = await fetch(candidate, {
        headers: { "User-Agent": "NationX-Catalog/1.0 (contact@nationx.in)" },
      });
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      const contentType = isValidImageBuffer(buf);
      if (contentType) return { buf, contentType };
    } catch {
      // try next candidate
    }
  }
  return null;
}

async function uploadToStorage(storagePath, buf, contentType) {
  const { error } = await supabase.storage.from(BUCKET).upload(storagePath, buf, {
    contentType,
    upsert: true,
    cacheControl: "31536000",
  });
  if (error) throw new Error(`Storage upload failed (${storagePath}): ${error.message}`);
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(storagePath);
  return data.publicUrl;
}

async function fetchOpenCatalogPage(host, page, pageSize = 100) {
  const url = `https://${host}/api/v2/search?countries_tags_en=india&page_size=${pageSize}&page=${page}&fields=code,product_name,brands,quantity,image_front_url,categories_tags`;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "NationX-Catalog/1.0 (contact@nationx.in)" },
      });
      if (res.ok) {
        const json = await res.json();
        return json.products || [];
      }
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 800 * attempt));
  }
  return [];
}

function isCleanEnglishName(name) {
  if (!name || typeof name !== "string") return false;
  const trimmed = name.trim();
  if (trimmed.length < 3 || trimmed.length > 140) return false;
  // Must have mostly ASCII letters/numbers/punctuation
  const asciiCount = (trimmed.match(/[A-Za-z0-9\s.,&()/%+'-]/g) || []).length;
  return asciiCount / trimmed.length >= 0.85 && /[A-Za-z]{2,}/.test(trimmed);
}

// Curated high-res items for Pharmacy, Hardware, Electrical, Salons, and key Household Cleaners
const CURATED_ITEMS = [
  // --- KIRANA HOUSEHOLD CLEANERS & PERSONAL CARE (fillers for any missing OFF items) ---
  { category: "kirana", name: "Harpic Power Plus 10X Toilet Cleaner 1L", brand: "Harpic", unit: "1 L", img: "https://images.openproductsfacts.org/images/products/616/110/095/6841/front_en.3.400.jpg" },
  { category: "kirana", name: "Colgate Strong Teeth Anticavity Toothpaste 500g", brand: "Colgate", unit: "500 g", img: "https://images.openbeautyfacts.org/images/products/890/131/401/0520/front_en.3.400.jpg" },

  // --- PHARMACY (OTC, First Aid, Wellness, Baby Care) ---
  { category: "pharmacy", name: "Dolo 650 Paracetamol Tablets (15 Strip)", name_te: "డోలో 650 టాబ్లెట్లు", brand: "Micro Labs", unit: "15 tabs", img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop&q=85" },
  { category: "pharmacy", name: "Electral ORS Hydration Powder 21.8g", name_te: "ఎలక్ట్రల్ ఓఆర్ఎస్ పౌడర్", brand: "FDC", unit: "21.8 g", img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&auto=format&fit=crop&q=85" },
  { category: "pharmacy", name: "Dettol Antiseptic Liquid Disinfectant 550ml", name_te: "డెటాల్ యాంటీసెప్టిక్ లిక్విడ్", brand: "Dettol", unit: "550 ml", img: "https://images.openfoodfacts.org/images/products/890/139/638/9859/front_en.3.400.jpg" },
  { category: "pharmacy", name: "Vicks VapoRub Cold Relief Balm 50ml", name_te: "విక్స్ వేపోరబ్", brand: "Vicks", unit: "50 ml", img: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=800&auto=format&fit=crop&q=85" },
  { category: "pharmacy", name: "Volini Pain Relief Spray 100g", name_te: "వోలిని పెయిన్ రిలీఫ్ స్ప్రే", brand: "Volini", unit: "100 g", img: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800&auto=format&fit=crop&q=85" },
  { category: "pharmacy", name: "Band-Aid Washproof Adhesive Bandages (20s)", name_te: "బ్యాండ్-ఎయిడ్ పట్టీలు", brand: "Johnson & Johnson", unit: "20 pcs", img: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=800&auto=format&fit=crop&q=85" },
  { category: "pharmacy", name: "Eno Fruit Salt Lemon Acidity Relief 100g", name_te: "ఈనో ఫ్రూట్ సాల్ట్", brand: "Eno", unit: "100 g", img: "https://images.unsplash.com/photo-1550572017-edd951aa8f72?w=800&auto=format&fit=crop&q=85" },
  { category: "pharmacy", name: "Digital Clinical Thermometer", name_te: "డిజిటల్ థర్మామీటర్", brand: "Dr. Morepen", unit: "1 pc", img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop&q=85" },
  { category: "pharmacy", name: "Digital Blood Pressure Monitor", name_te: "డిజిటల్ బీపీ మానిటర్", brand: "Omron", unit: "1 unit", img: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800&auto=format&fit=crop&q=85" },
  { category: "pharmacy", name: "3-Ply Surgical Face Masks (Pack of 50)", name_te: "సర్జికల్ ఫేస్ మాస్కులు", brand: "Generic", unit: "50 pcs", img: "https://images.unsplash.com/photo-1584634731339-252c581abfc5?w=800&auto=format&fit=crop&q=85" },
  { category: "pharmacy", name: "Hand Sanitizer Gel 500ml Pump Bottle", name_te: "హ్యాండ్ శానిటైజర్ 500మి.లీ", brand: "Savlon", unit: "500 ml", img: "https://images.unsplash.com/photo-1584483766114-2cea6facdf57?w=800&auto=format&fit=crop&q=85" },
  { category: "pharmacy", name: "Cotton Roll Absorbent Medical 200g", name_te: "మెడికల్ కాటన్ రోల్", brand: "Generic", unit: "200 g", img: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=800&auto=format&fit=crop&q=85" },
  { category: "pharmacy", name: "Vitamin C & Zinc Chewable Tablets (30s)", name_te: "విటమిన్ సి & జింక్ టాబ్లెట్లు", brand: "Limcee", unit: "30 tabs", img: "https://images.unsplash.com/photo-1550572017-4fcdbb59cc32?w=800&auto=format&fit=crop&q=85" },
  { category: "pharmacy", name: "Pampers Active Baby Pants Diapers (L, 44s)", name_te: "ప్యాంపర్స్ బేబీ డైపర్లు", brand: "Pampers", unit: "44 pcs", img: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&auto=format&fit=crop&q=85" },
  { category: "pharmacy", name: "Whisper Ultra Clean Sanitary Pads (XL, 30s)", name_te: "విస్పర్ శానిటరీ ప్యాడ్లు", brand: "Whisper", unit: "30 pcs", img: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=800&auto=format&fit=crop&q=85" },
  { category: "pharmacy", name: "Accu-Chek Active Blood Glucose Strips (50s)", name_te: "షుగర్ టెస్ట్ స్ట్రిప్స్", brand: "Accu-Chek", unit: "50 strips", img: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&auto=format&fit=crop&q=85" },
  { category: "pharmacy", name: "Nebulizer Compressor Machine Kit", name_te: "నెబ్యులైజర్ మెషిన్", brand: "Dr. Trust", unit: "1 unit", img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop&q=85" },
  { category: "pharmacy", name: "Betadine Povidone-Iodine Ointment 20g", name_te: "బెటాడిన్ ఆయింట్మెంట్", brand: "Betadine", unit: "20 g", img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&auto=format&fit=crop&q=85" },
  { category: "pharmacy", name: "Digene Antacid Mint Chewable Tablets (15s)", name_te: "డైజీన్ టాబ్లెట్లు", brand: "Abbott", unit: "15 tabs", img: "https://images.unsplash.com/photo-1550572017-edd951aa8f72?w=800&auto=format&fit=crop&q=85" },
  { category: "pharmacy", name: "Pulse Oximeter Fingertip SpO2 Monitor", name_te: "పల్స్ ఆక్సిమీటర్", brand: "Dr. Trust", unit: "1 pc", img: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800&auto=format&fit=crop&q=85" },

  // --- HARDWARE (Tools, Paints, Plumbing, Adhesives, Fasteners) ---
  { category: "hardware", name: "Asian Paints Tractor Emulsion Interior Paint 4L", name_te: "ఏషియన్ పెయింట్స్ ట్రాక్టర్ ఎమల్షన్ 4L", brand: "Asian Paints", unit: "4 L", img: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&auto=format&fit=crop&q=85" },
  { category: "hardware", name: "Paint Roller & Tray Set 9 Inch", name_te: "పెయింట్ రోలర్ మరియు ట్రే సెట్", brand: "Generic", unit: "1 set", img: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&auto=format&fit=crop&q=85" },
  { category: "hardware", name: "Fevicol SH Synthetic Resin Wood Adhesive 1kg", name_te: "ఫెవికాల్ SH 1 కేజీ", brand: "Pidilite", unit: "1 kg", img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&auto=format&fit=crop&q=85" },
  { category: "hardware", name: "Claw Hammer Steel Handle 500g", name_te: "సుత్తి 500 గ్రా", brand: "Taparia", unit: "1 pc", img: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=800&auto=format&fit=crop&q=85" },
  { category: "hardware", name: "Combination Pliers Insulated 8 Inch", name_te: "ప్లైయర్స్ 8 అంగుళాలు", brand: "Taparia", unit: "1 pc", img: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=800&auto=format&fit=crop&q=85" },
  { category: "hardware", name: "Screwdriver Set 6-Piece Precision", name_te: "స్క్రూడ్రైవర్ సెట్ (6 పీసులు)", brand: "Taparia", unit: "6 pcs", img: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=800&auto=format&fit=crop&q=85" },
  { category: "hardware", name: "Adjustable Spanner Wrench 10 Inch", name_te: "అడ్జస్టబుల్ స్పానర్ 10 అంగుళాలు", brand: "Taparia", unit: "1 pc", img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=85" },
  { category: "hardware", name: "Measuring Tape Steel 5 Meter", name_te: "కొలత టేప్ 5 మీటర్లు", brand: "Freemans", unit: "5 m", img: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&auto=format&fit=crop&q=85" },
  { category: "hardware", name: "Cordless Electric Drill Machine Kit 12V", name_te: "డ్రిల్ మెషిన్ కిట్", brand: "Bosch", unit: "1 kit", img: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&auto=format&fit=crop&q=85" },
  { category: "hardware", name: "Heavy Duty Brass Padlock 65mm (3 Keys)", name_te: "ఇత్తడి తాళం 65mm", brand: "Godrej", unit: "1 pc", img: "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&auto=format&fit=crop&q=85" },
  { category: "hardware", name: "CPVC Plumbing Pipe 1 Inch (10 ft)", name_te: "సీపీవీసీ పైప్ 1 అంగుళం", brand: "Ashirvad", unit: "10 ft", img: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=800&auto=format&fit=crop&q=85" },
  { category: "hardware", name: "Chrome Finish Bib Cock Water Tap", name_te: "నీటి కుళాయి", brand: "Jaquar", unit: "1 pc", img: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=800&auto=format&fit=crop&q=85" },
  { category: "hardware", name: "Birla White Wall Putty 20kg Bag", name_te: "బిర్లా వైట్ వాల్ పుట్టీ 20 కేజీ", brand: "Birla White", unit: "20 kg", img: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&auto=format&fit=crop&q=85" },
  { category: "hardware", name: "Wood & Wall Screws Assorted Box (100 pcs)", name_te: "స్క్రూల బాక్స్ (100 పీసులు)", brand: "Generic", unit: "100 pcs", img: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=800&auto=format&fit=crop&q=85" },
  { category: "hardware", name: "PTFE Teflon Thread Seal Tape (Pack of 5)", name_te: "టెఫ్లాన్ టేప్", brand: "Generic", unit: "5 rolls", img: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&auto=format&fit=crop&q=85" },
  { category: "hardware", name: "Stainless Steel Door Hinges 4 Inch (Pair)", name_te: "డోర్ హింజ్ జత", brand: "Generic", unit: "2 pcs", img: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=800&auto=format&fit=crop&q=85" },

  // --- ELECTRICAL (Items & Electrician Services) ---
  { category: "electrical", name: "Philips 9W LED Bulb Cool Daylight (Pack of 2)", name_te: "ఫిలిప్స్ 9W ఎల్ఈడీ బల్బ్ (2 ప్యాక్)", brand: "Philips", unit: "2 pcs", img: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=800&auto=format&fit=crop&q=85" },
  { category: "electrical", name: "Philips 20W LED Tube Light Batten 4ft", name_te: "ఫిలిప్స్ 20W ట్యూబ్ లైట్", brand: "Philips", unit: "1 pc", img: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&auto=format&fit=crop&q=85" },
  { category: "electrical", name: "Havells 16A Single Pole MCB Circuit Breaker", name_te: "హావెల్స్ 16A ఎంసీబీ", brand: "Havells", unit: "1 pc", img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&auto=format&fit=crop&q=85" },
  { category: "electrical", name: "Anchor Roma 6A Modular Switch", name_te: "యాంకర్ రోమా స్విచ్", brand: "Anchor", unit: "1 pc", img: "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&auto=format&fit=crop&q=85" },
  { category: "electrical", name: "4-Socket Spike Guard Extension Board 2m", name_te: "ఎక్స్‌టెన్షన్ బోర్డు 2 మీటర్లు", brand: "Belkin", unit: "1 pc", img: "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?w=800&auto=format&fit=crop&q=85" },
  { category: "electrical", name: "Crompton High Speed Ceiling Fan 1200mm", name_te: "క్రాంప్టన్ సీలింగ్ ఫ్యాన్", brand: "Crompton", unit: "1 unit", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=85" },
  { category: "electrical", name: "Finolex Flame Retardant Copper Wire 1.5 sq mm (90m)", name_te: "ఫినోలెక్స్ కాపర్ వైర్ 90మీ", brand: "Finolex", unit: "90 m", img: "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?w=800&auto=format&fit=crop&q=85" },
  { category: "electrical", name: "V-Guard Voltage Stabilizer for AC / Fridge", name_te: "వీ-గార్డ్ వోల్టేజ్ స్టెబిలైజర్", brand: "V-Guard", unit: "1 unit", img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&auto=format&fit=crop&q=85" },
  { category: "electrical", name: "Ceiling Fan Installation Service", name_te: "సీలింగ్ ఫ్యాన్ బిగింపు సేవ", brand: "Service", unit: "per visit", img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&auto=format&fit=crop&q=85" },
  { category: "electrical", name: "Switchboard & MCB Repair Service", name_te: "స్విచ్‌బోర్డు & ఎంసీబీ రిపేర్ సేవ", brand: "Service", unit: "per visit", img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=85" },
  { category: "electrical", name: "Home Inverter & Battery Setup Service", name_te: "ఇన్వర్టర్ & బ్యాటరీ సెటప్", brand: "Service", unit: "per visit", img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&auto=format&fit=crop&q=85" },
  { category: "electrical", name: "AC Power Point & Wiring Check", name_te: "ఏసీ పవర్ పాయింట్ వైరింగ్ చెక్", brand: "Service", unit: "per visit", img: "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?w=800&auto=format&fit=crop&q=85" },

  // --- SALONS (Services & Grooming) ---
  { category: "salons", name: "Men's Classic Haircut & Styling", name_te: "పురుషుల హెయిర్ కట్ & స్టైలింగ్", brand: "Salon Service", unit: "30 mins", img: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&auto=format&fit=crop&q=85" },
  { category: "salons", name: "Beard Trim & Hot Towel Shave", name_te: "గడ్డం ట్రిమ్ & షేవింగ్", brand: "Salon Service", unit: "20 mins", img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&auto=format&fit=crop&q=85" },
  { category: "salons", name: "Women's Haircut & Blow Dry", name_te: "మహిళల హెయిర్ కట్ & బ్లో డ్రై", brand: "Salon Service", unit: "45 mins", img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&auto=format&fit=crop&q=85" },
  { category: "salons", name: "Deep Conditioning Hair Spa", name_te: "హెయిర్ స్పా ట్రీట్మెంట్", brand: "Salon Service", unit: "45 mins", img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=85" },
  { category: "salons", name: "Glow Facial & Cleanup", name_te: "గ్లో ఫేషియల్ & క్లీనప్", brand: "Salon Service", unit: "45 mins", img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&auto=format&fit=crop&q=85" },
  { category: "salons", name: "De-Tan Face & Neck Pack", name_te: "డీ-ట్యాన్ ఫేస్ ప్యాక్", brand: "Salon Service", unit: "30 mins", img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&auto=format&fit=crop&q=85" },
  { category: "salons", name: "Manicure & Pedicure Spa", name_te: "మానిక్యూర్ & పెడిక్యూర్ స్పా", brand: "Salon Service", unit: "60 mins", img: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800&auto=format&fit=crop&q=85" },
  { category: "salons", name: "Eyebrow Threading & Upper Lip", name_te: "ఐబ్రో థ్రెడింగ్", brand: "Salon Service", unit: "15 mins", img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=85" },
  { category: "salons", name: "Global Hair Color & Root Touch-Up", name_te: "హెయిర్ కలర్ & రూట్ టచ్-అప్", brand: "Salon Service", unit: "60 mins", img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&auto=format&fit=crop&q=85" },
  { category: "salons", name: "Bridal & Party Makeup Consultation", name_te: "బ్రైడల్ & పార్టీ మేకప్", brand: "Salon Service", unit: "Appointment", img: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&auto=format&fit=crop&q=85" },
  { category: "salons", name: "Relaxing Head & Shoulder Oil Massage", name_te: "తల నూనె మసాజ్", brand: "Salon Service", unit: "25 mins", img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&auto=format&fit=crop&q=85" },
  { category: "salons", name: "Keratin Hair Smoothing Treatment", name_te: "కెరాటిన్ హెయిర్ స్మూతింగ్", brand: "Salon Service", unit: "90 mins", img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=85" }
];

async function main() {
  console.log("=== NationX Master Catalog & High-Res Image Seeder ===");

  const { data: cats, error: catErr } = await supabase.from("categories").select("id, slug, name");
  if (catErr) throw catErr;
  const catBySlug = Object.fromEntries(cats.map((c) => [c.slug, c.id]));

  const rowsToUpsert = [];
  const seenSlugs = new Set();
  const seenBarcodes = new Set();

  // 1. Curated high-res items across all 5 categories
  console.log(`\n[1/3] Downloading & uploading ${CURATED_ITEMS.length} curated multi-category items...`);
  for (const item of CURATED_ITEMS) {
    const slug = slugify(`${item.category}-${item.name}`);
    if (seenSlugs.has(slug)) continue;
    const dl = await downloadBestImage(item.img);
    if (!dl) {
      console.warn(`  Skip (no valid image): ${item.name}`);
      continue;
    }
    const ext = dl.contentType === "image/png" ? "png" : dl.contentType === "image/webp" ? "webp" : "jpg";
    const cdnUrl = await uploadToStorage(`catalog/${slug}.${ext}`, dl.buf, dl.contentType);
    seenSlugs.add(slug);
    rowsToUpsert.push({
      category_id: catBySlug[item.category] ?? catBySlug.kirana,
      slug,
      name: item.name,
      name_te: item.name_te ?? null,
      brand: item.brand ?? null,
      description: `${item.name}${item.brand ? ` by ${item.brand}` : ""}`,
      unit: item.unit ?? null,
      barcode: null,
      image_url: cdnUrl,
      tags: [item.category, (item.brand || "").toLowerCase()].filter(Boolean),
      is_active: true,
    });
  }
  console.log(`  Prepared ${rowsToUpsert.length} curated items.`);

  // 2. Fetch authentic Indian FMCG & Personal Care items from OpenFoodFacts / OpenBeautyFacts / OpenProductsFacts
  const sources = [
    { host: "world.openfoodfacts.org", pages: [1, 2, 3, 4], defaultCategory: "kirana" },
    { host: "world.openbeautyfacts.org", pages: [1, 2], defaultCategory: "kirana" },
    { host: "world.openproductsfacts.org", pages: [1], defaultCategory: "kirana" },
  ];

  console.log("\n[2/3] Fetching authentic Indian packshots from Open*Facts APIs...");
  const candidates = [];
  for (const src of sources) {
    for (const page of src.pages) {
      const products = await fetchOpenCatalogPage(src.host, page, 100);
      console.log(`  ${src.host} page ${page}: ${products.length} raw items`);
      for (const p of products) {
        if (!p.code || seenBarcodes.has(p.code)) continue;
        if (!p.image_front_url || !isCleanEnglishName(p.product_name)) continue;
        const brand = (p.brands || "").split(",")[0]?.trim() || null;
        const qty = (p.quantity || "").trim().slice(0, 30) || null;
        const fullName = brand && !p.product_name.toLowerCase().includes(brand.toLowerCase())
          ? `${brand} ${p.product_name.trim()}`.slice(0, 160)
          : p.product_name.trim().slice(0, 160);
        const slug = slugify(`${fullName}-${p.code}`);
        if (seenSlugs.has(slug)) continue;

        seenBarcodes.add(p.code);
        seenSlugs.add(slug);

        // Route oral/baby/antiseptic/pharma-like tags to pharmacy or kirana
        const tagsStr = (p.categories_tags || []).join(" ").toLowerCase();
        const catSlug = /medicine|vitamin|supplement|antiseptic|bandage|diaper/.test(tagsStr)
          ? "pharmacy"
          : src.defaultCategory;

        candidates.push({
          category_id: catBySlug[catSlug] ?? catBySlug.kirana,
          slug,
          name: fullName,
          brand: brand ? brand.slice(0, 80) : null,
          unit: qty,
          barcode: String(p.code).slice(0, 32),
          rawImageUrl: p.image_front_url,
          tags: [catSlug, ...(brand ? [brand.toLowerCase()] : [])],
        });
      }
      await new Promise((r) => setTimeout(r, 350));
    }
  }

  console.log(`  Total clean candidates with images: ${candidates.length}. Downloading & uploading (concurrency=5)...`);
  let uploadedCount = 0;
  let skippedCount = 0;
  const BATCH_SIZE = 5;
  for (let i = 0; i < candidates.length; i += BATCH_SIZE) {
    const batch = candidates.slice(i, i + BATCH_SIZE);
    await Promise.all(
      batch.map(async (c) => {
        const dl = await downloadBestImage(c.rawImageUrl);
        if (!dl) {
          skippedCount++;
          return;
        }
        try {
          const ext = dl.contentType === "image/png" ? "png" : dl.contentType === "image/webp" ? "webp" : "jpg";
          const cdnUrl = await uploadToStorage(`catalog/${c.slug}.${ext}`, dl.buf, dl.contentType);
          rowsToUpsert.push({
            category_id: c.category_id,
            slug: c.slug,
            name: c.name,
            name_te: null,
            brand: c.brand,
            description: `${c.name}${c.unit ? ` (${c.unit})` : ""}`,
            unit: c.unit,
            barcode: c.barcode,
            image_url: cdnUrl,
            tags: c.tags,
            is_active: true,
          });
          uploadedCount++;
        } catch {
          skippedCount++;
        }
      })
    );
    if ((i + BATCH_SIZE) % 50 === 0 || i + BATCH_SIZE >= candidates.length) {
      console.log(`  Progress: ${Math.min(i + BATCH_SIZE, candidates.length)}/${candidates.length} (uploaded: ${uploadedCount}, skipped: ${skippedCount})`);
    }
  }

  // 3. Upsert into public.catalog_products in chunks of 100
  console.log(`\n[3/3] Upserting ${rowsToUpsert.length} items into public.catalog_products...`);
  for (let i = 0; i < rowsToUpsert.length; i += 100) {
    const chunk = rowsToUpsert.slice(i, i + 100);
    const { error } = await supabase.from("catalog_products").upsert(chunk, { onConflict: "slug" });
    if (error) {
      console.error(`  Upsert chunk error (${i}):`, error.message);
    }
  }

  const { count: totalCatalog } = await supabase
    .from("catalog_products")
    .select("id", { count: "exact", head: true });
  console.log(`\nDONE! Total items in public.catalog_products: ${totalCatalog}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
