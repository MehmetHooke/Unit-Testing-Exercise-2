

import { useEffect, useState } from 'react';
import './App.css'
import CustomButton from './components/ui/Button'
import MessageBox from './components/ui/MessageBox'
import UserList from './components/user/UserList';
import { getUser, getUsers } from './features/users/userService'
import type { User } from './features/users/usersTypes';
import UserCard from './components/user/UserCard';


function App() {

  const [users, setUsers] = useState<User[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers();
        const getUserData = await getUser(2);
        setUsers(data);
        setUser(getUserData);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();

  }, []);

  return (
    <>
      <div className="main-page" id='center'>
        <h1 >Hello World</h1>
        <CustomButton >Submit</CustomButton>
        <MessageBox
          title="Bilgi"
          message="Tıkla bakalım"
          onClick={() => alert("Tıklandı")}
          style={{ backgroundColor: "black" }}
        />
        <UserList isLoading={loading} users={users} />
        {user && <UserCard isLoading={loading} user={user} />}
      </div>



    </>
  )
}

export default App
