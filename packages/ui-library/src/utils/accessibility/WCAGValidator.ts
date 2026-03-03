/**
 * WCAG Compliance Validation for Organisms
 * 
 * Validates that all organisms maintain WCAG compliance after atomic
 * composition refactoring, ensuring semantic HTML and accessibility
 * standards are preserved.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import { PureComponent } from 'react';

/**
 * WCAG validation result interface
 */
export interface IWCAGValidationResult {
  /** Component name */
  componentName: string;

  /** WCAG compliance status */
  isCompliant: boolean;

  /** Validation issues found */
  issues: IWCAGIssue[];

  /** Semantic elements preserved */
  semanticElements: string[];

  /** ARIA attributes present */
  ariaAttributes: string[];

  /** Keyboard navigation support */
  keyboardNavigation: boolean;

  /** Screen reader compatibility */
  screenReaderCompatible: boolean;
}

/**
 * WCAG issue interface
 */
export interface IWCAGIssue {
  /** Issue severity */
  severity: 'error' | 'warning' | 'info';

  /** WCAG guideline */
  guideline: string;

  /** Issue description */
  description: string;

  /** Recommendation */
  recommendation: string;
}

/**
 * WCAG validation patterns
 */
export class WCAGValidator {
  /**
   * Validate semantic HTML structure
   */
  static validateSemanticHTML(element: HTMLElement): IWCAGIssue[] {
    const issues: IWCAGIssue[] = [];

    // Check for proper heading hierarchy
    const headings = element.querySelectorAll('h1, h2, h3, h4, h5, h6');
    let previousLevel = 0;

    headings.forEach((heading, index) => {
      const level = parseInt(heading.tagName.substring(1));
      if (index > 0 && level > previousLevel + 1) {
        issues.push({
          severity: 'warning',
          guideline: 'WCAG 1.3.1 - Info and Relationships',
          description: `Heading level skipped from h${previousLevel} to h${level}`,
          recommendation: 'Use proper heading hierarchy without skipping levels'
        });
      }
      previousLevel = level;
    });

    // Check for landmark elements
    const landmarks = element.querySelectorAll('header, main, aside, footer, nav, section, article');
    if (landmarks.length === 0) {
      issues.push({
        severity: 'warning',
        guideline: 'WCAG 1.3.1 - Info and Relationships',
        description: 'No landmark elements found',
        recommendation: 'Use appropriate landmark elements for better navigation'
      });
    }

    return issues;
  }

  /**
   * Validate ARIA attributes
   */
  static validateARIA(element: HTMLElement): IWCAGIssue[] {
    const issues: IWCAGIssue[] = [];

    // Check for proper ARIA labels
    const interactiveElements = element.querySelectorAll('button, a, input, select, textarea');
    interactiveElements.forEach(el => {
      if (!el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby') && !el.textContent?.trim()) {
        issues.push({
          severity: 'error',
          guideline: 'WCAG 4.1.2 - Name, Role, Value',
          description: `Interactive element without accessible label: ${el.tagName}`,
          recommendation: 'Add aria-label, aria-labelledby, or visible text'
        });
      }
    });

    // Check for ARIA roles
    const elementsWithRoles = element.querySelectorAll('[role]');
    elementsWithRoles.forEach(el => {
      const role = el.getAttribute('role');
      if (!role) {
        issues.push({
          severity: 'warning',
          guideline: 'WCAG 4.1.2 - Name, Role, Value',
          description: 'Empty role attribute found',
          recommendation: 'Remove empty role attribute or provide valid role'
        });
      }
    });

    return issues;
  }

  /**
   * Validate keyboard navigation
   */
  static validateKeyboardNavigation(element: HTMLElement): IWCAGIssue[] {
    const issues: IWCAGIssue[] = [];

    // Check for focusable elements
    const focusableElements = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    if (focusableElements.length === 0) {
      issues.push({
        severity: 'info',
        guideline: 'WCAG 2.1.1 - Keyboard',
        description: 'No focusable elements found',
        recommendation: 'Ensure interactive elements are keyboard accessible'
      });
    }

    // Check for proper tab order
    const tabElements = element.querySelectorAll('[tabindex]');
    tabElements.forEach(el => {
      const tabindex = el.getAttribute('tabindex');
      if (tabindex && parseInt(tabindex) > 0) {
        issues.push({
          severity: 'warning',
          guideline: 'WCAG 2.4.3 - Focus Order',
          description: 'Positive tabindex found',
          recommendation: 'Use tabindex="0" or natural DOM order instead'
        });
      }
    });

    return issues;
  }

  /**
   * Validate color contrast
   */
  static validateColorContrast(element: HTMLElement): IWCAGIssue[] {
    const issues: IWCAGIssue[] = [];

    // This would require actual color calculation
    // For now, we'll check for common contrast issues
    const textElements = element.querySelectorAll('p, span, div, h1, h2, h3, h4, h5, h6');

    textElements.forEach(el => {
      const styles = window.getComputedStyle(el);
      const color = styles.color;
      const backgroundColor = styles.backgroundColor;

      // Check for low contrast combinations (simplified)
      if (color === 'rgb(128, 128, 128)' && backgroundColor === 'rgb(248, 248, 248)') {
        issues.push({
          severity: 'error',
          guideline: 'WCAG 1.4.3 - Contrast (Minimum)',
          description: 'Low contrast ratio detected',
          recommendation: 'Increase color contrast to meet WCAG AA standards (4.5:1)'
        });
      }
    });

    return issues;
  }

  /**
   * Comprehensive WCAG validation
   */
  static validateComponent(
    componentName: string,
    element: HTMLElement
  ): IWCAGValidationResult {
    const allIssues: IWCAGIssue[] = [];

    // Run all validations
    allIssues.push(...this.validateSemanticHTML(element));
    allIssues.push(...this.validateARIA(element));
    allIssues.push(...this.validateKeyboardNavigation(element));
    allIssues.push(...this.validateColorContrast(element));

    // Extract semantic elements
    const semanticElements = Array.from(element.querySelectorAll(
      'header, main, aside, footer, nav, section, article, h1, h2, h3, h4, h5, h6'
    )).map(el => el.tagName.toLowerCase());

    // Extract ARIA attributes
    const ariaElements = element.querySelectorAll('[aria-*]');
    const ariaAttributes = Array.from(ariaElements).map(el =>
      Array.from(el.attributes).filter(attr => attr.name.startsWith('aria-')).map(attr => attr.name)
    ).flat();

    // Check keyboard navigation support
    const keyboardNavigation = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    ).length > 0;

    // Check screen reader compatibility
    const screenReaderCompatible = !allIssues.some(issue =>
      issue.severity === 'error' && issue.guideline.includes('4.1.2')
    );

    return {
      componentName,
      isCompliant: !allIssues.some(issue => issue.severity === 'error'),
      issues: allIssues,
      semanticElements,
      ariaAttributes: Array.from(new Set(ariaAttributes)),
      keyboardNavigation,
      screenReaderCompatible
    };
  }
}

export default WCAGValidator;
