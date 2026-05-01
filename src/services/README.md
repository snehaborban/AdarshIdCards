# src/services/

API service layer organized by domain. Each service handles API calls for one business domain.

## Structure

```
services/
├── authService.ts        # Login, logout, token refresh
├── dashboardService.ts   # Dashboard stats and data
├── clientService.ts      # Client CRUD and management
├── staffService.ts       # Staff CRUD and permissions
├── idcardsService.ts     # ID card operations
├── printService.ts       # Print workflow
├── reprintService.ts     # Reprint workflow
├── mobileService.ts      # Mobile API calls
├── uploadService.ts      # File uploads
├── notificationService.ts # Notifications
├── apiClient.ts          # Shared HTTP client
├── index.ts              # Barrel export
└── README.md
```

## Service Pattern

Each service is a collection of async functions:

```tsx
// services/clientService.ts
import { apiClient } from './apiClient';

export const clientService = {
  // Get all clients
  async getClients(page = 1, pageSize = 20) {
    const response = await apiClient.get('/api/clients', {
      params: { page, page_size: pageSize },
    });
    return response.data;
  },

  // Get single client
  async getClient(id: string) {
    const response = await apiClient.get(`/api/clients/${id}`);
    return response.data;
  },

  // Create client
  async createClient(data: CreateClientInput) {
    const response = await apiClient.post('/api/clients', data);
    return response.data;
  },

  // Update client
  async updateClient(id: string, data: UpdateClientInput) {
    const response = await apiClient.patch(`/api/clients/${id}`, data);
    return response.data;
  },

  // Delete client
  async deleteClient(id: string) {
    await apiClient.delete(`/api/clients/${id}`);
  },

  // Get staff for client
  async getClientStaff(clientId: string) {
    const response = await apiClient.get(`/api/clients/${clientId}/staff`);
    return response.data;
  },
};
```

## Shared API Client

All services use a shared HTTP client with auth headers and error handling:

```tsx
// services/apiClient.ts
import axios, { AxiosInstance } from 'axios';

const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors globally
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Redirect to login
      window.location.href = '/auth/login';
    }
    throw error;
  }
);

export { apiClient };
```

## Service Examples

### authService.ts

```tsx
export const authService = {
  async login(email: string, password: string) {
    const response = await apiClient.post('/auth/login', { email, password });
    const { access_token, user } = response.data;
    localStorage.setItem('auth_token', access_token);
    return user;
  },

  async logout() {
    await apiClient.post('/auth/logout');
    localStorage.removeItem('auth_token');
  },

  async getCurrentUser() {
    const response = await apiClient.get('/auth/me');
    return response.data;
  },

  async refreshToken() {
    const response = await apiClient.post('/auth/refresh');
    const { access_token } = response.data;
    localStorage.setItem('auth_token', access_token);
    return access_token;
  },
};
```

### dashboardService.ts

```tsx
export const dashboardService = {
  async getOwnerDashboard() {
    const response = await apiClient.get('/api/dashboard/owner');
    return response.data;
  },

  async getClientDashboard() {
    const response = await apiClient.get('/api/dashboard/client');
    return response.data;
  },

  async getDashboardStats() {
    const response = await apiClient.get('/api/dashboard/stats');
    return response.data;
  },

  async getRecentActivity(limit = 10) {
    const response = await apiClient.get('/api/dashboard/activity', {
      params: { limit },
    });
    return response.data;
  },
};
```

### uploadService.ts

```tsx
export const uploadService = {
  async uploadCards(file: File, clientId: string) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('client_id', clientId);

    const response = await apiClient.post('/api/cards/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  async getUploadProgress(uploadId: string) {
    const response = await apiClient.get(`/api/uploads/${uploadId}/progress`);
    return response.data;
  },
};
```

## Using Services in Components

```tsx
// In a component
import { clientService } from '@/services';
import { useEffect, useState } from 'react';

export function ManageClientsPage() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const data = await clientService.getClients();
        setClients(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  if (loading) return <Spinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div>
      {clients.map((client) => (
        <ClientRow key={client.id} client={client} />
      ))}
    </div>
  );
}
```

Or with React Query (recommended):

```tsx
import { useQuery, useMutation } from '@tanstack/react-query';
import { clientService } from '@/services';

export function ManageClientsPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['clients'],
    queryFn: () => clientService.getClients(),
  });

  const deleteClientMutation = useMutation({
    mutationFn: clientService.deleteClient,
    onSuccess: () => {
      // Refetch clients list
    },
  });

  return (
    <div>
      {data?.map((client) => (
        <ClientRow
          key={client.id}
          client={client}
          onDelete={() => deleteClientMutation.mutate(client.id)}
        />
      ))}
    </div>
  );
}
```

## Rules

- One domain per service file
- All functions are async
- Return API response data directly (let components handle state)
- Don't mix business logic with API calls (use hooks or utilities for logic)
- Handle errors at the apiClient level or in components
- Use TypeScript types for all inputs/outputs
- Prefer spreading response data: `return response.data` not `return response`
- Test services independently from components
