import { useNavigate } from 'react-router-dom';
import { User, Building2, Home } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import type { Role } from '../../types';

export function RoleSwitcher() {
  const { role, setRole } = useAuth();
  const navigate = useNavigate();

  const roles: { value: Role; label: string; icon: React.ReactNode; path: string }[] = [
    { value: 'guest', label: 'Landing Page', icon: <Home className="w-4 h-4" />, path: '/' },
    { value: 'employee', label: 'Employee Portal', icon: <User className="w-4 h-4" />, path: '/employee' },
    { value: 'employer', label: 'Employer Dashboard', icon: <Building2 className="w-4 h-4" />, path: '/employer' },
  ];

  const handleRoleChange = (newRole: Role, path: string) => {
    setRole(newRole);
    navigate(path);
  };

  return (
    <div className="fixed top-4 right-4 z-40 bg-white rounded-lg shadow-lg border border-gray-200 p-2">
      <div className="text-xs font-medium text-gray-500 px-2 pb-2">Switch View</div>
      <div className="flex flex-col gap-1">
        {roles.map((r) => (
          <button
            key={r.value}
            onClick={() => handleRoleChange(r.value, r.path)}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              role === r.value
                ? 'bg-primary-100 text-primary-700'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            {r.icon}
            {r.label}
          </button>
        ))}
      </div>
    </div>
  );
}
