package com.example.datakaryawan.model;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
@Entity
@Table(name = "datakaryawan_db")
@Data

public class DataKaryawan {
    @Id
    @Column(name = "nik", nullable = false, unique = true, length = 16)
    private String nik;
    @NotBlank(message = "Nama Lenkap tidak boleh kosong")
    @Column(name = "nama_lengkap", nullable = false)
    private String namaLengkap;
    @Column(name = "jenis_kelamin", nullable = false)
    private String jenisKelamin;
    @Column(name = "tanggal_lahir")
    private String tanggalLahir;
    @Column(name = "alamat", columnDefinition = "TEXT")
    private String alamat;
    @Column(name = "negara")
    private String negara;
}
