import React from 'react';

import TableHeader from './tableHeader';
import TableRowCar from './TableRowCar';

interface TableProps {
    headings: string[];
    data: Car[];
    onDelete: (id: number) => void;
}

const TableCar: React.FC<TableProps> = ({ headings, data, onDelete }) => (
    <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
            <TableHeader headings={headings} />
            <tbody className="bg-white divide-y divide-gray-200">
                {data.map((user, index) => (
                    <TableRowCar
                        key={index}
                        car={user}
                        onDelete={onDelete}
                    />
                ))}
            </tbody>
        </table>
    </div>
);

export default TableCar;
