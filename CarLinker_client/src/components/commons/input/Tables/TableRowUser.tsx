import React from 'react';

import { Link } from 'react-router-dom';

interface TableRowProps {
    user: User;
    onDelete: (id: number) => void;
}
const formatDateString = (timestamp: string): string => {
    const dateObject: Date = new Date(timestamp);

    return dateObject.toISOString().split('T')[0];
};
const TableRowUser: React.FC<TableRowProps> = ({ user, onDelete }) => {
    return (
        <tr className="hover:bg-gray-50 transition-colors">
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                    <div>
                        <div className="text-sm font-medium text-gray-900">
                            {user.name}
                        </div>
                        <div className="text-sm text-gray-500">
                            {user.email}
                        </div>
                    </div>
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-500">
                    {formatDateString(user.lastLoginDate)}
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <span
                    className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                        user.isActive
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                    }`}
                >
                    {user.isActive ? 'Active' : 'Inactive'}
                </span>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {user.userRole}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm">
                <Link
                    className="text-cyan-600 hover:text-cyan-800 font-medium"
                    to={`/dashbord/${user.id}`}
                >
                    Edit
                </Link>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm">
                <button
                    onClick={() => onDelete(user.id)}
                    className="text-red-600 hover:text-red-800 font-medium cursor-pointer"
                >
                    Delete
                </button>
            </td>
        </tr>
    );
};

export default TableRowUser;
