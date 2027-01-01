import desa from "./desa.webp";
import kongres from "./kongres.webp";
import kopiLuwak from "./kopi-luwak.webp";
import managementEuphoria from "./management-euphoria.webp";
import mangrove from "./mangrove.webp";
import panahan from "./panahan.webp";

/** Dokumentasi dari folder "Foto dan PDF LPK", menurut pilar profilnya: WebP paling lebar 1400 px. focus = bagian yang harus kelihatan saat dipotong bingkai. */
export const foto = {
  kewirausahaan: { src: kopiLuwak, focus: "50% 50%" },
  /** Aslinya cuma 455 px. Ganti kalau COMA punya yang lebih besar. */
  kompetensi: { src: managementEuphoria, focus: "50% 50%" },
  /** Dipotong dari tangkapan layar di LPK. Berkas aslinya bernama IMG_1592.JPG. */
  kepemimpinan: { src: kongres, focus: "50% 50%" },
  pengabdian: { src: mangrove, focus: "45% 50%" },
  kompetisi: { src: panahan, focus: "50% 50%" },
  minat: { src: desa, focus: "50% 70%" },
};
