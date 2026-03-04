import React, { PureComponent, ReactNode } from 'react';
import { IPollFormProps } from './interfaces/PollForm';

/**
 * Extended props for PollForm presentational component
 */
interface IPollFormPresentationalProps {
    postData: any;
    pollView: any;
    validationErrors?: Record<number, boolean>;
    hasError?: boolean;
    error?: Error | null;
    maxOptions?: number;
    showValidation?: boolean;
    onOptionChange?: (field: string, value: string) => void;
    onTogglePoll?: () => void;
    onClearError?: () => void;
    testId?: string;
}

/**
 * PollForm presentational component for poll creation.
 * 
 * Pure component that handles only UI rendering without business logic.
 * All state and business logic is managed by PollFormContainer.
 */
export class PollForm extends PureComponent<IPollFormPresentationalProps> {
    static displayName = 'PollForm';

    /**
     * Render error state
     */
    private renderErrorState = (): ReactNode => {
        const { error, onClearError } = this.props;
        
        if (!error) return null;

        return (
            <div style={{ 
                padding: '1rem', 
                backgroundColor: '#fef2f2', 
                border: '1px solid #fecaca', 
                borderRadius: '4px', 
                color: '#dc2626',
                marginBottom: '1rem'
            }}>
                <p>Error: {error.message}</p>
                <button
                    onClick={onClearError}
                    style={{
                        marginTop: '0.5rem',
                        padding: '4px 8px',
                        backgroundColor: '#ef4444',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Clear Error
                </button>
            </div>
        );
    };

    /**
     * Render poll option input
     */
    private renderPollOption = (optionNumber: number): ReactNode => {
        const { 
            postData, 
            validationErrors = {}, 
            showValidation = false,
            onOptionChange 
        } = this.props;

        const fieldName = `option${optionNumber}`;
        const hasError = showValidation && validationErrors[optionNumber];
        const value = postData?.[fieldName] || '';

        return (
            <div key={fieldName} style={{ marginBottom: '12px' }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '4px'
                }}>
                    <span style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: '#374151',
                        marginRight: '8px'
                    }}>
                        Option {optionNumber}
                    </span>
                    
                    {hasError && (
                        <span style={{
                            fontSize: '12px',
                            color: '#ef4444',
                            fontStyle: 'italic'
                        }}>
                            This field is required when Option 4 is filled
                        </span>
                    )}
                </div>
                
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onOptionChange?.(fieldName, e.target.value)}
                    placeholder={`Enter option ${optionNumber}`}
                    style={{
                        width: '100%',
                        padding: '8px 12px',
                        border: hasError ? '1px solid #ef4444' : '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px',
                        outline: 'none',
                        backgroundColor: 'white',
                        color: '#111827'
                    }}
                    onFocus={(e) => {
                        e.currentTarget.style.borderColor = hasError ? '#ef4444' : '#3b82f6';
                        e.currentTarget.style.boxShadow = hasError 
                            ? '0 0 0 3px rgba(239, 68, 68, 0.1)' 
                            : '0 0 0 3px rgba(59, 130, 246, 0.1)';
                    }}
                    onBlur={(e) => {
                        e.currentTarget.style.borderColor = hasError ? '#ef4444' : '#d1d5db';
                        e.currentTarget.style.boxShadow = 'none';
                    }}
                />
            </div>
        );
    };

    /**
     * Render poll options section
     */
    private renderPollOptions = (): ReactNode => {
        const { maxOptions = 4 } = this.props;

        return (
            <div style={{ marginBottom: '16px' }}>
                <h3 style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#111827',
                    marginBottom: '12px'
                }}>
                    Poll Options
                </h3>
                
                {Array.from({ length: maxOptions }, (_, index) => 
                    this.renderPollOption(index + 1)
                )}
            </div>
        );
    };

    /**
     * Render form actions
     */
    private renderFormActions = (): ReactNode => {
        const { onTogglePoll } = this.props;

        return (
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '20px',
                paddingTop: '16px',
                borderTop: '1px solid #e5e7eb'
            }}>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>
                    Add up to {this.props.maxOptions || 4} options for your poll
                </div>
                
                <button
                    type="button"
                    onClick={onTogglePoll}
                    style={{
                        padding: '8px 16px',
                        backgroundColor: '#ef4444',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '14px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#dc2626';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#ef4444';
                    }}
                >
                    Remove Poll
                </button>
            </div>
        );
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const { 
            hasError,
            error,
            pollView,
            testId
        } = this.props;

        if (hasError && error) return this.renderErrorState();

        // Don't render if poll view is not active
        if (!pollView) return null;

        return (
            <div 
                style={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    padding: '20px',
                    marginBottom: '16px',
                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
                }}
                data-testid={testId}
            >
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '16px'
                }}>
                    <div style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        backgroundColor: '#3b82f6',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        marginRight: '12px'
                    }}>
                        📊
                    </div>
                    
                    <h2 style={{
                        fontSize: '18px',
                        fontWeight: '600',
                        color: '#111827',
                        margin: 0
                    }}>
                        Create Poll
                    </h2>
                </div>

                {this.renderPollOptions()}
                {this.renderFormActions()}
            </div>
        );
    }
}

export default PollForm;
