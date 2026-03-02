import * as React from 'react';
import DateTimePickerComposed from './src/molecules/DateTimePicker/DateTimePicker.composed';

const TestApp: React.FC = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>DateTimePicker Atomic Composition Test</h1>
      <DateTimePickerComposed 
        theme={{
          colors: {
            background: { primary: '#ffffff' },
            border: { primary: '#e0e0e0' },
            brand: { 500: '#007bff' }
          },
          radius: { md: '8px' }
        } as any}
        placeholder="Select date and time"
        showTime={true}
        showClear={true}
      />
    </div>
  );
};

export default TestApp;
