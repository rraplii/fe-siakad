import { useEffect, useState } from 'react';
import { getMataKuliah } from '@/service/api';
import type { MataKuliahType } from '@/types/MataKuliah';

export default function MataKuliahList() {
  const [data, setData] = useState<MataKuliahType[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    getMataKuliah()
      .then((res) => setData(res.data as MataKuliahType[]))
      .catch(() => alert('Gagal mengambil data mata kuliah'));
  }, []);

  const totalPages = Math.ceil(data.length / itemsPerPage);

  const pageData = data.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="w-full">
      <div className="overflow-x-auto rounded-lg shadow border">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-700 uppercase">
            <tr>
              <th className="px-4 py-3 border">Kode</th>
              <th className="px-4 py-3 border">Nama</th>
              <th className="px-4 py-3 border">SKS</th>
              <th className="px-4 py-3 border">Semester</th>
              <th className="px-4 py-3 border">Jurusan</th>
            </tr>
          </thead>

          <tbody className="text-gray-800">
            {pageData.map((mk) => (
              <tr key={mk.kode} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">{mk.kode}</td>
                <td className="px-4 py-2 border">{mk.nama}</td>
                <td className="px-4 py-2 border text-center">{mk.sks}</td>
                <td className="px-4 py-2 border">{mk.semester}</td>
                <td className="px-4 py-2 border">{mk.jurusan}</td>
              </tr>
            ))}

            {pageData.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-4 text-gray-500">
                  Tidak ada data mata kuliah.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-end items-center gap-2 mt-4">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`w-8 h-8 rounded ${
              currentPage === i + 1
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-800 border'
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}