DERSLER.push({
 "id": "oda",
 "ad": "Rüya Odası",
 "seviye": 6,
 "ogren": "Bir kutunun içine bakmak",
 "adimlar": [
  {
   "yazi": "Ortaya bir dikdörtgen: odanın arka duvarı. Tam içine kaçış noktası.",
   "kilavuz": [
    "M110 105L290 105L290 265L110 265Z",
    "M200 180a5 5 0 1 1 -.1 0"
   ]
  },
  {
   "yazi": "Noktadan dört köşeye ve dışarı doğru ışınlar.",
   "kilavuz": [
    "M200 185L-7 1",
    "M200 185L407 1",
    "M200 185L407 369",
    "M200 185L-7 369"
   ]
  },
  {
   "yazi": "Arka duvar.",
   "cizgiler": [
    "M110 105L290 105L290 265L110 265Z"
   ]
  },
  {
   "yazi": "Işınların üstünden geç: tavan, iki duvar ve zemin ortaya çıktı.",
   "cizgiler": [
    "M110 105L0 7",
    "M290 105L400 7",
    "M290 265L400 394",
    "M110 265L0 394"
   ]
  },
  {
   "yazi": "Arka duvara büyük bir pencere.",
   "cizgiler": [
    "M150 130L250 130L250 205L150 205Z",
    "M200 130V205M150 167H250"
   ]
  },
  {
   "yazi": "Pencereden görünen ay ve yıldızlar.",
   "cizgiler": [
    "M228 140a14 14 0 1 0 14 22a17 17 0 0 1 -14 -22",
    "M165 145v12M159 151h12M180 185v10M175 190h10"
   ]
  },
  {
   "yazi": "Perdeler.",
   "cizgiler": [
    "M140 120C158 165 130 195 142 225H125V120Z",
    "M260 120C242 165 270 195 258 225H275V120Z"
   ]
  },
  {
   "yazi": "Zemin tahtaları. Hepsi aynı noktaya gidiyor.",
   "cizgiler": [
    "M66 400L150 265M133 400L175 265M200 400L200 265M267 400L225 265M334 400L250 265"
   ]
  },
  {
   "yazi": "Sol duvara raf ve kitaplar. Rafın çizgileri de noktaya bakar.",
   "cizgiler": [
    "M15 150L93 165",
    "M15 162L93 172",
    "M15 150L15 162",
    "M22 151L22 99L33 104L33 153M37 154L37 106L47 111L47 156M52 157L52 113L62 118L62 159M67 160L67 120L77 125L77 162"
   ]
  },
  {
   "yazi": "Sağ duvara bir kapı. Uzak kenarı daha kısa!",
   "cizgiler": [
    "M376 369L376 106L316 133L316 306",
    "M322 240a5 5 0 1 1 -.1 0"
   ]
  },
  {
   "yazi": "Ortaya oval bir halı ve tavandan sarkan lamba.",
   "cizgiler": [
    "M200 310a95 32 0 1 1 -.1 0",
    "M200 325a60 19 0 1 1 -.1 0",
    "M200 0V55M168 85L185 55H215L232 85Z"
   ]
  },
  {
   "yazi": "Kılavuz çizgilerini sil.",
   "sil": true
  },
  {
   "yazi": "Lamba açık: köşeler loş kalır. Tavanı ve sağ duvarı gölgele.",
   "golge": [
    "M0 7L110 105L290 105L400 7L400 0L0 0Z",
    "M290 105L290 265L316 306L316 133Z"
   ]
  }
 ]
});
