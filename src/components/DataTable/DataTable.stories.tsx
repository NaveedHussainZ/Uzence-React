import type { Meta, StoryObj } from "@storybook/react"
import { DataTable } from "./index"
import type { Column } from "../../types"

// Sample data types
interface User {
  id: number
  name: string
  email: string
  role: string
  status: "active" | "inactive"
  joinDate: string
}

interface Product {
  id: number
  name: string
  category: string
  price: number
  stock: number
  rating: number
}

// Sample data
const sampleUsers: User[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    role: "Admin",
    status: "active",
    joinDate: "2023-01-15",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    role: "User",
    status: "active",
    joinDate: "2023-02-20",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob@example.com",
    role: "Moderator",
    status: "inactive",
    joinDate: "2023-03-10",
  },
  {
    id: 4,
    name: "Alice Brown",
    email: "alice@example.com",
    role: "User",
    status: "active",
    joinDate: "2023-04-05",
  },
]

const sampleProducts: Product[] = [
  { id: 1, name: "Laptop Pro", category: "Electronics", price: 1299, stock: 15, rating: 4.8 },
  { id: 2, name: "Wireless Mouse", category: "Electronics", price: 29, stock: 50, rating: 4.2 },
  { id: 3, name: "Office Chair", category: "Furniture", price: 199, stock: 8, rating: 4.5 },
  { id: 4, name: "Desk Lamp", category: "Furniture", price: 45, stock: 25, rating: 4.0 },
]

// Column definitions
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
    render: (value: string) => (
      <span
        className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
          value === "active"
            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
            : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
        }`}
      >
        {value}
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

const productColumns: Column<Product>[] = [
  {
    key: "name",
    title: "Product Name",
    dataIndex: "name",
    sortable: true,
  },
  {
    key: "category",
    title: "Category",
    dataIndex: "category",
    sortable: true,
  },
  {
    key: "price",
    title: "Price",
    dataIndex: "price",
    sortable: true,
    render: (value: number) => `$${value.toFixed(2)}`,
  },
  {
    key: "stock",
    title: "Stock",
    dataIndex: "stock",
    sortable: true,
  },
  {
    key: "rating",
    title: "Rating",
    dataIndex: "rating",
    sortable: true,
    render: (value: number) => (
      <div className="flex items-center gap-1">
        <span>{value}</span>
        <span className="text-yellow-500">★</span>
      </div>
    ),
  },
]

const meta: Meta<typeof DataTable> = {
  title: "Components/DataTable",
  component: DataTable,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data: sampleUsers,
    columns: userColumns,
  },
}

export const WithSelection: Story = {
  args: {
    data: sampleUsers,
    columns: userColumns,
    selectable: true,
    onRowSelect: (selectedRows) => {
      console.log("Selected rows:", selectedRows)
    },
  },
}

export const ProductTable: Story = {
  args: {
    data: sampleProducts,
    columns: productColumns,
    selectable: true,
  },
}

export const Loading: Story = {
  args: {
    data: sampleUsers,
    columns: userColumns,
    loading: true,
  },
}

export const EmptyState: Story = {
  args: {
    data: [],
    columns: userColumns,
  },
}

export const CustomRendering: Story = {
  args: {
    data: sampleUsers,
    columns: [
      {
        key: "avatar",
        title: "Avatar",
        dataIndex: "name",
        render: (name: string) => (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-medium">
              {name.charAt(0)}
            </div>
            <span>{name}</span>
          </div>
        ),
      },
      ...userColumns.slice(1),
    ],
    selectable: true,
  },
}

export const LargeDataset: Story = {
  args: {
    data: Array.from({ length: 100 }, (_, i) => ({
      id: i + 1,
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      role: ["Admin", "User", "Moderator"][i % 3],
      status: i % 4 === 0 ? ("inactive" as const) : ("active" as const),
      joinDate: new Date(2023, Math.floor(i / 10), (i % 28) + 1).toISOString().split("T")[0],
    })),
    columns: userColumns,
    selectable: true,
  },
}
