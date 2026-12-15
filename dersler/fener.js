DERSLER.push({
 "id": "fener",
 "ad": "Deniz Feneri",
 "seviye": 5,
 "ogren": "Silindir ve ışık",
 "adimlar": [
  {
   "yazi": "Ortadan dikey çizgi ve uzun bir yamuk.",
   "kilavuz": [
    "M200 5V390",
    "M150 330L170 110H230L250 330Z"
   ]
  },
  {
   "yazi": "Kule: yukarı doğru incelir.",
   "cizgiler": [
    "M150 330L170 120M250 330L230 120"
   ]
  },
  {
   "yazi": "Balkon ve korkulukları.",
   "cizgiler": [
    "M145 120H255V104H145Z",
    "M155 104V82H245V104M175 82V104M200 82V104M225 82V104"
   ]
  },
  {
   "yazi": "Fener odası ve kubbe çatısı.",
   "cizgiler": [
    "M172 82V45H228V82M190 45V82M210 45V82",
    "M160 45Q200 -10 240 45Z",
    "M200 17V2"
   ]
  },
  {
   "yazi": "Kuleyi saran bantlar. Düz değil eğri! Silindir olduğunu bu anlatır.",
   "cizgiler": [
    "M166 175Q200 190 234 175M163 210Q200 226 237 210",
    "M157 265Q200 283 243 265M154 300Q200 319 246 300"
   ]
  },
  {
   "yazi": "Kapı ve pencere.",
   "cizgiler": [
    "M185 368V342a15 15 0 0 1 30 0V368Z",
    "M188 156V142a12 12 0 0 1 24 0V156Z"
   ]
  },
  {
   "yazi": "Üstüne durduğu kayalar.",
   "cizgiler": [
    "M150 330C100 320 75 350 55 368C25 365 10 385 5 398M250 330C300 315 330 345 345 360C375 355 390 378 396 398M150 330V368H250V330",
    "M75 385L105 360L130 378M275 375L300 350L330 380"
   ]
  },
  {
   "yazi": "İki yana açılan ışık huzmeleri.",
   "cizgiler": [
    "M172 55L5 5M172 72L5 115M228 55L395 5M228 72L395 115"
   ]
  },
  {
   "yazi": "Uzakta martılar.",
   "cizgiler": [
    "M60 185q15 -18 30 0q15 -18 30 0M300 215q12 -15 24 0q12 -15 24 0M320 165q9 -11 18 0q9 -11 18 0"
   ]
  },
  {
   "yazi": "Kılavuz çizgilerini sil.",
   "sil": true
  },
  {
   "yazi": "Bantları koyulaştır: kırmızı-beyaz fener gibi.",
   "golge": [
    "M166 175Q200 190 234 175L237 210Q200 226 163 210Z",
    "M157 265Q200 283 243 265L246 300Q200 319 154 300Z",
    "M160 45Q200 -10 240 45Z"
   ]
  },
  {
   "yazi": "Son olarak kulenin sağ kenarı boydan boya gölge.",
   "golge": [
    "M215 122H230L250 330H222Z"
   ]
  }
 ]
});
