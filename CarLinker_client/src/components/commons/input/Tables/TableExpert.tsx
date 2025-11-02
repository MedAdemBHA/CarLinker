import React from 'react';

import TableHeader from './tableHeader';
import TableRowExpert from './TableRowExpert';

interface TableProps {
    headings: string[];
    data: Expert[];
    onDelete: (id: number) => void;
    onToggleStatus: (id: number) => void;
    onEdit: (expert: Expert) => void;
}

const TableExpert: React.FC<TableProps> = ({
    headings,
    data,
    onDelete,
    onToggleStatus,
    onEdit,
}) => (
    <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
            <TableHeader headings={headings} />
            <tbody className="bg-white divide-y divide-gray-200">
                {data.map((expert, index) => (
                    <TableRowExpert
                        key={index}
                        expert={expert}
                        onDelete={onDelete}
                        onToggleStatus={onToggleStatus}
                        onEdit={onEdit}
                    />
                ))}
            </tbody>
        </table>
    </div>
);

export default TableExpert;
