import { useState, useEffect } from 'react';

interface ModuleItem {
  id: number;
  title: string;
  isCompleted: boolean;
}

export function CourseProgress() {
  const [modules, setModules] = useState<ModuleItem[]>([]);
  const [loadingId, setLoadingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);


  useEffect(() => {
    fetch('http://localhost:5000/api/modules')
      .then((res) => res.json())
      .then((data) => setModules(data))
      .catch(() => setError('Не вдалося завантажити модулі з сервера'));
  }, []);


  const handleToggleModule = async (id: number, currentStatus: boolean) => {
    setLoadingId(id);
    setError(null);

    try {
      const response = await fetch(`http://localhost:5000/api/modules/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ isCompleted: !currentStatus }),
      });

      if (!response.ok) {
        throw new Error('Помилка під час оновлення статусу модуля');
      }

      const updatedModule: ModuleItem = await response.json();

      setModules((prev) =>
        prev.map((mod) => (mod.id === id ? updatedModule : mod))
      );
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoadingId(null);
    }
  };

  const completedCount = modules.filter((m) => m.isCompleted).length;
  const progressPercent = modules.length
    ? Math.round((completedCount / modules.length) * 100)
    : 0;

  return (
    <div
      style={{
        maxWidth: '600px',
        margin: '0 auto',
        padding: '24px',
        border: '1px solid #e5e7eb',
        borderRadius: '12px',
        backgroundColor: '#ffffff',
        fontFamily: 'sans-serif',
      }}
    >
      <h3 style={{ marginTop: 0 }}>Прогрес курсу: {progressPercent}%</h3>


      <div
        style={{
          width: '100%',
          height: '10px',
          backgroundColor: '#e5e7eb',
          borderRadius: '5px',
          overflow: 'hidden',
          marginBottom: '20px',
        }}
      >
        <div
          style={{
            width: `${progressPercent}%`,
            height: '100%',
            backgroundColor: '#16a34a',
            transition: 'width 0.3s ease',
          }}
        />
      </div>

      {error && (
        <div
          style={{
            padding: '10px',
            marginBottom: '12px',
            backgroundColor: '#fee2e2',
            color: '#991b1b',
            borderRadius: '6px',
            fontSize: '14px',
          }}
        >
          {error}
        </div>
      )}


      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {modules.map((mod) => {
          const isUpdating = loadingId === mod.id;

          return (
            <div
              key={mod.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                backgroundColor: mod.isCompleted ? '#f0fdf4' : '#f9fafb',
              }}
            >
              <span
                style={{
                  textDecoration: mod.isCompleted ? 'line-through' : 'none',
                  color: mod.isCompleted ? '#6b7280' : '#111827',
                  fontWeight: 500,
                }}
              >
                {mod.title}
              </span>

              <button
                type="button"
                disabled={isUpdating}
                onClick={() => handleToggleModule(mod.id, mod.isCompleted)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: isUpdating ? 'wait' : 'pointer',
                  fontWeight: 'bold',
                  backgroundColor: mod.isCompleted ? '#e5e7eb' : '#2563eb',
                  color: mod.isCompleted ? '#374151' : '#ffffff',
                }}
              >
                {isUpdating
                  ? 'Оновлення...'
                  : mod.isCompleted
                  ? 'Пройдено ✅'
                  : 'Позначити пройденим'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
