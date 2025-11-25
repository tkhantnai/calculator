import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { api } from './api/client';

const queryClient = new QueryClient();

const Dashboard = () => {
  const { data, refetch } = useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const { data } = await api.get('/health/dashboard');
      return data;
    }
  });
  return (
    <div>
      <h2>Dashboard</h2>
      <p>Heart Rate: {data?.heartRate ?? '—'} bpm</p>
      <p>Steps Today: {data?.stepsToday ?? 0}</p>
      <p>Calories Burned: {data?.caloriesBurnedToday ?? 0}</p>
      <p>Calories Intake: {data?.caloriesIntakeToday ?? 0}</p>
      <button onClick={() => refetch()}>Refresh</button>
      <p style={{ color: '#777' }}>Data is synced by the Android app via backend; web cannot read sensors directly.</p>
    </div>
  );
};

const Workouts = () => {
  const { data } = useQuery({
    queryKey: ['workouts'],
    queryFn: async () => {
      const { data } = await api.get('/workouts/list');
      return data;
    }
  });
  return (
    <div>
      <h2>Workouts</h2>
      {(data || []).map((w: any) => (
        <div key={w._id} style={{ borderBottom: '1px solid #ddd', padding: 8 }}>
          <strong>{w.title}</strong>
          <p>{w.description}</p>
          <button>Watch</button>
          <button>Mark as Done</button>
        </div>
      ))}
    </div>
  );
};

const Login = ({ onToken }: { onToken: (t: string) => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const login = async () => {
    const { data } = await api.post('/auth/login', { email, password });
    api.defaults.headers.common.Authorization = `Bearer ${data.token}`;
    onToken(data.token);
  };
  return (
    <div>
      <h2>Login</h2>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={login}>Log in</button>
    </div>
  );
};

const App = () => {
  const [token, setToken] = useState<string | null>(null);
  if (!token) return <Login onToken={setToken} />;
  return (
    <div style={{ padding: 16 }}>
      <h1>HealthSync Coach Web</h1>
      <Dashboard />
      <Workouts />
    </div>
  );
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  );
}
