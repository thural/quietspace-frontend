/**
 * UserQueryItem Component Interfaces
 * 
 * Defines interfaces for UserQueryItem component with proper
 * theme prop pattern and comprehensive type definitions.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */

import { ReactNode, MouseEvent } from 'react';
import { BaseComponentProps } from '../../types';
import { ThemeTokens } from '@quiet-space/core-theming';

/**
 * User status type
 */
export type UserStatus = 'online' | 'offline' | 'away' | 'busy';

/**
 * User information interface
 */
export interface IUserInformation {
    /** User ID */
    id: string;
    /** User name */
    name: string;
    /** User email */
    email?: string;
    /** User avatar URL */
    avatar?: string;
    /** User role */
    role?: string;
    /** User department */
    department?: string;
    /** User status */
    status?: UserStatus;
}

/**
 * UserQueryItem component props interface
 */
export interface IUserQueryItemProps extends BaseComponentProps {
    /** User information */
    user: IUserInformation;
    /** Query match highlight */
    query?: string;
    /** Selection state */
    selected?: boolean;
    /** Click handler */
    onClick?: (user: IUserInformation, event: MouseEvent<HTMLDivElement>) => void;
    /** Theme object for token access */
    theme?: ThemeTokens;
}

/**
 * UserQueryItem style configuration interface
 */
export interface IUserQueryItemStyleConfig {
    selected?: boolean;
    query?: string;
}

export default IUserQueryItemProps;
