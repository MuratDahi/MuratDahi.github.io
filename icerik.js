/* Sitenin sabit yazıları bu dosyada: tanıtım, hayat hikâyesi, yetenekler ve iletişim.
   Projeler, araştırmalar ve yazılar kayitlar.js dosyasında durur, onları yönetim sayfasından ekle.

   Sondaki virgülleri ve tırnakları silme.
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
