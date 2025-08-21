"use client"

import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { DataTable } from "./index"
import type { Column } from "../../types"
import { jest } from "@jest/globals"

interface TestData {
  id: number
  name: string
  email: string
  age: number
}

const testData: TestData[] = [
  { id: 1, name: "John Doe", email: "john@example.com", age: 30 },
  { id: 2, name: "Jane Smith", email: "jane@example.com", age: 25 },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", age: 35 },
]

const testColumns: Column<TestData>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "email", title: "Email", dataIndex: "email", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
]

describe("DataTable", () => {
  it("renders table with data", () => {
    render(<DataTable data={testData} columns={testColumns} />)

    expect(screen.getByRole("table")).toBeInTheDocument()
    expect(screen.getByText("John Doe")).toBeInTheDocument()
    expect(screen.getByText("jane@example.com")).toBeInTheDocument()
    expect(screen.getByText("35")).toBeInTheDocument()
  })

  it("renders column headers", () => {
    render(<DataTable data={testData} columns={testColumns} />)

    expect(screen.getByText("Name")).toBeInTheDocument()
    expect(screen.getByText("Email")).toBeInTheDocument()
    expect(screen.getByText("Age")).toBeInTheDocument()
  })

  it("shows loading state", () => {
    render(<DataTable data={testData} columns={testColumns} loading />)

    expect(screen.getByText("Loading...")).toBeInTheDocument()
    expect(screen.queryByRole("table")).not.toBeInTheDocument()
  })

  it("shows empty state", () => {
    render(<DataTable data={[]} columns={testColumns} />)

    expect(screen.getByText("No data available")).toBeInTheDocument()
    expect(screen.getByText("There are no items to display at this time.")).toBeInTheDocument()
  })

  it("handles sorting", async () => {
    const user = userEvent.setup()
    render(<DataTable data={testData} columns={testColumns} />)

    const nameHeader = screen.getByText("Name")
    await user.click(nameHeader)

    // Check if data is sorted (Bob should come first alphabetically)
    const rows = screen.getAllByRole("row")
    expect(rows[1]).toHaveTextContent("Bob Johnson")
  })

  it("handles row selection when selectable", async () => {
    const user = userEvent.setup()
    const onRowSelect = jest.fn()

    render(<DataTable data={testData} columns={testColumns} selectable onRowSelect={onRowSelect} />)

    const checkboxes = screen.getAllByRole("checkbox")
    await user.click(checkboxes[1]) // Click first data row checkbox

    expect(onRowSelect).toHaveBeenCalledWith([testData[0]])
  })

  it("handles select all", async () => {
    const user = userEvent.setup()
    const onRowSelect = jest.fn()

    render(<DataTable data={testData} columns={testColumns} selectable onRowSelect={onRowSelect} />)

    const selectAllCheckbox = screen.getByLabelText("Select all rows")
    await user.click(selectAllCheckbox)

    expect(onRowSelect).toHaveBeenCalledWith(testData)
  })

  it("renders custom cell content", () => {
    const customColumns: Column<TestData>[] = [
      {
        key: "name",
        title: "Name",
        dataIndex: "name",
        render: (value: string) => <strong>{value}</strong>,
      },
    ]

    render(<DataTable data={testData} columns={customColumns} />)

    expect(screen.getByRole("cell", { name: /john doe/i })).toContainHTML("<strong>John Doe</strong>")
  })

  it("shows selection count when rows are selected", async () => {
    const user = userEvent.setup()

    render(<DataTable data={testData} columns={testColumns} selectable />)

    const checkboxes = screen.getAllByRole("checkbox")
    await user.click(checkboxes[1]) // Select first row
    await user.click(checkboxes[2]) // Select second row

    expect(screen.getByText("2 of 3 row(s) selected")).toBeInTheDocument()
  })

  it("has proper accessibility attributes", () => {
    render(<DataTable data={testData} columns={testColumns} />)

    const table = screen.getByRole("table")
    expect(table).toBeInTheDocument()

    const columnHeaders = screen.getAllByRole("columnheader")
    expect(columnHeaders).toHaveLength(3)

    const rows = screen.getAllByRole("row")
    expect(rows).toHaveLength(4) // 1 header + 3 data rows
  })

  it("handles sorting direction changes", async () => {
    const user = userEvent.setup()
    render(<DataTable data={testData} columns={testColumns} />)

    const ageHeader = screen.getByText("Age")

    // First click - ascending
    await user.click(ageHeader)
    expect(ageHeader.closest("th")).toHaveAttribute("aria-sort", "ascending")

    // Second click - descending
    await user.click(ageHeader)
    expect(ageHeader.closest("th")).toHaveAttribute("aria-sort", "descending")

    // Third click - no sorting
    await user.click(ageHeader)
    expect(ageHeader.closest("th")).toHaveAttribute("aria-sort", "none")
  })
})
