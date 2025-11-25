import axios, { AxiosError } from 'axios'
import type { Song, Playlist, PlaylistWithSongs, DashboardStats, AIRecommendation, MoodAnalysis, Artist, ArtistDetail } from './types'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 segundos de timeout
})

// Interceptor para manejar errores de red
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
      const customError = new Error(
        `No se puede conectar al backend en ${API_URL}. Asegúrate de que el servidor esté corriendo.`
      ) as any
      customError.isNetworkError = true
      customError.apiUrl = API_URL
      return Promise.reject(customError)
    }
    return Promise.reject(error)
  }
)

// Songs
export const songsApi = {
  getAll: async (): Promise<Song[]> => {
    const { data } = await api.get<Song[]>('/songs')
    return data
  },
  getById: async (id: string): Promise<Song> => {
    const { data } = await api.get<Song>(`/songs/${id}`)
    return data
  },
  create: async (song: Omit<Song, 'id' | 'created_at'>): Promise<Song> => {
    const { data } = await api.post<Song>('/songs', song)
    return data
  },
  update: async (id: string, song: Partial<Song>): Promise<Song> => {
    const { data } = await api.put<Song>(`/songs/${id}`, song)
    return data
  },
  delete: async (id: string): Promise<{ success: boolean }> => {
    const { data } = await api.delete<{ success: boolean }>(`/songs/${id}`)
    return data
  },
}

// Playlists
export const playlistsApi = {
  getAll: async (): Promise<Playlist[]> => {
    const { data } = await api.get<Playlist[]>('/playlists')
    return data
  },
  getById: async (id: string): Promise<PlaylistWithSongs> => {
    const { data } = await api.get<PlaylistWithSongs>(`/playlists/${id}`)
    return data
  },
  create: async (playlist: Omit<Playlist, 'id' | 'created_at'>): Promise<Playlist> => {
    const { data } = await api.post<Playlist>('/playlists', playlist)
    return data
  },
  update: async (id: string, playlist: Partial<Playlist>): Promise<Playlist> => {
    const { data } = await api.put<Playlist>(`/playlists/${id}`, playlist)
    return data
  },
  delete: async (id: string): Promise<{ success: boolean }> => {
    const { data } = await api.delete<{ success: boolean }>(`/playlists/${id}`)
    return data
  },
  addSong: async (playlistId: string, songId: string): Promise<Playlist> => {
    const { data } = await api.post<Playlist>(`/playlists/${playlistId}/songs`, { song_id: songId })
    return data
  },
  removeSong: async (playlistId: string, songId: string): Promise<void> => {   
    await api.delete(`/playlists/${playlistId}/songs/${songId}`)
  },
}

// Artists
export const artistsApi = {
  getAll: async (): Promise<Artist[]> => {
    const { data } = await api.get<Artist[]>('/artists')
    return data
  },
  getByName: async (name: string): Promise<ArtistDetail> => {
    const { data } = await api.get<ArtistDetail>(`/artists/${encodeURIComponent(name)}`)
    return data
  },
}

// Statistics
export const statsApi = {
  getDashboard: async (): Promise<DashboardStats> => {
    const { data } = await api.get<DashboardStats>('/stats')
    return data
  },
}

// AI Features
export const aiApi = {
  describePlaylist: async (songs: Song[]): Promise<{ description: string }> => {
    const { data } = await api.post<{ description: string }>('/ai/describe-playlist', { songs })
    return data
  },
  recommendSongs: async (currentSongs: Song[], numberOfRecommendations: number): Promise<{ recommendations: AIRecommendation[] }> => {
    const { data } = await api.post<{ recommendations: AIRecommendation[] }>('/ai/recommend-songs', {
      current_songs: currentSongs,
      number_of_recommendations: numberOfRecommendations,
    })
    return data
  },
  generatePlaylistName: async (songs: Song[], style: 'creative' | 'descriptive' | 'fun'): Promise<{ names: string[] }> => {
    const { data } = await api.post<{ names: string[] }>('/ai/generate-playlist-name', {
      songs,
      style,
    })
    return data
  },
  analyzeMood: async (songs: Song[]): Promise<{ moods: string[]; description: string }> => {
    const { data } = await api.post<{ moods: string[]; description: string }>('/ai/analyze-mood', { songs })
    return data
  },
  semanticSearch: async (query: string, limit: number = 10): Promise<{ songs: Song[] }> => {
    const { data } = await api.post<{ songs: Song[] }>('/ai/semantic-search', {
      query,
      limit,
    })
    return data
  },
}

export default api