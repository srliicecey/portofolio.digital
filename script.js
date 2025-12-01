// -------------------------------
// Ambil nama siswa dari URL
// -------------------------------
const url = new URLSearchParams(window.location.search);
if (document.getElementById("namaSiswa")) {
    document.getElementById("namaSiswa").textContent = url.get("nama");
}

// -------------------------------
// R U B R I K   (file PDF)
// -------------------------------

function uploadRubrik() {
    const file = document.getElementById("rubrikFile").files[0];
    const output = document.getElementById("rubrikOutput");

    if (!file) {
        alert("Silakan pilih file PDF terlebih dahulu.");
        return;
    }

    const urlFile = URL.createObjectURL(file);

    output.innerHTML = `
        <p><strong>Rubrik yang tersedia:</strong></p>
        <a href="${urlFile}" target="_blank">Lihat / Unduh Rubrik (PDF)</a>
    `;
}


// -------------------------------
// DATA KARYA PER SISWA
// -------------------------------
let karya = {
    menyimak: [],
    membaca: [],
    menulis: [],
    berbicara: []
};

// -------------------------------
// TAMBAHKAN KARYA
// -------------------------------
function addWork(skill) {
    const fileInput = document.getElementById("file-" + skill);
    const linkInput = document.getElementById("link-" + skill);

    let work = {};

    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        work.fileURL = URL.createObjectURL(file);
        work.fileType = file.type;
    }

    if (linkInput.value !== "") {
        work.link = linkInput.value;
    }

    karya[skill].push(work);
    renderWorkList(skill);

    fileInput.value = "";
    linkInput.value = "";
}

// -------------------------------
// RENDER LIST KARYA
// -------------------------------
function renderWorkList(skill) {
    const area = document.getElementById("list-" + skill);

    area.innerHTML = "";

    karya[skill].forEach((item, index) => {
        let html = `<div class="work-item">`;

        if (item.fileURL) {
            if (item.fileType.startsWith("image/")) {
                html += `<img src="${item.fileURL}" class="preview-img">`;
            } else {
                html += `<a href="${item.fileURL}" target="_blank">Lihat PDF</a>`;
            }
        }

        if (item.link) {
            html += `<p>Link: <a href="${item.link}" target="_blank">${item.link}</a></p>`;
        }

        // FEEDBACK GURU (hanya guru yang bisa isi—nanti saat versi firebase, kita buat login guru)
        html += `
            <textarea id="fb-${skill}-${index}" placeholder="Feedback guru"></textarea>
            <button onclick="saveFeedback('${skill}', ${index})">Simpan Feedback</button>
            <div id="fb-output-${skill}-${index}"></div>
        `;

        html += `</div>`;
        area.innerHTML += html;
    });
}

// -------------------------------
// SIMPAN FEEDBACK GURU
// -------------------------------
function saveFeedback(skill, index) {
    const fbText = document.getElementById(`fb-${skill}-${index}`).value;
    const area = document.getElementById(`fb-output-${skill}-${index}`);

    area.innerHTML = `<p><strong>Feedback:</strong> ${fbText}</p>`;
    alert("Feedback tersimpan!");
}
