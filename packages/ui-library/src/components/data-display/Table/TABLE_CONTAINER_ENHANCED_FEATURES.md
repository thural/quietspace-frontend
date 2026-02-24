# TableContainer Enhanced Features Documentation

## Overview

The `TableContainer` component has been significantly enhanced using the `ITableState`, `ITableColumn`, `ITableSelection`, and `ITablePagination` interfaces to provide enterprise-grade table functionality with advanced features for data management, user interaction, and state persistence.

## 🚀 New Features Implemented

### 1. Enhanced Pagination (`ITablePagination`)

#### **New Props Added:**
- `pageSizeOptions?: number[]` - Available page sizes for user selection
- `showTotal?: boolean` - Display total item count in pagination
- `showQuickJumper?: boolean` - Enable direct page number input
- `showSizeChanger?: boolean` - Show dropdown for page size selection

#### **Enhanced Handler:**
```typescript
// Now supports both page and pageSize changes
private handlePageChange = (page: number, pageSize?: number): void => {
  this.setState({ 
    currentPage: page, 
    pageSize: pageSize || this.state.pageSize 
  });
};
```

#### **Usage Example:**
```typescript
<TableContainer
  pageSizeOptions={[5, 10, 20, 50]}  // Custom page sizes
  showTotal={true}                    // Show "1-10 of 50 items"
  showQuickJumper={true}              // Show page input field
  showSizeChanger={true}              // Show page size dropdown
/>
```

### 2. Advanced Selection (`ITableSelection`)

#### **New Props Added:**
- `selectionType?: 'checkbox' | 'radio'` - Choose between multi-select or single-select
- `getCheckboxProps?: (record: T) => { disabled?: boolean }` - Conditionally disable selection

#### **Enhanced Handler:**
```typescript
// Now provides full row data to parent
private handleRowSelection = (selectedRowKeys: (string | number)[]): void => {
  const { dataSource } = this.props;
  const selectedRows = dataSource?.filter(record => {
    const rowKey = this.getRowKey(record, dataSource.indexOf(record));
    return selectedRowKeys.includes(rowKey);
  }) || [];

  this.setState({ selectedRowKeys });
  
  // Call parent onChange with full data if available
  if (this.props.selection?.onChange) {
    this.props.selection.onChange(selectedRowKeys, selectedRows);
  }
};
```

#### **Usage Examples:**

**Checkbox Selection (Multi-select):**
```typescript
<TableContainer
  selectionType="checkbox"
  getCheckboxProps={(record) => ({
    disabled: record.status === 'inactive'  // Disable inactive rows
  })}
/>
```

**Radio Selection (Single-select):**
```typescript
<TableContainer
  selectionType="radio"
/>
```

**Custom Selection Handler:**
```typescript
<TableContainer
  selection={{
    type: 'checkbox',
    selectedRowKeys: [], // Controlled selection
    onChange: (selectedKeys, selectedRows) => {
      console.log('Selected:', selectedKeys, selectedRows);
    }
  }}
/>
```

### 3. Enhanced Column Features (`ITableColumn`)

#### **Column Validation:**
```typescript
// Sort validation - only sortable columns can be sorted
private handleSortChange = (field: string): void => {
  const column = this.props.columns.find(col => col.key === field);
  if (!column?.sortable) return; // Skip if not sortable
  
  // Proceed with sorting logic...
};
```

#### **Supported Column Properties:**
- `sortable?: boolean` - Enable/disable sorting per column
- `align?: 'left' | 'center' | 'right'` - Text alignment
- `resizable?: boolean` - Column resizing capability
- `fixed?: 'left' | 'right'` - Pin columns to sides
- `render?: (value, record, index) => React.ReactNode` - Custom cell rendering

#### **Usage Example:**
```typescript
const columns: ITableColumn<IUser>[] = [
  {
    key: 'name',
    title: 'Name',
    dataIndex: 'name',
    width: 200,
    sortable: true,        // Enable sorting
    align: 'left',          // Left alignment
    fixed: 'left'          // Pin to left side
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
        color: status === 'active' ? '#52c41a' : '#ff4d4f'
      }}>
        {status}
      </span>
    )
  }
];
```

### 4. Advanced State Management (`ITableState`)

#### **State Persistence:**
```typescript
// Save state to localStorage
private saveStateToStorage = (): void => {
  const stateKey = `table-state-${this.props.tableId || 'default'}`;
  const stateToSave = {
    currentPage: this.state.currentPage,
    pageSize: this.state.pageSize,
    selectedRowKeys: this.state.selectedRowKeys,
    expandedRowKeys: this.state.expandedRowKeys,
    columnWidths: this.state.columnWidths,
    sort: this.state.sort,
    filters: this.state.filters
  };
  localStorage.setItem(stateKey, JSON.stringify(stateToSave));
};

// Restore state from localStorage
private restoreStateFromStorage = (): void => {
  const stateKey = `table-state-${this.props.tableId || 'default'}`;
  const savedState = localStorage.getItem(stateKey);
  if (savedState) {
    try {
      const parsedState = JSON.parse(savedState);
      this.setState(parsedState);
    } catch (error) {
      console.warn('Failed to restore table state from storage:', error);
    }
  }
};
```

#### **State Reset:**
```typescript
// Public method to reset all state
public resetState = (): void => {
  this.setState({
    currentPage: 1,
    pageSize: this.props.pageSize || 10,
    selectedRowKeys: [],
    expandedRowKeys: [],
    columnWidths: {},
    loading: false,
    sort: undefined,
    filters: undefined
  });
  
  // Clear persisted state if enabled
  if (this.props.persistState) {
    const stateKey = `table-state-${this.props.tableId || 'default'}`;
    localStorage.removeItem(stateKey);
  }
};
```

#### **New Props Added:**
- `tableId?: string` - Unique identifier for state persistence
- `persistState?: boolean` - Enable/disable state persistence

#### **Usage Example:**
```typescript
// Enable state persistence
<TableContainer
  tableId="users-table"      // Unique ID for this table
  persistState={true}       // Enable persistence
/>

// Reset state programmatically
const tableRef = useRef<TableContainer>(null);
const handleReset = () => {
  tableRef.current?.resetState();
};
```

## 📋 Complete Props Reference

### ITableContainerProps

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `theme` | `ThemeTokens` | **Required** | Theme object for styling |
| `dataSource` | `T[]` | **Required** | Table data |
| `columns` | `ITableColumn<T>[]` | **Required** | Column configuration |
| `rowKey` | `string \| ((record: T) => string \| number)` | **Required** | Row identifier |
| `pageSize` | `number` | `10` | Initial page size |
| `pageSizeOptions` | `number[]` | `[10, 20, 50, 100]` | Available page sizes |
| `showTotal` | `boolean` | `true` | Show total count in pagination |
| `showQuickJumper` | `boolean` | `false` | Show page input field |
| `showSizeChanger` | `boolean` | `true` | Show page size dropdown |
| `selectionType` | `'checkbox' \| 'radio'` | `'checkbox'` | Selection mode |
| `getCheckboxProps` | `(record: T) => { disabled?: boolean }` | `undefined` | Conditional selection props |
| `tableId` | `string` | `'default'` | Table ID for state persistence |
| `persistState` | `boolean` | `false` | Enable state persistence |

### ITableColumn Enhanced Properties

| Property | Type | Description |
|----------|------|-------------|
| `sortable` | `boolean` | Enable column sorting |
| `align` | `'left' \| 'center' \| 'right'` | Text alignment |
| `resizable` | `boolean` | Enable column resizing |
| `fixed` | `'left' \| 'right'` | Pin column position |
| `render` | `(value, record, index) => React.ReactNode` | Custom cell renderer |

## 🎯 Usage Examples

### Basic Enhanced Table
```typescript
<TableContainer
  theme={theme}
  dataSource={users}
  columns={columns}
  rowKey="id"
  pageSize={10}
  showTotal={true}
  showQuickJumper={true}
  showSizeChanger={true}
  selectionType="checkbox"
  persistState={true}
  tableId="users-table"
/>
```

### Advanced Table with All Features
```typescript
<TableContainer
  theme={theme}
  dataSource={users}
  columns={columns}
  rowKey="id"
  pageSize={5}
  pageSizeOptions={[5, 10, 20, 50]}
  showTotal={true}
  showQuickJumper={true}
  showSizeChanger={true}
  selectionType="radio"
  getCheckboxProps={(record) => ({
    disabled: record.status === 'inactive'
  })}
  tableId="advanced-users-table"
  persistState={true}
/>
```

### Minimal Table
```typescript
<TableContainer
  theme={theme}
  dataSource={users}
  columns={columns}
  rowKey="id"
  pageSize={10}
  showTotal={false}
  showQuickJumper={false}
  showSizeChanger={false}
  selectionType="checkbox"
  persistState={false}
/>
```

## 🔧 Public Methods

### `resetState(): void`
Resets all table state to default values and clears persisted state.

```typescript
const tableRef = useRef<TableContainer>(null);
const handleReset = () => {
  tableRef.current?.resetState();
};
```

## 📊 State Persistence

When `persistState={true}` is enabled, the following state is automatically saved to localStorage:

- Current page number
- Page size
- Selected row keys
- Expanded row keys
- Column widths
- Sort configuration
- Filter configuration

The state is persisted using the `tableId` prop as the key. If no `tableId` is provided, `'default'` is used.

## 🎨 Benefits

1. **Enhanced UX**: More control over data display and interaction
2. **Enterprise Features**: Match commercial table component capabilities
3. **State Persistence**: Maintain user preferences across sessions
4. **Flexible Selection**: Support both single and multi-selection with conditional disabling
5. **Advanced Pagination**: Complete pagination control with multiple options
6. **Column Features**: Sorting, alignment, fixing, and custom rendering
7. **Type Safety**: Full TypeScript support with comprehensive interfaces

## 🔄 Migration from Basic Table

To upgrade from the basic TableContainer to the enhanced version:

1. **No Breaking Changes**: All existing props continue to work
2. **Optional Features**: New features are opt-in via props
3. **Enhanced Defaults**: Sensible defaults for new features
4. **Backward Compatible**: Existing code continues to work unchanged

## 📝 Examples

See `TableContainerExamples.tsx` for comprehensive usage examples demonstrating all implemented features.
