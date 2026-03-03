import React, { PureComponent, ReactNode } from 'react';

export interface IErrorDisplayProps {
  message: string | undefined | null;
  className?: string;
  testId?: string;
}
