import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import React, { PureComponent, ReactNode } from 'react';

/**
 * Poll option interface
 */
export interface IPollOption {
    id: string;
    text: string;
    voteCount?: number;
    percentage?: number;
    userVoted?: boolean;
}

/**
 * Poll data interface
 */
export interface IPollData {
    id: string;
    question: string;
    options: IPollOption[];
    totalVotes?: number;
    expiresAt?: string;
    isActive?: boolean;
    allowMultipleChoice?: boolean;
    userVotes?: string[];
}

/**
 * Props for Poll component
 */
export interface IPollProps {
    /** Theme tokens object - required for enterprise consistency */
    theme: ThemeTokens;
    
    /** Poll data */
    pollData: IPollData;
    
    /** Post ID for voting */
    postId: string;
    
    /** Vote handler */
    onVote?: (optionIds: string[]) => void;
    
    /** Show results */
    showResults?: boolean;
    
    /** Allow multiple choice */
    allowMultipleChoice?: boolean;
    
    /** Show expiration */
    showExpiration?: boolean;
    
    /** Show vote counts */
    showVoteCounts?: boolean;
    
    /** Show percentages */
    showPercentages?: boolean;
    
    /** Compact mode */
    compact?: boolean;
    
    /** Additional CSS class name */
    className?: string;
    
    /** Test ID for testing */
    testId?: string;
    
    /** Custom option component */
    OptionComponent?: React.ComponentType<{
        option: IPollOption;
        poll: IPollData;
        onVote: (optionId: string) => void;
        showResults?: boolean;
        allowMultipleChoice?: boolean;
    }>;
    
    /** Custom results component */
    ResultsComponent?: React.ComponentType<{
        poll: IPollData;
        onVote: (optionIds: string[]) => void;
    }>;
}

/**
 * State for Poll component
 */
interface IPollState {
    selectedOptions: string[];
    hasVoted: boolean;
    isExpired: boolean;
    timeRemaining: string;
}

/**
 * Creates styles for Poll component using theme tokens
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {IPollProps} props - Component props
 * @returns {string} CSS string for styling
 */
const createPollStyles = (theme: ThemeTokens, props: IPollProps): { [key: string]: string } => {
    const { compact = false } = props;

    return {
        container: css`
            font-family: ${theme.typography.fontFamily.sans[0]};
            background: ${theme.colors.background.primary};
            border: 1px solid ${theme.colors.border.light};
            border-radius: ${theme.radius.lg};
            padding: ${compact ? theme.spacing.md : theme.spacing.lg};
            margin-bottom: ${theme.spacing.md};
        `,
        
        question: css`
            font-size: ${theme.typography.fontSize.lg};
            font-weight: ${theme.typography.fontWeight.semibold};
            color: ${theme.colors.text.primary};
            margin: 0 0 ${theme.spacing.lg} 0;
            line-height: 1.4;
        `,
        
        optionsContainer: css`
            display: flex;
            flex-direction: column;
            gap: ${theme.spacing.sm};
        `,
        
        option: css`
            display: flex;
            align-items: center;
            padding: ${theme.spacing.md};
            border: 1px solid ${theme.colors.border.light};
            border-radius: ${theme.radius.md};
            background: ${theme.colors.background.primary};
            cursor: pointer;
            transition: all 0.2s ease-in-out;
            
            &:hover {
                border-color: ${theme.colors.brand[500]};
                background: ${theme.colors.brand[50]};
            }
            
            &:disabled {
                cursor: not-allowed;
                opacity: 0.6;
            }
        `,
        
        selectedOption: css`
            border-color: ${theme.colors.brand[500]};
            background: ${theme.colors.brand[100]};
        `,
        
        optionRadio: css`
            width: 16px;
            height: 16px;
            border: 2px solid ${theme.colors.border.medium};
            border-radius: 50%;
            margin-right: ${theme.spacing.sm};
            position: relative;
            
            &::after {
                content: '';
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 6px;
                height: 6px;
                background: ${theme.colors.brand[500]};
                border-radius: 50%;
                opacity: 0;
                transition: opacity 0.2s ease-in-out;
            }
        `,
        
        selectedOptionRadio: css`
            border-color: ${theme.colors.brand[500]};
            
            &::after {
                opacity: 1;
            }
        `,
        
        optionCheckbox: css`
            width: 16px;
            height: 16px;
            border: 2px solid ${theme.colors.border.medium};
            border-radius: ${theme.radius.sm};
            margin-right: ${theme.spacing.sm};
            position: relative;
        `,
        
        selectedOptionCheckbox: css`
            border-color: ${theme.colors.brand[500]};
            background: ${theme.colors.brand[500]};
            
            &::after {
                content: '✓';
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                color: ${theme.colors.text.inverse};
                font-size: 10px;
                font-weight: ${theme.typography.fontWeight.bold};
            }
        `,
        
        optionText: css`
            flex: 1;
            font-size: ${theme.typography.fontSize.base};
            color: ${theme.colors.text.primary};
        `,
        
        resultsContainer: css`
            margin-top: ${theme.spacing.lg};
        `,
        
        resultOption: css`
            margin-bottom: ${theme.spacing.sm};
        `,
        
        resultHeader: css`
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: ${theme.spacing.xs};
        `,
        
        resultText: css`
            font-size: ${theme.typography.fontSize.base};
            color: ${theme.colors.text.primary};
            flex: 1;
        `,
        
        resultStats: css`
            display: flex;
            align-items: center;
            gap: ${theme.spacing.sm};
            font-size: ${theme.typography.fontSize.sm};
            color: ${theme.colors.text.secondary};
        `,
        
        progressBar: css`
            flex: 1;
            height: 8px;
            background: ${theme.colors.background.secondary};
            border-radius: ${theme.radius.sm};
            overflow: hidden;
            margin-top: ${theme.spacing.xs};
        `,
        
        progressBarFill: css`
            height: 100%;
            background: ${theme.colors.brand[500]};
            transition: width 0.3s ease-in-out;
        `,
        
        voteButton: css`
            background: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
            border: none;
            border-radius: ${theme.radius.md};
            padding: ${theme.spacing.md} ${theme.spacing.lg};
            font-size: ${theme.typography.fontSize.base};
            font-weight: ${theme.typography.fontWeight.medium};
            cursor: pointer;
            transition: all 0.2s ease-in-out;
            margin-top: ${theme.spacing.lg};
            
            &:hover {
                background: ${theme.colors.brand[600]};
                transform: translateY(-1px);
            }
            
            &:active {
                transform: translateY(0);
            }
            
            &:disabled {
                background: ${theme.colors.text.secondary};
                cursor: not-allowed;
                transform: none;
            }
        `,
        
        expiration: css`
            font-size: ${theme.typography.fontSize.sm};
            color: ${theme.colors.text.secondary};
            margin-top: ${theme.spacing.md};
            text-align: center;
        `,
        
        expired: css`
            color: ${theme.colors.semantic.error};
            font-weight: ${theme.typography.fontWeight.medium};
        `
    };
};

/**
 * Poll Component - Enterprise Class-Based Implementation
 * 
 * Poll component for interactive polls with enterprise patterns,
 * proper state management, lifecycle handling, and theme integration.
 * Uses direct theme access pattern for maximum performance.
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */
class Poll extends PureComponent<IPollProps, IPollState> {

    /**
     * Countdown timer interval
     */
    private countdownInterval: NodeJS.Timeout | null = null;

    /**
     * Default props for component
     */
    static defaultProps: Partial<IPollProps> = {
        showResults: false,
        allowMultipleChoice: false,
        showExpiration: true,
        showVoteCounts: true,
        showPercentages: true,
        compact: false,
        className: '',
        testId: 'poll'
    };

    /**
     * Constructor with proper initialization
     * @param {IPollProps} props - Component props
     */
    constructor(props: IPollProps) {
        super(props);

        this.state = {
            selectedOptions: [],
            hasVoted: false,
            isExpired: false,
            timeRemaining: ''
        };

        // Explicit method binding for enterprise patterns
        this.handleOptionClick = this.handleOptionClick.bind(this);
        this.handleVote = this.handleVote.bind(this);
        this.handleMultipleChoiceChange = this.handleMultipleChoiceChange.bind(this);
    }

    /**
     * Component did mount lifecycle
     */
    public componentDidMount(): void {
        this.validateProps();
        this.checkExpiration();
        this.startCountdown();
    }

    /**
     * Component will unmount lifecycle
     */
    public componentWillUnmount(): void {
        if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
        }
    }

    /**
     * Component did update lifecycle
     */
    public componentDidUpdate(prevProps: IPollProps): void {
        if (prevProps.pollData !== this.props.pollData) {
            this.checkExpiration();
        }
    }

    /**
     * Validates component props
     * @throws {Error} When required props are missing
     */
    private validateProps(): void {
        const { theme, pollData, postId } = this.props;

        if (!theme) {
            throw new Error('Poll: theme prop is required for enterprise consistency');
        }

        if (!pollData) {
            throw new Error('Poll: pollData prop is required');
        }

        if (!postId) {
            throw new Error('Poll: postId prop is required');
        }
    }

    /**
     * Checks if poll is expired
     */
    private checkExpiration = (): void => {
        const { pollData } = this.props;
        
        if (!pollData.expiresAt) {
            this.setState({ isExpired: false, timeRemaining: '' });
            return;
        }

        const now = new Date();
        const expiration = new Date(pollData.expiresAt);
        const isExpired = now > expiration;

        this.setState({ isExpired });
    };

    /**
     * Starts countdown timer
     */
    private startCountdown = (): void => {
        const { pollData } = this.props;
        
        if (!pollData.expiresAt) return;

        this.countdownInterval = setInterval(() => {
            const now = new Date();
            const expiration = new Date(pollData.expiresAt);
            const timeDiff = expiration.getTime() - now.getTime();

            if (timeDiff <= 0) {
                this.setState({ isExpired: true, timeRemaining: 'Expired' });
                if (this.countdownInterval) {
                    clearInterval(this.countdownInterval);
                }
                return;
            }

            const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

            let timeRemaining = '';
            if (days > 0) {
                timeRemaining = `${days}d ${hours}h ${minutes}m`;
            } else if (hours > 0) {
                timeRemaining = `${hours}h ${minutes}m ${seconds}s`;
            } else {
                timeRemaining = `${minutes}m ${seconds}s`;
            }

            this.setState({ timeRemaining });
        }, 1000);
    };

    /**
     * Handles option click for single choice
     * @param {string} optionId - Option ID
     */
    private handleOptionClick = (optionId: string): void => {
        const { allowMultipleChoice } = this.props;
        const { selectedOptions } = this.state;

        if (allowMultipleChoice) {
            // Toggle selection for multiple choice
            const newSelection = selectedOptions.includes(optionId)
                ? selectedOptions.filter(id => id !== optionId)
                : [...selectedOptions, optionId];
            
            this.setState({ selectedOptions: newSelection });
        } else {
            // Single choice - replace selection
            this.setState({ selectedOptions: [optionId] });
        }
    };

    /**
     * Handles multiple choice change
     * @param {string} optionId - Option ID
     * @param {boolean} checked - Whether option is checked
     */
    private handleMultipleChoiceChange = (optionId: string, checked: boolean): void => {
        const { selectedOptions } = this.state;
        
        let newSelection: string[];
        if (checked) {
            newSelection = [...selectedOptions, optionId];
        } else {
            newSelection = selectedOptions.filter(id => id !== optionId);
        }
        
        this.setState({ selectedOptions: newSelection });
    };

    /**
     * Handles vote submission
     */
    private handleVote = (): void => {
        const { onVote, postId } = this.props;
        const { selectedOptions } = this.state;

        if (!onVote || selectedOptions.length === 0) return;

        onVote(selectedOptions);
        this.setState({ hasVoted: true });
    };

    /**
     * Renders poll question
     * @returns {ReactNode} Question component
     */
    private renderQuestion = (): ReactNode => {
        const { pollData } = this.props;
        const styles = createPollStyles(this.props.theme, this.props);

        return (
            <h3 className={styles.question}>
                {pollData.question}
            </h3>
        );
    };

    /**
     * Renders poll options for voting
     * @returns {ReactNode} Options component
     */
    private renderVotingOptions = (): ReactNode => {
        const { pollData, allowMultipleChoice, OptionComponent } = this.props;
        const { selectedOptions, hasVoted } = this.state;
        const styles = createPollStyles(this.props.theme, this.props);

        if (OptionComponent) {
            return (
                <div className={styles.optionsContainer}>
                    {pollData.options.map((option) => (
                        <OptionComponent
                            key={option.id}
                            option={option}
                            poll={pollData}
                            onVote={this.handleOptionClick}
                            showResults={false}
                            allowMultipleChoice={allowMultipleChoice}
                        />
                    ))}
                </div>
            );
        }

        return (
            <div className={styles.optionsContainer}>
                {pollData.options.map((option) => {
                    const isSelected = selectedOptions.includes(option.id);
                    const isDisabled = hasVoted || this.state.isExpired;

                    return (
                        <div
                            key={option.id}
                            className={css(
                                styles.option,
                                isSelected && styles.selectedOption
                            )}
                            onClick={() => !isDisabled && this.handleOptionClick(option.id)}
                        >
                            {allowMultipleChoice ? (
                                <input
                                    type="checkbox"
                                    checked={isSelected}
                                    onChange={(e) => this.handleMultipleChoiceChange(option.id, e.target.checked)}
                                    disabled={isDisabled}
                                    className={css(
                                        styles.optionCheckbox,
                                        isSelected && styles.selectedOptionCheckbox
                                    )}
                                />
                            ) : (
                                <input
                                    type="radio"
                                    checked={isSelected}
                                    onChange={() => this.handleOptionClick(option.id)}
                                    disabled={isDisabled}
                                    className={css(
                                        styles.optionRadio,
                                        isSelected && styles.selectedOptionRadio
                                    )}
                                />
                            )}
                            
                            <span className={styles.optionText}>
                                {option.text}
                            </span>
                        </div>
                    );
                })}
            </div>
        );
    };

    /**
     * Renders poll results
     * @returns {ReactNode} Results component
     */
    private renderResults = (): ReactNode => {
        const { pollData, showVoteCounts, showPercentages, ResultsComponent } = this.props;
        const styles = createPollStyles(this.props.theme, this.props);

        if (ResultsComponent) {
            return (
                <ResultsComponent
                    poll={pollData}
                    onVote={this.handleVote}
                />
            );
        }

        const totalVotes = pollData.totalVotes || 0;

        return (
            <div className={styles.resultsContainer}>
                {pollData.options.map((option) => {
                    const percentage = totalVotes > 0 ? (option.voteCount || 0) / totalVotes * 100 : 0;
                    
                    return (
                        <div key={option.id} className={styles.resultOption}>
                            <div className={styles.resultHeader}>
                                <span className={styles.resultText}>
                                    {option.text}
                                </span>
                                <div className={styles.resultStats}>
                                    {showVoteCounts && (
                                        <span>{option.voteCount || 0} votes</span>
                                    )}
                                    {showPercentages && (
                                        <span>{percentage.toFixed(1)}%</span>
                                    )}
                                </div>
                            </div>
                            
                            {showPercentages && (
                                <div className={styles.progressBar}>
                                    <div
                                        className={styles.progressBarFill}
                                        style={{ width: `${percentage}%` }}
                                    />
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        );
    };

    /**
     * Renders expiration information
     * @returns {ReactNode} Expiration component
     */
    private renderExpiration = (): ReactNode => {
        const { showExpiration } = this.props;
        const { isExpired, timeRemaining } = this.state;
        const styles = createPollStyles(this.props.theme, this.props);

        if (!showExpiration) return null;

        return (
            <div className={css(styles.expiration, isExpired && styles.expired)}>
                {isExpired ? 'Poll has ended' : `Time remaining: ${timeRemaining}`}
            </div>
        );
    };

    /**
     * Renders vote button
     * @returns {ReactNode} Vote button component
     */
    private renderVoteButton = (): ReactNode => {
        const { showResults } = this.props;
        const { selectedOptions, hasVoted, isExpired } = this.state;
        const styles = createPollStyles(this.props.theme, this.props);

        if (showResults || hasVoted || isExpired) return null;

        const isDisabled = selectedOptions.length === 0 || isExpired;

        return (
            <button
                onClick={this.handleVote}
                disabled={isDisabled}
                className={styles.voteButton}
                type="button"
            >
                Vote
            </button>
        );
    };

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const { 
            pollData,
            showResults,
            className,
            testId 
        } = this.props;
        const styles = createPollStyles(this.props.theme, this.props);

        return (
            <div className={css(styles.container, className)} data-testid={testId}>
                {this.renderQuestion()}
                
                {showResults ? (
                    this.renderResults()
                ) : (
                    this.renderVotingOptions()
                )}
                
                {this.renderExpiration()}
                {this.renderVoteButton()}
            </div>
        );
    }
}

export default Poll;
