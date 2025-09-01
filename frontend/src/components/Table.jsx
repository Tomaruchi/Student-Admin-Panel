// frontend/src/components/Table.jsx
const Table = ({ columns, data, onEdit, onDelete, canEdit = true, canDelete = true }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-gray-800/50 border border-gray-700 rounded-lg">
        <thead className="bg-gray-700/50">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
              >
                {column.label}
              </th>
            ))}
            {(canEdit || canDelete) && (
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody className="bg-gray-800/30 divide-y divide-gray-700">
          {data?.map((row) => (
            <tr key={row._id} className="hover:bg-gray-700/30 transition-colors duration-200">
              {columns.map((column) => (
                <td key={column.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-200">
                  {row[column.key]}
                </td>
              ))}
              {(canEdit || canDelete) && (
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  {canEdit && (
                    <button
                      onClick={() => onEdit(row)}
                      className="text-blue-400 hover:text-blue-300 bg-blue-500/10 px-3 py-1 rounded-lg transition-colors duration-200"
                    >
                      Edit
                    </button>
                  )}
                  {canDelete && (
                    <button
                      onClick={() => onDelete(row._id)}
                      className="text-red-400 hover:text-red-300 bg-red-500/10 px-3 py-1 rounded-lg transition-colors duration-200"
                    >
                      Delete
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
