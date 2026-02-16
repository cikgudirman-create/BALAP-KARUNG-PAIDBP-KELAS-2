// ==========================================
// BANK SOAL PAI & BP 
// 3 OPSI (A, B, C)
// KUNCI DIACAK OTOMATIS - FIX TOTAL
// ==========================================

function shuffleArray(array){
  for(let i=array.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [array[i],array[j]]=[array[j],array[i]];
  }
  return array;
}

function acakJawaban(soal){
  const jawabanBenar = soal.o[soal.a];

  // clone array supaya aman
  let opsiBaru = [...soal.o];

  shuffleArray(opsiBaru);

  return {
    q: soal.q,
    o: opsiBaru,
    a: opsiBaru.indexOf(jawabanBenar)
  };
}

/* ============================= */
/* BANK SOAL 3 OPSI LANGSUNG */
/* ============================= */

let bankSoalAsli = [

{q:"Surah Al-'Asr terdiri dari ... ayat.",o:["2","3","4"],a:1},
{q:"Surah Al-Fil menceritakan tentang pasukan ...",o:["Bergajah","Berkuda","Berunta"],a:0},
{q:"Surah Quraisy berisi tentang nikmat ...",o:["Keamanan","Harta","Perang"],a:0},
{q:"Allah melindungi Ka'bah dari pasukan ...",o:["Abrahah","Fir'aun","Namrud"],a:0},
{q:"Surah Al-Ma'un mengajarkan agar peduli kepada ...",o:["Yatim","Musuh","Orang kaya"],a:0},

{q:"Menghormati orang tua termasuk akhlak ...",o:["Terpuji","Tercela","Buruk"],a:0},
{q:"Berbicara sopan kepada guru adalah sikap ...",o:["Santun","Marah","Iri"],a:0},
{q:"Jika diberi nasihat sebaiknya kita ...",o:["Mendengarkan","Melawan","Pergi"],a:0},
{q:"Mengucapkan terima kasih adalah tanda ...",o:["Syukur","Marah","Benci"],a:0},
{q:"Meminta maaf jika salah adalah sikap ...",o:["Rendah hati","Sombong","Malas"],a:0},

{q:"Berbohong adalah perbuatan ...",o:["Tercela","Baik","Terpuji"],a:0},
{q:"Iri hati disebut juga ...",o:["Hasad","Syukur","Sabar"],a:0},
{q:"Suka pamer disebut ...",o:["Riya","Ikhlas","Sabar"],a:0},
{q:"Sombong membuat kita ...",o:["Dijauhi","Disayang","Dipercaya"],a:0},
{q:"Perilaku tercela harus ...",o:["Dihindari","Dilakukan","Dipuji"],a:0},

{q:"Shalat Subuh terdiri dari ... rakaat.",o:["2","3","4"],a:0},
{q:"Shalat Zuhur terdiri dari ... rakaat.",o:["2","3","4"],a:2},
{q:"Gerakan setelah rukuk adalah ...",o:["I'tidal","Sujud","Duduk"],a:0},
{q:"Membaca Al-Fatihah dilakukan saat ...",o:["Berdiri","Sujud","Salam"],a:0},
{q:"Shalat dimulai dengan membaca ...",o:["Takbir","Doa makan","Salam"],a:0},

{q:"Puasa Ramadhan dilaksanakan pada bulan ...",o:["Ramadhan","Syawal","Muharram"],a:0},
{q:"Puasa dimulai dari terbit ...",o:["Fajar","Siang","Sore"],a:0},
{q:"Puasa berakhir saat waktu ...",o:["Maghrib","Isya","Subuh"],a:0},
{q:"Orang yang sakit boleh ... puasa.",o:["Tidak berpuasa","Marah","Makan terus"],a:0},
{q:"Berbuka puasa sebaiknya dengan ...",o:["Kurma","Nasi banyak","Permen"],a:0},

{q:"Sebelum makan membaca doa agar mendapat ...",o:["Berkah","Marah","Cepat kenyang"],a:0},
{q:"Sesudah makan membaca doa sebagai tanda ...",o:["Syukur","Sombong","Riya"],a:0},
{q:"Sebelum tidur membaca doa agar ...",o:["Dilindungi Allah","Cepat pagi","Bangun siang"],a:0},
{q:"Masuk kamar mandi membaca doa agar ...",o:["Dilindungi","Cepat selesai","Wangi"],a:0},
{q:"Keluar rumah membaca doa agar ...",o:["Selamat","Cepat sampai","Kuat"],a:0},

{q:"Nabi Muhammad lahir di kota ...",o:["Makkah","Madinah","Mesir"],a:0},
{q:"Ibu Nabi Muhammad bernama ...",o:["Aminah","Khadijah","Aisyah"],a:0},
{q:"Ayah Nabi Muhammad bernama ...",o:["Abdullah","Abu Thalib","Umar"],a:0},
{q:"Nabi Muhammad mendapat wahyu pertama di gua ...",o:["Hira","Tsur","Uhud"],a:0},
{q:"Kitab suci Nabi Muhammad adalah ...",o:["Al-Qur'an","Taurat","Injil"],a:0},

{q:"Sebelum shalat kita harus berwudu agar ...",o:["Suci","Kenyang","Cepat"],a:0},
{q:"Membersihkan tempat tidur termasuk hidup ...",o:["Bersih","Malas","Kotor"],a:0},
{q:"Membuang sampah pada tempatnya adalah sikap ...",o:["Baik","Buruk","Malas"],a:0},
{q:"Memakai pakaian bersih saat shalat agar ...",o:["Sah","Hebat","Cepat"],a:0},

];

/* ============================= */
/* DUPLIKASI DENGAN DEEP COPY */
/* ============================= */

let bankSoal = [];

bankSoalAsli.forEach(s => {
  for(let i=0;i<3;i++){
    bankSoal.push(JSON.parse(JSON.stringify(s)));
  }
});

/* ============================= */
/* ACAK JAWABAN DENGAN AMAN */
/* ============================= */

bankSoal = bankSoal.map(s => acakJawaban(s));

/* ============================= */
/* ACAK URUTAN SOAL */
/* ============================= */

shuffleArray(bankSoal);
