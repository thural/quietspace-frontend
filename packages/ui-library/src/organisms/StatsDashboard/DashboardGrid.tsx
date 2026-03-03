/**
 * Dashboard Grid Component
 * 
 * Enterprise-grade dashboard grid with draggable widgets,
 * responsive layouts, and comprehensive widget management.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  IDashboardGridProps, 
  IDashboardGridState,
  DashboardWidgetConfig,
  DashboardLayout
} from './interfaces/StatsDashboard.types';
import { createDashboardGridStyles } from './styles/StatsDashboard.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * Dashboard Grid Component
 * 
 * A comprehensive dashboard grid with atomic composition.
 * Refactored to use Container and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0
 */
export class DashboardGrid extends React.PureComponent<IDashboardGridProps, IDashboardGridState> {
  static defaultProps: Partial<IDashboardGridProps> = {
    layout: 'grid',
    columns: 12,
    gap: 'md',
    responsive: true,
    testId: 'dashboard-grid'
  };

  private gridRef = React.createRef<HTMLDivElement>();
  private draggedWidget: string | null = null;
  private dragStartPosition = { x: 0, y: 0 };
  private resizeObserver: ResizeObserver | null = null;

  constructor(props: IDashboardGridProps) {
    super(props);
    
    // Initialize widget positions from props
    const widgetPositions: Record<string, { row: number; col: number }> = {};
    const widgetSizes: Record<string, { width: number; height: number }> = {};
    const widgetStates: Record<string, { minimized: boolean; loading: boolean }> = {};
    
    props.widgets.forEach((widget, index) => {
      const position = widget.position || { row: Math.floor(index / (props.columns || 12)), col: index % (props.columns || 12) };
      widgetPositions[widget.id] = position;
      widgetSizes[widget.id] = { width: 300, height: 200 }; // Default size
      widgetStates[widget.id] = { minimized: widget.minimized || false, loading: false };
    });
    
    this.state = {
      widgetPositions,
      widgetSizes,
      widgetStates,
      isDragging: false,
      draggedWidget: null
    };
  }

  /**
   * Component did mount - initialize observers
   */
  public componentDidMount(): void {
    this.initializeResizeObserver();
  }

  /**
   * Component will unmount - cleanup observers
   */
  public componentWillUnmount(): void {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
  }

  /**
   * Initialize resize observer
   */
  private initializeResizeObserver = (): void => {
    if (typeof window !== 'undefined' && window.ResizeObserver) {
      this.resizeObserver = new ResizeObserver(this.handleGridResize);
      if (this.gridRef.current) {
        this.resizeObserver.observe(this.gridRef.current);
      }
    }
  };

  /**
   * Handle grid resize
   */
  private handleGridResize = (entries: ResizeObserverEntry[]): void => {
    const { onWidgetResize } = this.props;
    
    if (!onWidgetResize) return;
    
    entries.forEach(entry => {
      const gridElement = entry.target as HTMLElement;
      const gridWidth = gridElement.offsetWidth;
      
      // Update widget sizes based on grid width
      this.setState(prevState => {
        const updatedSizes = { ...prevState.widgetSizes };
        
        Object.keys(updatedSizes).forEach(widgetId => {
          const currentSize = updatedSizes[widgetId];
          const responsiveWidth = this.getResponsiveWidth(gridWidth);
          
          if (responsiveWidth < 768) { // Mobile
            updatedSizes[widgetId] = { width: gridWidth, height: 150 };
          } else if (responsiveWidth < 1024) { // Tablet
            updatedSizes[widgetId] = { width: Math.min(currentSize.width, gridWidth / 2), height: 180 };
          }
          // Desktop - keep current size or adjust
        });
      });
      
      return {
        ...prevState,
        widgetSizes: updatedSizes
      };
    });
  };

  /**
   * Get responsive width for widgets
   */
  private getResponsiveWidth = (gridWidth: number): number => {
    const { responsive } = this.props;
    
    if (!responsive) return gridWidth;
    
    // Account for grid gap
    const gap = 16; // Default gap
    const availableWidth = gridWidth - ((this.props.columns || 12) - 1) * gap;
    
    return availableWidth;
  };

  /**
   * Handle widget drag start
   */
  private handleWidgetDragStart = (widgetId: string, event: React.MouseEvent): void => {
    const { onWidgetReorder } = this.props;
    
    this.setState({
      isDragging: true,
      draggedWidget: widgetId
    });
    
    this.dragStartPosition = { x: event.clientX, y: event.clientY };
    
    if (onWidgetReorder) {
      // Store initial position for reordering
      const widget = this.props.widgets.find(w => w.id === widgetId);
      if (widget) {
        (event.target as HTMLElement).dataset.widgetId = widgetId;
      }
    }
  };

  /**
   * Handle widget drag over
   */
  private handleWidgetDragOver = (event: React.DragEvent): void => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  };

  /**
   * Handle widget drop
   */
  private handleWidgetDrop = (event: React.DragEvent): void => {
    event.preventDefault();
    
    const { onWidgetReorder } = this.props;
    const draggedWidgetId = this.state.draggedWidget;
    
    if (!draggedWidgetId || !onWidgetReorder) return;
    
    // Find drop target
    const dropTarget = (event.target as HTMLElement).closest('[data-widget-id]');
    if (!dropTarget) return;
    
    const targetWidgetId = dropTarget.getAttribute('data-widget-id');
    const targetIndex = parseInt(dropTarget.getAttribute('data-widget-index') || '0');
    
    // Find dragged widget and its index
    const draggedWidget = this.props.widgets.find(w => w.id === draggedWidgetId);
    const draggedIndex = this.props.widgets.findIndex(w => w.id === draggedWidgetId);
    
    if (draggedWidget && draggedIndex !== undefined && draggedIndex !== targetIndex) {
      // Reorder widgets array
      const newWidgets = [...this.props.widgets];
      const [removed] = newWidgets.splice(draggedIndex, 1);
      newWidgets.splice(targetIndex, 0, removed);
      
      onWidgetReorder(draggedIndex, targetIndex);
    }
    
    this.setState({
      isDragging: false,
      draggedWidget: null
    });
  };

  /**
   * Handle widget resize
   */
  private handleWidgetResize = (widgetId: string, size: { width: number; height: number }): void => {
    const { onWidgetResize } = this.props;
    
    if (onWidgetResize) {
      onWidgetResize(widgetId, size);
    }
    
    this.setState(prevState => ({
      widgetSizes: {
        ...prevState.widgetSizes,
        [widgetId]: size
      }
    }));
  };

  /**
   * Handle widget minimize
   */
  private handleWidgetMinimize = (widgetId: string, minimized: boolean): void => {
    const { onWidgetMinimize } = this.props;
    
    if (onWidgetMinimize) {
      onWidgetMinimize(widgetId, minimized);
    }
    
    this.setState(prevState => ({
      widgetStates: {
        ...prevState.widgetStates,
        [widgetId]: {
          ...prevState.widgetStates[widgetId],
          minimized
        }
      }
    }));
  };

  /**
   * Handle widget remove
   */
  private handleWidgetRemove = (widgetId: string): void => {
    const { onWidgetRemove } = this.props;
    
    if (onWidgetRemove) {
      onWidgetRemove(widgetId);
    }
    
    // Remove from state
    this.setState(prevState => {
      const newPositions = { ...prevState.widgetPositions };
      const newSizes = { ...prevState.widgetSizes };
      const newStates = { ...prevState.widgetStates };
      
      delete newPositions[widgetId];
      delete newSizes[widgetId];
      delete newStates[widgetId];
      
      return {
        ...prevState,
        widgetPositions: newPositions,
        widgetSizes: newSizes,
        widgetStates: newStates
      };
    });
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IDashboardGridProps): boolean => {
    if (!props.widgets || props.widgets.length === 0) {
      console.warn('DashboardGrid: widgets prop is required and cannot be empty');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('DashboardGrid component requires a theme prop');
    }
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      widgets,
      layout,
      columns,
      gap,
      responsive,
      className,
      testId
    } = this.props;

    const { widgetPositions, widgetSizes, widgetStates, isDragging } = this.state;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const gridTheme = this.getTheme();

    // Generate styles
    const gridStyles = createDashboardGridStyles(gridTheme, {
      layout,
      columns,
      gap,
      responsive
    });

    // Combine class names
    const combinedClassName = [
      gridStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <Container
        variant="default"
        ref={this.gridRef}
        className={combinedClassName}
        data-testid={testId}
        onDragOver={this.handleWidgetDragOver}
        onDrop={this.handleWidgetDrop}
      >
        {widgets.map((widget, index) => {
          const position = widgetPositions[widget.id] || { row: Math.floor(index / (columns || 12)), col: index % (columns || 12) };
          const size = widgetSizes[widget.id] || { width: 300, height: 200 };
          const state = widgetStates[widget.id] || { minimized: false, loading: false };
          
          return (
            <Container
              key={widget.id}
              variant="default"
              className="dashboard-widget"
              data-widget-id={widget.id}
              data-widget-index={index.toString()}
              style={{
                ...(layout === 'grid' ? {
                  gridColumn: `${position.col + 1} / span ${widget.size?.col || 1}`,
                  gridRow: `${position.row + 1} / span ${widget.size?.row || 1}`
                } : layout === 'flex' ? {
                  flex: `1 1 calc(${100 / (columns || 12)}% - 16px)`,
                  minWidth: widget.size?.width || 300,
                  height: widget.size?.height || 200
                } : layout === 'masonry' ? {
                  breakInside: 'avoid',
                  marginBottom: '16px'
                } : {})
              }}
              draggable
              onDragStart={(e) => this.handleWidgetDragStart(widget.id, e)}
            >
              {/* Widget Header */}
              {(widget.title || widget.config?.collapsible || widget.config?.draggable) && (
                <Container variant="default" className="widget-header">
                  <Container variant="default" className="widget-title">
                    <Text 
                      theme={gridTheme}
                      variant="h4"
                      color="primary"
                    >
                      {widget.title}
                    </Text>
                  </div>
                  
                  <Container variant="default" className="widget-controls">
                    {widget.config?.collapsible && (
                      <Button
                        variant="ghost"
                        size="sm"
                        theme={gridTheme}
                        onClick={() => this.handleWidgetMinimize(widget.id, !state.minimized)}
                        title={state.minimized ? 'Expand' : 'Minimize'}
                        className="control-button"
                      >
                        <Text variant="body2">
                          {state.minimized ? '□' : '▢'}
                        </Text>
                      </Button>
                    )}
                    
                    {widget.config?.draggable && (
                      <Button
                        variant="ghost"
                        size="sm"
                        theme={gridTheme}
                        title="Drag to reorder"
                        className="control-button"
                      >
                        <Text variant="body2">
                          ⋮⋮
                        </Text>
                      </Button>
                    )}
                  </Container>
                </Container>
                </Container>
              )}
              
              {/* Widget Content */}
              <Container 
                variant="default"
                className="widget-content"
                style={{
                  display: state.minimized ? 'none' : 'block',
                  height: state.minimized ? 0 : 'auto'
                }}
              >
                {widget.content || (
                  <Container variant="default" style={{ 
                    padding: gridTheme.spacing.md,
                    textAlign: 'center',
                    color: gridTheme.colors.text.secondary 
                  }}>
                    <Text theme={gridTheme} variant="body2">
                      Widget: {widget.id}
                    </Text>
                    <Text theme={gridTheme} variant="body2" style={{ marginTop: gridTheme.spacing.sm }}>
                      {widget.size ? `Size: ${widget.size.width}x${widget.size.height}` : 'Default size'}
                    </Text>
                  </Container>
                )}
              </Container>
            </Container>
          );
        })}
      </Container>
    );
  }
}

export default DashboardGrid;
