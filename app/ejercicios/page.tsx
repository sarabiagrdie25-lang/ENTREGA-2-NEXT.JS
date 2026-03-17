export default function EjerciciosPage() {
  return (
    <div className="mx-auto max-w-4xl rounded-lg bg-white p-8 shadow">
      <h1 className="mb-6 text-3xl font-bold">Catálogo de Ejercicios</h1>
      
      <ul className="list-inside list-disc space-y-2 text-gray-700">
        <li>Sentadilla con barra (4x10) - Piernas</li>
        <li>Press de pecho (4x8) - Pectoral</li>
        <li>Bicicleta estática (20 min) - Cardio</li>
        <li>Caminata inclinada (30 min) - Cardio</li>
      </ul>
    </div>
  );
}