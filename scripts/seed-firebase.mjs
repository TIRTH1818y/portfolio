import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const require = createRequire(import.meta.url);
const DEFAULT_SA_PATH =
  process.env.FIREBASE_SERVICE_ACCOUNT_PATH ||
  path.resolve(process.cwd(), 'serviceAccountKey.json');

function stripUndefined(value) {
  if (Array.isArray(value)) return value.map(stripUndefined);
  if (value !== null && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (v !== undefined) out[k] = stripUndefined(v);
    }
    return out;
  }
  return value;
}

async function loadInitialPortfolioData() {
  const tsPath = path.resolve(process.cwd(), 'src/data/initialData.ts');
  let source = fs.readFileSync(tsPath, 'utf8');
  // Strip TypeScript type-only import & annotation so it evaluates as pure ESM/JS
  source = source
    .replace(/import\s+type\s+\{[^}]*\}\s+from\s+['"][^'"]+['"];\s*/g, '')
    .replace(/export\s+const\s+initialPortfolioData\s*:\s*PortfolioData\s*=/, 'const initialPortfolioData =');

  const fn = new Function(`${source}\nreturn initialPortfolioData;`);
  return fn();
}

async function main() {
  if (!fs.existsSync(DEFAULT_SA_PATH)) {
    throw new Error(`Service account JSON not found at: ${DEFAULT_SA_PATH}`);
  }

  const serviceAccount = require(DEFAULT_SA_PATH);
  if (getApps().length === 0) {
    initializeApp({
      credential: cert(serviceAccount),
      storageBucket: `${serviceAccount.project_id}.firebasestorage.app`,
    });
  }

  const dbId = process.env.VITE_FIREBASE_DATABASE_ID || 'default';
  const db = getFirestore(dbId);
  const data = await loadInitialPortfolioData();

  console.log(`Connected via Firebase Admin SDK to project: ${serviceAccount.project_id} (database: ${dbId})`);
  console.log(`Preparing batch upload of all portfolio settings & collections...`);

  const batch = db.batch();

  // Settings documents
  batch.set(db.collection('settings').doc('profile'), stripUndefined(data.profile));
  batch.set(db.collection('settings').doc('theme'), stripUndefined(data.themeSettings));
  batch.set(db.collection('settings').doc('three'), stripUndefined(data.threeSettings));
  batch.set(db.collection('settings').doc('seo'), stripUndefined(data.seoSettings));
  batch.set(db.collection('settings').doc('site'), stripUndefined(data.siteSettings));
  batch.set(db.collection('settings').doc('resume'), stripUndefined(data.resume));

  // Collections
  const collections = [
    ['projects', data.projects],
    ['skills', data.skills],
    ['experiences', data.experiences],
    ['education', data.education],
    ['certifications', data.certifications],
    ['services', data.services],
    ['socialLinks', data.socialLinks],
    ['blogPosts', data.blogPosts],
    ['testimonials', data.testimonials],
    ['messages', data.contactMessages],
  ];

  let totalDocs = 6;
  for (const [colName, items] of collections) {
    for (const item of items || []) {
      batch.set(db.collection(colName).doc(item.id), stripUndefined(item));
      totalDocs += 1;
    }
  }

  await batch.commit();
  console.log(`Successfully uploaded ${totalDocs} documents to Firestore in ${serviceAccount.project_id}!`);
}

main().catch((err) => {
  console.error('Firebase Admin Seed Error:', err.message || err);
  if (String(err.message || '').includes('NOT_FOUND')) {
    console.error(
      '\nAction needed: Open https://console.firebase.google.com/project/myportfolio-fb5da/firestore and click "Create database", then re-run: npm run firebase:seed'
    );
  }
  process.exit(1);
});
