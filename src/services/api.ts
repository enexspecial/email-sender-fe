import { API_BASE_URL, API_ENDPOINTS } from '@/constants';
import { useAppStore } from '@/store/useAppStore';
import { 
  ApiResponse, 
  PaginatedResponse, 
  User, 
  Contact, 
  Campaign, 
  EmailTemplate,
  CampaignAnalytics,
  DashboardStats,
  ContactFormData,
  CampaignFormData,
  TemplateFormData
} from '@/types';

class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

class ApiService {
  private baseURL: string;

  constructor() {
    this.baseURL = API_BASE_URL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const { token } = useAppStore.getState();
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new ApiError(
          errorData.message || `HTTP error! status: ${response.status}`,
          response.status,
          errorData
        );
      }

      return await response.json();
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(
        error instanceof Error ? error.message : 'Network error',
        0
      );
    }
  }

  // Auth endpoints
  async login(email: string, password: string): Promise<ApiResponse<{ user: User; token: string }>> {
    return this.request(API_ENDPOINTS.auth.login, {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async signup(userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }): Promise<ApiResponse<{ user: User; token: string }>> {
    return this.request(API_ENDPOINTS.auth.signup, {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async logout(): Promise<void> {
    return this.request(API_ENDPOINTS.auth.logout, {
      method: 'POST',
    });
  }

  async refreshToken(): Promise<ApiResponse<{ token: string }>> {
    return this.request(API_ENDPOINTS.auth.refresh, {
      method: 'POST',
    });
  }

  // Contacts endpoints
  async getContacts(params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    tags?: string[];
  }): Promise<PaginatedResponse<Contact>> {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          if (Array.isArray(value)) {
            value.forEach(v => searchParams.append(key, v));
          } else {
            searchParams.append(key, String(value));
          }
        }
      });
    }
    
    const queryString = searchParams.toString();
    const endpoint = queryString ? `${API_ENDPOINTS.contacts.list}?${queryString}` : API_ENDPOINTS.contacts.list;
    
    return this.request(endpoint);
  }

  async createContact(contactData: ContactFormData): Promise<ApiResponse<Contact>> {
    return this.request(API_ENDPOINTS.contacts.create, {
      method: 'POST',
      body: JSON.stringify(contactData),
    });
  }

  async updateContact(id: string, contactData: ContactFormData): Promise<ApiResponse<Contact>> {
    return this.request(API_ENDPOINTS.contacts.update(id), {
      method: 'PUT',
      body: JSON.stringify(contactData),
    });
  }

  async deleteContact(id: string): Promise<void> {
    return this.request(API_ENDPOINTS.contacts.delete(id), {
      method: 'DELETE',
    });
  }

  async importContacts(formData: FormData): Promise<ApiResponse<{ imported: number; errors: string[] }>> {
    return this.request(API_ENDPOINTS.contacts.import, {
      method: 'POST',
      headers: {}, // Let browser set Content-Type for FormData
      body: formData,
    });
  }

  async exportContacts(params?: {
    format?: 'csv' | 'xlsx';
    filters?: Record<string, unknown>;
  }): Promise<Blob> {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, String(value));
        }
      });
    }
    
    const queryString = searchParams.toString();
    const endpoint = queryString ? `${API_ENDPOINTS.contacts.export}?${queryString}` : API_ENDPOINTS.contacts.export;
    
    const { token } = useAppStore.getState();
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    });
    
    if (!response.ok) {
      throw new ApiError('Export failed', response.status);
    }
    
    return response.blob();
  }

  // Campaigns endpoints
  async getCampaigns(params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
  }): Promise<PaginatedResponse<Campaign>> {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, String(value));
        }
      });
    }
    
    const queryString = searchParams.toString();
    const endpoint = queryString ? `${API_ENDPOINTS.campaigns.list}?${queryString}` : API_ENDPOINTS.campaigns.list;
    
    return this.request(endpoint);
  }

  async createCampaign(campaignData: CampaignFormData): Promise<ApiResponse<Campaign>> {
    return this.request(API_ENDPOINTS.campaigns.create, {
      method: 'POST',
      body: JSON.stringify(campaignData),
    });
  }

  async updateCampaign(id: string, campaignData: CampaignFormData): Promise<ApiResponse<Campaign>> {
    return this.request(API_ENDPOINTS.campaigns.update(id), {
      method: 'PUT',
      body: JSON.stringify(campaignData),
    });
  }

  async deleteCampaign(id: string): Promise<void> {
    return this.request(API_ENDPOINTS.campaigns.delete(id), {
      method: 'DELETE',
    });
  }

  async sendCampaign(id: string): Promise<ApiResponse<{ message: string }>> {
    return this.request(API_ENDPOINTS.campaigns.send(id), {
      method: 'POST',
    });
  }

  async pauseCampaign(id: string): Promise<ApiResponse<{ message: string }>> {
    return this.request(API_ENDPOINTS.campaigns.pause(id), {
      method: 'POST',
    });
  }

  async resumeCampaign(id: string): Promise<ApiResponse<{ message: string }>> {
    return this.request(API_ENDPOINTS.campaigns.resume(id), {
      method: 'POST',
    });
  }

  async duplicateCampaign(id: string): Promise<ApiResponse<Campaign>> {
    return this.request(API_ENDPOINTS.campaigns.duplicate(id), {
      method: 'POST',
    });
  }

  async getCampaignAnalytics(id: string): Promise<ApiResponse<CampaignAnalytics>> {
    return this.request(API_ENDPOINTS.campaigns.analytics(id));
  }

  // Templates endpoints
  async getTemplates(params?: {
    page?: number;
    limit?: number;
    search?: string;
    category?: string;
  }): Promise<PaginatedResponse<EmailTemplate>> {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, String(value));
        }
      });
    }
    
    const queryString = searchParams.toString();
    const endpoint = queryString ? `${API_ENDPOINTS.templates.list}?${queryString}` : API_ENDPOINTS.templates.list;
    
    return this.request(endpoint);
  }

  async createTemplate(templateData: TemplateFormData): Promise<ApiResponse<EmailTemplate>> {
    return this.request(API_ENDPOINTS.templates.create, {
      method: 'POST',
      body: JSON.stringify(templateData),
    });
  }

  async updateTemplate(id: string, templateData: TemplateFormData): Promise<ApiResponse<EmailTemplate>> {
    return this.request(API_ENDPOINTS.templates.update(id), {
      method: 'PUT',
      body: JSON.stringify(templateData),
    });
  }

  async deleteTemplate(id: string): Promise<void> {
    return this.request(API_ENDPOINTS.templates.delete(id), {
      method: 'DELETE',
    });
  }

  async duplicateTemplate(id: string): Promise<ApiResponse<EmailTemplate>> {
    return this.request(API_ENDPOINTS.templates.duplicate(id), {
      method: 'POST',
    });
  }

  // Analytics endpoints
  async getDashboardStats(): Promise<ApiResponse<DashboardStats>> {
    return this.request(API_ENDPOINTS.analytics.dashboard);
  }

  async getCampaignAnalyticsList(params?: {
    startDate?: string;
    endDate?: string;
  }): Promise<ApiResponse<CampaignAnalytics[]>> {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, String(value));
        }
      });
    }
    
    const queryString = searchParams.toString();
    const endpoint = queryString ? `${API_ENDPOINTS.analytics.campaigns}?${queryString}` : API_ENDPOINTS.analytics.campaigns;
    
    return this.request(endpoint);
  }

  // User endpoints
  async getUserProfile(): Promise<ApiResponse<User>> {
    return this.request(API_ENDPOINTS.user.profile);
  }

  async updateUserProfile(profileData: Partial<User>): Promise<ApiResponse<User>> {
    return this.request(API_ENDPOINTS.user.profile, {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }
}

export const apiService = new ApiService();
export { ApiError };
