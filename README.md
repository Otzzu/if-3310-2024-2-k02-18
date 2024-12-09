# Tugas Besar IF3110 2024/2025
# LinkInPurry

**LinkInPurry** adalah platform berbasis web yang menghubungkan pengguna terkoneksi dengan pengguna lainnya. Platform ini memungkinkan pengguna untuk membuat feed, melihat feed pengguna lain, terkoneksi dengan pengguna lain, melakukan obrolan dengan orang lain, serta menerima notifikasi terkait obrolan tersebut.

## Daftar Isi
- [Deskripsi](#deskripsi)
- [Requirement](#requirement)
- [Cara Instalasi](#cara-instalasi)
- [Cara Menjalankan Server](#cara-menjalankan-server)
- [Dokumentasi API](#dokumentasi-api)
- [Pembagian Tugas Tim](#pembagian-tugas-tim)

## Deskripsi

LinkInPurry menyediakan fitur-fitur berikut:
- **Autentikasi Pengguna**: Pengguna dapat mendaftar masuk untuk mengakses fitur-fitur yang ada.
![login](<doc/login.png>)
![register](<doc/register.png>)

- **Profil Pengguna**:  Pengguna dapat mengubah nama, gambar profil, work history, dan skills
![profile_1](<doc/profile_1.png>)
![profile_2](<doc/profile_2.png>)
![createpost](<doc/createpost.png>)
![editprofile](<doc/editprofile.png>)

- **Koneksi antar pengguna**: Pengguna dapat meengajukan permintaan untuk terkoneksi dengan pengguna lain, serta menerima atau menolak permintaan koneksi dari pengguna lain. 
![userlist](<doc/userlist.png>)
![connectionrequest](<doc/connectionrequest.png>)
![connectionrequest_reject](<doc/connectionrequest_reject.png>)
![connection](<doc/connection.png>)

- **Feed**: Pengguna dapat membuat dan membagikan feed serta melihat feed yang dibagikan oleh pengguna lain.

![feed](<doc/feed.png>)
![feed_delete](<doc/feed_delete.png>)

- **Chat dan Websocket**: Pengguna dapat melakukan obrolan secara pribadi dengan pengguna lain serta melihat riwayat pesan yang telah mereka kirimkan dan terima.
![chat](<doc/chat.png>)
![chat to connection](<doc/chat_myconnection.png>)

- **Notifikasi**: Pengguna dapat menerima notifikasi terkait obrolan dengan orang lain dan pemberitahuan mengenai postingan baru dari pengguna yang terkoneksi dengannya.

![notification](<doc/notification.png>)

## Requirement

Proyek ini membutuhkan alat-alat berikut:
- Docker
- Docker Compose

## Cara Instalasi

Untuk menginstal proyek, ikuti langkah-langkah berikut:

1. **Clone repository**:
    ```bash
    git clone https://github.com/Labpro-21/if-3310-2024-2-k02-18.git
    ```

2. **Masuk ke direktori proyek**:
    ```bash
    cd if-3310-2024-2-k02-18
    ```

## Cara Menjalankan Server

1. Pastikan Docker dan Docker Compose sudah terinstal di mesin Anda.

2. Di root direktori proyek, jalankan perintah berikut untuk memulai layanan:
    ```bash
    docker-compose up
    ```

3. Setelah kontainer berjalan, aplikasi web dapat diakses di localhost (default pada `http://localhost:3000`).

## Hasil load test local
### Feed
![load test feed](<doc/load_feed.png>)
### Profile
![load test profile](<doc/load_profile.png>)

## Dokumentasi API

Saat aplikasi sudah berjalan buka `http://localhost:3000/swagger`


## Pembagian Tugas Tim

Setiap anggota tim bertanggung jawab atas bagian spesifik proyek ini. Berikut adalah rincian pembagian tugas:

### Server-side
- Login : 13522117
- Register : 13522117
- Profil : 13522117
- Feed : 13522117
- Daftar Pengguna : 13522117
- Permintaan Koneksi : 13522117
- Daftar Koneksi : 13522117
- Chat : 13522117
- Notifikasi : 13522117

### Client-side
- Login : 13522083, 13522069
- Register : 13522083, 13522069
- Profil : 13522083, 13522069
- Feed : 13522083
- Daftar Pengguna : 13522083, 13522069
- Permintaan Koneksi : 13522083, 13522069
- Daftar Koneksi : 13522083, 13522069
- Chat : 13522117, 13522069
- Notifikasi : 13522117
