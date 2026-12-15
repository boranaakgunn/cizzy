DERSLER.push({
 "id": "sato",
 "ad": "Masal Şatosu",
 "seviye": 5,
 "ogren": "Büyük resmi parçalara bölmek",
 "adimlar": [
  {
   "yazi": "Zor resmin sırrı: önce sadece kutular. Üç kutu, ortadaki en uzun.",
   "kilavuz": [
    "M40 360V190H110V360",
    "M150 360V130H250V360",
    "M290 360V190H360V360",
    "M200 10V390"
   ]
  },
  {
   "yazi": "Zemin çizgisi ve ana kule.",
   "cizgiler": [
    "M10 360H390",
    "M150 360V130H250V360"
   ]
  },
  {
   "yazi": "Sol ve sağ kuleler. Boyları eşit olmalı, kılavuza bak.",
   "cizgiler": [
    "M40 360V190H110V360",
    "M290 360V190H360V360"
   ]
  },
  {
   "yazi": "Kuleleri bağlayan surlar.",
   "cizgiler": [
    "M110 255H150M250 255H290"
   ]
  },
  {
   "yazi": "Surların üstüne dişler.",
   "cizgiler": [
    "M110 255V238H123V255M137 255V238H150V255",
    "M250 255V238H263V255M277 255V238H290V255"
   ]
  },
  {
   "yazi": "Üç sivri çatı.",
   "cizgiler": [
    "M140 130L200 35L260 130Z",
    "M30 190L75 110L120 190Z",
    "M280 190L325 110L370 190Z"
   ]
  },
  {
   "yazi": "Direkler ve rüzgarda dalgalanan bayraklar. Üçü de aynı yöne!",
   "cizgiler": [
    "M200 35V0Q220 -8 235 5T270 5V28Q250 38 235 26T200 25",
    "M75 110V75Q90 67 100 77T125 77V95Q110 103 100 93T75 95",
    "M325 110V75Q340 67 350 77T375 77V95Q360 103 350 93T325 95"
   ]
  },
  {
   "yazi": "Kemerli büyük kapı.",
   "cizgiler": [
    "M170 360V308a30 30 0 0 1 60 0V360Z",
    "M200 278V360",
    "M190 325v10M210 325v10"
   ]
  },
  {
   "yazi": "Ana kulenin pencereleri.",
   "cizgiler": [
    "M170 194V169a9 9 0 0 1 18 0V194Z",
    "M212 194V169a9 9 0 0 1 18 0V194Z",
    "M200 214a18 18 0 1 1 -.1 0",
    "M182 232H218M200 214V268"
   ]
  },
  {
   "yazi": "Yan kulelerin pencereleri.",
   "cizgiler": [
    "M64 262V231a11 11 0 0 1 22 0V262Z",
    "M314 262V231a11 11 0 0 1 22 0V262Z",
    "M75 220V262M64 242H86M325 220V262M314 242H336"
   ]
  },
  {
   "yazi": "Çatılara kiremit: sıra sıra yaylar.",
   "cizgiler": [
    "M163 108q12 14 24 0q12 14 24 0q12 14 25 0M180 75q10 12 20 0q10 12 20 0",
    "M50 168q12 14 25 0q12 14 25 0",
    "M300 168q12 14 25 0q12 14 25 0"
   ]
  },
  {
   "yazi": "Taşlar. Her yere değil, birkaç yere koyman yeter. Göz gerisini tamamlar.",
   "cizgiler": [
    "M70 285h22M78 296h22M50 323h22M58 334h22",
    "M320 285h22M328 296h22M300 323h22M308 334h22"
   ]
  },
  {
   "yazi": "Kapıya inen kıvrımlı yol. Öne geldikçe genişler: buna perspektif denir.",
   "cizgiler": [
    "M175 360C160 375 120 375 90 400",
    "M225 360C225 380 230 385 250 400"
   ]
  },
  {
   "yazi": "Kılavuzları sil.",
   "sil": true
  },
  {
   "yazi": "Güneş soldan geliyor. Her kulenin SAĞ tarafını gölgele.",
   "golge": [
    "M88 190H110V360H88Z",
    "M222 130H250V360H222Z",
    "M338 190H360V360H338Z"
   ]
  },
  {
   "yazi": "Çatıların sağ yarısı da gölgede. Şaton artık üç boyutlu.",
   "golge": [
    "M200 35L260 130H200Z",
    "M75 110L120 190H75Z",
    "M325 110L370 190H325Z"
   ]
  }
 ]
});
