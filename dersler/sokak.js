DERSLER.push({
 "id": "sokak",
 "ad": "Lambalı Sokak",
 "seviye": 6,
 "ogren": "Derinlik",
 "adimlar": [
  {
   "yazi": "Ufuk, kaçış noktası ve yolun iki ışını.",
   "kilavuz": [
    "M0 215H400",
    "M200 210a5 5 0 1 1 -.1 0",
    "M200 215L70 400",
    "M200 215L330 400"
   ]
  },
  {
   "yazi": "Kaldırımların kenarları.",
   "cizgiler": [
    "M70 400L191 228",
    "M330 400L209 228"
   ]
  },
  {
   "yazi": "Soldaki ilk bina. Üst ve alt çizgisi noktaya gidiyor.",
   "cizgiler": [
    "M0 400L0 0L76 82L76 330Z"
   ]
  },
  {
   "yazi": "Soldaki ikinci bina, daha uzakta, daha küçük.",
   "cizgiler": [
    "M76 330L76 125L144 174L144 267Z"
   ]
  },
  {
   "yazi": "Sağdaki iki bina.",
   "cizgiler": [
    "M400 400L400 50L316 119L316 322Z",
    "M316 322L316 90L250 161L250 261Z"
   ]
  },
  {
   "yazi": "Ön binaların pencereleri.",
   "cizgiler": [
    "M14 248L14 178L34 182L34 244Z",
    "M14 131L14 62L34 78L34 140Z",
    "M46 242L46 184L66 188L66 238Z",
    "M46 146L46 88L66 104L66 155Z",
    "M384 256L384 192L362 195L362 251Z",
    "M384 155L384 91L362 106L362 162Z",
    "M350 249L350 196L328 199L328 244Z",
    "M350 166L350 114L328 129L328 173Z"
   ]
  },
  {
   "yazi": "Arkadaki binaların pencereleri. Küçücük.",
   "cizgiler": [
    "M90 245L90 210L108 210L108 240Z",
    "M90 190L90 154L108 164L108 194Z",
    "M118 238L118 211L136 212L136 233Z",
    "M118 197L118 170L136 180L136 201Z",
    "M304 233L304 194L286 198L286 230Z",
    "M304 168L304 129L286 144L286 176Z",
    "M276 228L276 200L258 203L258 225Z",
    "M276 181L276 152L258 167L258 189Z"
   ]
  },
  {
   "yazi": "Sokak lambaları: üç tane, gittikçe küçülen.",
   "cizgiler": [
    "M108 378L108 189M108 161a14 14 0 1 1 -.1 0M142 317L142 198M142 182a8 8 0 1 1 -.1 0M164 278L164 205M164 195a5 5 0 1 1 -.1 0"
   ]
  },
  {
   "yazi": "Yolun ortasına kesik çizgiler. Önde uzun, arkada kısa.",
   "cizgiler": [
    "M200 400L200 363",
    "M200 341L200 311",
    "M200 295L200 274",
    "M200 261L200 248"
   ]
  },
  {
   "yazi": "Kılavuz çizgilerini sil.",
   "sil": true
  },
  {
   "yazi": "Güneş soldan: sağdaki binalar ışıkta, soldakiler gölgede.",
   "golge": [
    "M0 400L0 0L76 82L76 330Z",
    "M76 330L76 125L144 174L144 267Z"
   ]
  }
 ]
});
