import React, { useEffect, useState } from 'react'
import './Users.css'
import axios from 'axios';
import { toast } from 'react-toastify';

const Users = ({url}) => {
  const [users, setUsers] = useState([]);
  
  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${url}/api/user/list`);
      if (response.data.success) {
        setUsers(response.data.data);
      } else {
        toast.error("Error fetching users");
      }
    } catch (error) {
      toast.error("Network Error");
    }
  }

  useEffect(() => {
    fetchUsers();
  }, [])

  return (
    <div className='users flex-col'>
      <p>All Registered Users</p>
      <div className="users-table">
        <div className="users-table-format title">
          <b>Name</b>
          <b>Email</b>
          <b>User ID</b>
        </div>
        {users.map((user, index) => {
          return (
            <div key={index} className='users-table-format'>
              <p>{user.name}</p>
              <p>{user.email}</p>
              <p>{user._id}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Users
