import { useMutation, useQueryClient } from '@tanstack/react-query';

interface Task {
  id: number;
  title: string;
  isCompleted: boolean;
}

export function TaskItem({ task }: { task: Task }) {
  const queryClient = useQueryClient();

  const toggleStatusMutation = useMutation({
    mutationFn: async (updatedTask: { id: number; isCompleted: boolean }) => {
      const res = await fetch(`/api/tasks/${updatedTask.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isCompleted: updatedTask.isCompleted }),
      });
      if (!res.ok) throw new Error('Помилка оновлення статусу');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  return (
    <div>
      <span>{task.title} — {task.isCompleted ? 'Виконано' : 'Не виконано'}</span>
      <button
        disabled={toggleStatusMutation.isPending}
        onClick={() =>
          toggleStatusMutation.mutate({
            id: task.id,
            isCompleted: !task.isCompleted,
          })
        }
      >
        {toggleStatusMutation.isPending ? 'Збереження...' : 'Змінити статус'}
      </button>
    </div>
  );
}
