"use client"

import { useState, useMemo } from "react"
import { ChevronUp, ChevronDown, ChevronsUpDown, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import type { DataTableProps, Column } from "../../types"

function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
  className,
}: DataTableProps<T>) {
  const [sortConfig, setSortConfig] = useState<{
    key: string
    direction: "asc" | "desc"
  } | null>(null)
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set())

  // Sort data based on current sort configuration
  const sortedData = useMemo(() => {
    if (!sortConfig) return data

    return [...data].sort((a, b) => {
      const column = columns.find((col) => col.key === sortConfig.key)
      if (!column) return 0

      const aValue = a[column.dataIndex]
      const bValue = b[column.dataIndex]

      if (aValue === bValue) return 0

      let comparison = 0
      if (aValue == null) comparison = -1
      else if (bValue == null) comparison = 1
      else if (typeof aValue === "string" && typeof bValue === "string") {
        comparison = aValue.localeCompare(bValue)
      } else if (typeof aValue === "number" && typeof bValue === "number") {
        comparison = aValue - bValue
      } else {
        comparison = String(aValue).localeCompare(String(bValue))
      }

      return sortConfig.direction === "desc" ? -comparison : comparison
    })
  }, [data, sortConfig, columns])

  // Handle column sorting
  const handleSort = (column: Column<T>) => {
    if (!column.sortable) return

    setSortConfig((current) => {
      if (current?.key === column.key) {
        if (current.direction === "asc") {
          return { key: column.key, direction: "desc" }
        } else {
          return null // Remove sorting
        }
      } else {
        return { key: column.key, direction: "asc" }
      }
    })
  }

  // Handle row selection
  const handleRowSelect = (index: number, checked: boolean) => {
    const newSelectedRows = new Set(selectedRows)

    if (checked) {
      newSelectedRows.add(index)
    } else {
      newSelectedRows.delete(index)
    }

    setSelectedRows(newSelectedRows)

    // Call onRowSelect with selected data
    if (onRowSelect) {
      const selectedData = Array.from(newSelectedRows).map((i) => sortedData[i])
      onRowSelect(selectedData)
    }
  }

  // Handle select all
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const allIndices = new Set(sortedData.map((_, index) => index))
      setSelectedRows(allIndices)
      if (onRowSelect) {
        onRowSelect(sortedData)
      }
    } else {
      setSelectedRows(new Set())
      if (onRowSelect) {
        onRowSelect([])
      }
    }
  }

  // Get sort icon for column
  const getSortIcon = (column: Column<T>) => {
    if (!column.sortable) return null

    const isActive = sortConfig?.key === column.key
    const direction = sortConfig?.direction

    if (isActive && direction === "asc") {
      return <ChevronUp className="h-4 w-4" />
    } else if (isActive && direction === "desc") {
      return <ChevronDown className="h-4 w-4" />
    } else {
      return <ChevronsUpDown className="h-4 w-4 opacity-50" />
    }
  }

  const isAllSelected = selectedRows.size === sortedData.length && sortedData.length > 0
  const isIndeterminate = selectedRows.size > 0 && selectedRows.size < sortedData.length

  if (loading) {
    return (
      <div className={cn("border rounded-lg", className)}>
        <div className="flex items-center justify-center h-64">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span>Loading...</span>
          </div>
        </div>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className={cn("border rounded-lg", className)}>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <p className="text-lg font-medium text-muted-foreground">No data available</p>
            <p className="text-sm text-muted-foreground mt-1">There are no items to display at this time.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={cn("border rounded-lg overflow-hidden", className)}>
      <div className="overflow-x-auto">
        <table className="w-full" role="table">
          <thead>
            <tr className="border-b bg-muted/50">
              {selectable && (
                <th className="w-12 px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    ref={(input) => {
                      if (input) input.indeterminate = isIndeterminate
                    }}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                    className="rounded border-input"
                    aria-label="Select all rows"
                  />
                </th>
              )}
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={cn(
                    "px-4 py-3 text-left text-sm font-medium text-muted-foreground",
                    column.sortable && "cursor-pointer select-none hover:text-foreground transition-colors",
                  )}
                  onClick={() => handleSort(column)}
                  role="columnheader"
                  aria-sort={
                    sortConfig?.key === column.key
                      ? sortConfig.direction === "asc"
                        ? "ascending"
                        : "descending"
                      : column.sortable
                        ? "none"
                        : undefined
                  }
                >
                  <div className="flex items-center gap-2">
                    <span>{column.title}</span>
                    {getSortIcon(column)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row, index) => (
              <tr
                key={index}
                className={cn("border-b hover:bg-muted/50 transition-colors", selectedRows.has(index) && "bg-muted/30")}
                role="row"
              >
                {selectable && (
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedRows.has(index)}
                      onChange={(e) => handleRowSelect(index, e.target.checked)}
                      className="rounded border-input"
                      aria-label={`Select row ${index + 1}`}
                    />
                  </td>
                )}
                {columns.map((column) => (
                  <td key={column.key} className="px-4 py-3 text-sm" role="cell">
                    {column.render ? column.render(row[column.dataIndex], row) : String(row[column.dataIndex] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer with selection info */}
      {selectable && selectedRows.size > 0 && (
        <div className="px-4 py-2 bg-muted/30 border-t text-sm text-muted-foreground">
          {selectedRows.size} of {sortedData.length} row(s) selected
        </div>
      )}
    </div>
  )
}

export default DataTable
