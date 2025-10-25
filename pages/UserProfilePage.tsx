import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/Button';
import { useNotification } from '../hooks/useNotification';

const UserProfilePage: React.FC = () => {
  const { user, updateUser } = useAuth();
  const { addNotification } = useNotification();
  
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  const validate = () => {
    const newErrors: { name?: string; email?: string } = {};
    if (!name.trim()) {
      newErrors.name = 'Name is required.';
    }
    if (!email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveChanges = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || !user) return;

    setIsSaving(true);
    try {
      await updateUser(user.id, { name, email });
      addNotification('Profile updated successfully!', 'success');
    } catch (error) {
      addNotification('An error occurred while updating.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  if (!user) {
    return <div>Loading profile...</div>;
  }
  
  const isChanged = user.name !== name || user.email !== email;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-surface p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-on-surface mb-6 text-center">My Profile</h1>
        
        <div className="flex flex-col items-center mb-6">
            <img src={user.avatarUrl} alt={user.name} className="w-24 h-24 rounded-full shadow-md mb-2" />
            <p className="text-on-surface-secondary text-sm">Avatars are randomly assigned.</p>
        </div>

        <form onSubmit={handleSaveChanges} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-on-surface-secondary">Full Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-on-surface-secondary">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div className="flex flex-col items-center">
            <Button
              type="submit"
              isLoading={isSaving}
              disabled={isSaving || !isChanged}
              className="w-full sm:w-auto"
            >
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserProfilePage;