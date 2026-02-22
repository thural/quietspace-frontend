import { BaseClassComponent } from '../../base/BaseClassComponent';
import { ReactNode } from 'react';
import { IPhotoDisplayProps, IPhotoDisplayState, IPhotoResponse } from './interfaces';
import {
  photoDisplayContainerStyles,
  photoDisplayImageContainerStyles,
  photoDisplayImageStyles,
  photoDisplayNoPhotoStyles,
  photoDisplayLoadingStyles,
  photoDisplayResponsiveStyles,
  photoDisplayKeyframes
} from './styles';

/**
 * PhotoDisplay Component
 * 
 * Enterprise-grade photo display component with comprehensive theme integration,
 * base64 encoding, loading states, and responsive design.
 */
export class PhotoDisplay extends BaseClassComponent<IPhotoDisplayProps, IPhotoDisplayState> {
  protected override getInitialState(): Partial<IPhotoDisplayState> {
    return {
      photoData: null
    };
  }

  protected override componentDidMount(): void {
    this.processPhotoData();
  }

  protected override componentDidUpdate(prevProps: IPhotoDisplayProps): void {
    if (prevProps.photoResponse !== this.props.photoResponse) {
      this.processPhotoData();
    }
  }

  /**
   * Process photo data and convert to data URL
   */
  private processPhotoData = (): void => {
    const { photoResponse } = this.props;

    if (photoResponse?.data) {
      const dataUrl = `data:${photoResponse.type};base64,${photoResponse.data}`;
      this.safeSetState({ photoData: dataUrl });
    } else {
      this.safeSetState({ photoData: null });
    }
  };

  /**
   * Render main component
   */
  protected override renderContent(): ReactNode {
    const { photoResponse, className, testId, theme } = this.props;
    const { photoData } = this.state;

    if (!theme) {
      throw new Error('PhotoDisplay component requires a theme prop');
    }

    const containerStyles = [
      photoDisplayContainerStyles(theme),
      photoDisplayResponsiveStyles(theme)
    ];

    if (photoData) {
      return (
        <div
          className={[...containerStyles, className].join(' ')}
          data-testid={testId || 'photo-display'}
        >
          <div className={photoDisplayImageContainerStyles(theme)}>
            <img
              src={photoData}
              alt={photoResponse?.name || 'User photo'}
              className={photoDisplayImageStyles(theme)}
              onError={(e) => {
                console.error('Failed to load photo:', e);
                this.safeSetState({ photoData: null });
              }}
            />
          </div>
        </div>
      );
    }

    return (
      <div
        className={[...containerStyles, className].join(' ')}
        data-testid={testId || 'photo-display'}
      >
        <div className={photoDisplayNoPhotoStyles(theme)}>
          No photo available
        </div>
      </div>
    );
  }
}

export default PhotoDisplay;
      ]}
className = { className }
data - testid={ testId }
id = { id?.toString() }
onClick = { onClick }
style = { style }
  >
{
  hasPhoto?(
        <div css = { photoDisplayImageContainerStyles(theme) } >
      <img
        src={photoData}
        alt={photoResponse?.name || 'Photo'}
        css={photoDisplayImageStyles(theme)}
      />
        </div>
      ) : (
  <div css={photoDisplayNoPhotoStyles(theme)}>
    No photo available
  </div>
)}
    </div >
  );
}
}

export default PhotoDisplay;
