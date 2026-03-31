const API_URL = "/api/data-karyawan";
let nikToDelete = null;
let searchTimeout = null;

$(document).ready(function () {
    loadData();
    bindEvents();
});

function bindEvents() {

    $("#btnTambah").on("click", function () {
        openAddModal();
    });

    $("#btnSimpan").on("click", function () {
        saveData();
    });

    $("#btnKonfirmasiDelete").on("click", function () {
        if (nikToDelete) deleteData(nikToDelete);
    });

    $("#searchInput").on("input", function () {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(function () {
            loadData($("#searchInput").val());
        }, 400);
    });

    $("#btnClearSearch").on("click", function () {
        $("#searchInput").val("");
        loadData();
    });

    $("#searchInput").on("keypress", function (e) {
        if (e.which === 13) {
            clearTimeout(searchTimeout);
            loadData($(this).val());
        }
    });
}

function loadData(keyword = "") {
    $("#tableBody").html(`
        <tr>
            <td colspan="7" class="text-center text-muted py-4">
                <div class="spinner-border spinner-border-sm me-2" role="status"></div>
                Memuat data...
            </td>
        </tr>
    `);

    $.ajax({
        url: API_URL,
        method: "GET",
        data: keyword ? { keyword: keyword } : {},
        success: function (res) {
            renderTable(res.data);
            $("#totalData").text(res.total);
        },
        error: function () {
            showError("Gagal memuat data. Periksa koneksi server.");
        }
    });
}

function renderTable(data) {
    if (!data || data.length === 0) {
        $("#tableBody").html(`
            <tr>
                <td colspan="7" class="text-center text-muted py-4">
                    <i class="bi bi-inbox fs-3 d-block mb-2"></i>
                    Tidak ada data ditemukan.
                </td>
            </tr>
        `);
        return;
    }

    let rows = "";
    $.each(data, function (i, d) {
        const tglFormatted = d.tanggalLahir
            ? formatTanggal(d.tanggalLahir)
            : "-";

        rows += `
            <tr>
                <td class="text-center">${i + 1}</td>
                <td>${escapeHtml(d.nik)}</td>
                <td>${escapeHtml(d.namaLengkap)}</td>
                <td class="text-center">
                    ${d.jenisKelamin
                        ? `<span class="badge ${d.jenisKelamin === "Laki-laki"
                            ? "bg-primary" : "bg-pink"}">
                               ${escapeHtml(d.jenisKelamin)}
                           </span>`
                        : "-"}
                </td>
                <td class="text-center">${tglFormatted}</td>
                <td>${escapeHtml(d.alamat || "-")}</td>
                <td>${escapeHtml(d.negara || "-")}</td>
                <td class="text-center">
                    <button class="btn btn-sm btn-info text-white me-1"
                        title="Detail"
                        onclick="openDetailModal('${escapeHtml(d.nik)}')">
                        <i class="bi bi-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-warning me-1"
                        title="Edit"
                        onclick="openEditModal('${escapeHtml(d.nik)}')">
                        <i class="bi bi-pencil-square"></i>
                    </button>
                    <button class="btn btn-sm btn-danger"
                        title="Hapus"
                        onclick="confirmDelete('${escapeHtml(d.nik)}', '${escapeHtml(d.namaLengkap)}')">
                        <i class="bi bi-trash3"></i>
                    </button>
                </td>
            </tr>
        `;
    });

    $("#tableBody").html(rows);
}

function openAddModal() {
    resetForm();
    $("#formMode").val("add");
    $("#nik").prop("disabled", false);
    $("#modalFormTitle").html(
        '<i class="bi bi-person-plus-fill me-2"></i>Tambah Data Pribadi'
    );
    new bootstrap.Modal(document.getElementById("modalForm")).show();
}

function openEditModal(nik) {
    resetForm();
    $.ajax({
        url: `${API_URL}/${nik}`,
        method: "GET",
        success: function (res) {
            const d = res.data;
            $("#formMode").val("edit");
            $("#nik").val(d.nik).prop("disabled", true);
            $("#namaLengkap").val(d.namaLengkap);
            $("#tanggalLahir").val(d.tanggalLahir || "");
            $(`input[name="jenisKelamin"][value="${d.jenisKelamin}"]`).prop("checked", true);
            $("#alamat").val(d.alamat || "");
            $("#negara").val(d.negara || "");
            $("#modalFormTitle").html(
                '<i class="bi bi-pencil-square me-2"></i>Edit Data Pribadi'
            );
            new bootstrap.Modal(document.getElementById("modalForm")).show();
        },
        error: function () {
            showToast("Gagal memuat data untuk diedit.", "danger");
        }
    });
}

function openDetailModal(nik) {
    $.ajax({
        url: `${API_URL}/${nik}`,
        method: "GET",
        success: function (res) {
            const d = res.data;
            $("#detailNik").text(d.nik || "-");
            $("#detailNama").text(d.namaLengkap || "-");
            $("#detailTglLahir").text(d.tanggalLahir ? formatTanggal(d.tanggalLahir) : "-");
            $("#detailJK").text(d.jenisKelamin || "-");
            $("#detailAlamat").text(d.alamat || "-");
            $("#detailNegara").text(d.negara || "-");
            new bootstrap.Modal(document.getElementById("modalDetail")).show();
        },
        error: function () {
            showToast("Gagal memuat detail data.", "danger");
        }
    });
}

function saveData() {
    clearFormErrors();

    const mode = $("#formMode").val();
    const nik = mode === "edit"
        ? $("#nik").data("original-nik") || getNikFromDisabled()
        : $("#nik").val().trim();

    const payload = {
        nik: nik,
        namaLengkap: $("#namaLengkap").val().trim(),
        jenisKelamin: $("input[name='jenisKelamin']:checked").val() || "",
        tanggalLahir: $("#tanggalLahir").val() || null,
        alamat: $("#alamat").val().trim(),
        negara: $("#negara").val()
    };

    let hasError = false;
    if (!payload.nik) {
        showFieldError("nik", "NIK tidak boleh kosong.");
        hasError = true;
    } else if (!/^\d+$/.test(payload.nik)) {
        showFieldError("nik", "NIK harus berupa angka.");
        hasError = true;
    }
    if (!payload.namaLengkap) {
        showFieldError("namaLengkap", "Nama Lengkap tidak boleh kosong.");
        hasError = true;
    }
    if (hasError) return;

    const method = mode === "add" ? "POST" : "PUT";
    const url = mode === "add" ? API_URL : `${API_URL}/${nik}`;

    $("#btnSimpan").prop("disabled", true).html(
        '<span class="spinner-border spinner-border-sm me-1"></span>Menyimpan...'
    );

    $.ajax({
        url: url,
        method: method,
        contentType: "application/json",
        data: JSON.stringify(payload),
        success: function (res) {
            bootstrap.Modal.getInstance(document.getElementById("modalForm")).hide();
            showToast(res.message, "success");
            loadData($("#searchInput").val());
        },
        error: function (xhr) {
            const msg = xhr.responseJSON?.message || "Terjadi kesalahan.";
            showToast(msg, "danger");
        },
        complete: function () {
            $("#btnSimpan").prop("disabled", false).html(
                '<i class="bi bi-save me-1"></i>Simpan'
            );
        }
    });
}

function confirmDelete(nik, nama) {
    nikToDelete = nik;
    $("#deleteNikLabel").text(nik);
    $("#deleteNamaLabel").text(nama);
    new bootstrap.Modal(document.getElementById("modalDelete")).show();
}

function deleteData(nik) {
    $("#btnKonfirmasiDelete").prop("disabled", true).html(
        '<span class="spinner-border spinner-border-sm me-1"></span>Menghapus...'
    );

    $.ajax({
        url: `${API_URL}/${nik}`,
        method: "DELETE",
        success: function (res) {
            bootstrap.Modal.getInstance(document.getElementById("modalDelete")).hide();
            showToast(res.message, "success");
            nikToDelete = null;
            loadData($("#searchInput").val());
        },
        error: function (xhr) {
            const msg = xhr.responseJSON?.message || "Gagal menghapus data.";
            showToast(msg, "danger");
        },
        complete: function () {
            $("#btnKonfirmasiDelete").prop("disabled", false).html(
                '<i class="bi bi-trash3 me-1"></i>Ya, Hapus'
            );
        }
    });
}

function resetForm() {
    $("#formDataPribadi")[0].reset();
    clearFormErrors();
    $("input[name='jenisKelamin']").prop("checked", false);
    $("#nik").prop("disabled", false).val("");
}

function getNikFromDisabled() {
    return $("#nik").val() || $("#nik").attr("placeholder") || "";
}

function showFieldError(fieldId, message) {
    $("#" + fieldId).addClass("is-invalid");
    $("#" + fieldId + "Error").text(message);
}

function clearFormErrors() {
    $(".form-control, .form-select").removeClass("is-invalid");
    $(".invalid-feedback").text("");
}

function showToast(message, type = "success") {
    const colorMap = {
        success: "bg-success",
        danger: "bg-danger",
        warning: "bg-warning text-dark",
        info: "bg-info text-dark"
    };
    const toastEl = document.getElementById("toastNotif");
    toastEl.className = `toast align-items-center text-white border-0 ${colorMap[type] || "bg-secondary"}`;
    $("#toastMessage").text(message);
    bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3500 }).show();
}

function showError(message) {
    $("#tableBody").html(`
        <tr>
            <td colspan="7" class="text-center text-danger py-4">
                <i class="bi bi-exclamation-triangle-fill me-2"></i>${message}
            </td>
        </tr>
    `);
}

function formatTanggal(dateStr) {
    if (!dateStr) return "-";
    const [y, m, d] = dateStr.split("-");
    return `${d}-${m}-${y}`;
}

function escapeHtml(str) {
    if (!str) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}
