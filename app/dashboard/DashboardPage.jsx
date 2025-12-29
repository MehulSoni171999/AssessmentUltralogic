"use client"

import React, { useEffect, useState } from 'react'
import useFechData from "../hooks/useFechData"
const DashboardPage = () => {
const [search, setSearch] = useState("")
  const [users, setUsers] = useState([]);

 const {data,error,loading} = useFechData("https://jsonplaceholder.typicode.com/users")
     if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

if (data.length && users.length === 0) {
    setUsers(data);
  }
   const filteredUsers = data.filter((user) => {
    const searchText = search.toLowerCase();

    return (
      user.name.toLowerCase().includes(searchText) ||
      user.email.toLowerCase().includes(searchText)
    );
  });

 const sortedData = [...filteredUsers].sort((a, b) => {
    const nameCompare = a.name.localeCompare(b.name);
    if (nameCompare !== 0) return nameCompare;
    return a.company?.name.localeCompare(b.company?.name);
  });

  return (
    <div className='p-3'>
      <h1>Users Dashboard</h1>



      <div className=' w-3xl p-4'>
<input
  type="text"
        placeholder="Search by name or company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4 w-full max-w-md border border-gray-300 rounded-md px-3 py-2 focus:outline-none "
/>
      </div>
  <div className="width-auto grid grid-cols-4 gap-4 bg-gray-100 p-3 rounded-md font-semibold">
        <h3>Name</h3>
        <h3>Email</h3>
        <h3>Phone</h3>
        <h3>Company</h3>
      </div>

         <div className="mt-4 space-y-2">
       {sortedData.length > 0 ? (
          sortedData.map((user) => (
            <div
              key={user.id}
              className="grid grid-cols-4 gap-4 bg-white p-3 rounded-md     "
            >
              <p>{user?.name}</p>
              <p className="truncate">{user?.email}</p>
              <p>{user?.phone}</p>
              <p>{user?.company?.name}</p>
            </div>
          ))
        ) : (
          <p className="mt-4 text-gray-500">No users found</p>
        )}
      </div>
    </div>
  )
}

export default DashboardPage