DERSLER.push({
 "id": "kaplumbaga",
 "ad": "Kaplumbağa",
 "seviye": 2,
 "ogren": "Kubbe ve desen",
 "adimlar": [
  {
   "yazi": "Yarım bir daire ve altına düz çizgi: kabuğun yeri.",
   "kilavuz": [
    "M60 270C60 40 320 40 320 270Z"
   ]
  },
  {
   "yazi": "Kabuğun kubbesi ve alt kenarı.",
   "cizgiler": [
    "M60 270C60 40 320 40 320 270",
    "M50 270H330Q330 300 300 300H80Q50 300 50 270"
   ]
  },
  {
   "yazi": "Sağdan uzanan boyun ve kafa.",
   "cizgiler": [
    "M315 230C330 215 325 170 355 165C400 160 405 245 355 250C340 252 332 258 328 270"
   ]
  },
  {
   "yazi": "Göz ve gülümseme.",
   "cizgiler": [
    "M365 183a9 9 0 1 1 -.1 0",
    "M352 222Q368 232 384 218"
   ]
  },
  {
   "yazi": "İki tombul bacak ve kuyruk.",
   "cizgiler": [
    "M95 300V350Q120 365 145 350V300",
    "M235 300V350Q260 365 285 350V300",
    "M50 280L15 295L55 298"
   ]
  },
  {
   "yazi": "Kabuğun ortasına bir altıgen.",
   "cizgiler": [
    "M155 145H225L255 195L225 245H155L125 195Z"
   ]
  },
  {
   "yazi": "Altıgenin köşelerinden kenara çizgiler. Kabuk böyle bölünür.",
   "cizgiler": [
    "M155 145L125 105M225 145L255 105M255 195L313 205M125 195L67 205M155 245L140 270M225 245L240 270"
   ]
  },
  {
   "yazi": "Kılavuz çizgilerini sil.",
   "sil": true
  },
  {
   "yazi": "Altıgeni ve kabuğun alt kısmını gölgele.",
   "golge": [
    "M155 145H225L255 195L225 245H155L125 195Z",
    "M60 270C60 240 64 225 67 205L125 195L140 270Z",
    "M320 270C320 240 316 225 313 205L255 195L240 270Z"
   ]
  }
 ]
});
