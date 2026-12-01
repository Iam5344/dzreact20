import { useQuery } from '@tanstack/react-query';

interface UserProfile {
  fullName: string;
  email: string;
  phones: { number: string }[];
  languages: { value: string; label: string }[];
}

const fetchProfile = async (): Promise<UserProfile> => {
  const response = await fetch('http://localhost:5000/api/profile');
  if (!response.ok) {
    throw new Error('Помилка завантаження профілю');
  }
  return response.json();
};

export function ProfileView() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['userProfile'],
    queryFn: fetchProfile,
  });

  if (isLoading) return <p>Завантаження профілю...</p>;
  if (isError) return <p style={{ color: 'red' }}>{error.message}</p>;

  return (
    <div style={{ padding: '16px', border: '1px solid #e5e7eb', borderRadius: '8px', marginBottom: '20px' }}>
      <h3 style={{ marginTop: 0 }}>Профіль студента</h3>
      <p><strong>ПІБ:</strong> {data?.fullName}</p>
      <p><strong>Email:</strong> {data?.email}</p>
      <p><strong>Телефони:</strong> {data?.phones.map((p) => p.number).join(', ')}</p>
      <p><strong>Мови:</strong> {data?.languages.map((l) => l.label).join(', ')}</p>
    </div>
  );
}
