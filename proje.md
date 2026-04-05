src/
 ├── app/
 │    ├── core/                         # Uygulama Geneli Yapılar (Singleton)
 │    │    ├── services/
 │    │    │    ├── auth.service.ts       # Firebase Auth (Giriş/Çıkış)
 │    │    │    └── firestore.service.ts  # Veritabanı CRUD işlemleri
 │    │    └── guards/
 │    │         ├── auth.guard.ts         # Giriş yapılmış mı?
 │    │         └── role.guard.ts         # Admin/User sayfa erişim yetkileri
 │    │
 │    ├── shared/                       # Ortak UI Bileşenleri
 │    │    ├── components/
 │    │    │    ├── glass-card/           # Anti-Gravity cam kart
 │    │    │    ├── neon-button/          # Glow efektli butonlar
 │    │    │    └── navbar/               # Üst gezinme çubuğu
 │    │    └── pipes/                     # TL formatlama, Tarih formatlama vb.
 │    │
 │    ├── features/                     # Ana Modüller (Routes)
 │    │    ├── auth/                    # 1. GİRİŞ İŞLEMLERİ
 │    │    │    └── login.component.ts
 │    │    │
 │    │    ├── admin/                   # 2. YÖNETİCİ PANELİ
 │    │    │    ├── dashboard/            # Finans ve Özet
 │    │    │    ├── personnel/            # İşçi Ekleme/Düzenleme
 │    │    │    └── equipment-center/     # Zimmet Verme/Alma Sayfası
 │    │    │
 │    │    └── user/                    # 3. PERSONEL PANELİ
 │    │         ├── wallet/               # Canlı Bakiye ve Avans İsteme
 │    │         └── my-items/             # Zimmetli Ekipmanlarım
 │    │
 │    ├── app.routes.ts                 # Ana Routing Dosyası
 │    └── app.config.ts                 # Firebase Provider Ayarları