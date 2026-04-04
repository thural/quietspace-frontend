/**
 * Interactive SignupForm Component Interface
 * 
 * Extends base signup form with comprehensive interaction patterns
 * for maximum reusability across different registration contexts.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type { IBaseSignupFormProps, IRegistrationData } from './ISignupForm.base';

/**
 * Interactive SignupForm component interface
 * Extends base signup form with interaction patterns
 */
export interface IInteractiveSignupFormProps extends
    IBaseSignupFormProps {
    /** Multi-step form configuration */
    steps?: Array<{
        id: string;
        title: string;
        fields: string[];
    }>;
    
    /** Current step index */
    currentStep?: number;
    
    /** Step change handler */
    onStepChange?: (stepIndex: number) => void;
    
    /** Form validation handler */
    onValidationChange?: (isValid: boolean, errors: any) => void;
    
    /** Password strength indicator */
    showPasswordStrength?: boolean;
    
    /** Terms and conditions */
    showTermsAndConditions?: boolean;
    
    /** Terms acceptance handler */
    onTermsAccept?: (accepted: boolean) => void;
    
    /** Children elements for additional content */
    children?: ReactNode;
}
