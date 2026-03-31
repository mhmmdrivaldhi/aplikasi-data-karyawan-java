package com.example.datakaryawan.service;
import com.example.datakaryawan.model.DataKaryawan;
import java.util.List;
import java.util.Optional;

public interface DataKaryawanService {
    List<DataKaryawan> getAll();
    List<DataKaryawan> search(String keyword);
    Optional<DataKaryawan> getById(String nik);
    DataKaryawan save(DataKaryawan dataKaryawan);
    DataKaryawan update(String nik, DataKaryawan dataKaryawan);
    void delete(String nik);
    boolean existsByNik(String nik);
}
