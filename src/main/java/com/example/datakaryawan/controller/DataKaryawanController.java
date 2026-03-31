package com.example.datakaryawan.controller;
import com.example.datakaryawan.model.DataKaryawan;
import com.example.datakaryawan.service.DataKaryawanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/data-karyawan")
@CrossOrigin(origins = "")

public class DataKaryawanController {
    @Autowired
    private DataKaryawanService service;
    @GetMapping
    public ResponseEntity<Map<String, Object>> getAll(@RequestParam(required = false) String keyword) {
        Map<String, Object> response = new HashMap<>();
        try {
            List<DataKaryawan> data = service.search(keyword);
            response.put("status", "success");
            response.put("data", data);
            response.put("total", data.size());
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }  

    @GetMapping("/{nik}")
    public ResponseEntity<Map<String, Object>> getByNik(@PathVariable String nik) {
        Map<String, Object> response = new HashMap<>();
        Optional<DataKaryawan> dataOpt = service.getById(nik);
        if (dataOpt.isPresent()) {
            response.put("status", "success");
            response.put("data", dataOpt.get());
            return ResponseEntity.ok(response);
        } else {
            response.put("status", "error");
            response.put("message", "Data not found");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> create(@RequestBody DataKaryawan dataKaryawan) {
        Map<String, Object> response = new HashMap<>();
        try {
            if (!dataKaryawan.getNik().matches("\\d+")) {
                response.put("status", "error");
                response.put("message", "NIK harus berupa angka");
                return ResponseEntity.badRequest().body(response);
            }
            if (dataKaryawan.getNamaLengkap() == null || dataKaryawan.getNamaLengkap().isBlank()) {
                response.put("status", "error");
                response.put("message", "Nama Lengkap tidak boleh kosong");
                return ResponseEntity.badRequest().body(response);
            }

            DataKaryawan savedData = service.save(dataKaryawan);
            response.put("status", "success");
            response.put("message", "Data berhasil disimpan");
            response.put("data", savedData);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }
    @PutMapping("/{nik}")
    public ResponseEntity<Map<String, Object>> update(@PathVariable String nik, @RequestBody DataKaryawan dataKaryawan) {
        Map<String, Object> response = new HashMap<>();
        try {
            if (!service.existsByNik(nik)) {
                response.put("status", "error");
                response.put("message", "Data dengan NIK " + nik + " tidak ditemukan.");
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
            }
            if (dataKaryawan.getNamaLengkap() == null || dataKaryawan.getNamaLengkap().isBlank()) {
                response.put("status", "error");
                response.put("message", "Nama Lengkap tidak boleh kosong");
                return ResponseEntity.badRequest().body(response);
            }

            DataKaryawan updatedData = service.update(nik, dataKaryawan);
            response.put("status", "success");
            response.put("message", "Data berhasil diperbarui");
            response.put("data", updatedData);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    @DeleteMapping("/{nik}")
    public ResponseEntity<Map<String, Object>> delete(@PathVariable String nik) {
        Map<String, Object> response = new HashMap<>();
        try {
            if (!service.existsByNik(nik)) {
                response.put("status", "error");
                response.put("message", "Data dengan NIK " + nik + " tidak ditemukan.");
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
            }
            service.delete(nik);
            response.put("status", "success");
            response.put("message", "Data berhasil dihapus");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }
}