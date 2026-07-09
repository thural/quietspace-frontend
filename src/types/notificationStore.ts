export interface NotificationStoreProps {
    clientMethods: Record<string, unknown>
    isLoading: boolean
    isError: boolean
    error: null | Error
    setClientMethods: (methods: Record<string, unknown>) => void
    setIsLoading: (value: boolean) => void
    setIsError: (value: boolean) => void
    setError: (value: Error) => void
}