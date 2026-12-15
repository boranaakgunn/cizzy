DERSLER.push({
 "id": "tren",
 "ad": "Sonsuza Giden Ray",
 "seviye": 6,
 "ogren": "Tek kaçış noktası",
 "adimlar": [
  {
   "yazi": "Ufuk çizgisi ve üstüne bir nokta. Buna kaçış noktası denir: uzağa giden her şey oraya koşar.",
   "kilavuz": [
    "M0 160H400",
    "M200 155a5 5 0 1 1 -.1 0"
   ]
  },
  {
   "yazi": "Noktadan aşağıya iki ışın çek.",
   "kilavuz": [
    "M200 160L70 395",
    "M200 160L330 395"
   ]
  },
  {
   "yazi": "Işınların üstünden geç: rayların ta kendisi.",
   "cizgiler": [
    "M70 395L195 169",
    "M330 395L205 169"
   ]
  },
  {
   "yazi": "Traversler. Dikkat: uzaklaştıkça hem kısalır hem birbirine yaklaşır.",
   "cizgiler": [
    "M42 386L358 386M63 355L337 355M83 327L317 327M101 301L299 301M118 278L282 278M132 256L268 256M146 238L254 238M157 221L243 221M167 207L233 207M175 195L225 195"
   ]
  },
  {
   "yazi": "Ufka dağlar.",
   "cizgiler": [
    "M0 160L55 85L95 130L150 50L200 125L255 40L310 120L350 75L400 160",
    "M0 160H400"
   ]
  },
  {
   "yazi": "Dağların arasına güneş.",
   "cizgiler": [
    "M203 36a26 26 0 1 1 -.1 0"
   ]
  },
  {
   "yazi": "Sağa elektrik direkleri. En öndeki dev, en arkadaki minicik.",
   "cizgiler": [
    "M385 330L385 68M348 99L422 99M320 270L320 100M296 121L344 121M278 231L278 121M262 135L293 135M250 206L250 135M240 143L260 143M231 189L231 144M225 149L238 149"
   ]
  },
  {
   "yazi": "Sola otlar. Onlar da uzaklaştıkça küçülsün.",
   "cizgiler": [
    "M15 370l8 -55l10 55l10 -70l12 70l8 -50l8 50M60 275l5 -32l7 32l7 -42l8 42l5 -28l5 28M112 215l3 -18l4 18l4 -25l5 25"
   ]
  },
  {
   "yazi": "Gökyüzüne kuşlar.",
   "cizgiler": [
    "M55 40q12 -15 24 0q12 -15 24 0M320 25q9 -11 18 0q9 -11 18 0"
   ]
  },
  {
   "yazi": "Kılavuz çizgilerini sil.",
   "sil": true
  },
  {
   "yazi": "Dağların sağ yamaçları gölgede.",
   "golge": [
    "M55 85L95 130L75 160H55Z",
    "M150 50L200 125L185 160H150Z",
    "M255 40L310 120L290 160H255Z",
    "M350 75L400 160H350Z"
   ]
  }
 ]
});
