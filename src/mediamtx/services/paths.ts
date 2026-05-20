import {
  MediaMTXPathsResponse,
  MediaMTXPath,
  CreatePathPayload,
  EditPathPayload,
} from '../types/mediamtx';
import { api } from './axios';

/**
 * MediaMTX Path Service
 * Strongly-typed service object for all path-related API operations
 */
export const mediaMtxPathService = {
  /**
   * Fetch all available paths from MediaMTX with optional pagination
   * @param page - Optional page number for pagination
   * @returns Promise<MediaMTXPathsResponse> - Paginated list of paths
   */
  async getPaths(page?: number): Promise<MediaMTXPathsResponse> {
    const params = page ? { page } : {};
    const response = await api.get<MediaMTXPathsResponse>('/paths/list', {
      params,
    });
    return response.data;
  },

  /**
   * Fetch detailed information for a specific path
   * @param name - Name of the path
   * @returns Promise<MediaMTXPath> - Detailed path information
   */
  async getPathDetails(name: string): Promise<MediaMTXPath> {
    if (!name) {
      throw new Error('Path name is required');
    }

    const response = await api.get<MediaMTXPath>(
      `/paths/${encodeURIComponent(name)}/state`
    );
    return response.data;
  },

  /**
   * Create a new path configuration in MediaMTX
   * @param payload - CreatePathPayload containing path configuration
   * @returns Promise<void>
   */
  async createPath(payload: CreatePathPayload): Promise<void> {
    if (!payload.name) {
      throw new Error('Path name is required');
    }

    await api.post(
      `/paths/add/${encodeURIComponent(payload.name)}`,
      payload
    );
  },

  /**
   * Edit an existing path configuration in MediaMTX
   * @param name - Name of the path to edit
   * @param payload - EditPathPayload containing updated configuration
   * @returns Promise<void>
   */
  async editPath(name: string, payload: EditPathPayload): Promise<void> {
    if (!name) {
      throw new Error('Path name is required');
    }

    await api.post(`/paths/edit/${encodeURIComponent(name)}`, payload);
  },

  /**
   * Delete a path configuration from MediaMTX
   * @param name - Name of the path to delete
   * @returns Promise<void>
   */
  async deletePath(name: string): Promise<void> {
    if (!name) {
      throw new Error('Path name is required');
    }

    await api.delete(`/paths/delete/${encodeURIComponent(name)}`);
  },
} as const;
