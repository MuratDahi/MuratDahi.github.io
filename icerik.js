/* SİTENİN BÜTÜN İÇERİĞİ BU DOSYADA.
   Tasarıma dokunmadan buradan ekleme yapabilirsin.

   Yeni yazı ya da araştırma eklemek için ilgili listenin en üstüne şunu yapıştır:

   {
     baslik: "Yazının başlığı",
     tarih: "Ocak 2027",
     ozet: "Bir cümlelik özet.",
     metin: `İlk paragraf.

İkinci paragraf. Paragrafların arasında boş satır bırak.`
   },

   Sondaki virgülü unutma. metin boşsa sitede "Yakında" yazar. */

window.ICERIK = {

  // Ana sayfadaki "Makinelere ... öğretiyorum" cümlesi: [değişen kelime, altında görünen proje]
  // [kelime, altında görünen proje, ortadaki şekil]. Şekiller: beyin, goz, ses, rota
  ogretiyorum: [
    ["anlamayı", "DAHI, Video Anlama Sistemi", "beyin"],
    ["görmeyi", "Bebek İzleme Sistemi: göz tespiti", "goz"],
    ["duymayı", "Bebek İzleme Sistemi: ağlama sesi", "ses"],
    ["yol bulmayı", "Rota Optimizasyonu", "rota"]
  ],

  // Paragrafların arasında boş satır bırak.
  hakkimda: `Bartın Üniversitesi’nde Bilgisayar Mühendisliği okuyorum. 4. sınıftayım, ortalamam 3.40.

Derslerde öğrendiklerimi projelerle destekliyorum. Makine öğrenmesi, bilgisayarlı görü, robotik ve gömülü sistemler üzerinde çalışıyorum.

Kariyerimi yapay zekâ alanında kurmak istiyorum.`,

  yetenekler: [
    ["Programlama", ["Python", "Java", "C/C++", "C#"]],
    ["Yapay zekâ", ["PyTorch", "NumPy", "Pandas"]],
    ["Bilgisayarlı görü", ["OpenCV", "YOLO", "U-Net"]],
    ["Robotik ve gömülü", ["ROS 2", "Raspberry Pi", "STM32"]],
    ["Mobil", ["Flutter", ".NET MAUI", "Firebase"]],
    ["Araçlar", ["Git", "Docker", "Kubernetes", "Linux"]],
    ["Veritabanı", ["MySQL", "SQL"]]
  ],


  // link boşsa kartta GitHub bağlantısı çıkmaz.
  projeler: [
    { simge: "◉", tur: "Bitirme projesi · Devam ediyor", ad: "Çok Modlu Bebek İzleme Sistemi",
      anlat: "Bebeğin gözlerini görüntüden, ağlamasını sesten algılayan sistem. YOLOv8s ile eğittiğim göz tespit modeli 0,938 mAP50 değerine ulaştı. Gözün açık mı kapalı mı olduğunu ResNet18, ağlamayı yaklaşık 129 bin ses klibiyle eğittiğim LSTM modeli ayırıyor. TÜBİTAK 2209-A başvurusu var.",
      etiketler: ["PyTorch", "YOLOv8", "ResNet18", "LSTM", "MediaPipe"],
      link: "" },
    { simge: "✚", tur: "Derin öğrenme · Tıbbi görüntü", ad: "Göğüs Röntgeninden Zatürre Tespiti",
      anlat: "ResNet50 ile transfer öğrenme. Kaggle veri setinde %90 üzeri doğruluk. Eğitim amaçlıdır, tıbbi teşhis aracı değildir.",
      etiketler: ["PyTorch", "ResNet50"],
      link: "https://github.com/MuratDahi/Chest-XRay-ResNet50" },
    { simge: "▶", tur: "Video · Çok kipli yapay zekâ", ad: "DAHI, Video Anlama Sistemi",
      anlat: "Kısa videoları görüntü, konuşma ve ekrandaki yazıya göre karşılaştırıp benzerlerini bulmayı amaçlayan sistem.",
      etiketler: ["YOLO", "OpenCLIP", "Whisper", "EasyOCR"],
      link: "https://github.com/MuratDahi/DAHI-Video-Intelligence-System" },
    { simge: "⌘", tur: "Robotik · Devam ediyor", ad: "Otonom Depo Kuryesi Robotu",
      anlat: "Siparişlere göre teslimat noktalarına sırayla giden mobil robot. Engelde başka rota bulması ve bağlantı kesilince güvenle durması için geliştirdiğim görevleri simülasyonda deneyip robota aktarıyorum.",
      etiketler: ["ROS 2", "Python", "Raspberry Pi", "Gazebo"],
      link: "" },
    { simge: "⌁", tur: "Optimizasyon", ad: "Rota Optimizasyonu",
      anlat: "Lojistik noktaları için kısa rotayı Kimyasal Tepkime Optimizasyonu ile arayan ve haritada çizen araç.",
      etiketler: ["Python", "CRO"],
      link: "https://github.com/MuratDahi/Rota_Optimizasyonu" },
    { simge: "☁", tur: "Bulut · Ekip projesi", ad: "Yapay Zekâ Uygulamasını Buluta Taşıma",
      anlat: "Üç kişilik ders projesi. Uygulama mimarisi, Flask, Docker ve GitHub Actions kısmında çalıştım.",
      etiketler: ["Docker", "Kubernetes", "Flask"],
      link: "https://github.com/MuratDahi/Cloud-Computing-project" },
    { simge: "▤", tur: "Mobil uygulama", ad: "Günlük Asistan",
      anlat: "Döviz ve altın kurlarını, haberleri ve hava durumunu gösteren uygulama. Üye girişi ve yapılacaklar listesi de var.",
      etiketler: ["C#", ".NET MAUI", "Firebase"],
      link: "https://github.com/MuratDahi/Maui-project" },
    { simge: "▧", tur: "Görüntü işleme", ad: "Fabrika Bant Kontrol Sistemi",
      anlat: "Üretim hattındaki ürün sayısını ve bant hızını görüntüden tespit eden çalışma.",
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

  // link boşsa sitede "Eklenecek" yazar. CV’ni yenilemek için murat-dahi-cv.pdf dosyasını aynı adla değiştir.
  iletisim: [
    { ad: "GitHub", yazi: "MuratDahi", link: "https://github.com/MuratDahi" },
    { ad: "E-posta", yazi: "muratdahi65@gmail.com", link: "mailto:muratdahi65@gmail.com" },
    { ad: "LinkedIn", yazi: "muratdahi", link: "https://www.linkedin.com/in/muratdahi/" },
    { ad: "CV", yazi: "PDF olarak indir", link: "murat-dahi-cv.pdf" }
  ]
};
