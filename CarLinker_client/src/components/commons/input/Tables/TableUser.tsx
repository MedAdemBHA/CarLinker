import React from 'react';

import TableHeader from './tableHeader';
import TableRow from './TableRowUser';

interface TableProps {
    headings: string[];
    data: User[];
    onDelete: (id: number) => void;
}

const TableUser: React.FC<TableProps> = ({ headings, data, onDelete }) => (
    <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
            <TableHeader headings={headings} />
            <tbody className="bg-white divide-y divide-gray-200">
                {data
                    .filter((user) => user.userRole === 'USER')
                    .map((user, index) => (
                        <TableRow
                            key={index}
                            user={user}
                            onDelete={onDelete}
                        />
                    ))}
            </tbody>
        </table>
    </div>
);

export default TableUser;
