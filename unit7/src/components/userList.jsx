import React, { useState, useMemo } from 'react';
import UserCards from './userCards.jsx';

const UserList = ({ users }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [users, searchTerm]);

  return (
    <div>
      <input
        type="text"
        placeholder="Search by name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className="user-list">
        {filteredUsers.map((user) => (
          <UserCards key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default UserList;