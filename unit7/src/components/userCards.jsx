import React from 'react';

const UserCards = ({ user }) => {
  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      {/* Add more user info if needed */}
    </div>
  );
};

export default userCards;