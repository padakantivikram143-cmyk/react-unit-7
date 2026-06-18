import React from 'react';
import { Usecards  } from './components/userCards.jsx';
import UserList from './components/userList.jsx';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

function App() {
  const { data: users, loading, error } = UseCards(API_URL);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error fetching data</p>;

  return (
    <div className="app">
      <h1>User Dashboard</h1>
      <UserList users={users} />
    </div>
  );
}

export default App;