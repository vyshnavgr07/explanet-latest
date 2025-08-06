import React from "react";
import { Edit, Eye, Pencil, Trash2 } from "lucide-react"; // ✅ Lucide icons

const Table = ({ columns, data }) => {
  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase dark:text-gray-400">
          <tr>
            {columns.map((column, idx) => (
              <th
                key={idx}
                scope="col"
                className={`px-6 py-3 ${idx % 2 === 0 ? "bg-gray-50 dark:bg-gray-800" : ""}`}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIdx) => (
            <tr
              key={rowIdx}
              className="border-b border-gray-200 dark:border-gray-700"
            >
              {columns.map((column, colIdx) => (
                <td
                  key={colIdx}
                  className={`px-6 py-4 ${
                    colIdx % 2 === 0 ? "bg-gray-50 dark:bg-gray-800" : ""
                  } ${column.isHeader ? "font-medium text-gray-900 whitespace-nowrap dark:text-white" : ""}`}
                >
                  {column.accessor === "actions" ? (
                    <div className="flex gap-3 items-center">
                      <button title="View">
                        <Eye className="w-5 h-5 text-gray-600 hover:text-gray-800" />
                      </button>
                      <button title="Edit">
                        <Edit className="w-5 h-5 text-blue-600 hover:text-blue-800" />
                      </button>
                      <button title="Delete">
                        <Trash2 className="w-5 h-5 text-red-600 hover:text-red-800" />
                      </button>
                    </div>
                  ) : (
                    row[column.accessor]
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
