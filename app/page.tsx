"use client"

import type React from "react"
import { useState } from "react"
import InputField from "@/src/components/InputField/InputField"
import DataTable from "@/src/components/DataTable/DataTable"
import type { Column } from "@/src/types"

// Sample data for the demo
interface User {
  id: number
  name: string
  email: string
  role: string
  status: "active" | "inactive"
  joinDate: string
  avatar?: string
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
  {
    id: 5,
    name: "Charlie Wilson",
    email: "charlie.wilson@example.com",
    role: "User",
    status: "active",
    joinDate: "2023-05-12",
  },
]

const userColumns: Column<User>[] = [
  {
    key: "name",
    title: "Name",
    dataIndex: "name",
    sortable: true,
    render: (name: string) => (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-medium">
          {name.charAt(0)}
        </div>
        <span className="font-medium">{name}</span>
      </div>
    ),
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
    render: (role: string) => (
      <span className="inline-flex px-2 py-1 text-xs font-medium rounded-md bg-secondary text-secondary-foreground">
        {role}
      </span>
    ),
  },
  {
    key: "status",
    title: "Status",
    dataIndex: "status",
    sortable: true,
    render: (status: string) => (
      <span
        className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
          status === "active"
            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
            : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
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
    render: (date: string) => new Date(date).toLocaleDateString(),
  },
]

export default function ComponentsDemo() {
  const [searchValue, setSearchValue] = useState("")
  const [emailValue, setEmailValue] = useState("")
  const [passwordValue, setPasswordValue] = useState("")
  const [selectedUsers, setSelectedUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value)
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmailValue(e.target.value)
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordValue(e.target.value)
  }

  const handleUserSelection = (users: User[]) => {
    setSelectedUsers(users)
  }

  const toggleLoading = () => {
    setIsLoading(!isLoading)
  }

  // Filter users based on search
  const filteredUsers = sampleUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(searchValue.toLowerCase()) ||
      user.email.toLowerCase().includes(searchValue.toLowerCase()) ||
      user.role.toLowerCase().includes(searchValue.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-3xl font-bold text-foreground">React Components Demo</h1>
          <p className="text-muted-foreground mt-2">
            Showcase of InputField and DataTable components with TypeScript and TailwindCSS
          </p>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8 space-y-12">
        {/* InputField Demo Section */}
        <section>
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-2">InputField Component</h2>
            <p className="text-muted-foreground">
              A flexible input component with validation states, multiple variants, and accessibility features.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Basic Examples */}
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-foreground">Basic Examples</h3>

              <InputField
                label="Search Users"
                placeholder="Type to search..."
                value={searchValue}
                onChange={handleSearch}
                showClearButton
                helperText="Search by name, email, or role"
              />

              <InputField
                label="Email Address"
                type="email"
                placeholder="Enter your email"
                value={emailValue}
                onChange={handleEmailChange}
                variant="filled"
              />

              <InputField
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={passwordValue}
                onChange={handlePasswordChange}
                showPasswordToggle
                variant="outlined"
              />
            </div>

            {/* Variants and States */}
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-foreground">Variants & States</h3>

              <div className="space-y-4">
                <InputField variant="outlined" placeholder="Outlined variant" label="Outlined" size="sm" />
                <InputField variant="filled" placeholder="Filled variant" label="Filled" size="md" />
                <InputField variant="ghost" placeholder="Ghost variant" label="Ghost" size="lg" />
              </div>

              <div className="space-y-4">
                <InputField placeholder="Disabled state" label="Disabled" disabled />
                <InputField placeholder="Loading state" label="Loading" loading />
                <InputField placeholder="Invalid state" label="Invalid" invalid errorMessage="This field is required" />
              </div>
            </div>
          </div>
        </section>

        {/* DataTable Demo Section */}
        <section>
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-2">DataTable Component</h2>
            <p className="text-muted-foreground">
              A data table with sorting, row selection, loading states, and custom cell rendering.
            </p>
          </div>

          {/* Table Controls */}
          <div className="flex flex-wrap items-center gap-4 mb-6 p-4 bg-muted/50 rounded-lg">
            <button
              onClick={toggleLoading}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
            >
              {isLoading ? "Stop Loading" : "Show Loading"}
            </button>

            {selectedUsers.length > 0 && (
              <div className="text-sm text-muted-foreground">
                Selected: {selectedUsers.map((user) => user.name).join(", ")}
              </div>
            )}
          </div>

          {/* Data Table */}
          <DataTable
            data={filteredUsers}
            columns={userColumns}
            loading={isLoading}
            selectable
            onRowSelect={handleUserSelection}
            className="shadow-sm"
          />

          {searchValue && (
            <p className="text-sm text-muted-foreground mt-4">
              Showing {filteredUsers.length} of {sampleUsers.length} users
              {searchValue && ` matching "${searchValue}"`}
            </p>
          )}
        </section>

        {/* Features Overview */}
        <section className="bg-muted/30 rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Features Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium text-foreground mb-3">InputField Features</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Multiple variants: outlined, filled, ghost</li>
                <li>• Three sizes: small, medium, large</li>
                <li>• Validation states with error messages</li>
                <li>• Loading and disabled states</li>
                <li>• Clear button and password toggle</li>
                <li>• Full accessibility support</li>
                <li>• TypeScript with proper typing</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-medium text-foreground mb-3">DataTable Features</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Column sorting with visual indicators</li>
                <li>• Row selection (single/multiple)</li>
                <li>• Custom cell rendering</li>
                <li>• Loading and empty states</li>
                <li>• Responsive design</li>
                <li>• Accessibility with ARIA labels</li>
                <li>• TypeScript generics for type safety</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card mt-12">
        <div className="container mx-auto px-6 py-6 text-center text-muted-foreground">
          <p>Built with React, TypeScript, and TailwindCSS</p>
        </div>
      </footer>
    </div>
  )
}
