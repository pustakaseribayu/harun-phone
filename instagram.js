/* =====================================================================
   HARUN'S INSTAGRAM  (@harunila_)
   This one file is shown on ALL SIX phones. Edit it here only, once.

   ADDING A PICTURE
   1. Upload the picture into this repository (Add file > Upload files).
      Name it simply, all lowercase, no spaces, e.g. rendang.jpg
   2. Find the empty  "img": ""  next to the "idea" that describes it.
   3. Type the name inside the quotes:  "img": "rendang.jpg"
   4. Commit changes. Wait 2 minutes. All six phones update.
   Profile picture goes in "pic". A highlight circle uses its first picture
   automatically ("cover" only if you want a different one).

   "idea" is a note for you. Readers never see it.
   ===================================================================== */

PSB_IG("harun", {

  // ---------- PROFILE ----------
  user: {
    "handle": "harunila_",
    "name": "Harun",
    "pic": "",
    "pic_idea": "Gambar langit biru / gambar makanan / gambar kereta / gambar random",
    "bio": "I’m a chef now 🧑‍🍳\nFighter and Survivor 💪",
    "followers": 402,
    "following": 156,
    "highlights": [   // the circles under the bio
      {"title": "Ibu 👮 Baba 🧑‍💻", "cover": "", "frames": [
        {"text": "", "img": "", "idea": "Gambar Harun dengan Ibu & Baba spend time"},
        {"text": "", "img": "", "idea": "Gambar zoo / taman"},
        {"text": "", "img": "", "idea": "Gambar duit raya"},
        {"text": "", "img": "", "idea": "Gambar salam-salam"},
      ]},
      {"title": "Adik", "cover": "", "frames": [
        {"text": "Besar dah budak sorang ni", "img": "", "idea": "Gambar rangkul bahu"},
        {"text": "", "img": "", "idea": "Gambar uni (ikut Anggun hantar Bulan)"},
        {"text": "", "img": "", "idea": "Gambar bulan di langit"},
        {"text": "", "img": "", "idea": "Gambar chat Harun dengan Bulan"},
      ]},
      {"title": "My car", "cover": "", "frames": [
        {"text": "Ambil kunci", "img": "", "idea": "Gambar kereta"},
        {"text": "Bulan excited betul", "img": "", "idea": "Gambar stereng / dalam kereta / bulan di tingkap"},
        {"text": "", "img": "", "idea": "Gambar barang-barang di seat sebelah"},
      ]},
      {"title": "Chef in Action", "cover": "", "frames": [
        {"text": "", "img": "", "idea": "Gambar makanan yang Harun masak (bekal, restoran, masak sendiri)"},
      ]},
    ]
  },

  // ---------- STORIES (the ring around the profile picture) ----------
  stories: [
    {"text": "Full house harini", "img": "", "idea": "Gambar order / topi chef / apron / masakan banyak", "time": "7h"},
    {"text": "FINALLY HABIS SHIFT", "img": "", "idea": "Gambar tangan di stereng / dalam kereta waktu malam", "time": "1h"},
  ],

  // ---------- POSTS (newest first) ----------
  posts: [
    {
      "img": "",   "idea": "Gambar buku lusuh warna biru nila",
      "caption": "📘🩵",
      "time": "3 days ago",
      "likes": ["nuha"], "extra": 87,
      "comments": [
        {"by": "anggun", "t": "Kenangan 🥹", "time": "3d"},
        {"by": "nuha", "t": "saya pun ada saya punya lagi :’)", "time": "3d"},
      ]
    },
    {
      "img": "",   "idea": "Gambar mereka berenam spend time (dinner, picnic, arked, kuliah…)",
      "caption": "Rindu",
      "time": "2 weeks ago",
      "likes": ["atul"], "extra": 105,
      "comments": [
        {"by": "bulan", "t": "Awwww", "time": "2w"},
        {"by": "jebat", "t": "🤮", "time": "2w"},
        {"by": "atul", "t": "@jebat.f_mutiara 😠", "time": "2w"},
        {"by": "harun", "t": "@jebat.f_mutiara ayokkk, atul marah", "time": "2w"},
      ]
    },
    {
      "img": "",   "idea": "Gambar kereta baru Harun",
      "caption": "Aku punya 🚘",
      "time": "4 weeks ago",
      "likes": ["anggun"], "extra": 99,
      "comments": [
        {"by": "anggun", "t": "Bawa kereta tu hati-hati", "time": "4w"},
        {"by": "jebat", "t": "👏", "time": "4w"},
        {"by": "bulan", "t": "Tak sabar nak naik kereta abang Harun nanti", "time": "4w"},
        {"by": "nuha", "t": "YEAYYY", "time": "4w"},
        {"by": "atul", "t": "Lawa", "time": "4w"},
      ]
    },
    {
      "img": "",   "idea": "Gambar makanan",
      "caption": "POV: Your future husband is a chef",
      "time": "2 months ago",
      "likes": ["nuha"], "extra": 222,
      "comments": [
        {"by": "nuha", "t": "ada target audience ke ni? 👀", "time": "8w"},
        {"by": "jebat", "t": "Cringe", "time": "8w"},
        {"by": "atul", "t": "👁️👄👁️", "time": "8w"},
      ]
    },
  ]
});
