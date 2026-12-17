# Warung Sebelum Hujan

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/isyaweb-a11y/spot-difference-1217/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/isyaweb-a11y/spot-difference-1217/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Kebanyakan game cari-perbedaan itu dua gambar yang sama dengan beberapa
benda dihapus acak. Yang ini tidak. Panel kiri warung kopi Bu Lastri pukul
17:42, panel kanan warung yang sama pukul 18:07, sesudah hujan deras
25 menit. Jadi setiap perbedaan adalah kejadian: Si Belang si kucing oren
pindah ke bawah meja menghindari cipratan, menu "ES TEH" dicoret diganti
"WEDANG JAHE", papan KOPI kehilangan huruf I-nya tertiup angin, topi Pak
Haji nyangkut di tiang, genangan baru memantulkan lampu. Kalau kamu
menemukan satu, permainan menceritakan apa yang terjadi, bukan cuma
memberi centang.

Tiga babak, makin malam makin ramai: Gerimis pertama (7 perbedaan),
Hujan deras (10), Sesudah hujan, lampu kota (14, semua perbedaan dari
kolam 14 cerita). Langit menggelap dan hujan makin lebat tiap babak.
Salah klik mengurangi 5 detik dan satu hati (ada lima). Petunjuk
menampilkan lingkaran emas berkedip, harganya 15 detik. Skor menghargai
rentetan temuan beruntun dan sisa waktu, jadi menebak-nebak itu mahal.

Seluruh adegan digambar prosedural di canvas — tenda bergaris, bohlam
gantung, motor, payung, uap panci jahe — dalam satu file HTML tanpa
jaringan dan tanpa dependensi. Suara temuan dan kesalahan disintesis
dengan WebAudio, tidak ada file audio.

## Main

Buka `game/index.html` di browser desktop, atau sajikan foldernya:

```sh
python3 -m http.server -d game 8080   # lalu buka http://localhost:8080
```

Klik perbedaan di panel mana pun. Tombol H untuk petunjuk, R untuk ulang.

## Hand-in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, hanya standard library) menyalin `game/` dan
`screenshots/` ke output dan menulis `dossier.json` dengan library
vendored dari kit.

---

<sub>Entered on [make.fun](https://make.fun/?ref=sc1d8ke0&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
