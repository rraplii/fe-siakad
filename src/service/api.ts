import type { MahasiswaType } from '../types/mahasiswa'; // sesuaikan path
import type { MataKuliahType } from '../types/MataKuliah'; // sesuaikan path
import axios from 'axios';

// Ganti URL base sesuai dengan lokasi backend kamu
export const api = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// === MAHASISWA ENDPOINT ===

export const getMahasiswa = () => api.get<MahasiswaType[]>('/mahasiswa');

export const getMahasiswaByNim = (nim: string) =>
  api.get<MahasiswaType>(`/mahasiswa/${nim}`);

export const createMahasiswa = (data: MahasiswaType) =>
  api.post('/mahasiswa', data);

export const updateMahasiswa = (nim: string, data: MahasiswaType) =>
  api.put(`/mahasiswa/${nim}`, data);

export const deleteMahasiswa = (nim: string) =>
  api.delete(`/mahasiswa/${nim}`);




export const getMataKuliah = () => api.get<MataKuliahType[]>('/matakuliah');
export const getMataKuliahByNim = (kode: string) =>
  api.get<MataKuliahType>(`/matakuliah/${kode}`);

export const createMataKuliah = (data: MataKuliahType) =>
  api.post('/MataKuliah', data);

export const updateMataKuliah = (kode: string, data: MahasiswaType) =>
  api.put(`/MataKuliah/${kode}`, data);

export const deleteMataKuliah = (kode: string) =>
  api.delete(`/MataKuliah/${kode}`);

