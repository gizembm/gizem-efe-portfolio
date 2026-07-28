# Gizem Efe — Portföy Sitesi

Vite + React + Tailwind CSS ile kurulmuş, termal görüntüleme (ironbow) renk paletinden
esinlenilmiş bir portföy sitesi.

## Kurulum

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini aç.

## Yapı

```
src/
  components/   → her bölüm için ayrı component (Hero, Education, Experience, Projects, Skills, Publications, Contact)
  data/         → içerik verisi (education.js, experience.js, projects.js) — kod dokunmadan güncellenebilir
  index.css     → Tailwind + global stiller
tailwind.config.js → renk paleti (thermal.*) ve font tanımları burada
```

## İçerik güncelleme

- Yeni proje eklemek için `src/data/projects.js` içine bir obje ekle.
- Deneyim/eğitim güncellemek için `src/data/experience.js` ve `src/data/education.js` dosyalarını düzenle.
- `featured: true` olan proje otomatik olarak büyük kart olarak gösterilir (şu an tez projesi).

## Sırada ne var

- [ ] Gerçek proje görsellerini/ekran görüntülerini `public/` altına ekleyip kartlara bağlamak
- [ ] Deploy: Vercel veya Netlify (StockWise projesi zaten Netlify'da — aynı akışı kullanabilirsin)
- [ ] `npm run build` ile production build alıp deploy etmek

## Deploy (Vercel örneği)

```bash
npm install -g vercel
vercel
```

veya GitHub reposunu Vercel/Netlify'a bağlayıp otomatik deploy kurabilirsin.
