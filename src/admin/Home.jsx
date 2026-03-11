import React from 'react'

export default function Home() {
const adminUsername = sessionStorage.getItem('adminUsername') || 'Unknown Admin';

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Logged as <strong>{adminUsername}</strong></p>
    </div>
  )
}
