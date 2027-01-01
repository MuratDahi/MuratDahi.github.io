/* SİTENİN BÜTÜN İÇERİĞİ BU DOSYADA.
   Tasarıma dokunmadan buradan ekleme yapabilirsin.

   Yeni yazı ya da araştırma eklemek için ilgili listenin en üstüne şunu yapıştır:

   {
     baslik: "Yazının başlığı",
     tarih: "Ocak 2027",
     ozet: "Bir cümlelik özet.",
     metin: `İlk paragraf.

İkinci paragraf. Paragrafların arasında boş satır bırak.`,
     baslik_en: "English title",
     tarih_en: "January 2027",
     ozet_en: "One sentence summary.",
     metin_en: `English text.`
   },

   Sondaki virgülü unutma. metin boşsa sitede "Yakında" yazar.
   Sonu _en ile biten satırlar sitenin İngilizce hali içindir. Yazmazsan İngilizcede de Türkçesi görünür.
   Türkçesini değiştirince İngilizcesini de değiştirmeyi unutma. */

window.ICERIK = {

  // Ziyaretçi sayacı: GoatCounter hesabının kodu (kod.goatcounter.com adresindeki ilk kısım). Boşsa sayaç kapalıdır.
  sayac: "muratdahi",

  // Ana sayfadaki "Makinelere ... öğretiyorum" cümlesi: [değişen kelime, altında görünen proje]
  // [kelime, altında görünen proje, ortadaki şekil]. Şekiller: beyin, goz, ses, rota
  ogretiyorum: [
    ["anlamayı", "DAHI, Video Anlama Sistemi", "beyin"],
    ["görmeyi", "Bebek İzleme Sistemi: göz tespiti", "goz"],
    ["duymayı", "Bebek İzleme Sistemi: ağlama sesi", "ses"],
    ["yol bulmayı", "Rota Optimizasyonu", "rota"]
  ],
  // İngilizcesi: "I teach machines to ..."
  ogretiyorum_en: [
    ["understand", "DAHI, Video Understanding System", "beyin"],
    ["see", "Baby Monitoring System: eye detection", "goz"],
    ["hear", "Baby Monitoring System: crying sounds", "ses"],
    ["find their way", "Route Optimization", "rota"]
  ],

  // Paragrafların arasında boş satır bırak.
  hakkimda: `Bartın Üniversitesi’nde Bilgisayar Mühendisliği okuyorum. 4. sınıftayım, ortalamam 3.40.

Derslerde öğrendiklerimi projelerle destekliyorum. Makine öğrenmesi, bilgisayarlı görü, robotik ve gömülü sistemler üzerinde çalışıyorum.

Kariyerimi yapay zekâ alanında kurmak istiyorum.`,
  hakkimda_en: `I study Computer Engineering at Bartın University. I’m in my fourth year, with a GPA of 3.40.

I back up what I learn in class with projects. I work on machine learning, computer vision, robotics and embedded systems.

I want to build my career in artificial intelligence.`,

  // [başlık, araçlar, İngilizce başlık]
  yetenekler: [
    ["Programlama", ["Python", "Java", "C/C++", "C#"], "Programming"],
    ["Yapay zekâ", ["PyTorch", "NumPy", "Pandas"], "Artificial intelligence"],
    ["Bilgisayarlı görü", ["OpenCV", "YOLO", "U-Net"], "Computer vision"],
    ["Robotik ve gömülü", ["ROS 2", "Raspberry Pi", "STM32"], "Robotics and embedded"],
    ["Mobil", ["Flutter", ".NET MAUI", "Firebase"], "Mobile"],
    ["Araçlar", ["Git", "Docker", "Kubernetes", "Linux"], "Tools"],
    ["Veritabanı", ["MySQL", "SQL"], "Databases"]
  ],


  // link boşsa kartta GitHub bağlantısı çıkmaz.
  projeler: [
    { simge: "◉", tur: "Bitirme projesi · Devam ediyor", ad: "Çok Modlu Bebek İzleme Sistemi",
      anlat: "Bebeğin gözlerini görüntüden, ağlamasını sesten algılayan sistem. YOLOv8s ile eğittiğim göz tespit modeli 0,938 mAP50 değerine ulaştı. Gözün açık mı kapalı mı olduğunu ResNet18, ağlamayı yaklaşık 129 bin ses klibiyle eğittiğim LSTM modeli ayırıyor. TÜBİTAK 2209-A başvurusu var.",
      tur_en: "Graduation project · In progress", ad_en: "Multimodal Baby Monitoring System",
      anlat_en: "A system that detects a baby’s eyes from video and crying from sound. The eye detection model I trained with YOLOv8s reached 0.938 mAP50. ResNet18 tells whether the eyes are open or closed, and an LSTM model I trained on about 129,000 audio clips recognizes crying. It has a TÜBİTAK 2209-A application (a Turkish undergraduate research grant).",
      etiketler: ["PyTorch", "YOLOv8", "ResNet18", "LSTM", "MediaPipe"],
      link: "" },
    { simge: "✚", tur: "Derin öğrenme · Tıbbi görüntü", ad: "Göğüs Röntgeninden Zatürre Tespiti",
      anlat: "ResNet50 ile transfer öğrenme. Kaggle veri setinde %90 üzeri doğruluk. Eğitim amaçlıdır, tıbbi teşhis aracı değildir.",
      tur_en: "Deep learning · Medical imaging", ad_en: "Pneumonia Detection from Chest X-Rays",
      anlat_en: "Transfer learning with ResNet50. Over 90% accuracy on a Kaggle dataset. Made for learning, it is not a medical diagnosis tool.",
      etiketler: ["PyTorch", "ResNet50"],
      link: "https://github.com/MuratDahi/Chest-XRay-ResNet50" },
    { simge: "▶", tur: "Video · Çok kipli yapay zekâ", ad: "DAHI, Video Anlama Sistemi",
      anlat: "Kısa videoları görüntü, konuşma ve ekrandaki yazıya göre karşılaştırıp benzerlerini bulmayı amaçlayan sistem.",
      tur_en: "Video · Multimodal AI", ad_en: "DAHI, Video Understanding System",
      anlat_en: "A system that aims to find similar short videos by comparing their images, speech and on-screen text.",
      etiketler: ["YOLO", "OpenCLIP", "Whisper", "EasyOCR"],
      link: "https://github.com/MuratDahi/DAHI-Video-Intelligence-System" },
    { simge: "⌘", tur: "Robotik · Devam ediyor", ad: "Otonom Depo Kuryesi Robotu",
      anlat: "Siparişlere göre teslimat noktalarına sırayla giden mobil robot. Engelde başka rota bulması ve bağlantı kesilince güvenle durması için geliştirdiğim görevleri simülasyonda deneyip robota aktarıyorum.",
      tur_en: "Robotics · In progress", ad_en: "Autonomous Warehouse Courier Robot",
      anlat_en: "A mobile robot that visits delivery points in order, based on the orders it receives. I develop tasks that let it find another route around obstacles and stop safely when the connection drops. I test them in simulation, then move them to the robot.",
      etiketler: ["ROS 2", "Python", "Raspberry Pi", "Gazebo"],
      link: "" },
    { simge: "⌁", tur: "Optimizasyon", ad: "Rota Optimizasyonu",
      anlat: "Lojistik noktaları için kısa rotayı Kimyasal Tepkime Optimizasyonu ile arayan ve haritada çizen araç.",
      tur_en: "Optimization", ad_en: "Route Optimization",
      anlat_en: "A tool that looks for a short route between logistics points using Chemical Reaction Optimization and draws it on a map.",
      etiketler: ["Python", "CRO"],
      link: "https://github.com/MuratDahi/Rota_Optimizasyonu" },
    { simge: "☁", tur: "Bulut · Ekip projesi", ad: "Yapay Zekâ Uygulamasını Buluta Taşıma",
      anlat: "Üç kişilik ders projesi. Uygulama mimarisi, Flask, Docker ve GitHub Actions kısmında çalıştım.",
      tur_en: "Cloud · Team project", ad_en: "Moving an AI Application to the Cloud",
      anlat_en: "A course project by a team of three. I worked on the application architecture, Flask, Docker and GitHub Actions.",
      etiketler: ["Docker", "Kubernetes", "Flask"],
      link: "https://github.com/MuratDahi/Cloud-Computing-project" },
    { simge: "▤", tur: "Mobil uygulama", ad: "Günlük Asistan",
      anlat: "Döviz ve altın kurlarını, haberleri ve hava durumunu gösteren uygulama. Üye girişi ve yapılacaklar listesi de var.",
      tur_en: "Mobile app", ad_en: "Daily Assistant",
      anlat_en: "An app that shows exchange rates, gold prices, news and the weather. It also has user login and a to-do list.",
      etiketler: ["C#", ".NET MAUI", "Firebase"],
      link: "https://github.com/MuratDahi/Maui-project" },
    { simge: "▧", tur: "Görüntü işleme", ad: "Fabrika Bant Kontrol Sistemi",
      anlat: "Üretim hattındaki ürün sayısını ve bant hızını görüntüden tespit eden çalışma.",
      tur_en: "Image processing", ad_en: "Factory Conveyor Monitoring System",
      anlat_en: "A project that detects the number of products and the belt speed on a production line from video.",
      etiketler: [],
      link: "" }
  ],

  // Liste boşken sitede "Çok yakında" yazar. İlk kaydı ekleyince kendiliğinden kalkar.
  arastirmalar: [
  ],

  // Liste boşken sitede "Çok yakında" yazar. İlk kaydı ekleyince kendiliğinden kalkar.
  yazilar: [
  ],

  // Paragrafların arasında boş satır bırak.
  hayatim: `Çankırı’nın merkez ilçesinde, işçi ve çiftçi bir ailenin çocuğuyum. Babamla çiçekli taç ve ışıklı balon yapıp konserlerde sattık, üniversitedeki harçlığımı da böyle çıkardım.

Bilgisayara merak sarmam, değerli hocalarım İsmail Emre Erdoğan ve Ali Polat’ın bana matematiksel zekâmın yüksek olduğunu söylemesinden ve algoritmalara olan merakımdan geliyor. Üniversitenin ilk yılında algoritmalarla karşılaşınca çözüm aramaktan çok zevk aldım, bu da bölümü bana daha çok sevdirdi.

Değerli hocam Doç. Dr. Hakan Öcal’ın derslerindeki matematiksel derinlik de beni çok etkiledi. Kariyerimi yapay zekâ alanında kurmak istiyorum ve bunun için çalışıyorum.`,
  hayatim_en: `I come from a family of workers and farmers in the central district of Çankırı, Türkiye. My father and I made flower crowns and light-up balloons and sold them at concerts, and that is how I earned my pocket money at university.

My interest in computers comes from my curiosity about algorithms, and from my valued teachers İsmail Emre Erdoğan and Ali Polat telling me that I had a strong mathematical mind. When I met algorithms in my first year of university, I really enjoyed looking for solutions, and that made me love my field even more.

The mathematical depth in the classes of my valued teacher Assoc. Prof. Dr. Hakan Öcal also had a big effect on me. I want to build my career in artificial intelligence, and I am working towards it.`,

  // link boşsa sitede "Eklenecek" yazar. CV’ni yenilemek için murat-dahi-cv.pdf dosyasını aynı adla değiştir.
  iletisim: [
    { ad: "GitHub", yazi: "MuratDahi", link: "https://github.com/MuratDahi" },
    { ad: "E-posta", ad_en: "Email", yazi: "muratdahi65@gmail.com", link: "mailto:muratdahi65@gmail.com" },
    { ad: "LinkedIn", yazi: "muratdahi", link: "https://www.linkedin.com/in/muratdahi/" },
    { ad: "CV", yazi: "PDF olarak indir", yazi_en: "Download PDF (in Turkish)", link: "murat-dahi-cv.pdf" }
  ]
};
