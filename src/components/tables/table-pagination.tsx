import { useState } from "react"
import { Btn } from "@/components/ui/button"
import { ChevronsLeft, ChevronLeft, ChevronRight, ChevronsRight } from "lucide-react"

type Props = {
  totalRows: number
  currentPage: number
  setCurrentPage:React.Dispatch<React.SetStateAction<number>>
  rowsPerPage: number
  setRowsPerPage: React.Dispatch<React.SetStateAction<number>>
}

export default function StaffPagination({ totalRows, currentPage, setCurrentPage, rowsPerPage, setRowsPerPage }: Props) {
  // const [currentPage, setCurrentPage] = useState(1)
  // const [rowsPerPage, setRowsPerPage] = useState(25)

  const totalPages = Math.max(1, Math.ceil(totalRows / rowsPerPage))

  const start = (currentPage - 1) * rowsPerPage + 1
  const end = Math.min(currentPage * rowsPerPage, totalRows)

  const visiblePages = () => {
    const maxVisible = 5
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2))
    let endPage = Math.min(totalPages, startPage + maxVisible - 1)

    if (endPage - startPage < maxVisible - 1) {
      startPage = Math.max(1, endPage - maxVisible + 1)
    }

    const pages = []
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i)
    }
    return pages
  }

  return (
    <div className="flex items-center justify-between pt-3  text-sm text-gray-600">

      {/* Left text */}
      <div>
        Showing <strong>{start}-{end}</strong> of{" "}
        <strong>{totalRows}</strong> results
      </div>

      {/* Center pagination */}
      <div className="flex items-center gap-1">

        <Btn
          variant="outline"
          size="sm"
          className="px-2 py-0.5 text-xs rounded border-gray-200 bg-white hover:bg-gray-100 focus:outline-none focus-visible:ring-0 shadow-none"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(1)}
        >
          <span className="flex flex-row items-center gap-1">
            <ChevronsLeft className="w-5 h-5" />
              First
          </span>
        </Btn>

        <Btn
          variant="outline"
          size="sm"
          className="px-2 py-0.5 text-xs rounded border-gray-200 bg-white hover:bg-gray-100 focus:outline-none focus-visible:ring-0 shadow-none"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(p => p - 1)}
        >
          <span className="flex flex-row items-center gap-1">
          <ChevronLeft className="w-4 h-4" />
          Prev
          </span>
        </Btn>

        {visiblePages().map((page) => (
          <Btn
            key={page}
            size="sm"
            variant="outline"
            onClick={() => setCurrentPage(page)}
            className={`w-7 h-7 p-0 text-xs rounded flex items-center justify-center ${
              page === currentPage
                ? "!bg-blue-600 text-white rounded border-gray-200 shadow-none"
                : "border-gray-300 bg-white hover:bg-gray-100"
            } focus:outline-none focus-visible:ring-0 shadow-none`}
          >
            {page}
          </Btn>
        ))}

        <Btn
          variant="outline"
          size="sm"
          className="px-2 py-0.5 text-xs rounded border-gray-200 bg-white hover:bg-gray-100 focus:outline-none focus-visible:ring-0 shadow-none"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(p => p + 1)}
        >
          <span className="flex flex-row items-center gap-1">
          <ChevronRight className="w-5 h-5" />
          Next
          </span>
        </Btn>

        <Btn
          variant="outline"
          size="sm"
          className="px-2 py-0.5 text-xs rounded border-gray-200 bg-white hover:bg-gray-100 focus:outline-none focus-visible:ring-0 shadow-none"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(totalPages)}
        >
          <span className="flex flex-row items-center gap-1">
            <ChevronsRight className="w-5 h-5" />
            Last
          </span>
        </Btn>
      </div>

      {/* Rows dropdown */}
      <div className="flex items-center gap-2">
        <span>Rows per page:</span>

        <select
          value={rowsPerPage}
          onChange={(e) => {
            setRowsPerPage(Number(e.target.value))
            setCurrentPage(1)
          }}
          className="border border-gray-200 px-2 py-1 text-sm bg-white focus:outline-none focus-visible:ring-0"
        >
          {[5, 10, 25, 50, 100].map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}