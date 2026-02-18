/**
 * CreatePostForm Component Styles - Enterprise Styled-Components
 * 
 * Theme-integrated styling for CreatePostForm component following
 * enterprise patterns with responsive design and accessibility.
 */

import { ThemeTokens } from '@quiet-space/core-theming';
import styled from 'styled-components';
import { getRadiusValue, getTransitionValue } from '../../utils';

export const CreatePostFormContainer = styled.div<{ theme: ThemeTokens }>`
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  position: relative;

  .title-input {
    margin-bottom: ${(props) => props.theme.spacing.md};

    input {
      width: 100%;
      padding: ${(props) => props.theme.spacing.sm};
      border: ${(props) => props.theme.border.sm} solid ${(props) => props.theme.colors.border.light};
      border-radius: ${(props) => getRadiusValue(props.theme, 'sm')};
      font-size: ${(props) => props.theme.typography.fontSize.lg};
      font-weight: ${(props) => props.theme.typography.fontWeight.semibold};
      color: ${(props) => props.theme.colors.text.primary};
      background-color: ${(props) => props.theme.colors.background.primary};
      transition: ${(props) => getTransitionValue(props.theme, 'all', 'fast', 'ease')};

      &::placeholder {
        color: ${(props) => props.theme.colors.text.tertiary};
      }

      &:focus {
        outline: none;
        border-color: ${(props) => props.theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${(props) => props.theme.colors.brand[200]}20;
      }

      &:disabled {
        background-color: ${(props) => props.theme.colors.background.secondary};
        color: ${(props) => props.theme.colors.text.tertiary};
        cursor: not-allowed;
      }
    }
  }

  .text-input {
    margin-bottom: ${(props) => props.theme.spacing.md};

    textarea {
      width: 100%;
      padding: ${(props) => props.theme.spacing.sm};
      border: ${(props) => props.theme.border.sm} solid ${(props) => props.theme.colors.border.light};
      border-radius: ${(props) => getRadiusValue(props.theme, 'sm')};
      font-size: ${(props) => props.theme.typography.fontSize.base};
      font-family: inherit;
      color: ${(props) => props.theme.colors.text.primary};
      background-color: ${(props) => props.theme.colors.background.primary};
      resize: vertical;
      min-height: 120px;
      transition: ${(props) => getTransitionValue(props.theme, 'all', 'fast', 'ease')};

      &::placeholder {
        color: ${(props) => props.theme.colors.text.tertiary};
      }

      &:focus {
        outline: none;
        border-color: ${(props) => props.theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${(props) => props.theme.colors.brand[200]}20;
      }

      &:disabled {
        background-color: ${(props) => props.theme.colors.background.secondary};
        color: ${(props) => props.theme.colors.text.tertiary};
        cursor: not-allowed;
      }
    }
  }

  .image-preview {
    margin-bottom: ${(props) => props.theme.spacing.md};
    text-align: center;
    border-radius: ${(props) => getRadiusValue(props.theme, 'md')};
    overflow: hidden;
    background-color: ${(props) => props.theme.colors.background.secondary};
  }

  .poll-form {
    margin-bottom: ${(props) => props.theme.spacing.md};
    padding: ${(props) => props.theme.spacing.sm};
    background-color: ${(props) => props.theme.colors.background.secondary};
    border-radius: ${(props) => getRadiusValue(props.theme, 'sm')};
    border: ${(props) => props.theme.border.xs} solid ${(props) => props.theme.colors.border.light};

    h5 {
      margin: 0 0 ${(props) => props.theme.spacing.sm} 0;
      font-size: ${(props) => props.theme.typography.fontSize.sm};
      font-weight: ${(props) => props.theme.typography.fontWeight.semibold};
      color: ${(props) => props.theme.colors.text.primary};
    }

    input {
      width: 100%;
      padding: ${(props) => `${props.theme.spacing.xs} ${props.theme.spacing.sm}`};
      border: ${(props) => props.theme.border.xs} solid ${(props) => props.theme.colors.border.light};
      border-radius: ${(props) => getRadiusValue(props.theme, 'xs')};
      font-size: ${(props) => props.theme.typography.fontSize.sm};
      color: ${(props) => props.theme.colors.text.primary};
      background-color: ${(props) => props.theme.colors.background.primary};
      margin-bottom: ${(props) => props.theme.spacing.xs};
      transition: ${(props) => getTransitionValue(props.theme, 'all', 'fast', 'ease')};

      &:focus {
        outline: none;
        border-color: ${(props) => props.theme.colors.brand[500]};
        box-shadow: 0 0 0 1px ${(props) => props.theme.colors.brand[200]}40;
      }

      &:disabled {
        background-color: ${(props) => props.theme.colors.background.secondary};
        color: ${(props) => props.theme.colors.text.tertiary};
        cursor: not-allowed;
      }
    }
  }

  .form-controls {
    display: flex;
    flex-direction: column;
    gap: ${(props) => props.theme.spacing.md};

    .submit-button {
      padding: ${(props) => `${props.theme.spacing.sm} ${props.theme.spacing.lg}`};
      background-color: ${(props) => props.theme.colors.brand[500]};
      color: ${(props) => props.theme.colors.text.inverse};
      border: none;
      border-radius: ${(props) => getRadiusValue(props.theme, 'sm')};
      font-size: ${(props) => props.theme.typography.fontSize.base};
      font-weight: ${(props) => props.theme.typography.fontWeight.semibold};
      cursor: pointer;
      transition: ${(props) => getTransitionValue(props.theme, 'all', 'fast', 'ease')};
      align-self: flex-end;

      &:hover:not(:disabled) {
        background-color: ${(props) => props.theme.colors.brand[600]};
        transform: translateY(-1px);
      }

      &:active:not(:disabled) {
        transform: translateY(1px);
      }

      &:disabled {
        background-color: ${(props) => props.theme.colors.border.medium};
        color: ${(props) => props.theme.colors.text.tertiary};
        cursor: not-allowed;
        transform: none;
      }
    }

    .form-actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: ${(props) => props.theme.spacing.sm};
      flex-wrap: wrap;

      select {
        padding: ${(props) => `${props.theme.spacing.xs} ${props.theme.spacing.sm}`};
        border: ${(props) => props.theme.border.xs} solid ${(props) => props.theme.colors.border.light};
        border-radius: ${(props) => getRadiusValue(props.theme, 'xs')};
        font-size: ${(props) => props.theme.typography.fontSize.sm};
        color: ${(props) => props.theme.colors.text.primary};
        background-color: ${(props) => props.theme.colors.background.primary};
        cursor: pointer;
        transition: ${(props) => getTransitionValue(props.theme, 'all', 'fast', 'ease')};

        &:focus {
          outline: none;
          border-color: ${(props) => props.theme.colors.brand[500]};
          box-shadow: 0 0 0 1px ${(props) => props.theme.colors.brand[200]}40;
        }

        &:disabled {
          background-color: ${(props) => props.theme.colors.background.secondary};
          color: ${(props) => props.theme.colors.text.tertiary};
          cursor: not-allowed;
        }
      }

      svg {
        font-size: ${(props) => props.theme.typography.fontSize.lg};
        color: ${(props) => props.theme.colors.text.secondary};
        transition: ${(props) => getTransitionValue(props.theme, 'all', 'fast', 'ease')};

        &:hover {
          color: ${(props) => props.theme.colors.brand[500]};
        }

        &:disabled {
          color: ${(props) => props.theme.colors.text.tertiary};
          cursor: not-allowed;
        }
      }
    }
  }

  @media (max-width: 768px) {
    max-width: 100%;
    margin: 0 ${(props) => props.theme.spacing.sm};

    .form-controls {
      .form-actions {
        flex-direction: column;
        align-items: stretch;
        gap: ${(props) => props.theme.spacing.sm};

        select {
          width: 100%;
        }
      }
    }
  }
`;
