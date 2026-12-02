const API = "https://jsonplaceholder.typicode.com/users";

const tabel = document.getElementById("tabelMahasiswa");
const form = document.getElementById("formMahasiswa");

let dataMahasiswa = [];

const mahasiswaUNIRA = [
    {name: "Ahmad Riko Setiawan", nim: "230401001", jurusan: "Teknik Informatika", tahun: 2023},
    {name: "Muhammad Fajar", nim: "230401002", jurusan: "Sistem Informasi", tahun: 2023},
    {name: "Siti Nur Aisyah", nim: "230401003", jurusan: "Manajemen", tahun: 2022},
    {name: "Dimas Saputra", nim: "230401004", jurusan: "Teknik Elektro", tahun: 2023},
    {name: "Nurul Fatimah", nim: "230401005", jurusan: "Pendidikan Agama Islam", tahun: 2022},
    {name: "Andi Pratama", nim: "230401006", jurusan: "Psikologi", tahun: 2024},
    {name: "Rizky Ramadhan", nim: "230401007", jurusan: "Teknik Mesin", tahun: 2023},
    {name: "Dewi Anggraini", nim: "230401008", jurusan: "PGSD", tahun: 2024},
    {name: "Budi Santoso", nim: "230401009", jurusan: "Agroteknologi", tahun: 2022},
    {name: "Putri Amelia", nim: "230401010", jurusan: "Ekonomi Syariah", tahun: 2024}
];

// READ DATA DARI API
async function tampilData() {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Gagal mengambil data API");
        }

        const hasil = await response.json();

        dataMahasiswa = hasil.slice(0, 10).map((mhs, index) => ({
            id: mhs.id,
            ...mahasiswaUNIRA[index]
        }));

        renderData();

    } catch (error) {
        tabel.innerHTML =
            "<tr><td colspan='5'>Gagal memuat data</td></tr>";
    }
}

// MENAMPILKAN DATA
function renderData() {
    tabel.innerHTML = "";

    dataMahasiswa.forEach((mhs, index) => {
        tabel.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${mhs.name}</td>
                <td>${mhs.nim}</td>
                <td>${mhs.jurusan}</td>
                <td>${mhs.tahun}</td>
                <td>
                    <button class="edit"
                        onclick="editData(${mhs.id})">
                        Edit
                    </button>

                    <button class="delete"
                        onclick="hapusData(${mhs.id})">
                        Hapus
                    </button>
                </td>
            </tr>
        `;
    });
}

// CREATE DAN UPDATE
form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const id = document.getElementById("id").value;

    const data = {
    name: document.getElementById("nama").value,
    nim: document.getElementById("nim").value,
    jurusan: document.getElementById("jurusan").value,
    tahun: Number(document.getElementById("tahunAngkatan").value)
};

    try {
        const response = await fetch(
            id ? `${API}/${id}` : API,
            {
                method: id ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }
        );

        if (!response.ok) {
            throw new Error("Gagal menyimpan data");
        }

        await response.json();

        if (id) {
            dataMahasiswa = dataMahasiswa.map(mhs =>
                mhs.id == id ? {...mhs, ...data} : mhs
            );
        } else {
            const idBaru = Math.max(
                0, ...dataMahasiswa.map(m => m.id)
            ) + 1;

            dataMahasiswa.push({
                id: idBaru,
                ...data
            });
        }

        form.reset();
        document.getElementById("id").value = "";
        document.getElementById("btnSimpan").textContent =
            "Tambah Data";

        renderData();
        alert("Data berhasil disimpan!");

    } catch (error) {
        alert(error.message);
    }
});

// EDIT DATA
function editData(id) {
    const mhs = dataMahasiswa.find(m => m.id === id);

    if (!mhs) return;

    document.getElementById("id").value = mhs.id;
    document.getElementById("nama").value = mhs.name;
    document.getElementById("nim").value = mhs.nim;
    document.getElementById("jurusan").value = mhs.jurusan;
    document.getElementById("tahunAngkatan").value = mhs.tahun;

    document.getElementById("btnSimpan").textContent =
        "Update Data";
}

// DELETE DATA
async function hapusData(id) {
    if (!confirm("Yakin ingin menghapus data?")) return;

    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Gagal menghapus data");
        }

        dataMahasiswa = dataMahasiswa.filter(
            mhs => mhs.id !== id
        );

        renderData();
        alert("Data berhasil dihapus!");

    } catch (error) {
        alert(error.message);
    }
}

// JALANKAN APLIKASI
tampilData();