/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import Container from '../../atoms/Container';
import Text from '../../atoms/Text';
import { PresenceIndicator } from '../PresenceIndicator';
import { TypingIndicator } from '../TypingIndicator';

export interface IChatPresenceBarProps {
  /** Chat ID */
  chatId: string;
  /** List of participant IDs */
  participantIds: string[];
  /** List of online users */
  onlineUsers?: Array<{ userId: string }>;
  /** List of typing users */
  typingUsers?: string[];
  /** Additional CSS class name */
  className?: string;
}

/**
 * Chat Presence Bar Molecule Component
 * 
 * Displays presence information for all chat participants including online count, avatars, and typing indicators
 */
export class ChatPresenceBar extends PureComponent<IChatPresenceBarProps> {
  public override render(): ReactNode {
    const {
      participantIds = [],
      onlineUsers = [],
      typingUsers = [],
      className = ''
    } = this.props;

    return (
      <Container
        className={`${this.getContainerStyles()} ${className}`}
      >
        <Container className={this.getHeaderStyles()}>
          <Text className={this.getOnlineCountStyles()}>
            {onlineUsers.length} of {participantIds.length} online
          </Text>

          <Container className={this.getAvatarsStyles()}>
            <Container className={this.getAvatarListStyles()}>
              {onlineUsers.slice(0, 5).map((user, index) => (
                <Container
                  key={user.userId}
                  className={this.getAvatarStyles()}
                >
                  <Text className={this.getAvatarTextStyles()}>
                    {user.userId.charAt(0).toUpperCase()}
                  </Text>
                </Container>
              ))}
            </Container>
            {onlineUsers.length > 5 && (
              <Container className={this.getMoreAvatarStyles()}>
                <Text className={this.getMoreAvatarTextStyles()}>
                  +{onlineUsers.length - 5}
                </Text>
              </Container>
            )}
          </Container>
        </Container>

        {typingUsers.length > 0 && (
          <Container className={this.getTypingSectionStyles()}>
            <TypingIndicator
              typingUsers={typingUsers}
              className={this.getTypingIndicatorClassStyles()}
            />
          </Container>
        )}
      </Container>
    );
  }

  // Style methods
  private getContainerStyles = (): string => css`
    border-top: 1px solid #e5e7eb;
    padding: 8px 16px;
    background: #f9fafb;
  `;

  private getHeaderStyles = (): string => css`
    display: flex;
    align-items: center;
    justify-content: space-between;
  `;

  private getOnlineCountStyles = (): string => css`
    font-size: 14px;
    color: #4b5563;
  `;

  private getAvatarsStyles = (): string => css`
    display: flex;
    align-items: center;
    gap: 16px;
  `;

  private getAvatarListStyles = (): string => css`
    display: flex;
    gap: -8px;
  `;

  private getAvatarStyles = (): string => css`
    width: 24px;
    height: 24px;
    background: #3b82f6;
    border: 2px solid white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 10px;
    font-weight: 500;
  `;

  private getAvatarTextStyles = (): string => css`
    font-size: 10px;
    color: white;
    font-weight: 500;
  `;

  private getMoreAvatarStyles = (): string => css`
    width: 24px;
    height: 24px;
    background: #9ca3af;
    border: 2px solid white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 10px;
    font-weight: 500;
  `;

  private getMoreAvatarTextStyles = (): string => css`
    font-size: 10px;
    color: white;
    font-weight: 500;
  `;

  private getTypingSectionStyles = (): string => css`
    margin-top: 8px;
  `;

  private getTypingIndicatorClassStyles = (): string => css`
    font-size: 12px;
  `;
}

export default ChatPresenceBar;
