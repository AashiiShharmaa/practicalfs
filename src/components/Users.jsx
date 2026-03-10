import { useEffect, useState } from 'react';
import { fetchUsers } from '../services/userService';
import './Users.css';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    /**
     * Fetch users data when component mounts
     */
    const loadUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Custom user data
        const customUsers = [
          {
            id: 1,
            name: 'Aashi',
            email: 'aashi@example.com',
            username: 'aashi_user',
            phone: '9876543210',
            website: 'aashi.com'
          },
          {
            id: 2,
            name: 'Yashika',
            email: 'yashika@example.com',
            username: 'yashika_user',
            phone: '9876543211',
            website: 'yashika.com'
          },
          {
            id: 3,
            name: 'Sparsh',
            email: 'sparsh@example.com',
            username: 'sparsh_user',
            phone: '9876543212',
            website: 'sparsh.com'
          },
          {
            id: 4,
            name: 'Priya',
            email: 'priya@example.com',
            username: 'priya_user',
            phone: '9876543213',
            website: 'priya.com'
          },
          {
            id: 5,
            name: 'Rahul',
            email: 'rahul@example.com',
            username: 'rahul_user',
            phone: '9876543214',
            website: 'rahul.com'
          },
          {
            id: 6,
            name: 'Anjali',
            email: 'anjali@example.com',
            username: 'anjali_user',
            phone: '9876543215',
            website: 'anjali.com'
          },
          {
            id: 7,
            name: 'Vikram',
            email: 'vikram@example.com',
            username: 'vikram_user',
            phone: '9876543216',
            website: 'vikram.com'
          },
          {
            id: 8,
            name: 'Neha',
            email: 'neha@example.com',
            username: 'neha_user',
            phone: '9876543217',
            website: 'neha.com'
          },
          {
            id: 9,
            name: 'Arjun',
            email: 'arjun@example.com',
            username: 'arjun_user',
            phone: '9876543218',
            website: 'arjun.com'
          },
          {
            id: 10,
            name: 'Divya',
            email: 'divya@example.com',
            username: 'divya_user',
            phone: '9876543219',
            website: 'divya.com'
          }
        ];
        
        setUsers(customUsers);
      } catch (err) {
        setError(err.message || 'Failed to fetch users');
        console.error('Error loading users:', err);
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []); // Empty dependency array means this runs only once on mount

  if (loading) {
    return (
      <div className="container loading">
        <p>Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container error">
        <p>Error: {error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Users List</h1>
      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        <div className="users-grid">
          {users.map((user) => (
            <div key={user.id} className="user-card">
              <h2>{user.name}</h2>
              <p className="email">
                <strong>Email:</strong> <a href={`mailto:${user.email}`}>{user.email}</a>
              </p>
              <p className="username">
                <strong>Username:</strong> {user.username}
              </p>
              <p className="phone">
                <strong>Phone:</strong> {user.phone}
              </p>
              <p className="website">
                <strong>Website:</strong> <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer">{user.website}</a>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
