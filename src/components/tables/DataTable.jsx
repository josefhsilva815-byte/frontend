export default function DataTable({
    columns,
    data,
    loading,
    error
}) {

    if (loading) {
        return <p>Carregando dados...</p>;
    }

    if (error) {
        return <p className="text-danger">{error}</p>;
    }

    return (

        <div className="table-responsive">

            <table className="table table-hover align-middle">

                <thead>

                    <tr>

                        {columns.map(column => (

                            <th key={column.key}>
                                {column.label}
                            </th>

                        ))}

                    </tr>

                </thead>

                <tbody>

                    {data.length === 0 ? (

                        <tr>
                            <td colSpan={columns.length}>
                                Nenhum registro encontrado.
                            </td>
                        </tr>

                    ) : (

                        data.map((item, index) => (

                            <tr key={item.id ?? index}>

                                {columns.map(column => (

                                    <td key={column.key}>
                                        {column.render
                                            ? column.render(item)
                                            : item[column.key] ?? "—"}
                                    </td>

                                ))}

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>

    );

}