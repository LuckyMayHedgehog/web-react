import { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEmployees } from '../features/employees/employeesThunks.js';
import EmployeeCard from '../components/EmployeeCard.jsx';

export default function About() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.employees);
  const [q, setQ] = useState('');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchEmployees());
    }
  }, [status, dispatch]);

  const list = useMemo(() => {
    const data = Array.isArray(items) ? items : [];
    if (!q) return data;

    const n = q.toLowerCase();
    return data.filter(
      (u) =>
        u.name.toLowerCase().includes(n) ||
        (u.company?.name || '').toLowerCase().includes(n)
    );
  }, [items, q]);

  const loading = status === 'loading';
  const hasError = status === 'failed' && error;
  const noData = status === 'succeeded' && Array.isArray(list) && list.length === 0;

  return (
    <div>
      <h2>Про нас</h2>
      <p style={{ color: 'var(--fg-muted, #6b7280)' }}>
        Наша команда нижче. Спробуйте пошук за ім'ям або компанією:
      </p>

      <div style={{ marginBottom: '1.5rem' }}>
        <input
          type="text"
          placeholder="Пошук за ім'ям або компанією..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          style={{
            padding: '0.6rem 1rem',
            width: '100%',
            maxWidth: '360px',
            borderRadius: '0.375rem',
            border: '1px solid var(--border)',
            background: 'inherit',
            color: 'inherit',
            boxSizing: 'border-box',
          }}
        />
      </div>

      {loading && <p>Завантаження...</p>}

      {!loading && hasError && (
        <div
          style={{
            border: '1px solid var(--border)',
            padding: '1rem',
            borderRadius: '8px',
          }}
        >
          Помилка: {error}
        </div>
      )}

      {!loading && !hasError && noData && <p>Даних немає</p>}

      {!loading && !hasError && Array.isArray(list) && list.length > 0 && (
        <div className="cards">
          {list.map((u) => (
            <EmployeeCard key={u.id} user={u} />
          ))}
        </div>
      )}
    </div>
  );
}