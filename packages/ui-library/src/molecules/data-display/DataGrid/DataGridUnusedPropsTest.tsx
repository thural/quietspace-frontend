/**
 * DataGrid Unused Props Implementation Test
 * 
 * This file demonstrates the implementation of all previously unused props:
 * - onColumnResize
 * - onColumnReorder  
 * - onColumnVisibilityToggle
 * - onFilterChange
 * - filters
 * - rowSelection
 */

import React from 'react';
import { DataGridContainer } from './DataGridContainer';
import type { ThemeTokens } from '@quiet-space/core-theming';

// Enhanced sample data
const sampleData = Array.from({ length: 20 }, (_, index) => ({
  id: index + 1,
  name: `User ${index + 1}`,
  email: `user${index + 1}@example.com`,
  role: ['Admin', 'User', 'Moderator'][index % 3],
  status: ['Active', 'Inactive', 'Pending'][index % 3],
  department: ['Engineering', 'Sales', 'Marketing'][index % 3],
  salary: 40000 + (index * 2000)
}));

// Columns with all features
const columns = [
  {
    key: 'id',
    title: 'ID',
    width: 80,
    fixed: 'left' as const,
    sortable: true,
    align: 'center' as const
  },
  {
    key: 'name',
    title: 'Name',
    width: 200,
    minWidth: 150,
    maxWidth: 300,
    sortable: true,
    filterable: true,
    align: 'left' as const,
    editor: {
      type: 'text' as const,
      validate: (value: string) => value.length > 0 || 'Name required'
    }
  },
  {
    key: 'email',
    title: 'Email',
    width: 250,
    sortable: true,
    filterable: true,
    align: 'left' as const,
    editor: {
      type: 'text' as const,
      validate: (value: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value) || 'Invalid email';
      }
    }
  },
  {
    key: 'role',
    title: 'Role',
    width: 120,
    filterable: true,
    align: 'center' as const,
    editor: {
      type: 'select' as const,
      options: [
        { label: 'Admin', value: 'Admin' },
        { label: 'User', value: 'User' },
        { label: 'Moderator', value: 'Moderator' }
      ]
    }
  },
  {
    key: 'status',
    title: 'Status',
    width: 100,
    filterable: true,
    align: 'center' as const,
    editor: {
      type: 'select' as const,
      options: [
        { label: 'Active', value: 'Active' },
        { label: 'Inactive', value: 'Inactive' },
        { label: 'Pending', value: 'Pending' }
      ]
    }
  },
  {
    key: 'department',
    title: 'Department',
    width: 140,
    filterable: true,
    align: 'center' as const,
    editor: {
      type: 'select' as const,
      options: [
        { label: 'Engineering', value: 'Engineering' },
        { label: 'Sales', value: 'Sales' },
        { label: 'Marketing', value: 'Marketing' }
      ]
    }
  },
  {
    key: 'salary',
    title: 'Salary',
    width: 120,
    sortable: true,
    align: 'right' as const,
    editor: {
      type: 'number' as const,
      validate: (value: number) => value >= 0 || 'Salary must be positive'
    }
  },
  {
    key: 'actions',
    title: 'Actions',
    width: 120,
    fixed: 'right' as const,
    align: 'center' as const,
    render: (_: any, record: any) => (
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
        <button
          onClick={() => alert(`Edit ${record.name}`)}
          style={{
            padding: '4px 8px',
            fontSize: '12px',
            border: '1px solid #d9d9d9',
            borderRadius: '4px',
            backgroundColor: '#fff',
            cursor: 'pointer'
          }}
        >
          Edit
        </button>
        <button
          onClick={() => alert(`Delete ${record.name}`)}
          style={{
            padding: '4px 8px',
            fontSize: '12px',
            border: '1px solid #ff4d4f',
            borderRadius: '4px',
            backgroundColor: '#fff',
            color: '#ff4d4f',
            cursor: 'pointer'
          }}
        >
          Delete
        </button>
      </div>
    )
  }
];

// Sample theme
const sampleTheme = {
  colors: {
    brand: { primary: '#007bff', secondary: '#6c757d' },
    text: { primary: '#212529', secondary: '#6c757d' },
    background: { primary: '#ffffff', secondary: '#f8f9fa', tertiary: '#e9ecef' },
    border: { primary: '#dee2e6', light: '#e9ecef' }
  },
  spacing: { xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '32px' },
  typography: {
    fontSize: { xs: '12px', sm: '14px', md: '16px', lg: '18px' },
    fontWeight: { normal: '400', medium: '500', semibold: '600', bold: '700' }
  },
  radius: { sm: '4px', md: '8px', lg: '12px' },
  border: { thin: '1px', sm: '2px', md: '3px' },
  shadows: { sm: '0 1px 3px rgba(0,0,0,0.12)', md: '0 4px 6px rgba(0,0,0,0.12)' },
  animation: { duration: { fast: '0.2s', normal: '0.3s' }, easing: { ease: 'ease-in-out' } }
};

/**
 * Test component demonstrating all unused props implementation
 */
export const DataGridUnusedPropsTest: React.FC = () => {
  const [data, setData] = React.useState(sampleData);
  const [columnWidths, setColumnWidths] = React.useState<Record<string, number>>({});
  const [columnOrder, setColumnOrder] = React.useState<string[]>(columns.map(col => col.key));
  const [hiddenColumns, setHiddenColumns] = React.useState<string[]>([]);
  const [filters, setFilters] = React.useState<Record<string, any>>({});
  const [selectedRowKeys, setSelectedRowKeys] = React.useState<(string | number)[]>([]);

  // Column resize handler
  const handleColumnResize = (columnKey: string, width: number) => {
    console.log(`Column ${columnKey} resized to ${width}px`);
    setColumnWidths(prev => ({ ...prev, [columnKey]: width }));
  };

  // Column reorder handler
  const handleColumnReorder = (fromIndex: number, toIndex: number) => {
    console.log(`Column moved from index ${fromIndex} to ${toIndex}`);
    const newOrder = [...columnOrder];
    const [movedColumn] = newOrder.splice(fromIndex, 1);
    newOrder.splice(toIndex, 0, movedColumn);
    setColumnOrder(newOrder);
  };

  // Column visibility toggle handler
  const handleColumnVisibilityToggle = (columnKey: string) => {
    console.log(`Toggle visibility for column ${columnKey}`);
    setHiddenColumns(prev =>
      prev.includes(columnKey)
        ? prev.filter(key => key !== columnKey)
        : [...prev, columnKey]
    );
  };

  // Filter change handler
  const handleFilterChange = (newFilters: Record<string, any>) => {
    console.log('Filters changed:', newFilters);
    setFilters(newFilters);
  };

  // Cell edit handler
  const handleCellEdit = (rowKey: string | number, field: string, newValue: any) => {
    console.log(`Cell edited: row ${rowKey}, field ${field}, new value ${newValue}`);
    setData(prevData =>
      prevData.map(item =>
        item.id === rowKey ? { ...item, [field]: newValue } : item
      )
    );
  };

  // Selection change handler
  const handleSelectionChange = (selectedKeys: (string | number)[], selectedRows: any[]) => {
    console.log('Selection changed:', selectedKeys);
    setSelectedRowKeys(selectedKeys);
  };

  // Get visible columns based on order and hidden columns
  const getVisibleColumns = () => {
    return columns
      .filter(col => !hiddenColumns.includes(col.key))
      .sort((a, b) => columnOrder.indexOf(a.key) - columnOrder.indexOf(b.key));
  };

  // Apply filters to data
  const getFilteredData = () => {
    return data.filter(record => {
      return Object.entries(filters).every(([key, value]) => {
        if (!value) return true;
        const recordValue = (record as any)[key];
        return String(recordValue).toLowerCase().includes(String(value).toLowerCase());
      });
    });
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>DataGrid Unused Props Implementation Test</h2>

      <h3>✅ All Previously Unused Props Now Implemented:</h3>

      <div style={{ marginBottom: '20px', padding: '16px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
        <h4>Implemented Features:</h4>
        <ul style={{ lineHeight: '1.6' }}>
          <li><strong>onColumnResize:</strong> Drag column borders to resize ✅</li>
          <li><strong>onColumnReorder:</strong> Drag column headers to reorder ✅</li>
          <li><strong>onColumnVisibilityToggle:</strong> Click 👁️ icon to hide/show columns ✅</li>
          <li><strong>onFilterChange:</strong> Click 🔍 icons to filter, ✕ to remove filters ✅</li>
          <li><strong>filters:</strong> Filter state management with visual display ✅</li>
          <li><strong>rowSelection:</strong> Alternative to selection prop for backward compatibility ✅</li>
        </ul>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h4>Current State:</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', fontSize: '14px' }}>
          <div>
            <strong>Column Widths:</strong>
            <pre>{JSON.stringify(columnWidths, null, 2)}</pre>
          </div>
          <div>
            <strong>Column Order:</strong>
            <pre>{JSON.stringify(columnOrder, null, 2)}</pre>
          </div>
          <div>
            <strong>Hidden Columns:</strong>
            <pre>{JSON.stringify(hiddenColumns, null, 2)}</pre>
          </div>
          <div>
            <strong>Active Filters:</strong>
            <pre>{JSON.stringify(filters, null, 2)}</pre>
          </div>
          <div>
            <strong>Selected Rows:</strong>
            <pre>{JSON.stringify(selectedRowKeys, null, 2)}</pre>
          </div>
          <div>
            <strong>Data Count:</strong>
            <pre>{getFilteredData().length} / {data.length}</pre>
          </div>
        </div>
      </div>

      <DataGridContainer
        theme={sampleTheme as ThemeTokens}
        dataSource={getFilteredData()}
        columns={getVisibleColumns()}
        rowKey="id"
        pageSize={10}
        pageSizeOptions={[5, 10, 20]}
        showTotal={true}
        showQuickJumper={true}
        showSizeChanger={true}
        selectionType="checkbox"
        dataGridId="test-unused-props"
        persistState={true}

        // Newly implemented props
        columnWidths={columnWidths}
        onColumnResize={handleColumnResize}
        onColumnReorder={handleColumnReorder}
        onColumnVisibilityToggle={handleColumnVisibilityToggle}
        onFilterChange={handleFilterChange}
        filters={filters}
        rowSelection={{
          type: 'checkbox',
          selectedRowKeys,
          onChange: handleSelectionChange,
          getCheckboxProps: (record) => ({
            disabled: record.status === 'Inactive'
          })
        }}
        onCellEdit={handleCellEdit}
      />

      <h3>📋 Usage Examples:</h3>

      <div style={{ backgroundColor: '#f8f9fa', padding: '16px', borderRadius: '8px', marginBottom: '20px' }}>
        <h4>1. Column Resizing:</h4>
        <pre>{`// Enable column resizing
const columns = [{
  key: 'name',
  title: 'Name',
  width: 200,
  resizable: true  // Enable resize
}];

<DataGrid 
  onColumnResize={(columnKey, newWidth) => {
    console.log(\`Column \${columnKey} resized to \${newWidth}px\`);
  }}
  // ... other props
/>`}</pre>
      </div>

      <div style={{ backgroundColor: '#f8f9fa', padding: '16px', borderRadius: '8px', marginBottom: '20px' }}>
        <h4>2. Column Reordering:</h4>
        <pre>{`// Enable column reordering
<DataGrid 
  onColumnReorder={(fromIndex, toIndex) => {
    console.log(\`Column moved from \${fromIndex} to \${toIndex}\`);
    // Update column order state
  }}
  // ... other props
/>`}</pre>
      </div>

      <div style={{ backgroundColor: '#f8f9fa', padding: '16px', borderRadius: '8px', marginBottom: '20px' }}>
        <h4>3. Column Visibility:</h4>
        <pre>{`// Toggle column visibility
<DataGrid 
  onColumnVisibilityToggle={(columnKey) => {
    console.log(\`Toggle column: \${columnKey}\`);
    // Update hidden columns state
  }}
  // ... other props
/>`}</pre>
      </div>

      <div style={{ backgroundColor: '#f8f9fa', padding: '16px', borderRadius: '8px', marginBottom: '20px' }}>
        <h4>4. Filtering:</h4>
        <pre>{`// Handle filter changes
<DataGrid 
  filters={filters}
  onFilterChange={(newFilters) => {
    console.log('Filters:', newFilters);
    setFilters(newFilters);
  }}
  // ... other props
/>`}</pre>
      </div>

      <div style={{ backgroundColor: '#f8f9fa', padding: '16px', borderRadius: '8px', marginBottom: '20px' }}>
        <h4>5. Row Selection (Alternative):</h4>
        <pre>{`// Use rowSelection prop (alternative to selection)
<DataGrid 
  rowSelection={{
    type: 'checkbox',
    selectedRowKeys: selectedKeys,
    onChange: (keys, rows) => {
      console.log('Selected:', keys, rows);
      setSelectedKeys(keys);
    },
    getCheckboxProps: (record) => ({
      disabled: record.status === 'inactive'
    })
  }}
  // ... other props
/>`}</pre>
      </div>

      <h3>🎯 Implementation Summary:</h3>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div>
          <h4>✅ Props Implemented:</h4>
          <ul style={{ lineHeight: '1.6' }}>
            <li><code>onColumnResize</code> - Live column resizing with mouse events</li>
            <li><code>onColumnReorder</code> - Drag-and-drop column reordering</li>
            <li><code>onColumnVisibilityToggle</code> - Column show/hide functionality</li>
            <li><code>onFilterChange</code> - Filter state management</li>
            <li><code>filters</code> - Current filter values display</li>
            <li><code>rowSelection</code> - Alternative selection prop</li>
          </ul>
        </div>

        <div>
          <h4>🔧 Technical Features:</h4>
          <ul style={{ lineHeight: '1.6' }}>
            <li><strong>Mouse Events:</strong> Drag resize, drag reorder</li>
            <li><strong>State Management:</strong> Column widths, order, visibility</li>
            <li><strong>Visual Feedback:</strong> Resize cursors, drag indicators</li>
            <li><strong>Filter Display:</strong> Active filters with remove buttons</li>
            <li><strong>Backward Compatibility:</strong> rowSelection + selection merge</li>
            <li><strong>Type Safety:</strong> Full TypeScript support</li>
          </ul>
        </div>
      </div>

      <h3>🚀 All Props Now Fully Functional!</h3>
      <p style={{ color: '#52c41a', fontWeight: 'bold' }}>
        Every prop in the DataGrid component is now implemented and functional.
        No more unused props - complete feature parity achieved!
      </p>
    </div>
  );
};

export default DataGridUnusedPropsTest;
