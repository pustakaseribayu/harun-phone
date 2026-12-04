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
    "pic": "https://images.pexels.com/photos/12302690/pexels-photo-12302690.jpeg?auto=compress&cs=tinysrgb&w=400",
    "pic_idea": "Gambar langit biru / gambar makanan / gambar kereta / gambar random",
    "bio": "I’m a chef now 🧑‍🍳\nFighter and Survivor 💪",
    "followers": 402,
    "following": 156,
    "highlights": [   // the circles under the bio
      {"title": "Ibu 👮 Baba 🧑‍💻", "cover": "", "frames": [
        {"text": "", "img": "https://images.pexels.com/photos/8121675/pexels-photo-8121675.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar Harun dengan Ibu & Baba spend time"},
        {"text": "", "img": "https://images.pexels.com/photos/5813807/pexels-photo-5813807.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar zoo / taman"},
        {"text": "", "img": "https://images.pexels.com/photos/26180636/pexels-photo-26180636.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar duit raya"},
        {"text": "", "img": "https://images.pexels.com/photos/29899929/pexels-photo-29899929.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar salam-salam"},
      ]},
      {"title": "Adik", "cover": "", "frames": [
        {"text": "Besar dah budak sorang ni", "img": "https://images.pexels.com/photos/18478256/pexels-photo-18478256.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar rangkul bahu"},
        {"text": "", "img": "https://images.pexels.com/photos/31496257/pexels-photo-31496257.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar uni (ikut Anggun hantar Bulan)"},
        {"text": "", "img": "https://images.pexels.com/photos/19261525/pexels-photo-19261525.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar bulan di langit"},
        {"text": "", "img": "https://images.pexels.com/photos/6930438/pexels-photo-6930438.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar chat Harun dengan Bulan"},
      ]},
      {"title": "My car", "cover": "", "frames": [
        {"text": "Ambil kunci", "img": "https://images.pexels.com/photos/30936508/pexels-photo-30936508.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar kereta"},
        {"text": "Bulan excited betul", "img": "https://images.pexels.com/photos/31590204/pexels-photo-31590204.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar stereng / dalam kereta / bulan di tingkap"},
        {"text": "", "img": "https://images.pexels.com/photos/9381777/pexels-photo-9381777.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar barang-barang di seat sebelah"},
      ]},
      {"title": "Chef in Action", "cover": "", "frames": [
        {"text": "", "img": "https://images.pexels.com/photos/37339493/pexels-photo-37339493.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar makanan yang Harun masak (bekal, restoran, masak sendiri)"},
      ]},
    ]
  },

  // ---------- STORIES (the ring around the profile picture) ----------
  stories: [
    {"text": "Full house harini", "img": "https://images.pexels.com/photos/37539842/pexels-photo-37539842.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar order / topi chef / apron / masakan banyak", "time": "7h"},
    {"text": "FINALLY HABIS SHIFT", "img": "https://images.pexels.com/photos/5962471/pexels-photo-5962471.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar tangan di stereng / dalam kereta waktu malam", "time": "1h"},
  ],

  // ---------- POSTS (newest first) ----------
  posts: [
    {
      "img": "https://images.pexels.com/photos/17406787/pexels-photo-17406787.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar buku lusuh warna biru nila",
      "caption": "📘🩵",
      "time": "3 days ago",
      "likes": ["nuha"], "extra": 87,
      "comments": [
        {"by": "anggun", "t": "Kenangan 🥹", "time": "3d"},
        {"by": "nuha", "t": "saya pun ada saya punya lagi :’)", "time": "3d"},
      ]
    },
    {
      "img": "https://images.pexels.com/photos/41063412/pexels-photo-41063412.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar mereka berenam spend time (dinner, picnic, arked, kuliah…)",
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
      "img": "https://images.pexels.com/photos/11234774/pexels-photo-11234774.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar kereta baru Harun",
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
      "img": "https://images.pexels.com/photos/8892598/pexels-photo-8892598.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar makanan",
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
