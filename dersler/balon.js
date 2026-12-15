DERSLER.push({
 "id": "balon",
 "ad": "Sıcak Hava Balonu",
 "seviye": 3,
 "ogren": "Küreye hacim vermek",
 "adimlar": [
  {
   "yazi": "Büyük bir daire ve ortadan dikey çizgi.",
   "kilavuz": [
    "M200 15a135 135 0 1 1 -.1 0",
    "M200 0V395"
   ]
  },
  {
   "yazi": "Balonun dış hattı: daire, altta huni gibi daralır.",
   "cizgiler": [
    "M165 305C130 265 65 225 65 145C65 -30 335 -30 335 145C335 225 270 265 235 305Z"
   ]
  },
  {
   "yazi": "Ortadaki iki dilim çizgisi. Düz değil, balonun şişkinliğini takip ederler.",
   "cizgiler": [
    "M200 15C125 70 125 220 185 305",
    "M200 15C275 70 275 220 215 305"
   ]
  },
  {
   "yazi": "Kenarlara birer dilim daha.",
   "cizgiler": [
    "M200 15C65 30 60 210 175 305",
    "M200 15C335 30 340 210 225 305"
   ]
  },
  {
   "yazi": "İpler.",
   "cizgiler": [
    "M168 305L172 340M232 305L228 340M190 305L190 340M210 305L210 340"
   ]
  },
  {
   "yazi": "Sepet ve hasır örgüsü.",
   "cizgiler": [
    "M160 340H240L232 395H168Z",
    "M163 358H237M166 377H234M185 340V395M215 340V395"
   ]
  },
  {
   "yazi": "Gökyüzüne iki bulut.",
   "cizgiler": [
    "M15 300C0 265 45 250 58 275C70 245 115 260 108 295C125 300 122 325 100 325H25C0 325 -5 305 15 300",
    "M300 340C290 310 330 300 342 322C360 295 400 315 390 345C405 350 402 372 380 372H310C285 372 282 345 300 340"
   ]
  },
  {
   "yazi": "Kılavuz çizgilerini sil.",
   "sil": true
  },
  {
   "yazi": "Işık soldan: en sağdaki dilim en koyu.",
   "golge": [
    "M200 15C335 30 340 210 225 305L235 305C270 265 335 225 335 145C335 50 275 15 200 15Z"
   ]
  },
  {
   "yazi": "Onun yanındaki bir ton açık, sepetin sağı da gölgede.",
   "golge": [
    "M200 15C275 70 275 220 215 305H225C340 210 335 30 200 15Z",
    "M215 340H240L232 395H215Z"
   ]
  }
 ]
});
