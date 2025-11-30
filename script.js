// Menampilkan nama siswa
const urlParams = new URLSearchParams(window.location.search);
document.getElementById("namaSiswa").textContent = urlParams.get("nama");

// Simpan data portofolio lokal (sebelum Firebase)
function saveData(skill) {
    const link = document.querySelector(`[placeholder='Tambahkan link']`).value;
    const output = document.getElementById(skill + "-output");

    output.innerHTML = `<p>Link tersimpan: <a href="${link}" target="_blank">${link}</a></p>`;
}

// Simpan rubrik
function saveRubrik() {
    const rubrik = document.getElementById("rubrikText").value;
    alert("Rubrik berhasil disimpan!");
}

function saveData(skill) {
    const link = document.getElementById("link-" + skill).value;
    const fileInput = document.getElementById("file-" + skill);
    const output = document.getElementById(skill + "-output");

    let result = "";

    // Jika ada file yang diupload
    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        const fileURL = URL.createObjectURL(file);

        // Jika gambar
        if (file.type.startsWith("image/")) {
            result += `<p><strong>Gambar:</strong></p>
                       <img src="${fileURL}" class="preview-img">`;
        }
        // Jika PDF
        else if (file.type === "application/pdf") {
            result += `<p><strong>PDF:</strong></p>
                       <a href="${fileURL}" target="_blank">Lihat PDF</a>`;
        }
    }

    // Jika ada link
    if (link !== "") {
        result += `<p><strong>Link:</strong> <a target="_blank" href="${link}">${link}</a></p>`;
    }

    // Tampilkan karya
    output.innerHTML = result;
    alert("Karya berhasil disimpan!");
}

function saveFeedback(skill) {
    const feedback = document.getElementById("fb-" + skill).value;
    const output = document.getElementById(skill + "-fb-output");

    output.innerHTML = `<p><strong>Feedback guru:</strong> ${feedback}</p>`;
    alert("Feedback berhasil disimpan!");
}