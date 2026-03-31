package com.example.datakaryawan.service;
import com.example.datakaryawan.model.DataKaryawan;
import com.example.datakaryawan.repository.DataKaryawanRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;
@Service

public class DataKaryawanServiceImpl implements DataKaryawanService {
    @Autowired
    private DataKaryawanRepo dataKaryawanRepo;
    @Override
    public List<DataKaryawan> getAll() {
        return dataKaryawanRepo.findAll();
    }
    @Override
    public List<DataKaryawan> search(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return dataKaryawanRepo.findAll();
        }
        return dataKaryawanRepo.searchByKeyword(keyword.trim());
    }
    @Override
    public Optional<DataKaryawan> getById(String nik) {
        return dataKaryawanRepo.findById(nik);
    }
    @Override
    public DataKaryawan save(DataKaryawan dataKaryawan) {
        if (dataKaryawanRepo.existsById(dataKaryawan.getNik())) {
            throw new IllegalArgumentException("NIK " + dataKaryawan.getNik() + " sudah terdaftar.");
        }
        return dataKaryawanRepo.save(dataKaryawan);
    }
    @Override
    public DataKaryawan update(String nik, DataKaryawan dataKaryawan) {
        if (!dataKaryawanRepo.existsById(nik)) {
            throw new IllegalArgumentException("Data dengan NIK " + nik + " tidak ditemukan.");
        }
        dataKaryawan.setNik(nik);
        return dataKaryawanRepo.save(dataKaryawan);
    }
    @Override
    public void delete(String nik) {
        if (!dataKaryawanRepo.existsById(nik)) {
            throw new IllegalArgumentException("Data dengan NIK " + nik + " tidak ditemukan.");
        }
        dataKaryawanRepo.deleteById(nik);
    }
    @Override
    public boolean existsByNik(String nik) {
        return dataKaryawanRepo.existsById(nik);
    }
}
