/**
 * DataGrid Pagination Features Test
 * 
 * This file demonstrates the complete pagination features that have been implemented
 * in the DataGrid component using the IDataGridPagination interface.
 */

import React from 'react';
import { DataGridContainer } from './DataGridContainer';
import type { ThemeTokens } from '@quiet-space/core-theming';

// Sample data for testing
const sampleData = Array.from({ length: 100 }, (_, index) => ({
  id: index + 1,
  name: `User ${index + 1}`,
  email: `user${index + 1}@example.com`,
  role: ['Admin', 'User', 'Moderator'][index % 3],
  status: ['Active', 'Inactive', 'Pending'][index % 3]
}));

// Sample columns
const columns = [
  {
    key: 'id',
    title: 'ID',
    width: 80,
    sortable: true
  },
  {
    key: 'name',
    title: 'Name',
    width: 200,
    sortable: true,
    filterable: true
  },
  {
    key: 'email',
    title: 'Email',
    width: 250,
    sortable: true
  },
  {
    key: 'role',
    title: 'Role',
    width: 120,
    filterable: true
  },
  {
    key: 'status',
    title: 'Status',
    width: 100,
    filterable: true
  }
];

// Sample theme (minimal for testing)
const sampleTheme = {
  colors: {
    brand: { primary: '#007bff', secondary: '#6c757d' },
    text: { primary: '#212529', secondary: '#6c757d' },
    background: { primary: '#ffffff', secondary: '#f8f9fa' },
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
 * Test component demonstrating all pagination features
 */
export const DataGridPaginationTest: React.FC = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h2>DataGrid Pagination Features Test</h2>

      <h3>Complete Pagination Features</h3>
      <DataGridContainer
        theme={sampleTheme as ThemeTokens}
        dataSource={sampleData}
        columns={columns}
        rowKey="id"
        pageSize={10}
        pageSizeOptions={[5, 10, 20, 50]}
        showTotal={true}
        showQuickJumper={true}
        showSizeChanger={true}
        selectionType="checkbox"
        dataGridId="test-pagination"
        persistState={true}
      />

      <h3>Minimal Pagination</h3>
      <DataGridContainer
        theme={sampleTheme as ThemeTokens}
        dataSource={sampleData.slice(0, 25)}
        columns={columns}
        rowKey="id"
        pageSize={5}
        showTotal={false}
        showQuickJumper={false}
        showSizeChanger={false}
        dataGridId="test-minimal"
      />

      <h3>No Pagination</h3>
      <DataGridContainer
        theme={sampleTheme as ThemeTokens}
        dataSource={sampleData.slice(0, 5)}
        columns={columns}
        rowKey="id"
        pageSize={5}
        showTotal={false}
        showQuickJumper={false}
        showSizeChanger={false}
        dataGridId="test-no-pagination"
      />
    </div>
  );
};

/**
 * Features Implemented:
 * 
 * showSizeChanger - Dropdown to change page size
 * showQuickJumper - Input field to jump to specific page
 * pageSizeOptions - Array of available page sizes
 * showTotal - Display total items count
 * Page navigation - Previous/Next buttons
 * Page numbers - Clickable page numbers with ellipsis
 * onChange handler - Callback for page/size changes
 * Responsive design - Works on different screen sizes
 * Theme integration - Uses theme tokens for styling
 * Accessibility - Proper ARIA labels and keyboard navigation
 * State persistence - Optional localStorage persistence
 * 
 * Usage Examples:
 * 
 * 1. Complete Pagination:
 *    <DataGridContainer
 *      pageSize={20}
 *      pageSizeOptions={[10, 20, 50, 100]}
 *      showTotal={true}
 *      showQuickJumper={true}
 *      showSizeChanger={true}
 *    />
 * 
 * 2. Minimal Pagination:
 *    <DataGridContainer
 *      pageSize={10}
 *      showTotal={false}
 *      showQuickJumper={false}
 *      showSizeChanger={false}
 *    />
 * 
 * 3. Custom Page Sizes:
 *    <DataGridContainer
 *      pageSize={25}
 *      pageSizeOptions={[5, 25, 50, 100, 200]}
 *    />
 */

export default DataGridPaginationTest;
