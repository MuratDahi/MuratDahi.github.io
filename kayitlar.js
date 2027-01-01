/* Projeler, araştırmalar ve yazılar. Bu dosyayı yönetim sayfası (yonetim.html) yazar, elle değiştirmen gerekmez. */
window.KAYITLAR = {
  "projeler": [
    {
      "simge": "◉",
      "tur": "Bitirme projesi · Devam ediyor",
      "ad": "Çok Modlu Bebek İzleme Sistemi",
      "anlat": "Bebeğin gözlerini görüntüden, ağlamasını sesten algılayan sistem. YOLOv8s ile eğittiğim göz tespit modeli 0,938 mAP50 değerine ulaştı. Gözün açık mı kapalı mı olduğunu ResNet18, ağlamayı yaklaşık 129 bin ses klibiyle eğittiğim LSTM modeli ayırıyor. TÜBİTAK 2209-A başvurusu var.",
      "tur_en": "Graduation project · In progress",
      "ad_en": "Multimodal Baby Monitoring System",
      "anlat_en": "A system that detects a baby’s eyes from video and crying from sound. The eye detection model I trained with YOLOv8s reached 0.938 mAP50. ResNet18 tells whether the eyes are open or closed, and an LSTM model I trained on about 129,000 audio clips recognizes crying. It has a TÜBİTAK 2209-A application (a Turkish undergraduate research grant).",
      "etiketler": [
        "PyTorch",
        "YOLOv8",
        "ResNet18",
        "LSTM",
        "MediaPipe"
      ],
      "link": ""
    },
    {
      "simge": "✚",
      "tur": "Derin öğrenme · Tıbbi görüntü",
      "ad": "Göğüs Röntgeninden Zatürre Tespiti",
      "anlat": "ResNet50 ile transfer öğrenme. Kaggle veri setinde %90 üzeri doğruluk. Eğitim amaçlıdır, tıbbi teşhis aracı değildir.",
      "tur_en": "Deep learning · Medical imaging",
      "ad_en": "Pneumonia Detection from Chest X-Rays",
      "anlat_en": "Transfer learning with ResNet50. Over 90% accuracy on a Kaggle dataset. Made for learning, it is not a medical diagnosis tool.",
      "etiketler": [
        "PyTorch",
        "ResNet50"
      ],
      "link": "https://github.com/MuratDahi/Chest-XRay-ResNet50"
    },
    {
      "simge": "▶",
      "tur": "Video · Çok kipli yapay zekâ",
      "ad": "DAHI, Video Anlama Sistemi",
      "anlat": "Kısa videoları görüntü, konuşma ve ekrandaki yazıya göre karşılaştırıp benzerlerini bulmayı amaçlayan sistem.",
      "tur_en": "Video · Multimodal AI",
      "ad_en": "DAHI, Video Understanding System",
      "anlat_en": "A system that aims to find similar short videos by comparing their images, speech and on-screen text.",
      "etiketler": [
        "YOLO",
        "OpenCLIP",
        "Whisper",
        "EasyOCR"
      ],
      "link": "https://github.com/MuratDahi/DAHI-Video-Intelligence-System"
    },
    {
      "simge": "⌘",
      "tur": "Robotik · Devam ediyor",
      "ad": "Otonom Depo Kuryesi Robotu",
      "anlat": "Siparişlere göre teslimat noktalarına sırayla giden mobil robot. Engelde başka rota bulması ve bağlantı kesilince güvenle durması için geliştirdiğim görevleri simülasyonda deneyip robota aktarıyorum.",
      "tur_en": "Robotics · In progress",
      "ad_en": "Autonomous Warehouse Courier Robot",
      "anlat_en": "A mobile robot that visits delivery points in order, based on the orders it receives. I develop tasks that let it find another route around obstacles and stop safely when the connection drops. I test them in simulation, then move them to the robot.",
      "etiketler": [
        "ROS 2",
        "Python",
        "Raspberry Pi",
        "Gazebo"
      ],
      "link": ""
    },
    {
      "simge": "⌁",
      "tur": "Optimizasyon",
      "ad": "Rota Optimizasyonu",
      "anlat": "Lojistik noktaları için kısa rotayı Kimyasal Tepkime Optimizasyonu ile arayan ve haritada çizen araç.",
      "tur_en": "Optimization",
      "ad_en": "Route Optimization",
      "anlat_en": "A tool that looks for a short route between logistics points using Chemical Reaction Optimization and draws it on a map.",
      "etiketler": [
        "Python",
        "CRO"
      ],
      "link": "https://github.com/MuratDahi/Rota_Optimizasyonu"
    },
    {
      "simge": "☁",
      "tur": "Bulut · Ekip projesi",
      "ad": "Yapay Zekâ Uygulamasını Buluta Taşıma",
      "anlat": "Üç kişilik ders projesi. Uygulama mimarisi, Flask, Docker ve GitHub Actions kısmında çalıştım.",
      "tur_en": "Cloud · Team project",
      "ad_en": "Moving an AI Application to the Cloud",
      "anlat_en": "A course project by a team of three. I worked on the application architecture, Flask, Docker and GitHub Actions.",
      "etiketler": [
        "Docker",
        "Kubernetes",
        "Flask"
      ],
      "link": "https://github.com/MuratDahi/Cloud-Computing-project"
    },
    {
      "simge": "▤",
      "tur": "Mobil uygulama",
      "ad": "Günlük Asistan",
      "anlat": "Döviz ve altın kurlarını, haberleri ve hava durumunu gösteren uygulama. Üye girişi ve yapılacaklar listesi de var.",
      "tur_en": "Mobile app",
      "ad_en": "Daily Assistant",
      "anlat_en": "An app that shows exchange rates, gold prices, news and the weather. It also has user login and a to-do list.",
      "etiketler": [
        "C#",
        ".NET MAUI",
        "Firebase"
      ],
      "link": "https://github.com/MuratDahi/Maui-project"
    },
    {
      "simge": "▧",
      "tur": "Görüntü işleme",
      "ad": "Fabrika Bant Kontrol Sistemi",
      "anlat": "Üretim hattındaki ürün sayısını ve bant hızını görüntüden tespit eden çalışma.",
      "tur_en": "Image processing",
      "ad_en": "Factory Conveyor Monitoring System",
      "anlat_en": "A project that detects the number of products and the belt speed on a production line from video.",
      "etiketler": [],
      "link": ""
    }
  ],
  "arastirmalar": [],
  "yazilar": []
};
