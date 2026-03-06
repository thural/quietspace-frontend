# DataButton Usage Examples - Decoupled Architecture

## **✅ Enterprise-Grade Decoupled Usage**

The DataButton now follows perfect separation of concerns with completely abstract data fetching logic.

### **Example 1: API Service Integration**

```typescript
// External API Service (completely decoupled)
class UserApiService {
  async fetchUserData(): Promise<UserData> {
    const response = await fetch('/api/user/profile');
    return response.json();
  }

  async refreshUserData(): Promise<UserData> {
    const response = await fetch('/api/user/refresh');
    return response.json();
  }
}

// React Component using DataButton
const UserProfile: React.FC = () => {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [dataState, setDataState] = useState<IDataState>({
    isLoading: false,
    error: null,
    retryCount: 0
  });

  const apiService = useMemo(() => new UserApiService(), []);

  const handleDataFetch = useCallback(async (): Promise<UserData> => {
    setDataState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const data = await apiService.fetchUserData();
      setUserData(data);
      setDataState(prev => ({ ...prev, isLoading: false, data }));
      return data;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Fetch failed';
      setDataState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: errorMessage,
        retryCount: prev.retryCount + 1
      }));
      throw error;
    }
  }, [apiService]);

  const handleRetry = useCallback(() => {
    setDataState(prev => ({ ...prev, retryCount: 0 }));
    handleDataFetch();
  }, [handleDataFetch]);

  return (
    <DataButton
      onDataFetch={handleDataFetch}
      dataState={dataState}
      data={userData}
      showDataLoading
      disableOnDataLoading
      showRetryButton
      onRetry={handleRetry}
      onDataSuccess={(data) => console.log('User data loaded:', data)}
      onDataError={(error) => console.error('Failed to load user data:', error)}
    >
      🔄 Refresh Profile
    </DataButton>
  );
};
```

### **Example 2: GraphQL Service Integration**

```typescript
// GraphQL Service (completely decoupled)
class GraphQLService {
  async queryPosts(): Promise<Post[]> {
    const query = gql`
      query GetPosts {
        posts {
          id
          title
          content
          author
        }
      }
    `;
    
    const result = await apolloClient.query({ query });
    return result.data.posts;
  }
}

// Component with auto-refresh
const PostsDashboard: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [dataState, setDataState] = useState<IDataState>({
    isLoading: false,
    error: null,
    isAutoRefreshing: false
  });

  const graphQLService = useMemo(() => new GraphQLService(), []);

  const fetchPosts = useCallback(async (): Promise<Post[]> => {
    try {
      const postsData = await graphQLService.queryPosts();
      setPosts(postsData);
      setDataState(prev => ({ ...prev, isLoading: false, data: postsData }));
      return postsData;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'GraphQL error';
      setDataState(prev => ({ ...prev, isLoading: false, error: errorMessage }));
      throw error;
    }
  }, [graphQLService]);

  return (
    <DataButton
      onDataFetch={fetchPosts}
      dataState={dataState}
      data={posts}
      autoRefresh
      refreshInterval={30000} // 30 seconds
      fetchOnMount
      showDataLoading
      onDataSuccess={(posts) => console.log(`Loaded ${posts.length} posts`)}
    >
      📊 Load Posts
    </DataButton>
  );
};
```

### **Example 3: WebSocket Service Integration**

```typescript
// WebSocket Service (completely decoupled)
class WebSocketService {
  private ws: WebSocket | null = null;
  
  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket('wss://api.example.com/realtime');
      
      this.ws.onopen = () => resolve();
      this.ws.onerror = (error) => reject(error);
      this.ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        // Handle real-time data updates
      };
    });
  }
  
  disconnect(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }
}

// Real-time data component
const RealtimeDashboard: React.FC = () => {
  const [connectionState, setConnectionState] = useState<IDataState>({
    isLoading: false,
    error: null,
    isAutoRefreshing: true
  });

  const wsService = useMemo(() => new WebSocketService(), []);

  const connectWebSocket = useCallback(async (): Promise<void> => {
    setConnectionState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      await wsService.connect();
      setConnectionState(prev => ({ ...prev, isLoading: false }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Connection failed';
      setConnectionState(prev => ({ ...prev, isLoading: false, error: errorMessage }));
      throw error;
    }
  }, [wsService]);

  const disconnectWebSocket = useCallback(() => {
    wsService.disconnect();
    setConnectionState(prev => ({ ...prev, isAutoRefreshing: false }));
  }, [wsService]);

  return (
    <div>
      <DataButton
        onDataFetch={connectWebSocket}
        dataState={connectionState}
        showDataLoading
        onDataSuccess={() => console.log('WebSocket connected')}
        onDataError={(error) => console.error('WebSocket connection failed:', error)}
      >
        🔌 Connect
      </DataButton>
      
      <DataButton
        onClick={disconnectWebSocket}
        disabled={!connectionState.isAutoRefreshing}
      >
        🔌 Disconnect
      </DataButton>
    </div>
  );
};
```

### **Example 4: File Upload Service Integration**

```typescript
// File Upload Service (completely decoupled)
class FileUploadService {
  async uploadFile(file: File, metadata: UploadMetadata): Promise<UploadResult> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('metadata', JSON.stringify(metadata));
    
    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData
    });
    
    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }
    
    return response.json();
  }
}

// File upload component
const FileUploader: React.FC = () => {
  const [uploadState, setUploadState] = useState<IDataState>({
    isLoading: false,
    error: null,
    retryCount: 0
  });
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const uploadService = useMemo(() => new FileUploadService(), []);

  const handleFileUpload = useCallback(async (): Promise<UploadResult> => {
    if (!selectedFile) {
      throw new Error('No file selected');
    }

    setUploadState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const result = await uploadService.uploadFile(selectedFile, {
        timestamp: Date.now(),
        userId: 'current-user'
      });
      
      setUploadState(prev => ({ ...prev, isLoading: false, data: result }));
      return result;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Upload failed';
      setUploadState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: errorMessage,
        retryCount: prev.retryCount + 1
      }));
      throw error;
    }
  }, [selectedFile, uploadService]);

  return (
    <div>
      <input 
        type="file" 
        onChange={(e) => setSelectedFile(e.target.files?.[0] || null)} 
      />
      
      <DataButton
        onDataFetch={handleFileUpload}
        dataState={uploadState}
        showDataLoading
        disableOnDataLoading
        showRetryButton
        retryOnError
        maxRetries={3}
        disabled={!selectedFile}
        onDataSuccess={(result) => console.log('File uploaded:', result.fileUrl)}
        onDataError={(error) => console.error('Upload failed:', error)}
      >
        📤 Upload File
      </DataButton>
    </div>
  );
};
```

## **🎯 Key Benefits of Decoupled Architecture**

### **1. Perfect Separation of Concerns**
- **DataButton**: Pure presentation component
- **Services**: Handle all business logic and data operations
- **State Management**: Managed by parent components or state managers

### **2. Maximum Flexibility**
- Any service can be used (REST, GraphQL, WebSocket, etc.)
- Custom retry logic, error handling, and caching strategies
- Easy to mock for testing

### **3. Enterprise Scalability**
- Services can be swapped without changing UI components
- Easy to add new data sources
- Consistent interface across all data operations

### **4. Testability**
- DataButton can be tested with mock callbacks
- Services can be tested independently
- Easy to create integration tests

### **5. Performance Optimization**
- No unnecessary data fetching logic in UI components
- Services can implement caching, batching, and optimization
- Tree-shakable and bundle-optimized

This architecture perfectly aligns with enterprise principles of loose coupling, high cohesion, and separation of concerns!
