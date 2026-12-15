DERSLER.push({
 "id": "goz",
 "ad": "Gerçekçi Göz",
 "seviye": 5,
 "ogren": "Işık, gölge ve doku",
 "adimlar": [
  {
   "yazi": "Hafifçe geniş bir badem ve ortasından iki eksen.",
   "kilavuz": [
    "M45 210C120 95 280 95 360 195C280 290 130 300 45 210",
    "M25 205H380",
    "M200 90V300"
   ]
  },
  {
   "yazi": "Üst göz kapağı. İç köşe biraz aşağıda, dış köşe biraz yukarıda.",
   "cizgiler": [
    "M45 210C120 95 280 95 360 195"
   ]
  },
  {
   "yazi": "Alt kapak daha düz bir eğri.",
   "cizgiler": [
    "M360 195C280 290 130 300 45 210"
   ]
  },
  {
   "yazi": "İç köşedeki minik pembe kısım: gözyaşı pınarı.",
   "cizgiler": [
    "M82 215C95 190 108 205 100 228"
   ]
  },
  {
   "yazi": "İris. Tam daire değil: üstünü göz kapağı keser!",
   "cizgiler": [
    "M150 134C110 165 115 255 200 270C285 255 290 165 250 130"
   ]
  },
  {
   "yazi": "Göz bebeği, tam merkeze.",
   "cizgiler": [
    "M200 168a32 32 0 1 1 -.1 0"
   ]
  },
  {
   "yazi": "Işık yansıması. Buraya asla karalama yapma, beyaz kalacak. Gözü canlı yapan şey bu.",
   "cizgiler": [
    "M228 155a17 17 0 1 1 -.1 0",
    "M172 225a7 7 0 1 1 -.1 0"
   ]
  },
  {
   "yazi": "İrisin dokusu: bebekten dışarı doğru bisiklet teli gibi ince çizgiler.",
   "cizgiler": [
    "M240 200L262 200M239 209L260 214M236 217L256 227M231 225L248 239M225 231L239 248M217 236L227 256M209 239L214 260M200 240L200 262M191 239L186 260M183 236L173 256M175 231L161 248M169 225L152 239M164 217L144 227M161 209L140 214M160 200L138 200M161 191L140 186M164 183L144 173M169 175L152 161M175 169L161 152M183 164L173 144M191 161L186 140M200 160L200 138M209 161L214 140M217 164L227 144M225 169L239 152M231 175L248 161M236 183L256 173M239 191L260 186"
   ]
  },
  {
   "yazi": "Aralarına daha kısa teller. Hepsi aynı boyda olursa sahte durur.",
   "cizgiler": [
    "M246 205L254 206M243 215L251 218M239 224L246 229M233 233L238 238M224 239L229 246M215 243L218 251M205 246L206 254M195 246L194 254M185 243L182 251M176 239L171 246M167 233L162 238M161 224L154 229M157 215L149 218M154 205L146 206M154 195L146 194M157 185L149 182M161 176L154 171M167 167L162 162M176 161L171 154M185 157L182 149M195 154L194 146M205 154L206 146M215 157L218 149M224 161L229 154M233 167L238 162M239 176L246 171M243 185L251 182M246 195L254 194"
   ]
  },
  {
   "yazi": "Kapak kıvrımı: üst kapağın üstüne, ona paralel.",
   "cizgiler": [
    "M55 170C130 45 290 45 365 150"
   ]
  },
  {
   "yazi": "Üst kirpikler. Kökten başla, uca doğru kalemi kaldırarak savur.",
   "cizgiler": [
    "M57 194Q36 158 16 146M75 174Q57 138 40 126M95 157Q80 121 66 109M117 144Q105 108 94 96M140 134Q131 98 123 86M164 127Q159 91 154 79M188 123Q187 87 185 75M213 122Q215 86 217 74M238 124Q243 88 248 76M262 130Q270 94 279 82M285 138Q297 102 309 90M308 149Q323 113 338 101M329 164Q347 128 365 116M348 181Q368 145 389 133"
   ]
  },
  {
   "yazi": "Alt kirpikler kısa ve seyrek.",
   "cizgiler": [
    "M115 258l-8 22M160 273l-4 25M210 275l3 26M260 265l10 24M305 245l15 20"
   ]
  },
  {
   "yazi": "Kaş: tek çizgi değil, aynı yöne yatan kıllar.",
   "cizgiler": [
    "M60 55l25 -20M79 50l25 -18M98 45l25 -16M117 41l25 -14M136 36l25 -12M155 33l25 -10M174 30l25 -8M193 27l25 -6M212 26l25 -4M231 25l25 -2M250 25l25 0M269 26l25 2M288 28l25 4M307 30l25 6M326 33l25 8M345 37l25 10"
   ]
  },
  {
   "yazi": "Kılavuzları sil.",
   "sil": true
  },
  {
   "yazi": "Birinci ton: göz bebeğini koyulaştır.",
   "golge": [
    "M200 168a32 32 0 1 1 -.1 0",
    "M200 168a32 32 0 1 1 -.1 0",
    "M200 168a32 32 0 1 1 -.1 0"
   ]
  },
  {
   "yazi": "İkinci ton: üst kapağın gölgesi gözün üstüne düşer.",
   "golge": [
    "M80 175C150 105 260 105 330 170C260 160 140 160 80 175Z",
    "M130 148C170 125 230 125 270 148C250 185 150 185 130 148Z"
   ]
  },
  {
   "yazi": "Son ton: göz akının köşeleri. Göz düz değil top gibi, kenarlar karanlıkta kalır.",
   "golge": [
    "M45 210C65 185 90 165 120 150C95 190 95 225 120 260C90 250 65 232 45 210Z",
    "M360 195C335 165 310 150 285 138C310 180 310 220 285 253C315 237 340 220 360 195Z"
   ]
  }
 ]
});
