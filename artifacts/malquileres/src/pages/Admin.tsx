import React, { useState } from "react";
import { ChevronLeft, ChevronRight, LogOut, Lock } from "lucide-react";
import { useGetBookedDates, useToggleBookedDate } from "@workspace/api-client-react";

const MONTHS_ES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
const DAYS_ES = ["Lu","Ma","Mi","Ju","Vi","Sa","Do"];

const PROPERTIES = [
  { id: "departamento-centrico", label: "Departamento Centrico — Jesus Maria, Cordoba" },
];

const toKey = (y: number, m: number, d: number) =>
  `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

const AdminCalendar = ({ propertyId, password }: { propertyId: string; password: string }) => {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const { data, isLoading, refetch } = useGetBookedDates(propertyId);
  const toggle = useToggleBookedDate();

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const offset = firstDay === 0 ? 6 : firstDay - 1;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const bookedSet = new Set(data?.dates ?? []);

  const cells: (number | null)[] = [
    ...Array(offset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const handleToggle = (day: number) => {
    const date = toKey(year, month, day);
    toggle.mutate(
      { propertyId, data: { date, password } },
      { onSuccess: () => refetch() }
    );
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <button
          onClick={() => setViewDate(new Date(year, month - 1, 1))}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
        >
          <ChevronLeft className="w-4 h-4 text-gray-500" />
        </button>
        <span className="font-semibold text-gray-800">{MONTHS_ES[month]} {year}</span>
        <button
          onClick={() => setViewDate(new Date(year, month + 1, 1))}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
        >
          <ChevronRight className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      <div className="grid grid-cols-7 mb-2">
        {DAYS_ES.map((d) => (
          <div key={d} className="text-center text-xs font-medium text-gray-400 py-1">{d}</div>
        ))}
      </div>

      {isLoading ? (
        <div className="h-40 flex items-center justify-center text-gray-400 text-sm">Cargando...</div>
      ) : (
        <div className="grid grid-cols-7 gap-y-1">
          {cells.map((day, i) => {
            if (!day) return <div key={i} />;
            const key = toKey(year, month, day);
            const isBooked = bookedSet.has(key);
            const isPast = new Date(year, month, day) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
            const isToday = toKey(today.getFullYear(), today.getMonth(), today.getDate()) === key;
            const isPending = toggle.isPending;

            return (
              <button
                key={key}
                disabled={isPast || isPending}
                onClick={() => handleToggle(day)}
                className={`
                  text-center text-sm py-1.5 rounded-lg mx-0.5 font-medium transition-all
                  ${isPast ? "text-gray-300 cursor-default" : "cursor-pointer"}
                  ${isBooked && !isPast ? "bg-red-100 text-red-600 hover:bg-red-200" : ""}
                  ${!isBooked && !isPast ? "text-gray-700 hover:bg-green-50 hover:text-green-700" : ""}
                  ${isToday ? "ring-2 ring-gray-800 font-bold" : ""}
                `}
              >
                {day}
              </button>
            );
          })}
        </div>
      )}

      <div className="flex items-center gap-6 mt-4 pt-4 border-t border-gray-100 text-xs text-gray-500">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-red-100 border border-red-200 inline-block" />
          Reservado — click para liberar
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-white border border-gray-200 inline-block" />
          Disponible — click para reservar
        </div>
      </div>
    </div>
  );
};

const Admin = () => {
  const [input, setInput] = useState("");
  const [password, setPassword] = useState(sessionStorage.getItem("adminPwd") ?? "");
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setChecking(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/booked-dates/test/toggle`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date: "2000-01-01", password: input }),
      });
      if (res.status === 401) {
        setError("Contraseña incorrecta. Intentá de nuevo.");
      } else {
        sessionStorage.setItem("adminPwd", input);
        setPassword(input);
      }
    } catch {
      setError("Error de conexión. Intentá de nuevo.");
    } finally {
      setChecking(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("adminPwd");
    setPassword("");
    setInput("");
  };

  if (!password) {
    return (
      <div className="min-h-screen bg-[#f8f7f5] flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 w-full max-w-sm">
          <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl mx-auto mb-6">
            <Lock className="w-5 h-5 text-gray-600" />
          </div>
          <h1 className="text-xl font-serif font-bold text-center text-gray-900 mb-1">Panel de Administración</h1>
          <p className="text-sm text-center text-gray-500 mb-6">M-Alquileres y Propiedades</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Contraseña"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-800 transition-all"
              data-testid="input-admin-password"
              autoFocus
            />
            {error && <p className="text-red-500 text-xs text-center">{error}</p>}
            <button
              type="submit"
              disabled={!input || checking}
              data-testid="button-admin-login"
              className="w-full bg-gray-900 text-white py-3 rounded-xl text-sm font-medium hover:bg-gray-700 transition-colors disabled:opacity-50"
            >
              {checking ? "Verificando..." : "Ingresar"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f7f5]">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="font-serif font-bold text-gray-900">Panel de Administración</h1>
          <p className="text-xs text-gray-500 mt-0.5">M-Alquileres y Propiedades</p>
        </div>
        <div className="flex items-center gap-3">
          <a href="/" className="text-sm text-gray-500 hover:text-gray-800 transition-colors">Ver sitio</a>
          <button
            onClick={handleLogout}
            data-testid="button-admin-logout"
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Salir
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-10 space-y-10">
        <div>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Cómo usar</h2>
          <div className="bg-white rounded-2xl border border-gray-200 p-5 text-sm text-gray-600 space-y-1.5">
            <p>Hacé click en un día para <span className="font-medium text-red-600">marcarlo como reservado</span> (aparece en rojo).</p>
            <p>Hacé click de nuevo en ese día para <span className="font-medium text-green-700">liberarlo como disponible</span>.</p>
            <p>Los días pasados no se pueden editar. Los cambios se guardan automáticamente.</p>
          </div>
        </div>

        {PROPERTIES.map((prop) => (
          <div key={prop.id}>
            <h2 className="font-serif font-semibold text-gray-900 text-lg mb-3">{prop.label}</h2>
            <AdminCalendar propertyId={prop.id} password={password} />
          </div>
        ))}
      </main>
    </div>
  );
};

export default Admin;
