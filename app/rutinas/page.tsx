export default function RutinasPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="mb-6 text-3xl font-bold">Mis Rutinas</h1>
      
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-xl font-bold text-blue-600">Full Body Inicial</h2>
          <p className="mt-2 text-gray-600">Duración: 35 min | Objetivo: Adaptación general</p>
          <p className="mt-3 text-sm font-semibold text-gray-500">Ejercicios: Sentadilla libre, Press pecho, Remo sentado.</p>
        </div>

        <div className="rounded border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-xl font-bold text-blue-600">Cardio Interválico</h2>
          <p className="mt-2 text-gray-600">Duración: 25 min | Objetivo: Resistencia</p>
          <p className="mt-3 text-sm font-semibold text-gray-500">Ejercicios: Bicicleta, Jumping jacks, Cinta inclinada.</p>
        </div>

        <div className="rounded border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-xl font-bold text-blue-600">Fuerza Tren Superior</h2>
          <p className="mt-2 text-gray-600">Duración: 45 min | Objetivo: Hipertrofia</p>
          <p className="mt-3 text-sm font-semibold text-gray-500">Ejercicios: Press militar, Dominadas asistidas, Curl bíceps.</p>
        </div>
      </div>
    </div>
  );
}