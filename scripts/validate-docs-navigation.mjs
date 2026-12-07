import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const landing = read("public/index.html");
const admin = read("public/admin.html");
const storefront = read("public/storefront.html");
const openapi = read("public/openapi/index.html");
const theme = read("public/theme.html");
const redirects = read("public/_redirects");

const checks = [
  [landing.includes("Hangi API ile geliştireceksiniz?"), "Ana karşılama başlığı eksik"],
  [landing.includes('href="/admin"') && landing.includes('href="/storefront"'), "Ana sayfadaki API seçim bağlantıları eksik"],
  [admin.includes('class="active" href="/admin"') && !admin.includes("unversioned</span>"), "Admin URL veya versiyonsuz etiketi düzeltilemedi"],
  [admin.includes('<li>\n              <a class="nav-link active" href="#overview"') && admin.includes('id !== "overview"'), "Admin Overview alt menüsü varsayılan kapalı değil"],
  [[landing, admin, storefront, openapi].every((page) => page.includes('href="/theme"')), "Tema API ana navigasyonda bulunamadı"],
  [theme.includes('aria-current="page" href="/theme"') && theme.includes('Online Mağaza → Tema V2'), "Tema yönetimi bağlantısı ve etkin sekme eksik"],
  [theme.includes('href="/admin#online-store-storefront-themes-resource"') && admin.includes('"id":"online-store-storefront-themes-resource"'), "Admin tema referansı bulunamadı"],
  [theme.includes('href="/openapi/shopiyz-studio-api.json"') && theme.includes('href="/admin#studio-api"'), "Mağaza Studio OpenAPI veya Admin Studio rehberi bağlantısı eksik"],
  [admin.includes('id="studio-api"') && admin.includes('href="#studio-api"') && admin.includes('expectedDraftRevision'), "Admin Studio API uygulama rehberi eksik"],
  [[landing, admin, theme, openapi, read("public/guides/api-families/index.html"), read("public/openapi/shopiyz-studio-api.json")].every(page => !page.includes('superadmin.shopiyz.com/api/studio/v1')), "Müşteri belgelerinde merkezi Studio API adresi var"],
  [storefront.includes('href="/openapi">OpenAPI</a>'), "Storefront OpenAPI bağlantısı merkez sayfaya gitmiyor"],
  [openapi.includes("shopiyz-api.yaml") && openapi.includes("shopiyz-storefront-api.yaml"), "OpenAPI merkezinde iki sözleşme birlikte sunulmuyor"],
  [openapi.includes('shopiyz-account-v2.json') && openapi.includes('shopiyz-studio-api.json') && openapi.includes('href="/postman/shopiyz-api.postman_collection.json"') && fs.existsSync(path.join(root, 'public/postman/shopiyz-api.postman_collection.json')), 'Account v2, Studio veya indirilebilir Postman sözleşmesi merkezde eksik'],
  [landing.includes('Müşteri Hesabı v2') && landing.includes('Studio API') && landing.includes('/guides/api-families'), 'API aileleri ana sayfada keşfedilemiyor'],
  [!redirects.includes("/admin /admin.html") && !redirects.includes("/storefront /storefront.html") && redirects.includes("/openapi /openapi/index.html 200"), "HTML handling ile çakışan yönlendirme kuralı bulundu"],
];

const failures = checks.filter(([ok]) => !ok).map(([, message]) => message);
if (failures.length) {
  failures.forEach((message) => console.error(`FAIL: ${message}`));
  process.exit(1);
}

console.log(`Developer docs navigation validation passed (${checks.length} checks).`);
