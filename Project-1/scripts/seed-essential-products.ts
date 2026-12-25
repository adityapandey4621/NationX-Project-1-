/**
 * Seed script to populate authentic daily essential FMCG items into Supabase.
 * - Maps directly to the certified store: Sri Lakshmi Super Market (slug: sri-lakshmi-super-market)
 * - Category: Kirana
 * - Strictly daily-use items (Atta, Rice, Dal, Oils, Ghee, Spices, Dairy, Biscuits/Tea, Personal Care, Cleaners)
 * - Persisted directly to Supabase PostgreSQL table `public.storefront_products`
 */

import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { ESSENTIAL_PRODUCTS } from './essential-catalog-data';

function loadEnv() {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) {
    throw new Error(`.env.local not found at ${envPath}`);
  }
  const content = fs.readFileSync(envPath, 'utf8');
  const env: Record<string, string> = {};
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const [key, ...rest] = trimmed.split('=');
    if (key && rest.length) {
      env[key.trim()] = rest.join('=').trim();
    }
  }
  return env;
}

async function main() {
  const env = loadEnv();
  const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceKey) {
    throw new Error('Supabase URL or Service Role Key missing in .env.local');
  }

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false }
  });

  console.log('--- Connecting to Supabase ---');
  
  // 1. Get or confirm Sri Lakshmi Super Market shop
  const { data: shops, error: shopErr } = await supabase
    .from('shops')
    .select('id, name, category_id')
    .ilike('name', '%Sri Lakshmi Super Market%')
    .limit(1);

  if (shopErr || !shops || shops.length === 0) {
    throw new Error(`Shop not found: ${shopErr?.message}`);
  }

  const shop = shops[0];
  if (!shop) throw new Error('Shop not found');
  console.log(`Using Shop: "${shop.name}" (ID: ${shop.id})`);

  // 2. Check existing products for this shop
  const { count: existingCount } = await supabase
    .from('storefront_products')
    .select('*', { count: 'exact', head: true })
    .eq('shop_id', shop.id);

  console.log(`Current products in shop: ${existingCount ?? 0}`);

  // 3. Prepare product records for bulk insert
  console.log(`Preparing ${ESSENTIAL_PRODUCTS.length} daily essential FMCG products...`);
  
  const records = ESSENTIAL_PRODUCTS.map((p, idx) => ({
    shop_id: shop.id,
    name: p.name,
    name_te: p.name_te,
    description: p.description,
    category_id: shop.category_id,
    price: p.price,
    mrp: p.mrp,
    unit: p.unit,
    stock_status: p.stock_status,
    image_url: p.image_url,
    is_featured: p.is_featured,
    display_order: idx + 1,
    is_published: true
  }));

  // Clean out any test products first to ensure fresh seed
  if (existingCount && existingCount > 0) {
    console.log('Clearing old test items...');
    await supabase.from('storefront_products').delete().eq('shop_id', shop.id);
  }

  // Insert in chunks of 20
  const CHUNK_SIZE = 20;
  let inserted = 0;

  for (let i = 0; i < records.length; i += CHUNK_SIZE) {
    const chunk = records.slice(i, i + CHUNK_SIZE);
    const { error: insertErr } = await supabase
      .from('storefront_products')
      .insert(chunk);

    if (insertErr) {
      console.error(`Error inserting chunk ${i} - ${i + chunk.length}:`, insertErr);
      throw insertErr;
    }
    inserted += chunk.length;
    console.log(`Successfully seeded ${inserted} / ${records.length} essential items...`);
  }

  // 4. Verify in DB
  const { count: finalCount } = await supabase
    .from('storefront_products')
    .select('*', { count: 'exact', head: true })
    .eq('shop_id', shop.id);

  console.log(`=== DONE! Total products active in Sri Lakshmi Super Market: ${finalCount} ===`);
}

main().catch((err) => {
  console.error('Seed script failed:', err);
  process.exit(1);
});

