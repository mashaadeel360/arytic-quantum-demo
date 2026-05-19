import Card from "./UI/Card";

export default function SmartCard({ name, score, skills }) {
  return (
    <Card className="max-w-md mx-auto">
      <h3 className="text-xl font-bold">{name}</h3>
      <p className="text-blue-600 font-semibold text-lg">{score}% Match</p>

      <ul className="mt-4 space-y-1">
        {skills.map((s) => (
          <li key={s} className="text-slate-700">
            • {s}
          </li>
        ))}
      </ul>
    </Card>
  );
}
