DERSLER.push({
 "id": "panda",
 "ad": "Panda",
 "seviye": 2,
 "ogren": "Açık ve koyu alanlar",
 "adimlar": [
  {
   "yazi": "Hafifçe: daire ve artı.",
   "kilavuz": [
    "M200 80a130 130 0 1 1 -.1 0",
    "M200 80V340",
    "M70 210H330"
   ]
  },
  {
   "yazi": "Kafa, yanaklar biraz tombul.",
   "cizgiler": [
    "M200 85C310 85 345 165 340 230C335 310 280 345 200 345C120 345 65 310 60 230C55 165 90 85 200 85"
   ]
  },
  {
   "yazi": "İki yuvarlak kulak.",
   "cizgiler": [
    "M105 118C40 110 45 20 115 35C155 45 155 80 145 97",
    "M295 118C360 110 355 20 285 35C245 45 245 80 255 97"
   ]
  },
  {
   "yazi": "Göz lekeleri: eğik iki oval.",
   "cizgiler": [
    "M165 170C110 150 80 250 130 260C175 265 195 195 165 170",
    "M235 170C290 150 320 250 270 260C225 265 205 195 235 170"
   ]
  },
  {
   "yazi": "Lekelerin içine gözler.",
   "cizgiler": [
    "M148 186a19 19 0 1 1 -.1 0",
    "M252 186a19 19 0 1 1 -.1 0",
    "M154 192a7 7 0 1 1 -.1 0",
    "M258 192a7 7 0 1 1 -.1 0"
   ]
  },
  {
   "yazi": "Burun ve ağız.",
   "cizgiler": [
    "M180 270Q200 255 220 270Q200 295 180 270",
    "M200 284V300Q180 320 160 302M200 300Q220 320 240 302"
   ]
  },
  {
   "yazi": "Kılavuz çizgilerini sil.",
   "sil": true
  },
  {
   "yazi": "Kulakları koyu yap.",
   "golge": [
    "M105 118C40 110 45 20 115 35C155 45 155 80 145 97Q120 100 105 118Z",
    "M295 118C360 110 355 20 285 35C245 45 245 80 255 97Q280 100 295 118Z"
   ]
  },
  {
   "yazi": "Göz lekelerini de. Pandayı panda yapan bu!",
   "golge": [
    "M165 170C110 150 80 250 130 260C175 265 195 195 165 170Z",
    "M235 170C290 150 320 250 270 260C225 265 205 195 235 170Z"
   ]
  }
 ]
});
