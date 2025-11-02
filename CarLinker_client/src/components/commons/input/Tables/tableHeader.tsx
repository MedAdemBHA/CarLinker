import React from 'react';

interface TableHeaderProps {
    headings: string[];
}

const TableHeader: React.FC<TableHeaderProps> = ({ headings }) => (
    <thead className="bg-gray-50">
        <tr>
            {headings.map((heading, index) => (
                <th
                    key={index}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                    {heading}
                </th>
            ))}
        </tr>
    </thead>
);

export default TableHeader;
