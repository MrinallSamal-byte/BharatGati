import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1'

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear auth state and redirect to login
      // Note: This will be called by the app, Zustand persist handles storage
      if (typeof window !== 'undefined') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authAPI = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
}

// User API
export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data: any) => api.put('/users/profile', data),
  getDriverScore: () => api.get('/users/driver-score'),
  getVehicles: () => api.get('/users/vehicles'),
}

// Wallet API
export const walletAPI = {
  getWallet: () => api.get('/wallet'),
  recharge: (amount: number, paymentGatewayRef?: string) =>
    api.post('/wallet/recharge', { amount, paymentGatewayRef }),
  enableAutoRecharge: (threshold: number, amount: number) =>
    api.post('/wallet/auto-recharge', { threshold, amount }),
  getTransactions: (limit = 50) => api.get(`/wallet/transactions?limit=${limit}`),
}

// Trip API
export const tripAPI = {
  startTrip: (startLat: number, startLng: number, vehicleId?: string) =>
    api.post('/trips/start', { startLat, startLng, vehicleId }),
  updateLocation: (
    tripId: string,
    latitude: number,
    longitude: number,
    speed: number,
    rpm?: number,
    acceleration?: number
  ) =>
    api.put(`/trips/${tripId}/location`, {
      latitude,
      longitude,
      speed,
      rpm,
      acceleration,
    }),
  endTrip: (tripId: string) => api.post(`/trips/${tripId}/end`),
  getActiveTrip: () => api.get('/trips/active'),
  getTripHistory: (limit = 20) => api.get(`/trips/history?limit=${limit}`),
  getEstimate: (startLat: number, startLng: number, endLat: number, endLng: number) =>
    api.post('/trips/estimate', { startLat, startLng, endLat, endLng }),
}

// Violation API
export const violationAPI = {
  getMyViolations: () => api.get('/violations/my-violations'),
  getAllViolations: (status?: string) =>
    api.get(`/violations${status ? `?status=${status}` : ''}`),
  updateStatus: (violationId: string, status: string) =>
    api.put(`/violations/${violationId}/status`, { status }),
  markPaid: (violationId: string) => api.post(`/violations/${violationId}/pay`),
}

// Infrastructure API
export const infrastructureAPI = {
  getAll: (type?: string) => api.get(`/infrastructure${type ? `?type=${type}` : ''}`),
  getChargingStations: (latitude?: number, longitude?: number, radius?: number) =>
    api.get('/infrastructure/charging-stations', {
      params: { latitude, longitude, radius },
    }),
  reserveSlot: (
    infrastructureId: string,
    startTime: string,
    endTime: string,
    slotNumber: number
  ) =>
    api.post('/infrastructure/charging-stations/reserve', {
      infrastructureId,
      startTime,
      endTime,
      slotNumber,
    }),
  getReservations: () => api.get('/infrastructure/reservations'),
}

// Gamification API
export const gamificationAPI = {
  getEcoPoints: () => api.get('/gamification/eco-points'),
  getLeaderboard: (limit = 50) => api.get(`/gamification/leaderboard?limit=${limit}`),
  redeemPoints: (pointsUsed: number, rewardType: string, rewardValue: number) =>
    api.post('/gamification/eco-points/redeem', {
      pointsUsed,
      rewardType,
      rewardValue,
    }),
  createReport: (
    reportType: string,
    latitude: number,
    longitude: number,
    description: string,
    imageUrl?: string
  ) =>
    api.post('/gamification/community-reports', {
      reportType,
      latitude,
      longitude,
      description,
      imageUrl,
    }),
  getReports: (status?: string) =>
    api.get(`/gamification/community-reports${status ? `?status=${status}` : ''}`),
  verifyReport: (reportId: string) =>
    api.put(`/gamification/community-reports/${reportId}/verify`),
}

// Simulation API
export const simulationAPI = {
  start: (vehicleCount = 20) => api.post('/simulation/start', { vehicleCount }),
  stop: () => api.delete('/simulation/stop'),
  getStatus: () => api.get('/simulation/status'),
  getVehicles: () => api.get('/simulation/vehicles'),
}
