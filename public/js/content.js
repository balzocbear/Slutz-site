/* =====================================================================
   SLUTZ · Soi 6 Pattaya — TOUT LE CONTENU DU SITE EST ICI
   Tu changes un texte, un horaire, une photo : c'est dans ce fichier.
   Les infos marquées  todo: true  s'affichent avec un badge « à confirmer »
   tant que tu n'as pas mis la vraie info (puis mets todo: false).
   ===================================================================== */
window.SLUTZ = {

  /* ---------- INFOS DU BAR (À CONFIRMER) ---------- */
  info: {
    todo: false,                       // adresse confirmée par Alex
    hoursTodo: false,                  // horaires confirmés par Alex : tous les jours 15:00 – 02:00 (14 déc.)
    open: "15:00",                     // heure d'ouverture (Bangkok)
    close: "02:00",                    // heure de fermeture (après minuit = ok)
    address: "Soi 6, Pattaya, Chonburi",
    mapQuery: "Slutz Bar Soi 6 Pattaya",
    handle: "slutz.soi6",              // le nom affiché dans les stories
    mapUrl: "https://www.google.com/maps/place/Slutz+on+Soi+6/@12.942268,100.8862961,17z/data=!3m1!4b1!4m6!3m5!1s0x3102970033aefa25:0xe924a076ea8c88b1!8m2!3d12.942268!4d100.8862961!16s%2Fg%2F11vybd77pd",
    lat: 12.942268, lng: 100.8862961,
    socials: [                         // url "#" = lien pas encore mis
      { name: "Facebook",  icon: "fb", url: "https://www.facebook.com/SlutzPattayaSoi6" },
      { name: "Instagram", icon: "ig", url: "https://www.instagram.com/slutzpattayasoi6/" },
      { name: "YouTube",   icon: "yt", url: "#" }   // ← KUMA : mets ici le lien de la chaîne YouTube
    ]
  },

  logo: "assets/logo/logo-slutz.webp",

  /* ---------- INTRO ----------
     Plus tard : la vidéo de la bouteille de vodka 3 L.
     Mets-la dans assets/video/ et remplis video / videoWide.
     Vide = intro sans vidéo (fond sombre + logo néon). */
  intro: {
    video: "assets/video/slutz-girl.mp4",          // vertical 9:16 (téléphone), en boucle muette
    videoWide: "",                            // horizontal 16:9 (ordi) : vide = la vidéo verticale au centre, fond flouté
    poster: "assets/video/slutz-girl-poster.webp",
    posterWide: ""
  },

  /* ---------- VIDÉO DU HAUT (accueil) ----------
     Mets la vidéo dans assets/video/ et remplis video (téléphone 9:16) / videoWide (ordi 16:9).
     Vide = l'image poster avec un zoom lent.
     Si seule la vidéo téléphone existe : sur ordi elle s'affiche dans un cadre néon à droite. */
  hero: {
    video: "assets/video/slutz-girl.mp4",           // même vidéo que l'intro (choix d'Alex, 14 déc.), boucle avec fondu
    videoWide: "",
    poster: "assets/video/slutz-girl-poster.webp",
    posterWide: "assets/img/hero-pc.webp"
  },

  /* ---------- SON ---------- */
  /* ---------- RECRUTEMENT ----------
     Bouton doré « ร่วมทีมกับเรา » dans la barre du haut : ouvre cette affiche en grand. Vide = pas de bouton. */
  join: { poster: "assets/img/recrutement.webp" },
  /* Menu des boissons : traduit selon la langue du site. Chaque ligne = [nom, prix en THB].
     Nom simple = marque (pas traduite) ; { en, ko, ja, zh, th } = traduit. */
  drinkMenu: [{"cat": {"en": "Soft drinks", "ko": "소프트드링크", "ja": "ソフトドリンク", "zh": "软饮", "th": "ซอฟต์ดริ้งก์"}, "items": [[{"en": "Water", "ko": "물", "ja": "お水", "zh": "水", "th": "น้ำเปล่า"}, 70], [{"en": "Juice (apple, orange, cranberry)", "ko": "주스 (사과, 오렌지, 크랜베리)", "ja": "ジュース（りんご・オレンジ・クランベリー）", "zh": "果汁（苹果、橙子、蔓越莓）", "th": "น้ำผลไม้ (แอปเปิ้ล, ส้ม, แครนเบอร์รี่)"}, 80], [{"en": "Coca-Cola (original, light, zero)", "ko": "코카콜라 (오리지널, 라이트, 제로)", "ja": "コカ・コーラ（オリジナル・ライト・ゼロ）", "zh": "可口可乐（原味、轻怡、零度）", "th": "โคคา-โคล่า (ออริจินัล, ไลท์, ซีโร่)"}, 80], [{"en": "Sprite, soda, Singha lemon soda", "ko": "스프라이트, 소다, 싱하 레몬 소다", "ja": "スプライト、ソーダ、シンハー レモンソーダ", "zh": "雪碧、苏打水、胜狮柠檬苏打", "th": "สไปรท์, โซดา, สิงห์ เลมอน โซดา"}, 80], [{"en": "Schweppes (tonic, lemon, ginger ale)", "ko": "슈웹스 (토닉, 레몬, 진저에일)", "ja": "シュウェップス（トニック・レモン・ジンジャーエール）", "zh": "怡泉（汤力水、柠檬、姜汁汽水）", "th": "ชเวปส์ (โทนิค, เลมอน, จินเจอร์เอล)"}, 80], ["M-150", 80]]}, {"cat": {"en": "Beers", "ko": "맥주", "ja": "ビール", "zh": "啤酒", "th": "เบียร์"}, "items": [[{"en": "Heineken (classic, zero)", "ko": "하이네켄 (클래식, 제로)", "ja": "ハイネケン（クラシック・ゼロ）", "zh": "喜力（经典、零度）", "th": "ไฮเนเก้น (คลาสสิก, ซีโร่)"}, 120], [{"en": "San Mig (light, zero)", "ko": "산미구엘 (라이트, 제로)", "ja": "サンミゲル（ライト・ゼロ）", "zh": "生力（轻啤、零度）", "th": "ซานมิเกล (ไลท์, ซีโร่)"}, 120], ["Singha, Tiger, Leo, Chang, My Beer", 120], [{"en": "SPY (classic, red)", "ko": "스파이 (클래식, 레드)", "ja": "SPY（クラシック・レッド）", "zh": "SPY（经典、红）", "th": "สปาย (คลาสสิก, เรด)"}, 160], ["Smirnoff Ice", 160], [{"en": "Strongbow cider", "ko": "스트롱보우 사이다", "ja": "ストロングボウ サイダー", "zh": "强弓苹果酒", "th": "สตรองโบว์ ไซเดอร์"}, 220], [{"en": "Thatcher cider", "ko": "대처스 사이다", "ja": "サッチャーズ サイダー", "zh": "撒切尔苹果酒", "th": "แทตเชอร์ ไซเดอร์"}, 220]]}, {"cat": {"en": "Cocktails", "ko": "칵테일", "ja": "カクテル", "zh": "鸡尾酒", "th": "ค็อกเทล"}, "items": [["White / Black Russian", 200], ["Long Island", 250], ["Margarita", 250], ["Mai Thai", 250], ["Mojito", 250], ["Espresso Martini", 250], ["Piña Colada", 250]]}, {"cat": {"en": "Whiskey", "ko": "위스키", "ja": "ウイスキー", "zh": "威士忌", "th": "วิสกี้"}, "items": [["100 Pipers", 100], ["Blend 285", 100], ["Regency", 140], ["Jim Beam", 145], ["Johnnie Walker Red", 150], ["Jameson", 150], ["J&B", 150], ["Canadian Club", 150], ["Jack Daniel's", 160], ["Chivas", 170], ["Johnnie Walker Black", 170], ["Hennessy", 220], ["Hennessy VSOP", 240]]}, {"cat": {"en": "Rum", "ko": "럼", "ja": "ラム", "zh": "朗姆酒", "th": "รัม"}, "items": [["Hong Thong", 100], ["SangSom", 100], ["Havana Club", 140], [{"en": "Captain Morgan (dark, gold)", "ko": "캡틴 모건 (다크, 골드)", "ja": "キャプテン・モルガン（ダーク・ゴールド）", "zh": "摩根船长（黑、金）", "th": "กัปตันมอร์แกน (ดาร์ก, โกลด์)"}, 140], ["Campari", 140], ["Bundaberg", 140], ["Malibu", 140], [{"en": "Bacardi (black, white)", "ko": "바카디 (블랙, 화이트)", "ja": "バカルディ（ブラック・ホワイト）", "zh": "百加得（黑、白）", "th": "บาคาร์ดี (แบล็ก, ไวท์)"}, 150]]}, {"cat": {"en": "Gin", "ko": "진", "ja": "ジン", "zh": "金酒", "th": "จิน"}, "items": [["Gilbey's", 140], ["Gordon's", 150], ["Bombay", 180]]}, {"cat": {"en": "Vodka", "ko": "보드카", "ja": "ウォッカ", "zh": "伏特加", "th": "วอดก้า"}, "items": [[{"en": "Vodka", "ko": "보드카", "ja": "ウォッカ", "zh": "伏特加", "th": "วอดก้า"}, 140], ["Smirnoff", 150], ["Absolut", 150], ["Grey Goose", 200]]}, {"cat": {"en": "Spirits", "ko": "리큐어", "ja": "リキュール", "zh": "利口酒", "th": "สุราและลิเคียวร์"}, "items": [["Kahlúa", 140], ["Southern Comfort", 145], ["Baileys", 150], ["Ricard", 150]]}, {"cat": {"en": "Shots", "ko": "샷", "ja": "ショット", "zh": "子弹杯", "th": "ช็อต"}, "items": [["Tequila El Toro", 140], [{"en": "Sambuca (black, white)", "ko": "삼부카 (블랙, 화이트)", "ja": "サンブーカ（ブラック・ホワイト）", "zh": "杉布卡（黑、白）", "th": "ซัมบูกา (แบล็ก, ไวท์)"}, 150], ["Tequila Rose", 150], ["Chak Wao", 160], ["Blowjob", 160], ["Fireball", 160], ["B52", 170], ["Jägermeister", 170], ["Jägerbomb", 170]]}, {"cat": {"en": "Wine", "ko": "와인", "ja": "ワイン", "zh": "葡萄酒", "th": "ไวน์"}, "items": [[{"en": "Red wine", "ko": "레드 와인", "ja": "赤ワイン", "zh": "红葡萄酒", "th": "ไวน์แดง"}, 180], [{"en": "White wine", "ko": "화이트 와인", "ja": "白ワイン", "zh": "白葡萄酒", "th": "ไวน์ขาว"}, 180]]}],

  sound: {
    music: "assets/audio/slutz-neon-pulse-paradise.mp3",
    altMusic: "assets/audio/slutz-alcoholic-2.mp3",  // son du bouton « Are you alcoholic? » (TikTok d'Alex), remplace la musique quand on tape dessus
    altVolume: .6,      // phonk + EDM voix de meuf (version B choisie par Alex), boucle avec fondu 1 s
    musicVolume: .6,
    sfx: true,                                   // effets sonores club (whoosh, impact, scratch, bip néon)
    sfxVolume: .8
  },

  /* ---------- FOND ----------
     Plus tard : le fond généré à partir de la photo du bar vide.
     Mets les fichiers dans assets/img/ et remplis ces 2 lignes. */
  background: { phone: "assets/img/fond-phone.webp", pc: "assets/img/fond-pc.webp" },

  /* ---------- PHOTOS ---------- */
  heroPhotos: ["assets/girls/girl-08.webp", "assets/girls/girl-03.webp", "assets/girls/girl-05.webp"],
  barPhotos:  [],   // vide = pas de photos dans The Bar (retirées à la demande d'Alex)

  girls: [
    { src: "assets/girls/girl-01.webp", thumb: "assets/girls/girl-01-s.webp", name: "" },
    { src: "assets/girls/girl-02.webp", thumb: "assets/girls/girl-02-s.webp", name: "" },
    { src: "assets/girls/girl-03.webp", thumb: "assets/girls/girl-03-s.webp", name: "" },
    { src: "assets/girls/girl-04.webp", thumb: "assets/girls/girl-04-s.webp", name: "" },
    { src: "assets/girls/girl-05.webp", thumb: "assets/girls/girl-05-s.webp", name: "" },
    { src: "assets/girls/girl-06.webp", thumb: "assets/girls/girl-06-s.webp", name: "" },
    { src: "assets/girls/girl-07.webp", thumb: "assets/girls/girl-07-s.webp", name: "" },
    { src: "assets/girls/girl-08.webp", thumb: "assets/girls/girl-08-s.webp", name: "" },
    { src: "assets/girls/girl-09.webp", thumb: "assets/girls/girl-09-s.webp", name: "" },
    { src: "assets/girls/girl-10.webp", thumb: "assets/girls/girl-10-s.webp", name: "" },
    { src: "assets/girls/girl-11.webp", thumb: "assets/girls/girl-11-s.webp", name: "" },
    { src: "assets/girls/girl-12.webp", thumb: "assets/girls/girl-12-s.webp", name: "" },
    { src: "assets/girls/girl-13.webp", thumb: "assets/girls/girl-13-s.webp", name: "" },
    { src: "assets/girls/girl-14.webp", thumb: "assets/girls/girl-14-s.webp", name: "" }
  ],

  /* ---------- STORIES ----------
     En attendant les vidéos : des photos (5 s chacune).
     Pour une vidéo : { video: "assets/stories/story-01.mp4", poster: "assets/stories/story-01.webp", label: "Party" } */
  stories: [   // section VIDÉOS (vidéos d'Alex, sans son : la musique du site joue)
    { video: "assets/videos/video-4.mp4", poster: "assets/videos/video-4.webp", label: "Tonight" },
    { video: "assets/videos/video-3.mp4", poster: "assets/videos/video-3.webp", label: "Bar" },
    { video: "assets/videos/video-1.mp4", poster: "assets/videos/video-1.webp", label: "Shots" },
    { video: "assets/videos/video-5.mp4", poster: "assets/videos/video-5.webp", label: "Slutz" },
    { video: "assets/videos/video-6.mp4", poster: "assets/videos/video-6.webp", label: "Soi 6" },
    { video: "assets/videos/video-7.mp4", poster: "assets/videos/video-7.webp", label: "Party" },
    { video: "assets/videos/video-8.mp4", poster: "assets/videos/video-8.webp", label: "Bucket" },
    { video: "assets/videos/video-9.mp4", poster: "assets/videos/video-9.webp", label: "Cheers" },
    { video: "assets/videos/video-10.mp4", poster: "assets/videos/video-10.webp", label: "Hi there" }
  ],

  /* ---------- SOIRÉES / PROMOS ----------
     Une carte par promo : vidéo en boucle sans son (video) + image d'attente (poster).
     day vide = pas de jour affiché. */
  nights: [
    { color: "pink", video: "assets/nights/bucket.mp4", poster: "assets/nights/bucket.webp", day: "", price: "799 THB",
      title: { en: "Vodka Slushy Bucket", fr: "Vodka Slushy Bucket", th: "วอดก้า สลัชชี่ บัคเก็ต", ko: "보드카 슬러시 버킷", ja: "ウォッカ・スラッシー・バケツ", zh: "伏特加冰沙桶" },
      text: { en: "Apple Grape, Strawberry or Blue Hawaii. 899 THB with Corona.", fr: "Pomme raisin, fraise ou Blue Hawaii. 899 THB avec Corona.", th: "แอปเปิ้ลองุ่น สตรอว์เบอร์รี่ หรือบลูฮาวาย 899 บาทพร้อมโคโรน่า", ko: "애플 그레이프, 스트로베리, 블루 하와이. 코로나 포함 899 THB.", ja: "アップルグレープ、ストロベリー、ブルーハワイ。コロナ付きで899 THB。", zh: "青苹果葡萄、草莓或蓝色夏威夷。含 Corona 899 泰铢。" } },
    { color: "cyan", video: "assets/nights/puppie.mp4", poster: "assets/nights/puppie.webp", day: "", price: "140 THB",
      title: { en: "Slutz Puppie vodka shots", fr: "Shots vodka Slutz Puppie", th: "ช็อตวอดก้า Slutz Puppie", ko: "Slutz Puppie 보드카 샷", ja: "Slutz Puppie ウォッカショット", zh: "Slutz Puppie 伏特加 Shot" },
      text: { en: "140 each or 5 for 600. Lady drink 180, 5 for 800.", fr: "140 l'un ou 5 pour 600. Lady drink 180, 5 pour 800.", th: "ช็อตละ 140 หรือ 5 ช็อต 600 เลดี้ดริงก์ 180 หรือ 5 แก้ว 800", ko: "1잔 140, 5잔 600. 레이디 드링크 180, 5잔 800.", ja: "1杯140、5杯で600。レディドリンク180、5杯で800。", zh: "每杯 140，5 杯 600。Lady drink 180，5 杯 800。" } },
    { color: "mix", video: "assets/nights/jinro.mp4", poster: "assets/nights/jinro.webp", day: "", price: "140 THB",
      title: { en: "Jinro shots", fr: "Shots Jinro", th: "ช็อตจินโร", ko: "진로 샷", ja: "ジンロ・ショット", zh: "真露 Shot" },
      text: { en: "Lady drinks 180 THB. 5 lady shots for 800 THB.", fr: "Lady drinks 180 THB. 5 lady shots pour 800 THB.", th: "เลดี้ดริงก์ 180 บาท เลดี้ช็อต 5 แก้ว 800 บาท", ko: "레이디 드링크 180 THB. 레이디 샷 5잔 800 THB.", ja: "レディドリンク180 THB。レディショット5杯で800 THB。", zh: "Lady drink 180 泰铢。Lady shot 5 杯 800 泰铢。" } },
    { color: "pink", video: "assets/nights/freedrink.mp4", poster: "assets/nights/freedrink.webp",
      day: { en: "Monday – Thursday", fr: "Lundi – jeudi", th: "จันทร์ – พฤหัสบดี", ko: "월 – 목", ja: "月 – 木", zh: "周一至周四" }, price: "",
      title: { en: "Free drink", fr: "Verre offert", th: "ฟรีดริงก์", ko: "무료 드링크", ja: "フリードリンク", zh: "免费饮品" },
      text: { en: "Buy yourself and a lady a drink, your next drink is free. All day, drinks of equal price.", fr: "Un verre pour toi et un pour une fille, le suivant est offert. Toute la journée, verres de même prix.", th: "ซื้อดริงก์ให้ตัวเองและน้องหนึ่งแก้ว แก้วต่อไปฟรี ทั้งวัน เครื่องดื่มราคาเท่ากัน", ko: "본인과 레이디에게 한 잔씩 사면 다음 잔은 무료. 하루 종일, 같은 가격의 음료.", ja: "自分と女の子に一杯ずつ買うと、次の一杯は無料。終日、同じ価格のドリンク。", zh: "给自己和美女各买一杯，下一杯免费。全天有效，限同价饮品。" } }
  ],

  /* ---------- TEXTES (EN / KO / JA / ZH / TH) ----------
     *mot*  = mot en dégradé rose → bleu */
  text: {
    en: {
      introLine: "Soi 6 · Pattaya · 20+", enter: "Let's party", skip: "Skip", sound: "Sound",
      navBar: "The Bar", navGirls: "Girls", navStories: "Videos", navNights: "Promos", navFind: "Find us",
      altBtn: "Are you alcoholic? 🍺 Tap me", altBtnOn: "🍺 Drunk mode ON · tap to stop", promoBtn: "PROMOTION", menuBtn: "Menu", menuTitle: "Drink menu", menuNote: "Prices in THB", openNow: "Open now", closedNow: "Closed", opensAt: "opens", closesAt: "till", thaiTime: "Thai time",
      tagline: "Soi 6's *wildest* party bar.",
      heroSub: "Neon, loud music, cold drinks and the cutest crew on Soi 6. Come say hi, stay for the party.",
      ctaGirls: "Meet the girls", ctaFind: "Find us",
      barKicker: "The Bar", barTitle: "Small bar. *Big* party.",
      barLines: ["Right in the middle of Soi 6, the best street in Pattaya to party. Pink and blue neon, loud music, ice cold drinks and the cutest girls on the soi.",
                 "Grab a seat, buy a girl a drink and the party starts. Good vibes every night and promos all week long.",
                 "Want to take her out? Ask the bar about the bar fine."],
      hours: "Hours", age: "20+ only", idTxt: "Bring your ID",
      girlsKicker: "The Girls", girlsTitle: "Meet the *squad*.", girlsSub: "Real girls, real photos, taken in the bar. Tap a photo to see it big.",
      storiesKicker: "Videos", storiesTitle: "Live from *Slutz*.", storiesSub: "Short clips straight from the bar. Tap to watch.", watch: "Watch",
      nightsKicker: "Promotions", nightsTitle: "Hot *promos*.", nightsSub: "Our deals right now. Tap one to watch it big.",
      findKicker: "Find us", findTitle: "See you on *Soi 6*.", address: "Address", showMap: "Show the map", openMaps: "Open in Google Maps",
      follow: "Follow the party", tbc: "to confirm", footer: "Drink responsibly · 20+ only · Soi 6, Pattaya"
    },
    ko: {
      introLine: "소이 6 · 파타야 · 20+", enter: "파티 시작", skip: "건너뛰기", sound: "사운드",
      navBar: "바", navGirls: "걸즈", navStories: "영상", navNights: "프로모션", navFind: "오시는 길",
      altBtn: "술꾼이세요? 🍺 눌러봐", altBtnOn: "🍺 취함 모드 ON · 끄기", promoBtn: "프로모션", menuBtn: "메뉴", menuTitle: "드링크 메뉴", menuNote: "가격 단위: 바트(THB)", openNow: "영업 중", closedNow: "영업 종료", opensAt: "오픈", closesAt: "까지", thaiTime: "태국 시간",
      tagline: "소이 6에서 가장 *핫한* 파티 바.",
      heroSub: "네온, 큰 음악, 시원한 술, 그리고 소이 6에서 제일 귀여운 걸즈. 인사하러 왔다가 파티까지 즐기세요.",
      ctaGirls: "걸즈 보기", ctaFind: "오시는 길",
      barKicker: "바", barTitle: "작은 바. *큰* 파티.",
      barLines: ["파타야에서 파티하기 가장 좋은 거리, 소이 6 한가운데. 핑크와 블루 네온, 큰 음악, 시원한 술, 그리고 제일 귀여운 걸즈.",
                 "자리에 앉아 걸에게 한 잔 사면 파티가 시작돼요. 매일 밤 좋은 분위기, 일주일 내내 프로모션.",
                 "그녀와 함께 나가고 싶다면? 바에 바파인을 물어보세요."],
      hours: "영업시간", age: "20세 이상", idTxt: "신분증 지참",
      girlsKicker: "걸즈", girlsTitle: "우리 *팀*을 만나보세요.", girlsSub: "진짜 걸즈, 진짜 사진, 바에서 찍었어요. 사진을 누르면 크게 보여요.",
      storiesKicker: "영상", storiesTitle: "*Slutz* 라이브.", storiesSub: "바에서 바로 찍은 짧은 영상. 눌러서 보세요.", watch: "보기",
      nightsKicker: "프로모션", nightsTitle: "핫한 *프로모션*.", nightsSub: "지금 진행 중인 혜택. 누르면 크게 볼 수 있어요.",
      findKicker: "오시는 길", findTitle: "*소이 6*에서 만나요.", address: "주소", showMap: "지도 보기", openMaps: "Google 지도에서 열기",
      follow: "파티 팔로우", tbc: "확인 중", footer: "적당히 마셔요 · 20세 이상 · 파타야 소이 6"
    },
    ja: {
      introLine: "ソイ6 · パタヤ · 20+", enter: "パーティーへ", skip: "スキップ", sound: "サウンド",
      navBar: "バー", navGirls: "ガールズ", navStories: "動画", navNights: "プロモ", navFind: "アクセス",
      altBtn: "お酒好き？🍺 タップ", altBtnOn: "🍺 酔っぱらいモード ON · 止める", promoBtn: "プロモーション", menuBtn: "メニュー", menuTitle: "ドリンクメニュー", menuNote: "価格はタイバーツ（THB）", openNow: "営業中", closedNow: "営業時間外", opensAt: "開店", closesAt: "まで", thaiTime: "タイ時間",
      tagline: "ソイ6でいちばん*アツい*パーティーバー。",
      heroSub: "ネオン、大音量の音楽、冷たいドリンク、そしてソイ6でいちばんかわいいガールズ。挨拶に来て、そのままパーティーへ。",
      ctaGirls: "ガールズを見る", ctaFind: "アクセス",
      barKicker: "バー", barTitle: "小さなバー。*大きな*パーティー。",
      barLines: ["パタヤでいちばん遊べる通り、ソイ6のど真ん中。ピンクとブルーのネオン、大音量の音楽、キンキンのドリンク、そしてかわいいガールズ。",
                 "席に座って女の子に一杯おごれば、パーティーのはじまり。毎晩いい雰囲気、プロモは一週間ずっと。",
                 "彼女と外に出たい？バーでバーファインを聞いてね。"],
      hours: "営業時間", age: "20歳以上", idTxt: "身分証をお持ちください",
      girlsKicker: "ガールズ", girlsTitle: "*チーム*を紹介。", girlsSub: "本物の女の子、本物の写真、バーで撮影。写真をタップで拡大。",
      storiesKicker: "動画", storiesTitle: "*Slutz*からライブ。", storiesSub: "バーから届く短い動画。タップして見てね。", watch: "見る",
      nightsKicker: "プロモーション", nightsTitle: "アツい*プロモ*。", nightsSub: "いま開催中のお得な情報。タップで大きく見られます。",
      findKicker: "アクセス", findTitle: "*ソイ6*で会おう。", address: "住所", showMap: "地図を見る", openMaps: "Google マップで開く",
      follow: "パーティーをフォロー", tbc: "確認中", footer: "お酒はほどほどに · 20歳以上 · パタヤ ソイ6"
    },
    zh: {
      introLine: "Soi 6 · 芭提雅 · 20+", enter: "开始派对", skip: "跳过", sound: "声音",
      navBar: "酒吧", navGirls: "美女", navStories: "视频", navNights: "优惠", navFind: "位置",
      altBtn: "你是酒鬼吗？🍺 点我", altBtnOn: "🍺 醉酒模式 开 · 点击关闭", promoBtn: "优惠活动", menuBtn: "菜单", menuTitle: "酒水单", menuNote: "价格单位：泰铢（THB）", openNow: "营业中", closedNow: "已打烊", opensAt: "开门", closesAt: "至", thaiTime: "泰国时间",
      tagline: "Soi 6 最*疯狂*的派对酒吧。",
      heroSub: "霓虹灯、劲爆音乐、冰爽饮品，还有 Soi 6 最可爱的美女们。来打个招呼，留下来一起嗨。",
      ctaGirls: "看看美女", ctaFind: "怎么来",
      barKicker: "酒吧", barTitle: "小酒吧，*大*派对。",
      barLines: ["就在 Soi 6 正中间，芭提雅最适合派对的街。粉蓝霓虹、劲爆音乐、冰爽饮品，还有整条街最可爱的美女。",
                 "坐下来，请美女喝一杯，派对就开始了。每晚好气氛，优惠活动一整周。",
                 "想带她出去？问问吧台的 bar fine。"],
      hours: "营业时间", age: "仅限20岁以上", idTxt: "请携带身份证件",
      girlsKicker: "美女", girlsTitle: "认识我们的*团队*。", girlsSub: "真实的美女，真实的照片，都在酒吧拍摄。点击照片查看大图。",
      storiesKicker: "视频", storiesTitle: "来自 *Slutz* 的现场。", storiesSub: "酒吧现场短视频，点击观看。", watch: "观看",
      nightsKicker: "优惠活动", nightsTitle: "火热*优惠*。", nightsSub: "当前优惠，点击放大观看。",
      findKicker: "位置", findTitle: "*Soi 6* 见。", address: "地址", showMap: "查看地图", openMaps: "在 Google 地图中打开",
      follow: "关注派对", tbc: "待确认", footer: "理性饮酒 · 仅限20岁以上 · 芭提雅 Soi 6"
    },
    th: {
      introLine: "ซอย 6 · พัทยา · 20+", enter: "ไปปาร์ตี้กัน", skip: "ข้าม", sound: "เสียง",
      navBar: "บาร์", navGirls: "สาวๆ", navStories: "วิดีโอ", navNights: "โปรโมชั่น", navFind: "แผนที่",
      altBtn: "คอทองแดงมั้ย? 🍺 กดเลย", altBtnOn: "🍺 โหมดเมา ON · กดเพื่อปิด", promoBtn: "โปรโมชั่น", menuBtn: "เมนู", menuTitle: "เมนูเครื่องดื่ม", menuNote: "ราคาเป็นบาท (THB)", openNow: "เปิดอยู่", closedNow: "ปิด", opensAt: "เปิด", closesAt: "ถึง", thaiTime: "เวลาไทย",
      tagline: "บาร์ปาร์ตี้ที่ *มันส์* ที่สุดในซอย 6",
      heroSub: "นีออน เพลงดัง เครื่องดื่มเย็นๆ และสาวๆ น่ารักที่สุดในซอย 6 แวะมาทักทาย แล้วอยู่ปาร์ตี้กัน",
      ctaGirls: "ดูสาวๆ", ctaFind: "แผนที่",
      barKicker: "บาร์", barTitle: "บาร์เล็ก ปาร์ตี้ *ใหญ่*",
      barLines: ["อยู่กลางซอย 6 ถนนที่ปาร์ตี้มันส์ที่สุดในพัทยา ไฟนีออนชมพูฟ้า เพลงดัง เครื่องดื่มเย็นเจี๊ยบ และสาวๆ น่ารักที่สุดในซอย",
                 "นั่งลง เลี้ยงดริงก์สาวๆ แล้วปาร์ตี้ก็เริ่ม บรรยากาศดีทุกคืน โปรโมชั่นทั้งสัปดาห์",
                 "อยากพาเธอออกไป? ถามบาร์เรื่องบาร์ไฟน์"],
      hours: "เวลาเปิด", age: "20 ปีขึ้นไป", idTxt: "พกบัตรประชาชน",
      girlsKicker: "สาวๆ", girlsTitle: "ทีม *สาวๆ*", girlsSub: "สาวจริง รูปจริง ถ่ายในบาร์ แตะรูปเพื่อดูใหญ่",
      storiesKicker: "วิดีโอ", storiesTitle: "สดจาก *Slutz*", storiesSub: "คลิปสั้นจากในบาร์ แตะเพื่อดู", watch: "ดู",
      nightsKicker: "โปรโมชั่น", nightsTitle: "*โปร* แรงๆ", nightsSub: "โปรโมชั่นตอนนี้ แตะเพื่อดูแบบเต็มจอ",
      findKicker: "แผนที่", findTitle: "เจอกันที่ *ซอย 6*", address: "ที่อยู่", showMap: "ดูแผนที่", openMaps: "เปิดใน Google Maps",
      follow: "ติดตามปาร์ตี้", tbc: "รอยืนยัน", footer: "ดื่มอย่างรับผิดชอบ · 20 ปีขึ้นไป · ซอย 6 พัทยา"
    }
  }
};
