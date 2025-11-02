import React from 'react';

interface TableRowProps {
    expert: Expert;
    onDelete: (id: number) => void;
    onToggleStatus: (id: number) => void;
    onEdit: (expert: Expert) => void;
}

const TableRowExpert: React.FC<TableRowProps> = ({
    expert,
    onDelete,
    onToggleStatus,
    onEdit,
}) => {
    return (
        <tr className="hover:bg-gray-50 transition-colors">
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                    {expert.photoUrl && (
                        <div className="flex-shrink-0 w-10 h-10 mr-3">
                            <img
                                className="w-10 h-10 rounded-full object-cover"
                                src={expert.photoUrl}
                                alt={expert.name}
                            />
                        </div>
                    )}
                    <div>
                        <div className="text-sm font-medium text-gray-900">
                            {expert.name}
                        </div>
                        <div className="text-sm text-gray-500">
                            {expert.email}
                        </div>
                    </div>
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900">
                    {expert.specialty}
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-500">
                    {expert.phone}
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-500">
                    {expert.yearsOfExperience} years
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        expert.isActive
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                    }`}
                >
                    {expert.isActive ? 'Active' : 'Inactive'}
                </span>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm">
                <button
                    onClick={() => onEdit(expert)}
                    className="text-cyan-600 hover:text-cyan-800 font-medium mr-3"
                >
                    Edit
                </button>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm">
                <button
                    onClick={() => onToggleStatus(expert.id)}
                    className="text-amber-600 hover:text-amber-800 font-medium mr-3"
                >
                    Toggle
                </button>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm">
                <button
                    onClick={() => onDelete(expert.id)}
                    className="text-red-600 hover:text-red-800 font-medium cursor-pointer"
                >
                    Delete
                </button>
            </td>
        </tr>
    );
};

export default TableRowExpert;
