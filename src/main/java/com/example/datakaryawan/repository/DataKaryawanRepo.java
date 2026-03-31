package com.example.datakaryawan.repository;
import com.example.datakaryawan.model.DataKaryawan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
@Repository

public interface DataKaryawanRepo extends JpaRepository<DataKaryawan, String> {
    @Query("SELECT d FROM DataKaryawan d WHERE " +
            "LOWER(d.nik) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(d.namaLengkap) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(d.negara) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<DataKaryawan> searchByKeyword(@Param("keyword") String keyword);
}
