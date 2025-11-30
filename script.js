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

// Ambil nama siswa dari URL
const urlParams = new URLSearchParams(window.location.search);
document.getElementById("namaSiswa").textContent = urlParams.get("nama");

// Tempat penyimpanan sementara
let karya = {
    menyimak: [],
    membaca: [],
    menulis: [],
    berbicara: []
};

// Tambahkan karya ke list
function addWork(skill) {
    const fileInput = document.getElementById("file-" + skill);
    const linkInput = document.getElementById("link-" + skill);

    let work = {};

    // Jika file diunggah
    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        work.fileURL = URL.createObjectURL(file);
        work.fileType = file.type;
    }

    // Jika link diisi
    if (linkInput.value !== "") {
        work.link = linkInput.value;
    }

    karya[skill].push(work);
    renderWorkList(skill);

    fileInput.value = "";
    linkInput.value = "";
}

// Render list karya ke tampilan
function renderWorkList(skill) {
    const container = document.getElementById("list-" + skill);
    container.innerHTML = "";

    karya[skill].forEach((item, index) => {
        let html = `<div class="work-item">`;

        // Tampilkan file
        if (item.fileURL) {
            if (item.fileType.startsWith("image/")) {
                html += `<img src="${item.fileURL}" class="preview-img">`;
            } else if (item.fileType === "application/pdf") {
                html += `<a href="${item.fileURL}" target="_blank">Lihat PDF</a>`;
            }
        }

        if (item.link) {
            html += `<p>Link: <a href="${item.link}" target="_blank">${item.link}</a></p>`;
        }

        // Feedback guru untuk setiap karya
        html += `
            <textarea id="fb-${skill}-${index}" placeholder="Feedback guru"></textarea>
            <button onclick="saveFeedback('${skill}', ${index})">Simpan Feedback</button>
            <div id="fb-output-${skill}-${index}"></div>
        `;

        html += `</div>`;
        container.innerHTML += html;
    });
}

// Simpan feedback per karya
function saveFeedback(skill, index) {
    const fb = document.getElementById(`fb-${skill}-${index}`).value;
    const out = document.getElementById(`fb-output-${skill}-${index}`);
    out.innerHTML = `<p><strong>Feedback:</strong> ${fb}</p>`;
    alert("Feedback tersimpan!");
}

// Simpan rubrik guru
function saveRubrik() {
    const text = document.getElementById("rubrikText").value;
    alert("Rubrik berhasil disimpan!");
}
