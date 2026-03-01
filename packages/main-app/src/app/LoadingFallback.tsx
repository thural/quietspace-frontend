/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';

// Mock FullLoadingOverlay component
const MockFullLoadingOverlay = () => (
  <div className={css`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
  `}>
    <div className={css`
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
    `}>
      <div className={css`
        width: 40px;
        height: 40px;
        border: 4px solid #e5e7eb;
        border-top: 4px solid #3b82f6;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      `}></div>
      <div className={css`
        font-size: 16px;
        color: #6b7280;
        font-weight: 500;
      `}>Loading...</div>
    </div>
  </div>
);

interface ILoadingFallbackProps {
  className?: string;
  message?: string;
}

interface ILoadingFallbackState {
  isVisible: boolean;
}

/**
 * LoadingFallback Component
 * 
 * A simple loading fallback component that displays a loading overlay
 * with a spinner and optional message.
 */
class LoadingFallback extends PureComponent<ILoadingFallbackProps, ILoadingFallbackState> {
  constructor(props: ILoadingFallbackProps) {
    super(props);
    this.state = {
      isVisible: true
    };
  }

  public override componentDidMount(): void {
    // Component is now visible
    this.setState({ isVisible: true });
  }

  public override render(): ReactNode {
    const { className, message } = this.props;
    const { isVisible } = this.state;

    if (!isVisible) {
      return null;
    }

    return (
      <div className={`loading-fallback ${className}`}>
        <MockFullLoadingOverlay />
        {message && (
          <div className={css`
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #1f2937;
            color: white;
            padding: 12px 20px;
            border-radius: 6px;
            font-size: 14px;
            z-index: 10000;
          `}>
            {message}
          </div>
        )}
      </div>
    );
  }
}

export default LoadingFallback;
