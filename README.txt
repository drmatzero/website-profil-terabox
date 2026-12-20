WEBSITE PROFIL TERABOX — VITE

Persyaratan:
- Node.js versi 18 atau lebih baru (disarankan versi LTS).

Cara menjalankan:
1. Ekstrak ZIP.
2. Buka folder project di terminal / VS Code.
3. Jalankan: npm install
4. Jalankan: npm run dev
5. Buka alamat lokal yang ditampilkan Vite (biasanya http://localhost:5173).

Mengubah galeri:
- Edit public/data.json.
- Tambahkan objek baru ke array "videos".
- "title" adalah judul kartu.
- "photo" adalah path foto. Letakkan foto di public/images/, lalu gunakan contoh "/images/nama-foto.jpg".
- "link" adalah URL share TeraBox.
- Simpan perubahan; Vite akan memperbarui halaman.

Build untuk hosting:
- Jalankan: npm run build
- Hasil produksi berada di folder dist/.
- Jalankan npm run preview untuk melihat hasil build secara lokal.

Catatan:
- Website membuka link TeraBox pada tab baru; pemutaran/akses video mengikuti izin share TeraBox.
- Isi public/data.json akan dikirim ke browser, jadi link dapat dilihat oleh pengunjung yang memeriksa file website.
