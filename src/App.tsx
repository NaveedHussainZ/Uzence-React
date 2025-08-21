"use client"

import type React from "react"

import { useState } from "react"
import { InputField } from "./components/InputField"
import { DataTable } from "./components/DataTable"
import type { Column } from "./types"

// Sample data for the demo
interface User {
  id: number
  name: string
  email: string
  role: string
  status: "active" | "inactive"
  joinDate: string
}

const sampleUsers: User[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Admin",
    status: "active",
    joinDate: "2023-01-15",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    role: "User",
    status: "active",
    joinDate: "2023-02-20",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob.johnson@example.com",
    role: "Moderator",
    status: "inactive",
    joinDate: "2023-03-10",
  },
  {
    id: 4,
    name: "Alice Brown",
    email: "alice.brown@example.com",
    role: "User",
    status: "active",
    joinDate: "2023-04-05",
  },
]

const userColumns: Column<User>[] = [
  {
    key: "name",
    title: "Name",
    dataIndex: "name",
    sortable: true,
  },
  {
    key: "email",
    title: "Email",
    dataIndex: "email",
    sortable: true,
  },
  {
    key: "role",
    title: "Role",
    dataIndex: "role",
    sortable: true,
  },
  {
    key: "status",
    title: "Status",
    dataIndex: "status",
    sortable: true,
    render: (status: string) => (
      <span
        className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
          status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
        }`}
      >
        {status}
      </span>
    ),
  },
  {
    key: "joinDate",
    title: "Join Date",
    dataIndex: "joinDate",
    sortable: true,
  },
]

function App() {
  const [searchValue, setSearchValue] = useState("")
  const [selectedUsers, setSelectedUsers] = useState<User[]>([])

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value)
  }

  const handleUserSelection = (users: User[]) => {
    setSelectedUsers(users)
  }

  const filteredUsers = sampleUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(searchValue.toLowerCase()) ||
      user.email.toLowerCase().includes(searchValue.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">React Components Demo</h1>
          <p className="text-gray-600">InputField and DataTable components showcase</p>
        </header>

        <section className="bg-white rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">InputField Examples</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField
              label="Search Users"
              placeholder="Type to search..."
              value={searchValue}
              onChange={handleSearch}
              showClearButton
            />
            <InputField
              label="Password"
              type="password"
              placeholder="Enter password"
              showPasswordToggle
              variant="filled"
            />
          </div>
        </section>

        <section className="bg-white rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">DataTable Example</h2>
          <DataTable data={filteredUsers} columns={userColumns} selectable onRowSelect={handleUserSelection} />
          {selectedUsers.length > 0 && (
            <p className="mt-4 text-sm text-gray-600">Selected: {selectedUsers.map((user) => user.name).join(", ")}</p>
          )}
        </section>
      </div>
    </div>
  )
}

export default App
