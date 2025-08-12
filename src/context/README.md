# Toast Notification System

This project uses `react-hot-toast` for toast notifications with a custom context and hook for easy management.

## Setup

The `ToastProvider` is already set up in `src/app/authLayout.jsx` and wraps the entire application.

## Usage

### Basic Usage

```jsx
import { useToast } from '@/context/ToastContext';

function MyComponent() {
  const { showToast } = useToast();

  const handleSuccess = () => {
    showToast('Operation completed successfully!', 'success');
  };

  const handleError = () => {
    showToast('Something went wrong!', 'error');
  };

  const handleWarning = () => {
    showToast('Please check your input!', 'warning');
  };

  const handleInfo = () => {
    showToast('Here is some information!', 'info');
  };

  return (
    <div>
      <button onClick={handleSuccess}>Show Success</button>
      <button onClick={handleError}>Show Error</button>
      <button onClick={handleWarning}>Show Warning</button>
      <button onClick={handleInfo}>Show Info</button>
    </div>
  );
}
```

### Loading Toast with Dismiss

```jsx
const handleAsyncOperation = async () => {
  const loadingToast = showToast('Processing...', 'loading');
  
  try {
    await someAsyncOperation();
    showToast.dismiss(loadingToast);
    showToast('Operation completed!', 'success');
  } catch (error) {
    showToast.dismiss(loadingToast);
    showToast('Operation failed!', 'error');
  }
};
```

### Custom Options

```jsx
showToast('Custom message', 'success', {
  duration: 6000,
  position: 'bottom-center',
  style: {
    background: '#333',
    color: '#fff',
  }
});
```

## Toast Types

- `success` - Green toast with checkmark icon
- `error` - Red toast with error icon  
- `warning` - Yellow toast with warning icon
- `info` - Blue toast with info icon
- `loading` - Loading spinner toast

## Available Methods

- `showToast(message, type, options)` - Show a toast
- `dismissToast(toastId)` - Dismiss a specific toast
- `dismissAllToasts()` - Dismiss all toasts
- `updateToastConfig(newConfig)` - Update global toast configuration

## Default Configuration

- Duration: 4000ms
- Position: top-right
- Success duration: 4000ms
- Error duration: 5000ms 