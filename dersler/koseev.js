DERSLER.push({
 "id": "koseev",
 "ad": "Köşedeki Ev",
 "seviye": 6,
 "ogren": "İki kaçış noktası",
 "adimlar": [
  {
   "yazi": "Bu sefer iki kaçış noktası var, ikisi de kağıdın dışında. Ufku çiz ve evin bize en yakın köşesini dik bir çizgiyle koy.",
   "kilavuz": [
    "M0 190H400",
    "M190 140V370"
   ]
  },
  {
   "yazi": "Köşenin üstünden ve altından iki yana ışınlar. Sola gidenler solda, sağa gidenler sağda buluşacak.",
   "kilavuz": [
    "M60 176L190 170L355 177",
    "M60 297L190 340L355 287"
   ]
  },
  {
   "yazi": "En yakın köşe.",
   "cizgiler": [
    "M190 170L190 340"
   ]
  },
  {
   "yazi": "Sol duvar.",
   "cizgiler": [
    "M190 170L60 176L60 297L190 340"
   ]
  },
  {
   "yazi": "Sağ duvar, daha uzun.",
   "cizgiler": [
    "M190 170L355 177L355 287L190 340"
   ]
  },
  {
   "yazi": "Sol duvarın üstüne üçgen çatı alnı.",
   "cizgiler": [
    "M60 176L122 62L190 170"
   ]
  },
  {
   "yazi": "Çatının sırtı ve sağ kenarı. Sırt da sağdaki noktaya gider.",
   "cizgiler": [
    "M122 62L310 107L355 177"
   ]
  },
  {
   "yazi": "Baca.",
   "cizgiler": [
    "M235 88L235 40L268 46L268 93",
    "M250 25C232 25 272 18 258 2"
   ]
  },
  {
   "yazi": "Kapı, ön duvara.",
   "cizgiler": [
    "M225 231L265 227L265 316L225 329Z",
    "M256 282a4 4 0 1 1 -.1 0"
   ]
  },
  {
   "yazi": "İki pencere sağa, bir pencere sola.",
   "cizgiler": [
    "M285 208L335 206L335 247L285 255Z",
    "M95 212L155 215L155 273L95 261Z"
   ]
  },
  {
   "yazi": "Kapıdan çıkan yol ve bir ağaç.",
   "cizgiler": [
    "M228 340C220 365 180 375 160 400",
    "M265 345C270 370 265 385 275 400",
    "M372 330V255",
    "M372 178a42 42 0 1 1 -.1 0"
   ]
  },
  {
   "yazi": "Kılavuz çizgilerini sil.",
   "sil": true
  },
  {
   "yazi": "Işık sağdan geliyor: sol duvar komple gölgede.",
   "golge": [
    "M60 176L122 62L190 170L190 340L60 297Z"
   ]
  },
  {
   "yazi": "Çatı ve evin yere düşen gölgesi.",
   "golge": [
    "M122 62L310 107L355 177L190 170Z",
    "M60 297L190 340L120 385L20 345Z"
   ]
  }
 ]
});
