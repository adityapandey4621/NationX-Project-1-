import dns from "node:dns";
import fs from "node:fs";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const env = fs.readFileSync(".env.local", "utf8");
const config = {};
env.split('\n').forEach(l => {
  const [k, ...v] = l.split('=');
  if (k && v.length) config[k.trim()] = v.join('=').trim();
});

const confirmedBarcodes = [
  { key: 'amul butter', barcode: '8901262010016', name: 'Amul Butter' },
  { key: 'tata salt', barcode: '8904043901015', name: 'Tata Salt' },
  { key: 'aashirvaad', barcode: '8901725121129', name: 'Aashirvaad Atta' },
  { key: 'parle-g', barcode: '8901719101090', name: 'Parle-G Biscuits' },
  { key: 'dettol', barcode: '8901396389859', name: 'Dettol Soap' },
  { key: 'fortune sunflower', barcode: '8906007280242', name: 'Fortune Sunflower Oil' },
  { key: 'red label', barcode: '8901030877179', name: 'Red Label Tea' },
  { key: 'good day', barcode: '8901063093287', name: 'Britannia Good Day' },
  { key: 'maggi', barcode: '8901058006292', name: 'Maggi Noodles' },
  { key: 'nescafe', barcode: '8901058004700', name: 'Nescafe Classic' },
  { key: 'lay\'s', barcode: '8901491101844', name: 'Lay\'s Potato Chips' },
  { key: 'bournvita', barcode: '7622202237393', name: 'Cadbury Bournvita' },
  { key: 'amul taaza', barcode: '8901262150064', name: 'Amul Taaza Milk' },
  { key: 'amul cheese', barcode: '8901262020244', name: 'Amul Cheese' },
  { key: 'wagh bakri', barcode: '8901747000433', name: 'Wagh Bakri Tea' },
  { key: 'dark fantasy', barcode: '8901725015879', name: 'Dark Fantasy Biscuits' },
  { key: 'vim', barcode: '8909106000230', name: 'Vim Dishwash Bar' },
  { key: 'sugar', barcode: '8906026900022', name: 'Madhur Refined Sugar' },
  { key: 'catch haldi', barcode: '8901192107121', name: 'Catch Turmeric Powder' },
  { key: 'ginger garlic', barcode: '8907316003966', name: 'Catch Ginger Garlic Paste' },
  { key: 'oreo', barcode: '7622202225598', name: 'Oreo Biscuits' },
  { key: 'horlicks', barcode: '8901030915963', name: 'Horlicks Classic Malt' },
  { key: 'india gate', barcode: '0690225101134', name: 'India Gate Basmati Rice' },
  { key: 'kitchen king', barcode: '8901786121007', name: 'Everest Kitchen King Masala' },
  { key: 'kurkure', barcode: '8901491100519', name: 'Kurkure Masala Munch' },
  { key: 'haldiram', barcode: '8904063240217', name: 'Haldiram Namkeen Bhujia' },
  { key: 'parachute', barcode: '8901088000451', name: 'Parachute Coconut Oil' },
  { key: 'amul pure ghee', barcode: '8901262030366', name: 'Amul Pure Ghee' },
  { key: 'tata tea gold', barcode: '8901052000906', name: 'Tata Tea Gold' },
  { key: 'bru instant', barcode: '8901030535895', name: 'Bru Instant Coffee' },
  { key: 'taj mahal', barcode: '8901030658761', name: 'Taj Mahal Tea' },
  { key: 'marie gold', barcode: '8901063162242', name: 'Britannia Marie Gold' },
  { key: 'sambar powder', barcode: '8901042954721', name: 'MTR Sambar Powder' },
  { key: 'quaker', barcode: '8901491100304', name: 'Quaker Oats' }
];

async function syncRealBrandImages() {
  const { createClient } = await import('@supabase/supabase-js');
  const supabase = createClient(config.NEXT_PUBLIC_SUPABASE_URL, config.SUPABASE_SERVICE_ROLE_KEY);

  console.log('--- Starting Real FMCG Product Image Sync ---');

  for (let i = 0; i < confirmedBarcodes.length; i++) {
    const item = confirmedBarcodes[i];
    console.log(`\n[${i + 1}/${confirmedBarcodes.length}] Processing ${item.name}...`);
    
    // 1. Fetch official front pack image URL from OpenFoodFacts
    let offImgUrl = null;
    try {
      const res = await fetch(`https://world.openfoodfacts.org/api/v0/product/${item.barcode}.json`, {
        headers: { 'User-Agent': 'NationX-Catalog-Indexer/1.0 (contact@nationx.in)' }
      });
      if (res.ok) {
        const d = await res.json();
        offImgUrl = d.product?.image_front_url || d.product?.image_url;
      }
    } catch (e) {
      console.warn(`  Failed to fetch OFF JSON for ${item.barcode}:`, e.message);
    }

    if (!offImgUrl) {
      console.warn(`  No image found for ${item.name}`);
      continue;
    }

    console.log(`  Found Official Photo: ${offImgUrl}`);

    // 2. Download high-res product pack image binary
    let buf = null;
    try {
      const imgRes = await fetch(offImgUrl);
      if (imgRes.ok) {
        buf = Buffer.from(await imgRes.arrayBuffer());
      }
    } catch (e) {
      console.warn(`  Failed to download image binary:`, e.message);
    }

    if (!buf) continue;

    // 3. Upload to Supabase Storage with clean authentic naming
    const storageKey = `products/real-${item.key.replace(/[^a-z0-9]/g, '-')}.jpg`;
    const { error: upErr } = await supabase.storage.from('public-storefront-assets').upload(storageKey, buf, {
      contentType: 'image/jpeg',
      upsert: true
    });

    if (upErr) {
      console.error(`  Upload error:`, upErr.message);
      continue;
    }

    const { data: pubData } = supabase.storage.from('public-storefront-assets').getPublicUrl(storageKey);
    const cdnUrl = pubData.publicUrl;
    console.log(`  Uploaded to Supabase: ${cdnUrl}`);

    // 4. Update all matching products in DB (e.g. all Amul Butter products, Maggi products, etc.)
    const { data: updated, error: dbErr } = await supabase
      .from('storefront_products')
      .update({ image_url: cdnUrl })
      .ilike('name', `%${item.key}%`)
      .select('id, name');

    if (dbErr) {
      console.error(`  DB Update error:`, dbErr.message);
    } else {
      console.log(`  Updated ${updated?.length || 0} product rows in DB.`);
    }

    // Gentle delay to avoid OFF rate limiting
    await new Promise(r => setTimeout(r, 400));
  }

  console.log('\n=== REAL BRAND PRODUCT IMAGES SYNCED TO SUPABASE! ===');
}

syncRealBrandImages().catch(console.error);

