import { createUseStyles, Theme } from "react-jss"

const styles = createUseStyles((theme: Theme) => ({
  commentSection: {
    display: 'flex',
    flexFlow: 'column nowrap',
    fontSize: theme.typography.fontSize.primary,
    marginTop: theme.spacing(theme.spacingFactor.ms),
  },
  commentInput: {
    width: '100%',
    border: 'none',
    height: 'auto',
    resize: 'none',
    outline: 'none',
    padding: theme.spacing(theme.spacingFactor.ms),
    overflow: 'hidden',
    boxSizing: 'border-box',
    maxHeight: '200px',
    borderRadius: theme.radius.xs,
    backgroundColor: 'transparent'
  },
}))


export default styles