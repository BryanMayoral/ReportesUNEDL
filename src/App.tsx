import { useState, useMemo } from "react";
import { Search, Package, User, Award, BookOpen, X} from "lucide-react";

interface Loan {
  folio: string;
  name: string;
  material: string;
  units: number;
  prefect: string;
  expirationDate: string;
  stock: number;
  subject: string;
  category: string;
  semester: string;
}

const initialLoans: Loan[] = [
  { folio: "001", name: "Juan Pérez", material: "Laptop Dell XPS", units: 1, prefect: "Carlos Mendoza", expirationDate: "2024-12-15", stock: 5, subject: "Programación Web", category: "Electrónica", semester: "2024-2"},
  { folio: "002", name: "María García", material: "Proyector Epson", units: 1, prefect: "Ana López", expirationDate: "2024-12-10", stock: 3, subject: "Base de Datos", category: "Electrónica", semester: "2024-2"},
  { folio: "003", name: "Carlos López", material: "Laptop Dell XPS", units: 1, prefect: "Carlos Mendoza", expirationDate: "2024-12-20", stock: 5, subject: "Programación Web", category: "Electrónica", semester: "2024-2"},
  { folio: "004", name: "Ana Martínez", material: "Cámara Canon", units: 1, prefect: "Luis Torres", expirationDate: "2024-11-30", stock: 2, subject: "Diseño Multimedia", category: "Electrónica", semester: "2024-1"},
  { folio: "005", name: "Luis Rodríguez", material: "Arduino UNO", units: 5, prefect: "María Sánchez", expirationDate: "2024-12-22", stock: 15, subject: "Sistemas Embebidos", category: "Componentes", semester: "2024-2"},
  { folio: "006", name: "Sofia Torres", material: "Micrófono Inalámbrico", units: 2, prefect: "Pedro Gómez", expirationDate: "2024-12-05", stock: 4, subject: "Comunicación Oral", category: "Audio", semester: "2024-2"},
  { folio: "007", name: "Pedro Gómez", material: "Laptop Dell XPS", units: 1, prefect: "Carlos Mendoza", expirationDate: "2024-12-17", stock: 5, subject: "Inteligencia Artificial", category: "Electrónica", semester: "2024-2"},
  { folio: "008", name: "Laura Díaz", material: "Multímetro Digital", units: 3, prefect: "Ana López", expirationDate: "2024-12-16", stock: 8, subject: "Sistemas Embebidos", category: "Instrumentos", semester: "2024-2"},
  { folio: "009", name: "Miguel Ángel", material: "Arduino UNO", units: 2, prefect: "María Sánchez", expirationDate: "2024-12-18", stock: 15, subject: "Sistemas Embebidos", category: "Componentes", semester: "2024-2"},
  { folio: "010", name: "Carmen Silva", material: "Proyector Epson", units: 1, prefect: "Luis Torres", expirationDate: "2024-12-12", stock: 3, subject: "Presentaciones Ejecutivas", category: "Electrónica", semester: "2024-1"},
];


export default function LoanReportsApp() {
  const [loans] = useState<Loan[]>(initialLoans);
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const filteredLoans = useMemo(() => {
    return loans.filter((loan) => {
      const term = searchTerm.toLowerCase();
      const matchesSearch = (
        loan.material.toLowerCase().includes(term) ||
        loan.name.toLowerCase().includes(term) ||
        loan.subject.toLowerCase().includes(term) ||
        loan.prefect.toLowerCase().includes(term) ||
        loan.semester.toLowerCase().includes(term)
      );

      // Filtro por rango de fechas
      if (startDate && endDate) {
        const loanDate = new Date(loan.expirationDate);
        const start = new Date(startDate);
        const end = new Date(endDate);
        return matchesSearch && loanDate >= start && loanDate <= end;
      }

      return matchesSearch;
    });
  }, [loans, searchTerm, startDate, endDate]);

  const mostBorrowedMaterial = useMemo(() => {
    const map = new Map<string, number>();
    filteredLoans.forEach((loan) => {
      map.set(loan.material, (map.get(loan.material) || 0) + loan.units);
    });

    let best = { material: "", count: 0 };
    map.forEach((count, material) => {
      if (count > best.count) best = { material, count };
    });

    return best;
  }, [filteredLoans]);

  const mostActiveSemesterSubject = useMemo(() => {
    const map = new Map<
      string,
      { semester: string; subject: string; count: number }
    >();

    filteredLoans.forEach((loan) => {
      const key = `${loan.semester}-${loan.subject}`;
      const current = map.get(key);
      if (current) current.count += loan.units;
      else map.set(key, { semester: loan.semester, subject: loan.subject, count: loan.units });
    });

    let best = { semester: "", subject: "", count: 0 };
    map.forEach((data) => {
      if (data.count > best.count) best = data;
    });

    return best;
  }, [filteredLoans]);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* HEADER */}
        <header className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
            Reporte de Préstamos
          </h1>
          <p className="text-gray-600 mt-2 text-lg">
            Gestión y análisis profesional de los préstamos de materiales
          </p>
        </header>

        {/* SEARCH */}
        <div className="bg-white p-5 rounded-2xl shadow-sm mb-8 border border-gray-200">
          <label className="text-sm font-semibold text-gray-700 block mb-2">
            Buscar préstamo
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar por material, estudiante, materia o semestre..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 transition"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* DATE FILTER */}
        <div className="bg-white p-5 rounded-2xl shadow-sm mb-8 border border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-semibold text-gray-700">
              Filtrar por rango de fecha de expiración
            </label>
            {(startDate || endDate) && (
              <button
                onClick={() => {
                  setStartDate("");
                  setEndDate("");
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-green-700 bg-green-50 hover:bg-green-100 rounded-lg transition"
              >
                <X size={16} />
                Limpiar filtro
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-600 block mb-1.5">Fecha inicial</label>
              <input
                type="date"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 transition"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div>
              <label className="text-xs text-gray-600 block mb-1.5">Fecha final</label>
              <input
                type="date"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 transition"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>
          {startDate && endDate && (
            <p className="mt-3 text-sm text-gray-600">
              Mostrando préstamos con expiración entre <span className="font-semibold">{startDate}</span> y <span className="font-semibold">{endDate}</span>
            </p>
          )}
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 text-gray-700 border-b">
                <tr>
                  {["Folio", "Nombre", "Material", "Unidades", "Prefecto", "Expiración", "Stock", "Materia"].map((h) => (
                    <th key={h} className="px-6 py-3 text-left font-semibold uppercase text-xs tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredLoans.map((loan) => (
                  <tr key={loan.folio} className="hover:bg-gray-50/70 transition">
                    <td className="px-6 py-3 font-medium">{loan.folio}</td>

                    <td className="px-6 py-3">
                      <div className="flex items-center gap-2 text-gray-800">
                        <User size={16} className="text-gray-400" /> {loan.name}
                      </div>
                    </td>

                    <td className="px-6 py-3 text-gray-900">{loan.material}</td>
                    <td className="px-6 py-3 text-gray-700">{loan.units}</td>
                    <td className="px-6 py-3 text-gray-700">{loan.prefect}</td>
                    <td className="px-6 py-3 text-gray-700">{loan.expirationDate}</td>
                    <td className="px-6 py-3 text-gray-700">{loan.stock}</td>
                    <td className="px-6 py-3 text-gray-700">{loan.subject}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredLoans.length === 0 && (
            <div className="text-center py-12 text-gray-600">
              <Package size={48} className="mx-auto text-gray-400 mb-3" />
              No se encontraron resultados
            </div>
          )}
        </div>

        <p className="mt-3 text-right text-gray-600 text-sm">
          Mostrando <span className="font-semibold">{filteredLoans.length}</span> de {loans.length} préstamos
        </p>

        {/* DASHBOARD WIDGETS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">

          {/* Más prestado */}
          <div className="p-6 rounded-2xl shadow-lg text-white bg-gradient-to-br from-purple-600 to-purple-700">
            <div className="flex items-center gap-3 mb-4">
              <Award size={32} />
              <h2 className="text-xl font-semibold">Material Más Prestado</h2>
            </div>

            <div className="bg-white/20 p-4 rounded-xl backdrop-blur-md">
              <p className="text-2xl font-bold">{mostBorrowedMaterial.material || "N/A"}</p>
              <p className="mt-1">
                <span className="font-semibold">{mostBorrowedMaterial.count}</span> unidades prestadas
              </p>
            </div>
          </div>

          {/* Semestre activo */}
          <div className="p-6 rounded-2xl shadow-lg text-white bg-gradient-to-br from-orange-500 to-orange-600">
            <div className="flex items-center gap-3 mb-4">
              <BookOpen size={32} />
              <h2 className="text-xl font-semibold">Semestre/Materia Más Activa</h2>
            </div>

            <div className="bg-white/20 p-4 rounded-xl backdrop-blur-md">
              <p className="text-lg font-semibold">Semestre: {mostActiveSemesterSubject.semester || "N/A"}</p>
              <p className="text-2xl font-bold">{mostActiveSemesterSubject.subject || "N/A"}</p>
              <p className="mt-1">
                <span className="font-semibold">{mostActiveSemesterSubject.count}</span> materiales prestados
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}