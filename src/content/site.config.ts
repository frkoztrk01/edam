export type SiteMeta = {
  title: string;
  description: string;
};

export type HeroConfig = {
  /** Küçük üst satır (ör. doğum günü kutlaması) */
  kicker: string;
  /** İsimden önceki selamlama */
  greetingLead: string;
  /** Vurgulu isim */
  name: string;
  subtitle: string;
  /** İsmin altında sırayla beliren kısa romantik cümleler */
  whisperLines: string[];
};

export type ChallengeConfig = {
  question: string;
  yes: string;
  no: string;
  escapeTaunts: string[];
  /** Shown when album is still locked */
  albumLockedHint: string;
};

/** İkinci mini oyun (bonus): yine kaçan “hayır” tarzı yanlış seçenek */
export type MiniGameConfig = {
  kicker: string;
  question: string;
  yes: string;
  no: string;
  escapeTaunts: string[];
  winTitle: string;
  winSubtitle: string;
};

export type AlbumPhoto = {
  /** Path under `public/` or absolute remote URL allowed in next.config */
  src: string;
  caption: string;
  /** Base tilt in degrees (hover straightens the card) */
  rotation: number;
};

export type TimelineEntry = {
  date: string;
  title: string;
  text: string;
  /** Bu ana eşlik eden fotoğraf (public/ altında veya tam URL) */
  photo?: string;
};

export type FactEntry = {
  front: string;
  back: string;
};

export type FinalLetter = {
  greeting: string;
  paragraphs: string[];
  closing: string;
};

export type FinalConfig = {
  /** Küçük üst yazı (örn. "Son söz") */
  kicker: string;
  /** İlk büyük satır (örn. "İyi ki doğdun,") */
  title: string;
  /** İkinci büyük satır (örn. "iyi ki varsın") */
  subtitle: string;
  /** Vurgulanan isim (büyük) */
  name: string;
  /** Kısa sevgi cümlesi */
  message: string;
  /** Romantik mektup içeriği */
  letter: FinalLetter;
  /** İmza (genelde yazarın adı) */
  signature: string;
  /** Kalpteki baş harfler */
  initials: { left: string; right: string };
};

export type SiteConfig = {
  meta: SiteMeta;
  girlfriendName: string;
  authorName: string;
  hero: HeroConfig;
  challenge: ChallengeConfig;
  miniGame: MiniGameConfig;
  album: AlbumPhoto[];
  timeline: TimelineEntry[];
  facts: FactEntry[];
  final: FinalConfig;
};

/**
 * Replace `album[].src` with your own files in `public/photos/` when ready.
 * Placeholder images use picsum.photos (see next.config.ts remotePatterns).
 */
export const siteConfig: SiteConfig = {
  meta: {
    title: "Eda'm'a özel",
    description: "İyi ki doğdun Eda'm — Faruk",
  },
  girlfriendName: "Eda'm",
  authorName: "Faruk",
  hero: {
    kicker: "HAYATIM İÇİN UFAK BİR HEDİYE",
    greetingLead: "Hoş geldin,",
    name: "Eda'm",
    subtitle: "Çok heyecanlıyım hadi kaydır.",
    whisperLines: [
      "Seninle geçen her gün, bana hediye.",
      "Burada kelimeler yetmez; yine de denedim.",
    ],
  },
  challenge: {
    question: "Faruğu seviyor musun?",
    yes: "Evet, çok seviyorum",
    no: "Hayır",
    escapeTaunts: [
      "Emin misin?",
      "Bence yanlış buton…",
      "Bir daha düşün bakalım.",
      "Bu buton burada durmak istemiyor.",
      "Hayır mı? Gerçekten mi?",
    ],
    albumLockedHint: "Önce yukarıdaki soruyu cevapla — sonra sürpriz açılacak.",
  },
  miniGame: {
    kicker: "Bonus tur — ciddiye alma, gül biraz",
    question: "Faruk'u bir kez daha seçer miydin?",
    yes: "Her seferinde, düşünmeden",
    no: "Bir daha düşüneyim",
    escapeTaunts: [
      "Bu buton da kaçmayı seviyor.",
      "Düşünme süresi dolmadı bile…",
      "Yanlış şık gibi duruyorsun.",
      "Faruk şu an ekranın arkasında gülüyor.",
      "İmkansızı seçmeye çalışıyorsun yine.",
    ],
    winTitle: "Bir de hayırı seçseydin KÜÇÜK KIZ",
    winSubtitle: "İyi ki varsın bebeğim.",
  },
  album: [
    {
      src: "/photos/ilk.jpg",
      caption: "İlk kare — her şeyin başladığı an.",
      rotation: -4,
    },
    {
      src: "/photos/ikinci-bahar.jpg",
      caption: "İkinci bahar; seninle her şey yeniden çiçek açtı.",
      rotation: 3,
    },
    {
      src: "/photos/IMG_1321.jpg",
      caption: "Seninle gülmek en sevdiğim şey.",
      rotation: -2,
    },
    {
      src: "/photos/IMG_1601.jpg",
      caption: "Bu kareye bakınca hâlâ kalbim hızlanıyor.",
      rotation: 5,
    },
    {
      src: "/photos/IMG_3977.jpg",
      caption: "Birlikte yürüdüğümüz sokaklar bizi tanıyor.",
      rotation: -3,
    },
    {
      src: "/photos/IMG_8015.JPG",
      caption: "Sen yanımdayken sıradan günler bayram.",
      rotation: 2,
    },
    {
      src: "/photos/IMG_8099.jpg",
      caption: "Bu an aklımdan hiç çıkmıyor.",
      rotation: -5,
    },
    {
      src: "/photos/IMG_9089.jpg",
      caption: "Seninle olmak huzur, başka kelime bulamadım.",
      rotation: 4,
    },
    {
      src: "/photos/IMG_9694.jpg",
      caption: "Gülüşün, bütün dertlerimi unutturan tek şey.",
      rotation: -3,
    },
    {
      src: "/photos/IMG_9878.jpg",
      caption: "Seninle her yer, evimiz gibi.",
      rotation: 3,
    },
    {
      src: "/photos/1127de51-9d97-464e-852d-aa1023b33d5b.JPG",
      caption: "Bu fotoğrafta gözlerinin içi gülüyordu.",
      rotation: -4,
    },
    {
      src: "/photos/1917120b-f47a-4ed0-b023-0e0819de853c.JPG",
      caption: "Bizim küçük dünyamızdan bir kare.",
      rotation: 4,
    },
    {
      src: "/photos/5be40931-5318-4d3a-9e1b-0ed6cc5ad087.JPG",
      caption: "Her hâlin bana güzel geliyor.",
      rotation: -2,
    },
    {
      src: "/photos/f5afd186-9126-4d04-bca2-569deca40c4f.JPG",
      caption: "Bugün de, yarın da yanındayım.",
      rotation: 5,
    },
  ],
  timeline: [
    {
      date: "İlk an",
      title: "İlk tanışma",
      text: "Her şeyin başladığı kare. O gün yolumuzun bu kadar güzel olacağını bilmiyordum.",
      photo: "/photos/ilk.jpg",
    },
    {
      date: "İkinci bahar",
      title: "Yeniden başlangıç",
      text: "Seninle her şey baştan yeşerdi — adına ikinci bahar dedik.",
      photo: "/photos/ikinci-bahar.jpg",
    },
    {
      date: "Birlikte",
      title: "İlk gülüşlerimiz",
      text: "Yan yana, kahkahalar arasında. Bu kare bana hâlâ huzur veriyor.",
      photo: "/photos/IMG_1321.jpg",
    },
    {
      date: "Ufak kaçamak",
      title: "Hep birlikte",
      text: "Sokaklar, yürüyüşler, küçük anlar — hepsi seninle anlam kazandı.",
      photo: "/photos/IMG_1601.jpg",
    },
    {
      date: "Yol",
      title: "Yan yana",
      text: "Hangi yöne gittiğimiz önemli değildi, yeter ki yanımda olasın.",
      photo: "/photos/IMG_3977.jpg",
    },
    {
      date: "Bugün",
      title: "Doğum günün",
      text: "Ve daha nice güzel güne birlikte. İyi ki doğdun, iyi ki varsın.",
      photo: "/photos/IMG_8015.JPG",
    },
  ],
  facts: [
    {
      front: "Gözlerin",
      back: "Çok klasik olacak belki ama aşkım gözlerine baktığımda her şey anlaşılıyor.",
    },
    {
      front: "Gülüşün",
      back: "Seni güldürmek seni mutlu etmek beni dünyanın en mutlu adamı yapıyor. Sen gül ki hayatımıza neşe gelsin aşkım.",
    },
    {
      front: "Enerjin",
      back: "Enerjini yerim senin. Enerjin hayatıma neşe katıyor ömrüm.",
    },
    {
      front: "Desteğin",
      back: "Belki de en değerlisi budur. Tüm zor zamanlarımda yanımda varsın kraliçem.",
    },
    {
      front: "Yuvamsın",
      back: "Seninleyken evimden uzakta hissetmiyorum çünkü evim sensin kelebeğim.",
    },
    {
      front: "Ruhum",
      back: "Ben seni sadece kalbimle değil ruhumla seviyorum hayatım.",
    },
  ],
  final: {
    kicker: "Son söz",
    title: "İyi ki doğdun,",
    subtitle: "iyi ki varsın",
    name: "Eda'm",
    message: "Seni seviyorum.",
    letter: {
      greeting: "Sevgili Eda'm,",
      paragraphs: [
        "Seninle tanışmak hayatımın en güzel tesadüfü oldu(gerçi tesadüf değil biz önceden evliydik)",
        "Güneşim derken şaka yapmıyordum seninle konuşunca seni görünce günlerim hayatım başlıyor.",
        "Doğum günün bahane aslında her gün senin günün, çünkü her günümün anlamı sensin.",
        "Seni sevdim, seviyorum ve her daim seveceğim birtanem",
      ],
      closing: "Sonsuza dek senin,",
    },
    signature: "Faruk'un",
    initials: { left: "F", right: "E" },
  },
} as const;
