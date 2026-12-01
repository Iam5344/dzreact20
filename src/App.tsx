import { UserProfile } from './components/UserProfile';
import { TaskItem } from './components/TaskItem';

export default function App() {
  const sampleTask = { id: 1, title: 'Інтегрувати TanStack Query', isCompleted: false };

  return (
    <main style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <UserProfile />
      <hr />
      <TaskItem task={sampleTask} />
    </main>
  );
}
