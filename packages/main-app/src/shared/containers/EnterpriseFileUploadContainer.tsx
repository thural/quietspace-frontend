/** @jsx jsx */
/** @jsxFrag */
import { PureComponent, ReactNode, RefObject } from 'react';
import { css } from '@emotion/css';

// Mock BaseClassComponent
class MockBaseClassComponent<P, S> extends PureComponent<P, S> {
  protected safeSetState = (state: Partial<S>): void => {
    this.setState(state as S);
  };

  protected getInitialState = (): Partial<S> => ({});
  protected onMount = (): void => {};
  protected onUnmount = (): void => {};
}

// Mock FileUploadManagementService
interface IFileUploadManagementService {
  subscribe: (callback: (state: any) => void) => void;
  destroy: () => void;
  uploadFile: (file: File, signal?: AbortSignal) => Promise<void>;
  validateFile: (file: File) => { valid: boolean; error?: string };
  generatePreview: (file: File) => Promise<string>;
}

const createFileUploadManagementService = (fetchCallback: (file: File) => Promise<string>): IFileUploadManagementService => ({
  subscribe: (callback: (state: any) => void) => {
    // Mock subscription
    console.log('FileUploadManagementService: Subscribed to updates');
  },
  destroy: () => {
    console.log('FileUploadManagementService: Destroyed');
  },
  uploadFile: async (file: File, signal?: AbortSignal) => {
    console.log('FileUploadManagementService: Uploading file', file.name);
    // Mock upload process
    await new Promise(resolve => setTimeout(resolve, 2000));
  },
  validateFile: (file: File) => {
    // Mock validation
    return { valid: true };
  },
  generatePreview: async (file: File) => {
    // Mock preview generation
    return 'data:image/png;base64,mock-preview-data';
  }
});

/**
 * Props for EnterpriseFileUploadContainer
 */
export interface IEnterpriseFileUploadContainerProps {
  children: ReactNode;
  fetchCallback: (file: File) => Promise<string>;
  accept?: string;
  maxSize?: number;
  multiple?: boolean;
  autoUpload?: boolean;
  showProgress?: boolean;
  className?: string;
}

/**
 * State for EnterpriseFileUploadContainer
 */
export interface IEnterpriseFileUploadContainerState {
  file: File | null;
  status: 'idle' | 'uploading' | 'error' | 'success';
  response: string | null;
  progress: number;
  uploadError: string | null;
  preview: string | null;
  error?: Error | null;
}

/**
 * Enterprise File Upload Container - Enterprise file upload orchestration component
 * 
 * Provides comprehensive file upload management with validation,
 * progress tracking, error handling, and enterprise-grade features.
 */
export class EnterpriseFileUploadContainer extends MockBaseClassComponent<IEnterpriseFileUploadContainerProps, IEnterpriseFileUploadContainerState> {
  private uploadService: IFileUploadManagementService;
  private fileInputRef: RefObject<HTMLInputElement>;
  private abortController: AbortController | null = null;

  constructor(props: IEnterpriseFileUploadContainerProps) {
    super(props);
    this.uploadService = createFileUploadManagementService(props.fetchCallback);
    this.fileInputRef = { current: null } as RefObject<HTMLInputElement>;
    
    this.state = {
      file: null,
      status: 'idle',
      response: null,
      progress: 0,
      uploadError: null,
      preview: null,
      error: null
    };
  }

  public override componentDidMount(): void {
    this.onMount();
  }

  public override componentWillUnmount(): void {
    this.onUnmount();
  }

  protected override getInitialState(): Partial<IEnterpriseFileUploadContainerState> {
    return {
      file: null,
      status: 'idle',
      response: null,
      progress: 0,
      uploadError: null,
      preview: null
    };
  }

  protected override onMount(): void {
    // Subscribe to upload service changes
    this.uploadService.subscribe((uploadState) => {
      this.safeSetState({
        file: uploadState.file,
        status: uploadState.isUploading ? 'uploading' :
          uploadState.error ? 'error' :
            uploadState.url ? 'success' : 'idle',
        response: uploadState.url,
        progress: uploadState.progress,
        uploadError: uploadState.error,
        preview: uploadState.preview
      });
    });
  }

  protected override onUnmount(): void {
    // Cleanup upload service
    this.uploadService.destroy();

    // Abort any ongoing upload
    if (this.abortController) {
      this.abortController.abort();
      this.abortController = null;
    }
  }

  /**
   * Handle file selection
   */
  private handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>): Promise<void> => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    
    try {
      // Validate file
      const validation = this.uploadService.validateFile(file);
      if (!validation.valid) {
        this.safeSetState({
          uploadError: validation.error || 'Invalid file',
          status: 'error'
        });
        return;
      }

      // Generate preview
      const preview = await this.uploadService.generatePreview(file);

      this.safeSetState({
        file,
        preview,
        status: 'idle',
        uploadError: null,
        response: null,
        progress: 0
      });

      // Auto-upload if enabled
      if (this.props.autoUpload) {
        this.handleUpload();
      }
    } catch (error: unknown) {
      console.error('File selection failed:', error);
      this.safeSetState({
        uploadError: error instanceof Error ? error.message : 'File selection failed',
        status: 'error',
        error: error instanceof Error ? error : new Error(String(error))
      });
    }
  };

  /**
   * Handle file upload
   */
  private handleUpload = async (): Promise<void> => {
    const { file } = this.state;
    if (!file) return;

    try {
      this.abortController = new AbortController();
      
      this.safeSetState({
        status: 'uploading',
        uploadError: null,
        progress: 0
      });

      await this.uploadService.uploadFile(file, this.abortController.signal);

      this.safeSetState({
        status: 'success',
        progress: 100
      });
    } catch (error: unknown) {
      console.error('Upload failed:', error);
      this.safeSetState({
        uploadError: error instanceof Error ? error.message : 'Upload failed',
        status: 'error',
        error: error instanceof Error ? error : new Error(String(error))
      });
    } finally {
      this.abortController = null;
    }
  };

  /**
   * Handle upload cancellation
   */
  private handleCancel = (): void => {
    if (this.abortController) {
      this.abortController.abort();
      this.abortController = null;
    }

    this.safeSetState({
      status: 'idle',
      progress: 0,
      uploadError: null
    });
  };

  /**
   * Handle file reset
   */
  private handleReset = (): void => {
    this.safeSetState({
      file: null,
      status: 'idle',
      response: null,
      progress: 0,
      uploadError: null,
      preview: null
    });

    // Reset file input
    if (this.fileInputRef.current) {
      this.fileInputRef.current.value = '';
    }
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    return (
      <div className={css`
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 200px;
        background: #fef2f2;
        border: 1px solid #fecaca;
        border-radius: 8px;
        padding: 20px;
      `}>
        <div className={css`
          text-align: center;
        `}>
          <h3 className={css`
            font-size: 18px;
            font-weight: bold;
            color: #dc2626;
            margin: 0 0 12px 0;
          `}>🚨 Upload Error</h3>
          
          <p className={css`
            font-size: 14px;
            color: #7f1d1d;
            margin: 0 0 16px 0;
            line-height: 1.5;
          `}>
            {error.message}
          </p>
          
          <button
            onClick={() => window.location.reload()}
            className={css`
              padding: 8px 16px;
              background: #3b82f6;
              color: white;
              border: none;
              border-radius: 4px;
              font-size: 14px;
              font-weight: 500;
              cursor: pointer;
              transition: background-color 0.2s ease;
              
              &:hover {
                background: #2563eb;
              }
            `}
          >
            🔄 Reload
          </button>
        </div>
      </div>
    );
  };

  public override render(): ReactNode {
    const { children, className, accept, maxSize, multiple, showProgress } = this.props;
    const { file, status, response, progress, uploadError, preview, error } = this.state;

    if (error) {
      return this.renderError(error);
    }

    return (
      <div className={`enterprise-file-upload-container ${className}`}>
        <div className={css`
          padding: 20px;
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
        `}>
          <h2 className={css`
            font-size: 20px;
            font-weight: bold;
            color: #374151;
            margin: 0 0 16px 0;
          `}>Enterprise File Upload Container</h2>
          
          <div className={css`
            margin-bottom: 16px;
          `}>
            <input
              ref={this.fileInputRef}
              type="file"
              accept={accept}
              multiple={multiple}
              onChange={this.handleFileSelect}
              className={css`
                display: none;
              `}
            />
            
            <button
              onClick={() => this.fileInputRef.current?.click()}
              className={css`
                padding: 12px 24px;
                background: #3b82f6;
                color: white;
                border: none;
                border-radius: 6px;
                font-size: 16px;
                font-weight: 500;
                cursor: pointer;
                transition: background-color 0.2s ease;
                
                &:hover {
                  background: #2563eb;
                }
                
                &:disabled {
                  background: #9ca3af;
                  cursor: not-allowed;
                }
              `}
              disabled={status === 'uploading'}
            >
              {status === 'uploading' ? 'Uploading...' : 'Select File'}
            </button>
          </div>

          {file && (
            <div className={css`
              margin-bottom: 16px;
              padding: 12px;
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 6px;
            `}>
              <div className={css`
                font-size: 14px;
                color: #374151;
                margin-bottom: 8px;
              `}>
                <strong>File:</strong> {file.name}
              </div>
              
              <div className={css`
                font-size: 12px;
                color: #6b7280;
                margin-bottom: 8px;
              `}>
                <strong>Size:</strong> {(file.size / 1024).toFixed(2)} KB
              </div>
              
              <div className={css`
                font-size: 12px;
                color: #6b7280;
                margin-bottom: 12px;
              `}>
                <strong>Status:</strong> {status}
              </div>

              {showProgress && status === 'uploading' && (
                <div className={css`
                  margin-bottom: 12px;
                `}>
                  <div className={css`
                    width: 100%;
                    height: 8px;
                    background: #e5e7eb;
                    border-radius: 4px;
                    overflow: hidden;
                    margin-bottom: 4px;
                  `}>
                    <div
                      className={css`
                        height: 100%;
                        background: #3b82f6;
                        transition: width 0.3s ease;
                      `}
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  <div className={css`
                    font-size: 12px;
                    color: #6b7280;
                    text-align: center;
                  `}>
                    {progress}% Complete
                  </div>
                </div>
              )}

              {uploadError && (
                <div className={css`
                  padding: 8px;
                  background: #fef2f2;
                  border: 1px solid #fecaca;
                  border-radius: 4px;
                  margin-bottom: 12px;
                `}>
                  <div className={css`
                    font-size: 12px;
                    color: #dc2626;
                  `}>
                    <strong>Error:</strong> {uploadError}
                  </div>
                </div>
              )}

              {response && (
                <div className={css`
                  padding: 8px;
                  background: #f0fdf4;
                  border: 1px solid #bbf7d0;
                  border-radius: 4px;
                  margin-bottom: 12px;
                `}>
                  <div className={css`
                    font-size: 12px;
                    color: #16a34a;
                  `}>
                    <strong>Success:</strong> File uploaded successfully
                  </div>
                </div>
              )}

              <div className={css`
                display: flex;
                gap: 8px;
              `}>
                {status === 'idle' && (
                  <button
                    onClick={this.handleUpload}
                    className={css`
                      padding: 6px 12px;
                      background: #10b981;
                      color: white;
                      border: none;
                      border-radius: 4px;
                      font-size: 12px;
                      font-weight: 500;
                      cursor: pointer;
                      transition: background-color 0.2s ease;
                      
                      &:hover {
                        background: #059669;
                      }
                    `}
                  >
                    Upload
                  </button>
                )}
                
                {status === 'uploading' && (
                  <button
                    onClick={this.handleCancel}
                    className={css`
                      padding: 6px 12px;
                      background: #ef4444;
                      color: white;
                      border: none;
                      border-radius: 4px;
                      font-size: 12px;
                      font-weight: 500;
                      cursor: pointer;
                      transition: background-color 0.2s ease;
                      
                      &:hover {
                        background: #dc2626;
                      }
                    `}
                  >
                    Cancel
                  </button>
                )}
                
                <button
                  onClick={this.handleReset}
                  className={css`
                    padding: 6px 12px;
                    background: #6b7280;
                    color: white;
                    border: none;
                    border-radius: 4px;
                    font-size: 12px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: background-color 0.2s ease;
                    
                    &:hover {
                      background: #4b5563;
                    }
                  `}
                >
                  Reset
                </button>
              </div>
            </div>
          )}

          {children}
        </div>
      </div>
    );
  }
}

export default EnterpriseFileUploadContainer;
