export default function Dashboard({ title, user, tasks }) {
  return (
    <section>
      <h1 className="font-display text-3xl font-bold text-plum">{title}</h1>
      <p className="mt-2 text-muted">Signed in as {user.name} ({user.role})</p>
      <ul className="mt-6 list-disc pl-5">
        {tasks.map((task) => <li key={task}>{task} (coming next)</li>)}
      </ul>
    </section>
  );
}
