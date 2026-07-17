import { useState, useRef, useCallback, useEffect } from 'react';
import { EmojiPicker } from '@alihesari/emoji-picker';
import '@alihesari/emoji-picker/styles.css';
import withForwardedRefAndErrBoundary from "@/services/hook/shared/withForwardedRef";
import { GenericWrapperWithRef } from "@/types/sharedComponentTypes";
import { createUseStyles, Theme } from "react-jss";
import BoxStyled from "./BoxStyled";

export const styles = createUseStyles((theme: Theme) => ({
    emojiInputWrapper: {
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-end',
        gap: '0.25rem',
        width: '100%',
    },
    textarea: {
        flex: 1,
        border: 'none',
        outline: 'none',
        resize: 'none',
        background: 'transparent',
        fontFamily: 'inherit',
        lineHeight: 1.5,
        color: theme.colors.textMax,
        padding: '0.5rem 0',
        '&::placeholder': {
            color: theme.colors.textSecondary,
        },
    },
    emojiButton: {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: theme.spacing(theme.spacingFactor.md),
        fontSize: '1.3rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: theme.colors.textMax,
        borderRadius: '50%',
        transition: 'background 0.2s',
        '&:hover': {
            background: theme.colors.backgroundTransparentMax,
        },
    },
    pickerWrapper: {
        position: 'absolute',
        bottom: '100%',
        right: 0,
        zIndex: 100,
        marginBottom: '0.5rem',
    },
}));

const EmojiInput: React.FC<GenericWrapperWithRef> = ({
    forwardedRef,
    isEnabled = true,
    value = '',
    onChange,
    maxLength = "255",
    fontSize = 15,
    onEnter,
    theme: themeProp,
    ...props
}) => {
    const classes = styles();
    const [isPickerOpen, setIsPickerOpen] = useState(false);
    const internalRef = useRef<HTMLTextAreaElement>(null);

    const { inputRef: externalInputRef, onKeyDown: externalOnKeyDown, ...rest } = props as Record<string, unknown> & {
        inputRef?: React.RefObject<HTMLTextAreaElement>;
        onKeyDown?: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
    };

    const setTextareaRef = useCallback((element: HTMLTextAreaElement | null) => {
        internalRef.current = element;
        if (forwardedRef) {
            if (typeof forwardedRef === 'function') {
                forwardedRef(element);
            } else {
                (forwardedRef as React.MutableRefObject<HTMLTextAreaElement | null>).current = element;
            }
        }
        if (externalInputRef) {
            (externalInputRef as React.MutableRefObject<HTMLTextAreaElement | null>).current = element;
        }
    }, [forwardedRef, externalInputRef]);

    const handleEmojiClick = useCallback((emoji: { emoji: string; name: string }) => {
        const textarea = internalRef.current;
        if (!textarea || !onChange) return;

        const cursorPos = textarea.selectionStart ?? value.length;
        const newValue = value.slice(0, cursorPos) + emoji.emoji + value.slice(cursorPos);

        onChange(newValue);

        requestAnimationFrame(() => {
            textarea.setSelectionRange(cursorPos + emoji.emoji.length, cursorPos + emoji.emoji.length);
            textarea.focus();
        });

        setIsPickerOpen(false);
    }, [value, onChange]);

    const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
        onChange?.(e.target.value);
    }, [onChange]);

    const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            onEnter?.();
        }
        externalOnKeyDown?.(e);
    }, [onEnter, externalOnKeyDown]);

    useEffect(() => {
        if (!isPickerOpen) return;
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (!target.closest('[data-emoji-picker]') && !target.closest('[data-emoji-button]')) {
                setIsPickerOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isPickerOpen]);

    return (
        <BoxStyled className={classes.emojiInputWrapper} {...rest}>
            <textarea
                ref={setTextareaRef}
                className={classes.textarea}
                value={value}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                maxLength={maxLength}
                disabled={!isEnabled}
                style={{ fontSize: `${fontSize}px` }}
                placeholder={(rest as Record<string, unknown>).placeholder as string | undefined}
                rows={1}
            />
            <button
                data-emoji-button
                className={classes.emojiButton}
                onClick={() => setIsPickerOpen(!isPickerOpen)}
                type="button"
                aria-label="Add emoji"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                    <line x1="9" y1="9" x2="9.01" y2="9" />
                    <line x1="15" y1="9" x2="15.01" y2="9" />
                </svg>
            </button>
            {isPickerOpen && (
                <div data-emoji-picker className={classes.pickerWrapper}>
                    <EmojiPicker
                        onEmojiClick={handleEmojiClick}
                        theme={themeProp === 'auto' ? undefined : (themeProp as 'light' | 'dark')}
                        width={320}
                        height={400}
                    />
                </div>
            )}
        </BoxStyled>
    );
};

export default withForwardedRefAndErrBoundary(EmojiInput);
