İşte projenin tüm vizyonunu, teknik mimarisini, veritabanı yapısını ve arayüz detaylarını en ince ayrıntısına kadar madde madde açıklayan kapsamlı `README.md` dosyası. Bu dosyayı projenin ana dökümantasyonu olarak kullanabilirsin.

---

```markdown
# 🏗️ Şantiye360: Yeni Nesil Şantiye Yönetim ve Zimmet Ekosistemi

**Şantiye360**, inşaat sahalarındaki personel hak edişlerini (yevmiye, avans) ve iş ekipmanı zimmetlerini tek bir dijital merkezden yöneten modern bir web platformudur. Geleneksel ve karmaşık takip sistemlerinin aksine, şeffaflık, hız ve operasyonel verimlilik ilkeleriyle tasarlanmıştır.

---

## 🎯 1. Proje Amacı ve Çözülen Sorunlar
* **Kayıp Ekipman Sorununun Çözümü:** Değerli şantiye hırdavatlarının ve iş makinelerinin kimde olduğunun anlık takibi.
* **Finansal Şeffaflık:** İşçilerin kendi hak edişlerini ve yevmiyelerini anlık olarak görebilmesi.
* **Hızlı Onay Mekanizması:** Avans ve ödeme taleplerinin saniyeler içinde dijital ortamda yönetilmesi.
* **Kağıtsız Şantiye:** Zimmet tutanaklarının ve avans makbuzlarının tamamen Firebase veritabanına taşınması.

---

## 🎨 2. Tasarım Felsefesi: Anti-Gravity & Glassmorphism
Arayüz, kullanıcının gözünü yormayan karanlık bir "Komuta Merkezi" (Command Center) olarak tasarlanmıştır.

* **Tema Zemin Rengi:** Koyu Gece Mavisi / Antrasit (`#0f172a` - `#020617`).
* **Cam Efekti (Glassmorphism):** Arka planı hafifçe flulaştıran yarı saydam paneller. Tailwind sınıfları: `bg-white/5` ve `backdrop-blur-md`.
* **Süzülme (Anti-Gravity):** Kartların sayfa üzerinde asılı durduğu hissini veren yumuşak gölgeler (`shadow-2xl`) ve üzerine gelindiğinde yukarı doğru hareket (`hover:-translate-y-1`).
* **Neon Geri Bildirimler:** Başarılı işlemler için Neon Yeşil (`#10b981`), uyarılar için Neon Kırmızı (`#ef4444`), finansal vurgular için Altın Sarısı (`#f59e0b`).

---

## 🛠️ 3. Teknolojik Altyapı
* **Frontend Çatısı:** Angular 18+ (Standalone Components, Signals ile Reaktif Programlama).
* **CSS Framework:** Tailwind CSS (Özelleştirilmiş glassmorphism pluginleri ile).
* **Veritabanı (BaaS):** Firebase Firestore (NoSQL, Gerçek Zamanlı Veri Senkronizasyonu).
* **Kimlik Doğrulama:** Firebase Authentication (Email/Şifre ve Rol Bazlı Erişim).
* **Sunucu ve Dağıtım:** Firebase Hosting (PWA - Çevrimdışı okuma destekli).

---

## 🗄️ 4. Firebase Firestore Veritabanı Mimarisi
Sistem 4 ana koleksiyon (Collection) üzerinden eşzamanlı olarak çalışır.

### A. `users` (Kullanıcılar Koleksiyonu)
Personel ve yöneticilerin kimlik ve finansal verilerini tutar.
* `uid` (String): Firebase Auth benzersiz kimliği.
* `tc_no` (String): Kimlik numarası.
* `name` (String): Ad Soyad.
* `role` (String): `ADMIN` veya `USER`.
* `daily_wage` (Number): Günlük yevmiye tutarı.
* `total_balance` (Number): Toplam içerideki hak ediş bakiyesi.
* `created_at` (Timestamp): Hesabın açılış tarihi.

### B. `equipments` (Ekipman Envanteri Koleksiyonu)
Şantiyedeki demirbaş ve el aletlerinin stok durumlarını tutar.
* `id` (String): Ekipman benzersiz kodu (Örn: EQ-001).
* `name` (String): Aletin tam adı (Örn: Bosch Lazer Metre).
* `category` (String): Kategori (Örn: Ölçüm Cihazları).
* `total_stock` (Number): Şantiyeye alınan toplam sayı.
* `available_stock` (Number): Şu an depoda boşta duran miktar.

### C. `assignments` (Zimmet Kayıtları Koleksiyonu)
Zimmet hareketlerinin loglandığı ana tablodur.
* `id` (String): Kayıt numarası.
* `user_id` (String): Aleti alan personelin UID'si.
* `equipment_id` (String): Aletin ID'si.
* `assigned_at` (Timestamp): Zimmetin verildiği tarih/saat.
* `returned_at` (Timestamp / Null): İade edildiği tarih (Boşsa halen kullanımdadır).
* `status` (String): `ACTIVE` (Kullanımda) veya `RETURNED` (İade edildi).

### D. `finance_requests` (Avans Talepleri Koleksiyonu)
Personelin avans isteklerini tutar.
* `id` (String): Talep numarası.
* `user_id` (String): Talep eden personel UID'si.
* `amount` (Number): İstenen tutar (TL).
* `description` (String): Ne için istendiği.
* `request_date` (Timestamp): İstek tarihi.
* `status` (String): `PENDING` (Bekliyor), `APPROVED` (Onaylandı) veya `REJECTED` (Reddedildi).

---

## 📂 5. Angular Proje Klasör Mimarisi
Proje, Standalone mimari kurallarına uygun "Feature-Based" olarak klasörlenir.

* `src/app/core/`: Singleton servisler (`auth.service.ts`, `firestore.service.ts`) ve Guard'lar (`role.guard.ts`).
* `src/app/shared/`: Ortak bileşenler (`glass-card`, `neon-button`) ve Pipe'lar (TL formatı).
* `src/app/features/auth/`: Giriş ve şifre sıfırlama ekranları.
* `src/app/features/admin/`: Yönetici modülleri (Finans Dashboard, Personel Listesi, Ekipman Zimmet Merkezi).
* `src/app/features/user/`: Personel modülleri (Canlı Cüzdan, Zimmetli Ekipmanlarım).

---

## 💻 6. Sistem Modülleri ve İş Kuralları

### 🛡️ Yönetici Paneli (Admin) İşlevleri
* **Canlı Finans Masası:** Firestore'u dinler. Yeni bir avans talebi geldiğinde sayfayı yenilemeden ekrana neon bir bildirim düşer.
* **Avans Onay Mekanizması:** Yönetici onay verdiğinde bir Firestore Transaction (Toplu İşlem) başlar. Personelin `total_balance` değerinden avans tutarı düşülür ve talebin durumu anında `APPROVED` olarak güncellenir.
* **Zimmet Verme:** Yönetici listeden personeli ve aleti seçer. Sistem `equipments` tablosunda stoku 1 azaltır ve `assignments` tablosuna `ACTIVE` bir kayıt atar.
* **İade Alma:** Personel aleti geri getirdiğinde, stok 1 artırılır ve zimmet kaydı `RETURNED` olarak kapatılarak geçmişe kaldırılır.

### 👷 Personel Paneli (User) İşlevleri
* **Reaktif Dijital Cüzdan:** Angular `Signals` kullanılarak personelin `total_balance` değeri ekrana anlık yansıtılır. Şantiye şefi yevmiye eklediğinde çalışanın ekranındaki bakiye sayaç animasyonu ile artar.
* **Tek Tıkla Avans:** Personel, avans formunu doldurup gönderdiğinde kayıt anında `PENDING` statüsüyle veritabanına işlenir.
* **Üzerimdeki Ekipmanlar:** Personel sadece kendi `uid`'si ile eşleşen ve durumu `ACTIVE` olan zimmetleri görür.

---

## 🤖 7. Yapay Zeka (AI) Geliştirici Promptları
Projeyi kodlarken yapay zeka asistanlarına vereceğiniz direktifler:

* **Firebase Transaction Promptu:** "Angular 18 projesinde `@angular/fire/firestore` kullanarak `EquipmentService` yaz. `assignEquipment(userId, equipmentId)` metodu Firestore Transaction kullanmalı: Ekipmanın `available_stock` değerini 1 azaltmalı ve `assignments` koleksiyonuna yeni belge eklemeli."
* **Anti-Gravity UI Promptu:** "Tailwind CSS ve Angular kullanarak 'Zimmet Dashboard' sayfası tasarla. Arka plan `#0f172a` olsun. Cam efektli kartlarda `bg-white/5`, `backdrop-blur-lg` ve `border-white/10` kullan. Hover durumunda `hover:-translate-y-2` animasyonu ekle."
* **Signals & State Promptu:** "Angular 18'de `auth.service.ts` içinde aktif kullanıcıyı tutan bir `Signal` oluştur. Kullanıcının bakiyesini gerçek zamanlı dinleyen `onSnapshot` fonksiyonu yaz ve bunu bir `computed` signal ile User Wallet bileşenine yansıt."

---

## 🚀 8. Kurulum ve Başlangıç Adımları
1. Angular CLI ile projeyi Standalone olarak oluşturun: `ng new santiye360 --standalone`
2. Tailwind CSS kurulum yönergelerini izleyerek projeye dahil edin.
3. Firebase araçlarını projeye ekleyin: `ng add @angular/fire`
4. Firebase Console üzerinden projenizi yaratın, Authentication (Email) ve Firestore (Test Mode) ayarlarını aktif edin.
5. AI promptlarını kullanarak çekirdek servisleri oluşturmaya başlayın.
```