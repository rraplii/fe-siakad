import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import Dashboard from './Pages/Dashboard';
import MahasiswaLayout from '@/Pages/Mahasiswa';
import MahasiswaList from '@/Pages/Mahasiswa/MahasiswaList';
import MahasiswaForm from '@/Pages/MahasiswaForm';
import MataKuliahLayout from '@/Pages/MataKuliah';
import MataKuliahList from '@/Pages/MataKuliah/MataKuliahList';
import MataKuliahForm from '@/Pages/MataKuliahForm';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/mahasiswa" element={<MahasiswaLayout />}>
            <Route index element={<MahasiswaList />} />
            <Route path="new" element={<MahasiswaForm />} />
          </Route>

             <Route path="/matakuliah" element={<MataKuliahLayout />}>
            <Route index element={<MataKuliahList />} />
            <Route path="new" element={<MataKuliahForm />} />
          </Route>

        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;


