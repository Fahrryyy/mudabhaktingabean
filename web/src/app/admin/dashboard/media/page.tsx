import { AdminModule } from "@/components/admin/module";
export default function MediaAdmin() { return <AdminModule title="Media library" description="Unggah, tinjau, dan pakai kembali gambar teroptimasi. Penghapusan media harus memeriksa referensi konten terlebih dahulu." fields={[{ name: "file", label: "Pilih gambar", type: "file" }]} />; }
