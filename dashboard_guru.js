const db = firebase.firestore();
let karyaAktif = null;
let siswaAktif = null;

firebase.auth().onAuthStateChanged(user => {
    if (!user) {
        window.location.href = "index.html";
    } else {
        loadStudents();
    }
});

function logout() {
    firebase.auth().signOut();
}

function loadStudents() {
    db.collection("siswa").onSnapshot(snapshot => {
        let html = "";
        snapshot.forEach(doc => {
            let d = doc.data();
            html += `
                <div class="upload-box">
                    <h3>${d.nama}</h3>
                    <button onclick="lihatKinerja('${doc.id}')">Lihat Kinerja</button>
                </div>
            `;
        });
        document.getElementById("studentList").innerHTML = html;
    });
}

function lihatKinerja(id) {
    siswaAktif = id;

    db.collection("siswa").doc(id).collection("karya").get().then(res => {
        let html = `<h3>Kinerja Siswa</h3>`;

        res.forEach(doc => {
            let d = doc.data();
            html += `
                <div class="file-item">
                    <b>${d.jenis}</b> — ${d.namaFile || "URL"}
                    <button onclick="bukaKarya('${id}', '${doc.id}')">Buka</button>
                </div>
            `;
        });

        document.getElementById("studentList").innerHTML = html;
    });
}

function bukaKarya(idSiswa, idKarya) {
    karyaAktif = idKarya;

    db.collection("siswa").doc(idSiswa).collection("karya").doc(idKarya).get().then(doc => {
        let d = doc.data();

        document.getElementById("modalTitle").textContent = d.jenis;

        let konten = "";

        if (d.url.includes(".jpg") || d.url.includes(".png"))
            konten = `<img src="${d.url}" style="width:100%">`;
        else if (d.url.includes(".pdf"))
            konten = `<a href="${d.url}" target="_blank">Lihat PDF</a>`;
        else if (d.url.includes("youtube") || d.url.includes("youtu.be"))
            konten = `<a href="${d.url}" target="_blank">Buka Video YouTube</a>`;
        else if (d.url.includes("tiktok"))
            konten = `<a href="${d.url}" target="_blank">Buka Video TikTok</a>`;
        else
            konten = `<audio controls src="${d.url}"></audio>`;

        document.getElementById("modalContent").innerHTML = konten;
        document.getElementById("modalKarya").style.display = "block";
    });
}

function closeModal() {
    document.getElementById("modalKarya").style.display = "none";
}

function simpanNilai() {
    let nilai = document.getElementById("nilaiRubrik").value;

    db.collection("siswa")
      .doc(siswaAktif)
      .collection("karya")
      .doc(karyaAktif)
      .update({ nilai: nilai })
      .then(() => {
          alert("Nilai berhasil disimpan");
          closeModal();
      });
}
