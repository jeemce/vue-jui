# Panduan Testing & Debugging

## Ringkasan

Proyek vue-jui menggunakan 2 jenis testing:
1. **Unit & Integration Test** - Menggunakan Vitest + Happy DOM
2. **Browser/E2E Test** - Menggunakan Playwright

## Instalasi Dependensi

Pastikan semua dependensi terinstal:
```bash
npm install
```

Untuk Playwright, Anda tidak perlu mengunduh browser karena kita menggunakan browser yang sudah terinstall di sistem.

---

## 1. Unit & Integration Test

### Struktur Test
- `tests/unit/` - Unit test untuk komponen individual
- `tests/integration/` - Integration test untuk interaksi antar komponen

### Cara Menjalankan

#### Menjalankan semua test sekali:
```bash
npm test -- --run
```

#### Menjalankan test dalam mode watch:
```bash
npm test
```

#### Menjalankan test dengan UI (Vitest UI):
```bash
npm run test:ui
```

### Contoh Menjalankan Test Tertentu

```bash
# Jalankan test hanya untuk jui_button
npm test -- tests/unit/jui_button.test.js

# Jalankan test dengan pola pencarian
npm test -- -t "should render"
```

### Konfigurasi Vitest
File konfigurasi: [vitest.config.js](file:///c:/works/jsmono/vue-jui/vitest.config.js)

- Environment: happy-dom
- Setup file: [tests/setup.js](file:///c:/works/jsmono/vue-jui/tests/setup.js)
- Exclude: tests/browser/ (agar tidak bentrok dengan Playwright)

---

## 2. Browser Test (Playwright)

### Struktur Test
- `tests/browser/` - E2E test dengan Playwright

### Cara Menjalankan

#### Menjalankan semua browser test:
```bash
npm run test:browser
```

#### Menjalankan test dengan UI Playwright:
```bash
npm run test:browser:ui
```

### Konfigurasi Browser

File konfigurasi: [playwright.config.js](file:///c:/works/jsmono/vue-jui/playwright.config.js)

Saat ini kita menggunakan:
- Google Chrome (sudah terinstall di sistem)
- Firefox Nightly (dinonaktifkan sementara karena masalah kompabilitas)

### Konfigurasi Path Browser

File: [.env](file:///c:/works/jsmono/vue-jui/.env)

Anda dapat mengubah path browser sesuai lokasi di sistem Anda:
```env
# Google Chrome path
CHROME_EXECUTABLE_PATH=C:\Program Files\Google\Chrome\Application\chrome.exe

# Firefox Nightly path (dinonaktifkan)
# FIREFOX_EXECUTABLE_PATH=C:\Program Files\Firefox Nightly\firefox.exe
```

---

## Panduan Debugging

### 1. Debugging Unit & Integration Test

#### Menggunakan console.log di test
Tambahkan `console.log()` di test Anda untuk melihat nilai variabel:
```javascript
test('contoh test', () => {
  const wrapper = mount(JuiButton);
  console.log('Wrapper:', wrapper);
  // ...
});
```

#### Menggunakan Vitest UI
Jalankan `npm run test:ui` untuk melihat antarmuka visual dan debug test.

#### Debugging dengan breakpoint
Anda dapat menggunakan debugger dengan menambahkan `debugger;` di kode test dan menjalankan:
```bash
npm run test -- --inspect
```

### 2. Debugging Browser Test

#### Menjalankan browser tidak dalam mode headless
Ubah konfigurasi di [playwright.config.js](file:///c:/works/jsmono/vue-jui/playwright.config.js):
```javascript
use: {
  headless: false, // Ubah ke false
  // ...
}
```

#### Menggunakan Playwright UI
Jalankan `npm run test:browser:ui` untuk:
- Melihat interaksi di browser secara real-time
- Step-by-step debugging
- Melihat network request dan console logs

#### Menjalankan test spesifik
```bash
# Jalankan satu file test
npm run test:browser -- tests/browser/browser.test.js

# Jalankan test dengan nama tertentu
npm run test:browser -- -g "should render"
```

#### Melihat console.log dari browser
Gunakan `page.evaluate()` untuk melihat nilai di browser:
```javascript
test('contoh debug', async ({ page }) => {
  await page.setContent(html);
  // Debug nilai di browser
  const value = await page.evaluate(() => {
    console.log('Debug di browser');
    return window.someValue;
  });
  console.log('Value:', value);
});
```

---

## Tips & Best Practice

1. **Jalankan test secara teratur** - Setiap perubahan kode harus diikuti dengan test
2. **Gunakan real dependency** - Jangan mock jQuery/UI untuk hasil test yang realistis
3. **Tulis test yang jelas** - Nama test harus menjelaskan apa yang diuji
4. **Gunakan describe blocks** - Kelompokkan test yang terkait
5. **Tambahkan comments** - Jelaskan alasan test dibuat jika kompleks

---

## Troubleshooting

### Masalah: Playwright tidak dapat menemukan browser
- Periksa path di file `.env` sudah benar
- Pastikan browser terinstall di lokasi tersebut

### Masalah: Test timeout
- Tambahkan `await page.waitForTimeout()` jika perlu
- Atur `timeout` yang lebih lama di konfigurasi

### Masalah: Vitest mencoba menjalankan Playwright test
- Pastikan `exclude` di [vitest.config.js](file:///c:/works/jsmono/vue-jui/vitest.config.js) sudah termasuk `tests/browser/`

---

## Referensi

- [Dokumentasi Vitest](https://vitest.dev/)
- [Dokumentasi Playwright](https://playwright.dev/)
- [jQuery UI API Documentation](https://api.jqueryui.com/)
