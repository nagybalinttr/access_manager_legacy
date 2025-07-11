import React from 'react';
import { cn } from '../../utils/cn';

interface TableProps {
  children: React.ReactNode;
  className?: string;
}

interface TableHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface TableBodyProps {
  children: React.ReactNode;
  className?: string;
}

interface TableRowProps {
  children: React.ReactNode;
  className?: string;
}

interface TableHeadProps {
  children: React.ReactNode;
  className?: string;
}

interface TableCellProps {
  children: React.ReactNode;
  className?: string;
}

export const Table: React.FC<TableProps> = ({ children, className }) => (
  <div className={cn('w-full overflow-auto', className)}>
    <table className="w-full caption-bottom text-sm">
      {children}
    </table>
  </div>
);

export const TableHeader: React.FC<TableHeaderProps> = ({ children, className }) => (
  <thead className={cn('[&_tr]:border-b', className)}>
    {children}
  </thead>
);

export const TableBody: React.FC<TableBodyProps> = ({ children, className }) => (
  <tbody className={cn('[&_tr:last-child]:border-0', className)}>
    {children}
  </tbody>
);

export const TableRow: React.FC<TableRowProps> = ({ children, className }) => (
  <tr className={cn('border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted', className)}>
    {children}
  </tr>
);

export const TableHead: React.FC<TableHeadProps> = ({ children, className }) => (
  <th className={cn('h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0', className)}>
    {children}
  </th>
);

export const TableCell: React.FC<TableCellProps> = ({ children, className }) => (
  <td className={cn('p-4 align-middle [&:has([role=checkbox])]:pr-0', className)}>
    {children}
  </td>
); 