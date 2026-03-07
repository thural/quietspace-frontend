/**
 * TableContainer Usage Examples
 * 
 * Demonstrates all the enhanced features implemented using the interfaces:
 * - Enhanced pagination with page size options, total display, quick jumper
 * - Advanced selection with radio/checkbox and conditional disabling
 * - Column features with sorting, alignment, resizing, and fixed columns
 * - State persistence to localStorage
 * - State management with reset functionality
 */

import React from 'react';
import { ThemeTokens } from '@quiet-space/core-theming';
import { TableContainer } from '../TableContainer';
import type { ITableColumn } from '../interfaces';

// Example data type
interface IUser {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'moderator';
  status: 'active' | 'inactive' | 'suspended';
  lastLogin: string;
  createdAt: string;
}

// Example data
const sampleUsers: IUser[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'admin',
    status: 'active',
    lastLogin: '2024-02-24T10:30:00Z',
    createdAt: '2024-01-15T08:00:00Z'
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'user',
    status: 'active',
    lastLogin: '2024-02-24T09:15:00Z',
    createdAt: '2024-01-20T14:30:00Z'
  },
  {
    id: '3',
    name: 'Bob Johnson',
    email: 'bob@example.com',
    role: 'moderator',
    status: 'inactive',
    lastLogin: '2024-02-20T16:45:00Z',
    createdAt: '2024-02-01T11:20:00Z'
  }
];

import { ThemeTokens } from '@quiet-space/core-theming';

// Example 1: Basic Enhanced Table
export const BasicEnhancedTable: React.FC<{ theme: ThemeTokens }> = ({ theme }) => {
  const columns: ITableColumn<IUser>[] = [
    {
      key: 'name',
      title: 'Name',
      dataIndex: 'name',
      width: 200,
      sortable: true,
      align: 'left'
    },
    {
      key: 'email',
      title: 'Email',
      dataIndex: 'email',
      width: 250,
      sortable: true,
      align: 'left'
    },
    {
      key: 'role',
      title: 'Role',
      dataIndex: 'role',
      width: 120,
      sortable: true,
      align: 'center',
      render: (role: string) => (
        <span style={{
          textTransform: 'capitalize',
          color: role === 'admin' ? '#f50' : role === 'moderator' ? '#1890ff' : '#52c41a'
        }}>
          {role}
        </span>
      )
    },
    {
      key: 'status',
      title: 'Status',
      dataIndex: 'status',
      width: 100,
      sortable: true,
      align: 'center',
      render: (status: string) => (
        <span style={{
          color: status === 'active' ? '#52c41a' : status === 'inactive' ? '#d9d9d9' : '#ff4d4f'
        }}>
          {status}
        </span>
      )
    }
  ];

  return (
    <TableContainer
      theme={theme}
      dataSource={sampleUsers}
      columns={columns}
      rowKey="id"
      pageSize={5}
      // Enhanced pagination features
      pageSizeOptions={[5, 10, 20, 50]}
      showTotal={true}
      showQuickJumper={true}
      showSizeChanger={true}
      // Selection features
      selectionType="checkbox"
      // State persistence
      tableId="users-table"
      persistState={true}
    />
  );
};

// Example 2: Advanced Table with Radio Selection and Conditional Disabling
export const AdvancedTableWithRadioSelection: React.FC<{ theme: ThemeTokens }> = ({ theme }) => {
  const columns: ITableColumn<IUser>[] = [
    {
      key: 'name',
      title: 'Name',
      dataIndex: 'name',
      width: 200,
      sortable: true,
      fixed: 'left'
    },
    {
      key: 'email',
      title: 'Email',
      dataIndex: 'email',
      width: 250,
      sortable: true
    },
    {
      key: 'role',
      title: 'Role',
      dataIndex: 'role',
      width: 120,
      sortable: true,
      align: 'center'
    },
    {
      key: 'status',
      title: 'Status',
      dataIndex: 'status',
      width: 100,
      sortable: true,
      align: 'center'
    },
    {
      key: 'actions',
      title: 'Actions',
      dataIndex: 'id' as any, // Use id as dataIndex since actions don't map to data
      width: 150,
      fixed: 'right',
      render: (_: any, record: IUser) => (
        <div>
          <button onClick={() => console.log('Edit', record)}>Edit</button>
          <button onClick={() => console.log('Delete', record)}>Delete</button>
        </div>
      )
    }
  ];

  // Conditional selection logic
  const getCheckboxProps = (record: IUser) => ({
    disabled: record.status === 'suspended' // Disable selection for suspended users
  });

  return (
    <TableContainer
      theme={theme}
      dataSource={sampleUsers}
      columns={columns}
      rowKey="id"
      pageSize={10}
      // Radio selection for single selection
      selectionType="radio"
      // Conditional selection
      getCheckboxProps={getCheckboxProps}
      // Enhanced pagination
      showTotal={true}
      showQuickJumper={false}
      showSizeChanger={true}
      // State management
      tableId="advanced-users-table"
      persistState={true}
    />
  );
};

// Example 3: Table with State Management Controls
export const TableWithStateControls: React.FC<{ theme: ThemeTokens }> = ({ theme }) => {
  const tableRef = React.useRef<TableContainer<IUser>>(null);

  const handleResetState = () => {
    tableRef.current?.resetState();
  };

  const columns: ITableColumn<IUser>[] = [
    {
      key: 'name',
      title: 'Name',
      dataIndex: 'name',
      width: 200,
      sortable: true
    },
    {
      key: 'email',
      title: 'Email',
      dataIndex: 'email',
      width: 250,
      sortable: true
    },
    {
      key: 'role',
      title: 'Role',
      dataIndex: 'role',
      width: 120,
      sortable: true
    }
  ];

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <button onClick={handleResetState}>Reset Table State</button>
      </div>

      <TableContainer
        ref={tableRef}
        theme={theme}
        dataSource={sampleUsers}
        columns={columns}
        rowKey="id"
        pageSize={3}
        // All features enabled
        pageSizeOptions={[3, 5, 10, 20]}
        showTotal={true}
        showQuickJumper={true}
        showSizeChanger={true}
        selectionType="checkbox"
        persistState={true}
        tableId="controlled-table"
      />
    </div>
  );
};

// Example 4: Minimal Table with Basic Features
export const MinimalTable: React.FC<{ theme: ThemeTokens }> = ({ theme }) => {
  const columns: ITableColumn<IUser>[] = [
    {
      key: 'name',
      title: 'Name',
      dataIndex: 'name',
      width: 200,
      sortable: true
    },
    {
      key: 'email',
      title: 'Email',
      dataIndex: 'email',
      width: 250
    }
  ];

  return (
    <TableContainer
      theme={theme}
      dataSource={sampleUsers}
      columns={columns}
      rowKey="id"
      pageSize={5}
      // Minimal features
      showTotal={false}
      showQuickJumper={false}
      showSizeChanger={false}
      selectionType="checkbox"
      persistState={false}
    />
  );
};

// Example 5: Table with Custom Selection Handler
export const TableWithCustomSelection: React.FC<{ theme: ThemeTokens }> = ({ theme }) => {
  const handleSelectionChange = (selectedRowKeys: (string | number)[], selectedRows: IUser[]) => {
    console.log('Selected Keys:', selectedRowKeys);
    console.log('Selected Rows:', selectedRows);

    // Custom logic based on selection
    selectedRows.forEach(user => {
      if (user.role === 'admin') {
        console.log(`Admin user selected: ${user.name}`);
      }
    });
  };

  const columns: ITableColumn<IUser>[] = [
    {
      key: 'name',
      title: 'Name',
      dataIndex: 'name',
      width: 200,
      sortable: true
    },
    {
      key: 'role',
      title: 'Role',
      dataIndex: 'role',
      width: 120,
      sortable: true
    }
  ];

  return (
    <TableContainer
      theme={theme}
      dataSource={sampleUsers}
      columns={columns}
      rowKey="id"
      pageSize={5}
      selectionType="checkbox"
      // Custom selection handler
      selection={{
        type: 'checkbox',
        selectedRowKeys: [], // Initialize with empty array
        onChange: handleSelectionChange
      }}
      showTotal={true}
      persistState={true}
      tableId="custom-selection-table"
    />
  );
};

export default {
  BasicEnhancedTable,
  AdvancedTableWithRadioSelection,
  TableWithStateControls,
  MinimalTable,
  TableWithCustomSelection
};
