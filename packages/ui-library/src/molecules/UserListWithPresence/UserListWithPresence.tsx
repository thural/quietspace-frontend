/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import Container from '../../atoms/Container';
import Text from '../../atoms/Text';
import { PresenceIndicator } from '../PresenceIndicator';

export interface IUserListWithPresenceProps {
  /** List of participant IDs */
  participantIds: string[];
  /** Current chat ID for typing detection */
  currentChatId?: string;
  /** List of participants with presence data */
  participants?: Array<{
    userId: string;
    status?: 'online' | 'away' | 'busy' | 'offline';
    isTyping?: boolean;
  }>;
  /** Additional CSS class name */
  className?: string;
}

/**
 * User List with Presence Molecule Component
 * 
 * User list with presence indicators and typing status
 */
export class UserListWithPresence extends PureComponent<IUserListWithPresenceProps> {
  public override render(): ReactNode {
    const { 
      participantIds = [], 
      currentChatId,
      participants = [],
      className = '' 
    } = this.props;

    // Generate participants from participantIds if not provided
    const displayParticipants = participants.length > 0 
      ? participants 
      : participantIds.map(userId => ({
          userId,
          status: 'offline' as const,
          isTyping: false
        }));

    return (
      <Container 
        className={`${this.getContainerStyles()} ${className}`}
        backgroundColor="white"
        border="1px solid #e5e7eb"
        borderRadius="8px"
        overflow="hidden"
      >
        <Container className={this.getHeaderStyles()} padding="md" backgroundColor="#f9fafb">
          <Text className={this.getTitleStyles()} weight="500" color="#111827">
            Participants
          </Text>
        </Container>
        
        <Container className={this.getParticipantsListStyles()}>
          {displayParticipants.map((participant) => (
            <Container 
              key={participant.userId} 
              className={this.getParticipantStyles()}
              padding="sm"
              borderBottom="1px solid #f3f4f6"
            >
              <Container className={this.getParticipantInfoStyles()}>
                <Container className={this.getAvatarStyles()}>
                  <Text size="12px" color="white" weight="500">
                    {participant.userId.charAt(0).toUpperCase()}
                  </Text>
                </Container>
                <Container>
                  <Text className={this.getUserNameStyles()} weight="500" color="#111827">
                    {participant.userId}
                  </Text>
                  {participant.isTyping && (
                    <Text className={this.getTypingStyles()} color="#3b82f6" italic>
                      typing...
                    </Text>
                  )}
                </Container>
              </Container>
              
              <PresenceIndicator 
                userId={participant.userId} 
                status={participant.status}
                showStatus={true}
                showTyping={false}
              />
            </Container>
          ))}
        </Container>
      </Container>
    );
  }

  // Style methods
  private getContainerStyles = (): string => css`
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    overflow: hidden;
  `;

  private getHeaderStyles = (): string => css`
    padding: 16px;
    border-bottom: 1px solid #e5e7eb;
    background: #f9fafb;
  `;

  private getTitleStyles = (): string => css`
    margin: 0;
    font-size: 14px;
    font-weight: 500;
    color: #111827;
  `;

  private getParticipantsListStyles = (): string => css`
    max-height: 400px;
    overflow-y: auto;
  `;

  private getParticipantStyles = (): string => css`
    padding: 12px 16px;
    border-bottom: 1px solid #f3f4f6;
    display: flex;
    align-items: center;
    justify-content: space-between;
    
    &:hover {
      background: #f9fafb;
    }
  `;

  private getParticipantInfoStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
  `;

  private getAvatarStyles = (): string => css`
    width: 32px;
    height: 32px;
    background: #3b82f6;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 12px;
    font-weight: 500;
  `;

  private getUserNameStyles = (): string => css`
    font-size: 14px;
    font-weight: 500;
    color: #111827;
  `;

  private getTypingStyles = (): string => css`
    font-size: 12px;
    color: #3b82f6;
    font-style: italic;
  `;
}

export default UserListWithPresence;
