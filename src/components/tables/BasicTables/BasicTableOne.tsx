import React, { useState } from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
} from "../../ui/table";
import Badge from "../../ui/badge/Badge";
import { FiMoreVertical } from "react-icons/fi";

type AccessorFn<T> = (row: T) => React.ReactNode;

interface Column<T> {
  header: string;
  accessor: keyof T | AccessorFn<T>;
  isImage?: boolean;
  isBadge?: boolean;
  actions?: boolean;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  onView?: (row: T) => void;
}

function DataTable<T extends { id: number | string }>({
  data,
  columns,
  onEdit,
  onDelete,
  onView,
}: DataTableProps<T>) {
  const [openActionId, setOpenActionId] = useState<number | string | null>(null);

  return (
    <div className="w-full h-full rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      <div className="max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
            <TableRow>
              {columns.map((col, i) => (
                <TableCell
                  key={i}
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  {col.header}
                </TableCell>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {data.map((row) => (
              <TableRow key={row.id}>
                {columns.map((col, i) => {
                  const value =
                    typeof col.accessor === "function"
                      ? col.accessor(row)
                      : (row as any)[col.accessor];

                  if (col.isImage) {
                    return (
                      <TableCell key={i} className="px-5 py-4 text-start">
                        <div className="w-10 h-10 overflow-hidden rounded-full">
                          <img
                            src={value}
                            alt="img"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </TableCell>
                    );
                  }

                  if (col.actions) {
                    return (
                      <TableCell key={i} className="px-4 py-3 text-start relative">
                        <button
                          onClick={() =>
                            setOpenActionId((prev) => (prev === row.id ? null : row.id))
                          }
                          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                          <FiMoreVertical className="w-5 h-5 text-gray-500" />
                        </button>

                        {openActionId === row.id && (
                          <div className="absolute z-10 mt-2 right-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-md w-32">
                            <ul className="text-sm text-gray-700 dark:text-gray-200">
                              {onView && (
                                <li>
                                  <button
                                    onClick={() => {
                                      onView(row);
                                      setOpenActionId(null);
                                    }}
                                    className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                                  >
                                    View
                                  </button>
                                </li>
                              )}
                              {onEdit && (
                                <li>
                                  <button
                                    onClick={() => {
                                      onEdit(row);
                                      setOpenActionId(null);
                                    }}
                                    className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                                  >
                                    Edit
                                  </button>
                                </li>
                              )}
                              {onDelete && (
                                <li>
                                  <button
                                    onClick={() => {
                                      onDelete(row);
                                      setOpenActionId(null);
                                    }}
                                    className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-red-500"
                                  >
                                    Delete
                                  </button>
                                </li>
                              )}
                            </ul>
                          </div>
                        )}
                      </TableCell>
                    );
                  }

                  return (
                    <TableCell key={i} className="px-4 py-3 text-start">
                      {value}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export default DataTable;
