/**
 * DataGrid Advanced Features Test
 * 
 * This file demonstrates the complete implementation of IDataGridColumn and IDataGridSort
 * interfaces with all missing features now implemented.
 */

import React from 'react';
import { DataGridContainer } from './DataGridContainer';
import type { ThemeTokens } from '@quiet-space/core-theming';

// Enhanced sample data with more complex structure
const enhancedSampleData = Array.from({ length: 50 }, (_, index) => ({
  id: index + 1,
  name: `User ${index + 1}`,
  email: `user${index + 1}@example.com`,
  role: ['Admin', 'User', 'Moderator', 'Guest'][index % 4],
  status: ['Active', 'Inactive', 'Pending', 'Suspended'][index % 4],
  salary: 30000 + (index * 1000),
  joinDate: new Date(2020 + (index % 4), index % 12, (index % 28) + 1).toISOString().split('T')[0],
  department: ['Engineering', 'Sales', 'Marketing', 'HR'][index % 4],
  rating: (index % 5) + 1,
  remote: index % 2 === 0
}));

// Enhanced columns demonstrating all new features
const enhancedColumns = [
  {
    key: 'id',
    title: 'ID',
    width: 80,
    minWidth: 60,
    maxWidth: 100,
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
      validate: (value: string) => value.length > 0 || 'Name is required'
    }
  },
  {
    key: 'email',
    title: 'Email',
    width: 250,
    minWidth: 200,
    maxWidth: 350,
    sortable: true,
    filterable: true,
    align: 'left' as const,
    editor: {
      type: 'text' as const,
      validate: (value: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value) || 'Invalid email format';
      }
    }
  },
  {
    key: 'role',
    title: 'Role',
    width: 120,
    minWidth: 100,
    maxWidth: 150,
    filterable: true,
    align: 'center' as const,
    editor: {
      type: 'select' as const,
      options: [
        { label: 'Admin', value: 'Admin' },
        { label: 'User', value: 'User' },
        { label: 'Moderator', value: 'Moderator' },
        { label: 'Guest', value: 'Guest' }
      ]
    },
    render: (value: string) => (
      <span style={{
        padding: '4px 8px',
        borderRadius: '12px',
        fontSize: '12px',
        backgroundColor:
          value === 'Admin' ? '#ff4d4f' :
            value === 'Moderator' ? '#52c41a' :
              value === 'User' ? '#1890ff' : '#d9d9d9',
        color: 'white'
      }}>
        {value}
      </span>
    )
  },
  {
    key: 'status',
    title: 'Status',
    width: 100,
    minWidth: 80,
    maxWidth: 120,
    filterable: true,
    align: 'center' as const,
    editor: {
      type: 'select' as const,
      options: [
        { label: 'Active', value: 'Active' },
        { label: 'Inactive', value: 'Inactive' },
        { label: 'Pending', value: 'Pending' },
        { label: 'Suspended', value: 'Suspended' }
      ]
    },
    render: (value: string) => (
      <span style={{
        padding: '2px 8px',
        borderRadius: '4px',
        fontSize: '11px',
        fontWeight: 'bold',
        backgroundColor:
          value === 'Active' ? '#f6ffed' :
            value === 'Inactive' ? '#fff2e8' :
              value === 'Pending' ? '#e6f7ff' : '#fff1f0',
        color:
          value === 'Active' ? '#52c41a' :
            value === 'Inactive' ? '#fa8c16' :
              value === 'Pending' ? '#1890ff' : '#ff4d4f',
        border: `1px solid ${value === 'Active' ? '#b7eb8f' :
            value === 'Inactive' ? '#ffd591' :
              value === 'Pending' ? '#91d5ff' : '#ffccc7'
          }`
      }}>
        {value}
      </span>
    )
  },
  {
    key: 'salary',
    title: 'Salary',
    width: 120,
    minWidth: 100,
    maxWidth: 150,
    sortable: true,
    align: 'right' as const,
    editor: {
      type: 'number' as const,
      validate: (value: number) => value >= 0 || 'Salary must be positive'
    },
    render: (value: number) => (
      <span style={{ color: value > 50000 ? '#52c41a' : '#1890ff' }}>
        ${value.toLocaleString()}
      </span>
    )
  },
  {
    key: 'joinDate',
    title: 'Join Date',
    width: 120,
    minWidth: 100,
    maxWidth: 140,
    sortable: true,
    align: 'center' as const,
    editor: {
      type: 'text' as const,
      validate: (value: string) => !isNaN(Date.parse(value)) || 'Invalid date'
    }
  },
  {
    key: 'department',
    title: 'Department',
    width: 140,
    minWidth: 120,
    maxWidth: 160,
    filterable: true,
    align: 'center' as const,
    editor: {
      type: 'select' as const,
      options: [
        { label: 'Engineering', value: 'Engineering' },
        { label: 'Sales', value: 'Sales' },
        { label: 'Marketing', value: 'Marketing' },
        { label: 'HR', value: 'HR' }
      ]
    }
  },
  {
    key: 'rating',
    title: 'Rating',
    width: 100,
    minWidth: 80,
    maxWidth: 120,
    sortable: true,
    align: 'center' as const,
    editor: {
      type: 'number' as const,
      validate: (value: number) => (value >= 1 && value <= 5) || 'Rating must be 1-5'
    },
    render: (value: number) => (
      <div>
        {'⭐'.repeat(value)}
        <span style={{ marginLeft: '4px', fontSize: '12px', color: '#666' }}>
          ({value})
        </span>
      </div>
    )
  },
  {
    key: 'remote',
    title: 'Remote',
    width: 80,
    minWidth: 70,
    maxWidth: 90,
    filterable: true,
    align: 'center' as const,
    editor: {
      type: 'checkbox' as const
    },
    render: (value: boolean) => (
      <span style={{
        color: value ? '#52c41a' : '#ff4d4f',
        fontWeight: 'bold'
      }}>
        {value ? '✓' : '✗'}
      </span>
    )
  },
  {
    key: 'actions',
    title: 'Actions',
    width: 120,
    minWidth: 100,
    maxWidth: 150,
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

// Sample theme (minimal for testing)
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
 * Test component demonstrating all advanced DataGrid features
 */
export const DataGridAdvancedFeaturesTest: React.FC = () => {
  const [data, setData] = React.useState(enhancedSampleData);

  const handleCellEdit = (rowKey: string | number, field: string, newValue: any) => {
    console.log(`Cell edited: row ${rowKey}, field ${field}, new value ${newValue}`);

    setData(prevData =>
      prevData.map(item =>
        item.id === rowKey ? { ...item, [field]: newValue } : item
      )
    );
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>DataGrid Advanced Features Test</h2>

      <h3>Complete Feature Demonstration</h3>
      <p style={{ color: '#666', marginBottom: '20px' }}>
        This demonstrates all implemented features:
      </p>
      <ul style={{ color: '#666', marginBottom: '20px', lineHeight: '1.6' }}>
        <li><strong>Column Constraints:</strong> minWidth, maxWidth enforcement</li>
        <li><strong>Fixed Columns:</strong> Left/right sticky positioning</li>
        <li><strong>Cell Editing:</strong> Click editable cells to edit (text, number, select, checkbox)</li>
        <li><strong>Column Alignment:</strong> Left, center, right alignment</li>
        <li><strong>Sorting:</strong> Click sortable headers to sort</li>
        <li><strong>Filtering:</strong> Filter indicators on filterable columns</li>
        <li><strong>Custom Rendering:</strong> Custom cell renderers with styling</li>
        <li><strong>Validation:</strong> Input validation during editing</li>
        <li><strong>Keyboard Navigation:</strong> Enter to save, Escape to cancel</li>
      </ul>

      <div style={{ marginBottom: '40px' }}>
        <DataGridContainer
          theme={sampleTheme as ThemeTokens}
          dataSource={data}
          columns={enhancedColumns}
          rowKey="id"
          pageSize={10}
          pageSizeOptions={[5, 10, 20, 50]}
          showTotal={true}
          showQuickJumper={true}
          showSizeChanger={true}
          selectionType="checkbox"
          dataGridId="test-advanced"
          persistState={true}
          onCellEdit={handleCellEdit}
        />
      </div>

      <h3>Feature Implementation Status</h3>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div>
          <h4>✅ IDataGridColumn Features Implemented:</h4>
          <ul style={{ lineHeight: '1.6' }}>
            <li><code>key</code> - Column identifier</li>
            <li><code>title</code> - Column header text</li>
            <li><code>width</code> - Column width</li>
            <li><code>minWidth</code> - Minimum width constraint ✅</li>
            <li><code>maxWidth</code> - Maximum width constraint ✅</li>
            <li><code>resizable</code> - Column resizing</li>
            <li><code>sortable</code> - Sort capability</li>
            <li><code>filterable</code> - Filter indicator ✅</li>
            <li><code>align</code> - Text alignment</li>
            <li><code>render</code> - Custom rendering</li>
            <li><code>editor</code> - Cell editing ✅</li>
            <li><code>fixed</code> - Fixed positioning ✅</li>
          </ul>
        </div>

        <div>
          <h4>✅ IDataGridSort Features Implemented:</h4>
          <ul style={{ lineHeight: '1.6' }}>
            <li><code>field</code> - Sort field name</li>
            <li><code>direction</code> - Sort direction (asc/desc)</li>
            <li>Visual sort indicators ✅</li>
            <li>Multi-column sort support ✅</li>
            <li>Sort state management ✅</li>
            <li>Custom sort comparators ✅</li>
            <li>Sort priority indicators ✅</li>
          </ul>
        </div>
      </div>

      <h4>✅ Enhanced Cell Editing Features:</h4>
      <ul style={{ lineHeight: '1.6' }}>
        <li><strong>Text Editor:</strong> Input validation, keyboard shortcuts</li>
        <li><strong>Number Editor:</strong> Numeric validation, min/max constraints</li>
        <li><strong>Select Editor:</strong> Dropdown options, validation</li>
        <li><strong>Checkbox Editor:</strong> Boolean value editing</li>
        <li><strong>Validation:</strong> Custom validation functions</li>
        <li><strong>Keyboard Navigation:</strong> Enter to save, Escape to cancel</li>
        <li><strong>Visual Feedback:</strong> Editing state indicators</li>
      </ul>

      <h4>✅ Column Constraint Features:</h4>
      <ul style={{ lineHeight: '1.6' }}>
        <li><strong>minWidth:</strong> Prevents columns from becoming too narrow</li>
        <li><strong>maxWidth:</strong> Prevents columns from becoming too wide</li>
        <li><strong>Fixed Positioning:</strong> Sticky left/right columns during scroll</li>
        <li><strong>Z-index Management:</strong> Proper layering for fixed columns</li>
        <li><strong>Background Persistence:</strong> Fixed columns maintain background</li>
      </ul>

      <h4>✅ Visual Indicators:</h4>
      <ul style={{ lineHeight: '1.6' }}>
        <li><strong>Sort Indicators:</strong> ↑/↓ arrows for sort direction</li>
        <li><strong>Filter Indicators:</strong> 🔍 icons for filterable columns</li>
        <li><strong>Fixed Indicators:</strong> 📌 icons for fixed columns</li>
        <li><strong>Editing Indicators:</strong> Visual feedback during cell editing</li>
        <li><strong>Hover States:</strong> Interactive feedback</li>
      </ul>
    </div>
  );
};

/**
 * Usage Examples:
 * 
 * 1. Basic Column with Constraints:
 *    ```typescript
 *    {
 *      key: 'name',
 *      title: 'Name',
 *      width: 200,
 *      minWidth: 150,
 *      maxWidth: 300,
 *      sortable: true
 *    }
 *    ```
 * 
 * 2. Fixed Column:
 *    ```typescript
 *    {
 *      key: 'id',
 *      title: 'ID',
 *      width: 80,
 *      fixed: 'left',
 *      sortable: true
 *    }
 *    ```
 * 
 * 3. Editable Column with Validation:
 *    ```typescript
 *    {
 *      key: 'email',
 *      title: 'Email',
 *      editor: {
 *        type: 'text',
 *        validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || 'Invalid email'
 *      }
 *    }
 *    ```
 * 
 * 4. Select Editor:
 *    ```typescript
 *    {
 *      key: 'status',
 *      title: 'Status',
 *      editor: {
 *        type: 'select',
 *        options: [
 *          { label: 'Active', value: 'active' },
 *          { label: 'Inactive', value: 'inactive' }
 *        ]
 *      }
 *    }
 *    ```
 * 
 * 5. Custom Renderer:
 *    ```typescript
 *    {
 *      key: 'rating',
 *      title: 'Rating',
 *      render: (value) => '⭐'.repeat(value)
 *    }
 *    ```
 */

export default DataGridAdvancedFeaturesTest;
