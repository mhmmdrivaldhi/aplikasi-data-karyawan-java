# 📋 Aplikasi Data Karyawan

Aplikasi CRUD Full Stack untuk manajemen Data Karyawan, dibangun dengan **Java Spring Boot** (backend) dan **jQuery + Bootstrap 5** (frontend).

---

## 🛠️ Tech Stack

| Layer | Teknologi |
|---|---|
| Backend | Java 21, Spring Boot 3.4.x, Spring Data JPA, Hibernate |
| Database | MySQL 8.x |
| Frontend | HTML5, CSS3, JavaScript, jQuery 3.7.x, Bootstrap 5.3.x |
| Build Tool | Apache Maven |

---

## ✨ Fitur

- ✅ **Monitoring** — Tabel daftar semua data pribadi
- ✅ **Search** — Pencarian real-time by NIK, Nama, atau Negara
- ✅ **Tambah Data** — Form dengan validasi NIK (angka), Nama Lengkap wajib diisi
- ✅ **Edit Data** — Update semua field kecuali NIK
- ✅ **Detail Data** — Lihat data dalam mode read-only
- ✅ **Hapus Data** — Dengan konfirmasi sebelum dihapus
- ✅ **Toast Notifikasi** — Feedback aksi sukses/gagal

---

## 📁 Struktur Project

```
datakaryawan/
├── src/
│   ├── main/
│   │   ├── java/com/example/datakaryawan/
│   │   │   ├── controller/
│   │   │   │   ├── DataKaryawanController.java
│   │   │   │   └── PageController.java
│   │   │   ├── model/
│   │   │   │   └── DataKayawan.java
│   │   │   ├── repository/
│   │   │   │   └── DataKaryawanRepo.java
│   │   │   ├── service/
│   │   │   │   ├── DataKaryawanService.java
│   │   │   │   └── DataKaryawanServiceImpl.java
│   │   │   └── DatakaryawanApplication.java
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── css/style.css
│   │       │   └── js/app.js
│   │       ├── templates/index.html
│   │       └── application.properties
│   └── test/
├── pom.xml
└── README.md
```

---

## ⚙️ Prerequisites

Pastikan sudah terinstall:

- [JDK 21](https://adoptium.net)
- [Apache Maven 3.9+](https://maven.apache.org)
- [MySQL 8.x](https://dev.mysql.com/downloads/mysql/)
- IDE: [IntelliJ IDEA](https://www.jetbrains.com/idea/) / VS Code [Visual Studio Code](https://code.visualstudio.com)

---

## 🚀 Cara Menjalankan

### 1. Clone Repository

```bash
git clone [github.com](https://github.com/mhmmdrivaldhi/aplikasi-data-karyawan-java.git)
cd aplikasi-data-karyawan-java
```

### 2. Buat Database MySQL

```sql
CREATE DATABASE table_db;
```

### 3. Konfigurasi Koneksi

Edit `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/table_db?useSSL=false&serverTimezone=Asia/Jakarta
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

### 4. Jalankan Aplikasi

```bash
mvn spring-boot:run
```

### 5. Buka Browser

```
[localhost](http://localhost:8080)
```

---

## 🔌 REST API Endpoints

| Method | Endpoint | Deskripsi |
|---|---|---|
| `GET` | `/api/data-karyawan` | Ambil semua data |
| `GET` | `/api/data-karyawan?keyword={q}` | Cari data |
| `GET` | `/api/data-karyawan/{nik}` | Ambil data by NIK |
| `POST` | `/api/data-karyawan` | Tambah data baru |
| `PUT` | `/api/data-karyawan/{nik}` | Update data |
| `DELETE` | `/api/data-karyawan/{nik}` | Hapus data |

### Contoh Request Body (POST/PUT)

```json
{
  "nik": "3201234567890000",
  "namaLengkap": "Muhammad Rivaldhi",
  "jenisKelamin": "Laki-laki",
  "tanggalLahir": "10-07-2004",
  "alamat": "Kabupaten Bogor, Jawa Barat",
  "negara": "Indonesia"
}
```

---

## 📊 Skema Database

Tabel `datakaryawan_db` dibuat otomatis oleh Hibernate (`ddl-auto=update`):

| Kolom | Tipe | Keterangan |
|---|---|---|
| `nik` | VARCHAR(16) | Primary Key, hanya angka |
| `nama_lengkap` | VARCHAR(255) | NOT NULL |
| `jenis_kelamin` | VARCHAR(20) | Laki-laki / Perempuan |
| `tanggal_lahir` | VARCHAR(20) | Format: YYYY-MM-DD |
| `alamat` | TEXT | — |
| `negara` | VARCHAR(100) | — |

