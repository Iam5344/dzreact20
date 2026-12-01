import { useQuery } from '@tanstack/react-query';

interface UserProfile {
  fullName: string;
  email: string;
}

export function UserProfile() {
  const { data, isLoading, isError } = useQuery<UserProfile>({
    queryKey: ['profile'],
    queryFn: async () => {
      const res = await fetch('/api/profile');
      if (!res.ok) throw new Error('Помилка завантаження профілю');
      return res.json();
    },
  });

  if (isLoading) return <p>Завантаження профілю...</p>;
  if (isError) return <p>Не вдалося отримати дані профілю</p>;

  return (
    <div>
      <h3>{data?.fullName}</h3>
      <p>{data?.email}</p>
    </div>
  );
}
