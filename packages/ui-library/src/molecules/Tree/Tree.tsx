import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ITreeProps, ITreeState, ITreeNode } from './interfaces/ITree';
import {
  createTreeStyles,
  createResponsiveStyles,
  createTreeAnimations
} from './styles/Tree.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Tree Component
 * 
 * Enterprise-grade tree component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
class Tree extends React.PureComponent<ITreeProps, ITreeState> {
  static defaultProps: Partial<ITreeProps> = {
    variant: 'default',
    size: 'md',
    showLine: false,
    showIcon: true,
    showExpandIcon: true,
    defaultExpandAll: false,
    defaultExpandedKeys: [],
    defaultSelectedKeys: [],
    defaultCheckedKeys: [],
    disabled: false,
    loading: false,
    loadingMessage: 'Loading tree...',
    emptyMessage: 'No data to display',
    virtual: false,
    virtualHeight: 400,
    draggable: false,
    ariaLive: 'polite'
  };

  constructor(props: ITreeProps) {
    super(props);

    this.state = {
      isMounted: false,
      expandedKeys: new Set(props.defaultExpandedKeys || []),
      selectedKeys: new Set(props.defaultSelectedKeys || []),
      checkedKeys: new Set(props.defaultCheckedKeys || []),
      loadingKeys: new Set(),
      draggedNode: undefined,
      dropPosition: undefined
    };
  }

  /**
   * Component did mount - set up tree
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });

    if (this.props.defaultExpandAll) {
      this.expandAllNodes();
    }
  }

  /**
   * Component will unmount - clean up tree
   */
  public override componentWillUnmount(): void {
    // Cleanup if needed
  }

  /**
   * Expand all nodes
   */
  private expandAllNodes = (): void => {
    const { nodes } = this.props;
    const allKeys = this.getAllNodeKeys(nodes);

    this.setState({
      expandedKeys: new Set(allKeys)
    });
  };

  /**
   * Get all node keys
   */
  private getAllNodeKeys = (nodes: ITreeNode[]): string[] => {
    const keys: string[] = [];

    const traverse = (nodeList: ITreeNode[]) => {
      nodeList.forEach(node => {
        keys.push(node.key);
        if (node.children && node.children.length > 0) {
          traverse(node.children);
        }
      });
    };

    traverse(nodes);
    return keys;
  };

  /**
   * Find node by key
   */
  private findNodeByKey = (nodes: ITreeNode[], key: string): ITreeNode | null => {
    for (const node of nodes) {
      if (node.key === key) {
        return node;
      }
      if (node.children) {
        const found = this.findNodeByKey(node.children, key);
        if (found) return found;
      }
    }
    return null;
  };

  /**
   * Handle node click
   */
  private handleNodeClick = (node: ITreeNode): void => {
    const { disabled, onSelect, onExpand, onCollapse } = this.props;
    const { expandedKeys, selectedKeys } = this.state;

    if (disabled || node.disabled) return;

    // Handle selection
    if (node.selectable !== false) {
      const newSelectedKeys = new Set(selectedKeys);
      if (newSelectedKeys.has(node.key)) {
        newSelectedKeys.delete(node.key);
      } else {
        newSelectedKeys.add(node.key);
      }

      this.setState({ selectedKeys: newSelectedKeys });
    }

    // Handle expansion
    if (node.children && node.children.length > 0) {
      const newExpandedKeys = new Set(expandedKeys);
      if (newExpandedKeys.has(node.key)) {
        newExpandedKeys.delete(node.key);
        onCollapse?.(node);
      } else {
        newExpandedKeys.add(node.key);
        onExpand?.(node);
      }

      this.setState({ expandedKeys: newExpandedKeys });
    }

    // Call node's onClick
    node.onClick?.(node);
    onSelect?.(node);
  };

  /**
   * Handle node check
   */
  private handleNodeCheck = (node: ITreeNode, checked: boolean): void => {
    const { disabled, onCheck } = this.props;
    const { checkedKeys } = this.state;

    if (disabled || node.disabled) return;

    const newCheckedKeys = new Set(checkedKeys);
    if (checked) {
      newCheckedKeys.add(node.key);
      // Check all children
      this.checkAllChildren(node, newCheckedKeys, true);
    } else {
      newCheckedKeys.delete(node.key);
      // Uncheck all children
      this.checkAllChildren(node, newCheckedKeys, false);
    }

    this.setState({ checkedKeys: newCheckedKeys });
    node.onCheck?.(node, checked);
    onCheck?.(node, checked);
  };

  /**
   * Check all children recursively
   */
  private checkAllChildren = (node: ITreeNode, checkedKeys: Set<string>, checked: boolean): void => {
    if (node.children) {
      node.children.forEach(child => {
        if (checked) {
          checkedKeys.add(child.key);
        } else {
          checkedKeys.delete(child.key);
        }
        this.checkAllChildren(child, checkedKeys, checked);
      });
    }
  };

  /**
   * Handle drag start
   */
  private handleDragStart = (node: ITreeNode): void => {
    const { draggable } = this.props;

    if (!draggable || node.disabled || !node.draggable) return;

    this.setState({ draggedNode: node });
  };

  /**
   * Handle drag over
   */
  private handleDragOver = (e: React.DragEvent, node: ITreeNode): void => {
    e.preventDefault();
    const { draggedNode, dropPosition } = this.state;

    if (!draggedNode || draggedNode === node) return;

    this.setState({ dropPosition: { node, position: 'inside' } });
  };

  /**
   * Handle drop
   */
  private handleDrop = (e: React.DragEvent, targetNode: ITreeNode): void => {
    e.preventDefault();
    const { onDrop } = this.props;
    const { draggedNode } = this.state;

    if (!draggedNode || draggedNode === targetNode) return;

    const position = 'inside';
    onDrop?.(draggedNode, targetNode, position);

    this.setState({
      draggedNode: undefined,
      dropPosition: undefined
    });
  };

  /**
   * Render expand icon
   */
  private renderExpandIcon = (node: ITreeNode): ReactNode => {
    const { showExpandIcon, expandIconRender } = this.props;
    const { expandedKeys } = this.state;
    const isExpanded = expandedKeys.has(node.key);
    const hasChildren = node.children && node.children.length > 0;

    if (!showExpandIcon || !hasChildren) return null;

    if (expandIconRender) {
      return expandIconRender(isExpanded, node);
    }

    return (
      <Text variant="body2" className={`tree-expand-icon ${isExpanded ? 'expanded' : ''}`}>
        ▶
      </Text>
    );
  };

  /**
   * Render node icon
   */
  private renderNodeIcon = (node: ITreeNode): ReactNode => {
    const { showIcon, iconRender } = this.props;
    const { expandedKeys } = this.state;
    const isExpanded = expandedKeys.has(node.key);

    if (!showIcon) return null;

    if (iconRender && node.icon) {
      return iconRender(node.icon, node);
    }

    return (
      <Text variant="body2" className="tree-node-icon">
        {node.icon || (isExpanded && node.children ? '📂' : '📄')}
      </Text>
    );
  };

  /**
   * Render checkbox
   */
  private renderCheckbox = (node: ITreeNode): ReactNode => {
    const { checkedKeys } = this.state;
    const isChecked = checkedKeys.has(node.key);
    const isIndeterminate = this.isIndeterminate(node);

    if (!node.checkable) return null;

    return (
      <Button
        variant="ghost"
        size="sm"
        theme={this.props.theme}
        className={`tree-node-checkbox ${isChecked ? 'checked' : ''} ${isIndeterminate ? 'indeterminate' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          this.handleNodeCheck(node, !isChecked);
        }}
      />
    );
  };

  /**
   * Check if node is indeterminate
   */
  private isIndeterminate = (node: ITreeNode): boolean => {
    const { checkedKeys } = this.state;

    if (!node.children || node.children.length === 0) return false;

    const checkedCount = node.children.filter(child => checkedKeys.has(child.key)).length;
    return checkedCount > 0 && checkedCount < node.children.length;
  };

  /**
   * Render node title
   */
  private renderNodeTitle = (node: ITreeNode): ReactNode => {
    const { titleRender } = this.props;

    if (titleRender) {
      return titleRender(node.title, node);
    }

    return (
      <Text variant="body2" className="tree-node-title">
        {node.title}
      </Text>
    );
  };

  /**
   * Render tree node
   */
  private renderTreeNode = (node: ITreeNode, level: number = 0): ReactNode => {
    const { nodeRender, disabled, draggable } = this.props;
    const { expandedKeys, selectedKeys, draggedNode } = this.state;
    const isExpanded = expandedKeys.has(node.key);
    const isSelected = selectedKeys.has(node.key);
    const isDragging = draggedNode === node;

    if (nodeRender) {
      return nodeRender(node);
    }

    return (
      <div
        key={node.key}
        className={`tree-node ${node.className || ''} ${isDragging ? 'dragging' : ''}`}
        draggable={draggable && node.draggable && !node.disabled}
        onDragStart={() => this.handleDragStart(node)}
        onDragOver={(e) => this.handleDragOver(e, node)}
        onDrop={(e) => this.handleDrop(e, node)}
      >
        <Container variant="default"
          className={`tree-node-content ${isSelected ? 'selected' : ''} ${node.disabled || disabled ? 'disabled' : ''}`}
          onClick={() => this.handleNodeClick(node)}
        >
          {this.renderExpandIcon(node)}
          {this.renderCheckbox(node)}
          {this.renderNodeIcon(node)}
          {this.renderNodeTitle(node)}
        </Container>

        {isExpanded && node.children && node.children.length > 0 && (
          <Container variant="default" className="tree-node-children">
            {node.children.map(child => this.renderTreeNode(child, level + 1))}
          </Container>
        )}
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <Container variant="default" className="tree-loading">
        <Container variant="default" className="tree-spinner">
          <Text variant="body2">⏳</Text>
        </Container>
        <Text variant="body2">{loadingMessage}</Text>
      </Container>
    );
  };

  /**
   * Render empty state
   */
  private renderEmpty = (): ReactNode => {
    const { emptyMessage } = this.props;

    return (
      <Container variant="default" className="tree-empty">
        <Text variant="body2">{emptyMessage}</Text>
      </Container>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <Container variant="default" className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <Text variant="h4" className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          🚨 Tree Error
        </Text>

        <Text variant="body2" className={css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `}>
          {error.message}
        </Text>

        <Button
          variant="primary"
          size="sm"
          theme={theme}
          onClick={() => window.location.reload()}
        >
          <Text variant="body2">🔄 Reload</Text>
        </Button>
      </Container>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      nodes,
      variant = 'default',
      size = 'md',
      showLine = false,
      showIcon = true,
      showExpandIcon = true,
      disabled = false,
      loading = false,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    if (!nodes || nodes.length === 0) {
      return this.renderEmpty();
    }

    const treeStyles = createTreeStyles(theme, {
      variant,
      size,
      showLine,
      showIcon,
      showExpandIcon,
      disabled,
      loading,
      virtual: this.props.virtual,
      draggable: this.props.draggable
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createTreeAnimations();

    return (
      <div
        className={css`${treeStyles} ${responsiveStyles} ${animations}`}
        role="tree"
        aria-label={ariaLabel || 'Tree'}
        aria-live={ariaLive}
        data-testid={testId}
        id={id}
      >
        <Container variant="default" className={`tree-container ${className || ''}`}>
          <Container variant="default" className="tree-list">
            {nodes.map(node => this.renderTreeNode(node))}
          </Container>
        </Container>
      </div>
    );
  }
}

export default Tree;
