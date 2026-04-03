import React from 'react';

function logErrorToService(error: Error, errorInfo: React.ErrorInfo) {
    // Placeholder for logging error to an external service
    console.log('Logging error to service:', error, errorInfo);
}

class ErrorBoundary extends React.Component<
    { children: React.ReactNode },
    { hasError: boolean; error?: Error; errorInfo?: React.ErrorInfo }
> {
    constructor(props: { children: React.ReactNode }) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error: Error) {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        console.error('Error Boundary caught:', error, errorInfo);
        logErrorToService(error, errorInfo);
        this.setState({ errorInfo });
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className='text-primary'>
                    <h1>Something went wrong.</h1>
                    <details className='whitespace-pre-wrap'>
                        {this.state.error?.toString()}
                        <br />
                        {this.state.errorInfo?.componentStack}
                    </details>
                </div>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;