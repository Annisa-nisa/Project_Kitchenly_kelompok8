const initialRecipes = [
  {
    id: '1',
    name: 'Nasi Goreng',
    category: 'Indonesia',
    likes: '120 Like',
    image: require('../../assets/images/nasigoreng.jpg'),
    ingredients:
      '• 2 piring nasi putih\n• 2 siung bawang putih\n• 2 butir telur\n• 100g ayam suwir\n• 1 buah cabai merah\n• 2 sdm kecap manis\n• 1 sdt garam\n• 1/2 sdt gula\n• 1 batang daun bawang\n• minyak untuk menumis',
    steps:
      '1. Panaskan minyak, tumis bawang putih dan cabai hingga harum.\n2. Masukkan ayam suwir, aduk rata.\n3. Pecahkan telur, orak-arik bersama bahan.\n4. Tambahkan nasi putih, kecap manis, garam, gula.\n5. Aduk hingga bumbu merata dan nasi panas.\n6. Taburi daun bawang, sajikan hangat.',
  },
  {
    id: '2',
    name: 'Mie Goreng',
    category: 'Noodles',
    likes: '98 Like',
    image: require('../../assets/images/miegoreng.jpg'),
    ingredients:
      '• 200g mie telur\n• 2 siung bawang putih\n• 1 butir telur\n• 100g ayam atau bakso\n• 2 sdm kecap manis\n• 1 sdm saus tiram\n• 1/2 sdt merica\n• 1 batang kol\n• 1 batang daun bawang\n• minyak untuk menumis',
    steps:
      '1. Rebus mie hingga lunak, tiriskan.\n2. Tumis bawang putih hingga harum.\n3. Masukkan ayam atau bakso, masak hingga berubah warna.\n4. Tambahkan telur, orak-arik bersama bahan.\n5. Masukkan mie, kecap manis, saus tiram, merica, dan kol.\n6. Aduk hingga semua bahan tercampur.\n7. Taburi daun bawang sebelum disajikan.',
  },
  {
    id: '3',
    name: 'Ayam Bakar',
    category: 'Indonesia',
    likes: '210 Like',
    image: require('../../assets/images/ayambakar.jpg'),
    ingredients:
      '• 1 ekor ayam potong\n• 3 sdm kecap manis\n• 2 sdm minyak sayur\n• 1 sdm saus sambal\n• 1 sdt garam\n• 1/2 sdt merica\n• 2 siung bawang putih\n• 1 sdt ketumbar',
    steps:
      '1. Lumuri ayam dengan bumbu kecap, garam, merica, dan bawang putih.\n2. Diamkan minimal 30 menit agar bumbu meresap.\n3. Panggang ayam di atas bara atau teflon hingga matang.\n4. Olesi sisa bumbu saat ayam dibakar agar tidak kering.\n5. Angkat dan sajikan dengan sambal dan nasi hangat.',
  },
  {
    id: '4',
    name: 'Nasi Kebuli',
    category: 'Arab Indonesia',
    likes: '180 Like',
    image: require('../../assets/images/nasikebuli.jpg'),
    ingredients:
      '• 2 cup beras basmati\n• 300g daging kambing\n• 3 siung bawang putih\n• 2 buah tomat\n• 2 sdm minyak samin atau margarin\n• 1 batang serai\n• 2 cm kayu manis\n• 2 cengkeh\n• garam dan merica secukupnya',
    steps:
      '1. Cuci dan tiriskan beras basmati.\n2. Tumis bawang putih, serai, dan rempah hingga harum.\n3. Masukkan daging kambing dan tomat, masak hingga berubah warna.\n4. Tambahkan air dan bumbu, masak hingga daging empuk.\n5. Masukkan beras, aduk rata, lalu masak hingga air menyusut.\n6. Kukus nasi hingga matang dan sajikan dengan pelengkap.',
  },
  {
    id: '5',
    name: 'Timpan',
    category: 'Indonesia',
    likes: '130 Like',
    image: require('../../assets/images/timpan.jpg'),
    ingredients:
      '• 250g daging sapi cincang\n• 2 siung bawang putih\n• 1 buah bawang bombay\n• 2 sdm minyak zaitun\n• 1 sdt jintan bubuk\n• 1/2 sdt ketumbar bubuk\n• garam dan merica secukupnya\n• 1 genggam kismis (opsional)',
    steps:
      '1. Tumis bawang putih dan bawang bombay hingga harum.\n2. Masukkan daging cincang, masak hingga berubah warna.\n3. Tambahkan jintan, ketumbar, garam, merica, dan kismis.\n4. Aduk rata sampai bumbu meresap.\n5. Sajikan timpan hangat sebagai lauk atau isian nasi.',
  },
  {
    id: '6',
    name: 'Ikan Bakar',
    category: 'Indonesia',
    likes: '150 Like',
    image: require('../../assets/images/ikan bakar.jpg'),
    ingredients:
      '• 1 ekor ikan kakap atau gurame\n• 2 sdm kecap manis\n• 2 sdm sambal terasi\n• 2 siung bawang putih\n• 1 sdt gula merah\n• 1 sdt garam\n• 2 sdm minyak goreng',
    steps:
      '1. Bersihkan ikan, buat sayatan pada daging.\n2. Haluskan bawang putih, garam, gula merah, dan sambal terasi.\n3. Lumuri ikan dengan bumbu dan kecap manis.\n4. Diamkan 20 menit agar bumbu meresap.\n5. Bakar ikan hingga matang sambil dioles sisa bumbu.\n6. Sajikan dengan lalapan dan sambal.',
  },
];

export default initialRecipes;
