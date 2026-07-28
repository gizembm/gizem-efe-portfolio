export const projects = [
  {
    id: 'rgb-ir',
    title: 'RGB-Termal İnsan Tespiti',
    subtitle: 'Lisans tezi · IEEE IISEC 2026',
    featured: true,
    image: '/projects/rgb-thermal-human-detection.webp',
    description:
      'Düşük ışık koşullarında insan tespiti için RGB, termal (IR) ve early-fusion YOLO modellerini karşılaştıran interaktif Flask web uygulaması. Kullanıcı görsel yükleyip modeli ve confidence eşiğini seçerek sonuçları anlık kıyaslayabiliyor.',
    stack: ['Python', 'Flask', 'PyTorch', 'Ultralytics YOLO', 'OpenCV'],
    link: 'https://github.com/gizembm/rgb-ir-human-detection-demo',
  },
  {
    id: 'brain-yolo-sam',
    title: 'Beyin Tümörü Tespiti — YOLOv2 + SAM',
    subtitle: 'MATLAB · nesne tespiti + segmentasyon',
    featured: false,
    image: '/projects/brain-tumor-yolo-sam.webp', 
    description:
      'MR görüntülerinde tümör tespiti için YOLOv2 (SqueezeNet / MobileNet-v2 / ResNet-50 backbone) ve piksel düzeyinde segmentasyon için Segment Anything Model (SAM) birlikte kullanıldı. Tek tıkla çalışan bir MATLAB GUI ile son kullanıcı deneyimi sağlandı.',
    stack: ['MATLAB', 'YOLOv2', 'SAM'],
    link: 'https://github.com/gizembm/BrainTumorAI-YOLOv2-SAM-MATLAB',
  },
  {
    id: 'brain-cnn',
    title: 'Beyin Tümörü Sınıflandırması — CNN + SqueezeNet',
    subtitle: 'MATLAB · ikili sınıflandırma',
    featured: false,
    image: '/projects/brain-tumor-cnn.webp',
    description:
      'Beyin MR görüntülerini tümörlü / tümörsüz olarak sınıflandırmak için önceden eğitilmiş SqueezeNet ile özel tasarım bir CNN mimarisi karşılaştırıldı. Kaggle beyin MR veri seti kullanıldı.',
    stack: ['MATLAB', 'SqueezeNet', 'CNN'],
    link: 'https://github.com/gizembm/BrainTumorDetection-CNN-SqueezeNet',
  },
  {
    id: 'sentiment',
    title: 'Makine Öğrenmesi ile Duygu Analizi',
    subtitle: 'Takım projesi · web uygulaması',
    featured: false,
    image: '/projects/sentiment-analysis.webp',
    description:
      'Kullanıcıların görsellere yaptığı yorumları analiz eden, duygu sınıflandırması yapıp otomatik puanlama uygulayan sosyal medya benzeri bir platform. Flask tabanlı Python API, ASP.NET MVC5 arayüzüyle entegre edildi.',
    stack: ['ASP.NET MVC5', 'Flask', 'Scikit-learn', 'NLTK', 'Keras', 'MSSQL'],
    link: 'https://github.com/gizembm/Makine_Ogrenmesi_ile_Duygu_Analizi',
  },
  {
    id: 'stockwise',
    title: 'StockWise — Akıllı Ev Stok Takibi',
    subtitle: 'Canlı demo · React web uygulaması',
    featured: false,
    image: '/projects/stockwise.webp',
    description:
      'Evdeki ürünlerin stok durumunu ve son tüketim tarihini takip eden, birime göre akıllı düşük-stok uyarısı üreten React tabanlı bir CRUD uygulaması.',
    stack: ['React', 'Vite', 'Tailwind CSS'],
    link: 'https://github.com/gizembm/StockWise--App',
    demo: 'https://stockwise-gizem.netlify.app/',
  },
  {
    id: 'yurt',
    title: 'Yurt Kayıt Otomasyonu',
    subtitle: 'Veritabanı yönetim sistemleri dersi projesi',
    featured: false,
    image: '/projects/yurt-otomasyon.webp',
    description:
      'Rol bazlı (admin, öğrenci, personel) yetkilendirme ile çalışan, ilişkisel veritabanı tabanlı yurt otomasyon sistemi. SQL trigger ve stored procedure kullanımıyla veri bütünlüğü sağlandı.',
    stack: ['C# WinForms', 'MSSQL', 'ADO.NET', 'Crystal Reports'],
    link: 'https://github.com/gizembm/Yurt_Otomasyon',
  },
  {
    id: 'financial-crm',
    title: 'Finansal CRM Uygulaması',
    subtitle: 'C# eğitim kampı final projesi',
    featured: false,
    image: '/projects/financial-crm.webp',
    description:
      'Kullanıcıların banka bakiyelerini, fatura takibini ve harcama analizini yönetebildiği Entity Framework tabanlı bir masaüstü CRM uygulaması.',
    stack: ['C# WinForms', 'Entity Framework', 'MSSQL'],
    link: 'https://github.com/gizembm/FinancialCrm',
  },
]
