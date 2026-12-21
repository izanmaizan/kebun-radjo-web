"""Tulis ulang katalog/indeks.json dari katalog/*.json. Jalankan setiap kali isi katalog berubah."""
import json, os, pathlib

dir = pathlib.Path(__file__).parent / "public" / "katalog"
daftar = []
for berkas in sorted(dir.glob("*.json")):
    if berkas.name == "indeks.json":
        continue
    d = json.loads(berkas.read_text())
    gambar = dir / d["gambar"] if d.get("gambar") else None
    daftar.append({
        "kode": d["kode"],
        "nama": d["nama"],
        "versi": d["versi"],
        "ukuran_byte": berkas.stat().st_size + (gambar.stat().st_size if gambar and gambar.exists() else 0),
        **({"ikon": d["ikon"]} if d.get("ikon") else {}),
    })
urutan = {"kopi": 0}
daftar.sort(key=lambda k: (urutan.get(k["kode"], 1), k["nama"]))
(dir / "indeks.json").write_text(json.dumps({"komoditas": daftar}, ensure_ascii=False, indent=2) + "\n")
print(f"{len(daftar)} komoditas ditulis ke katalog/indeks.json")
