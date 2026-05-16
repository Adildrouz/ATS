export default function StorySteps() {
  const steps = [
    {
      title: 'Vous parlez de vous',
      desc: 'Racontez votre parcours, vos réussites clés et votre objectif.',
      icon: '✍️',
    },
    {
      title: 'Nous optimisons avec l’IA',
      desc: 'Structure, mots‑clés et compatibilité ATS sont peaufinés.',
      icon: '🤖',
    },
    {
      title: 'Vous décrochez l’entretien',
      desc: 'Envoyez un CV lisible par les recruteurs et les ATS.',
      icon: '📩',
    },
  ];
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {steps.map((s, i) => (
        <div key={i} className="rounded-2xl border bg-white p-6 shadow-sm">
          <div className="text-2xl mb-3">{s.icon}</div>
          <div className="font-semibold text-gray-900 mb-1">{s.title}</div>
          <div className="text-sm text-gray-600">{s.desc}</div>
        </div>
      ))}
    </div>
  );
}


