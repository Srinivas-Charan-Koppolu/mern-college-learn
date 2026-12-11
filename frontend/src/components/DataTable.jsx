
function DataTable({ columns, data, onEdit, onDelete }) {

    return (
        <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle">

                <thead className="table-dark">
                    <tr>
                        {columns.map(column => (
                            <th key={column.key}>{column.label}</th>
                        ))}
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {data.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length + 1} className="text-center">
                                No records found
                            </td>
                        </tr>
                    ) : (
                        data.map(item => (
                            <tr key={item._id}>
                                {columns.map(column => (
                                    <td key={column.key}>
                                        {column.render
                                            ? column.render(item)
                                            : item[column.key] ?? '-'}
                                    </td>
                                ))}

                                <td>
                                    <button
                                        className="btn btn-sm btn-warning me-2"
                                        onClick={() => onEdit(item)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => onDelete(item._id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>

            </table>
        </div>
    );
}

export default DataTable;
