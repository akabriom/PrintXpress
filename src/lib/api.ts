const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

// Types
export type ApiHealth = {
  status: string
  service: string
  supabase_configured: boolean
}

export type PrintStatus = 'submitted' | 'accepted' | 'printing' | 'ready' | 'collected' | 'rejected'

export type PrintOrder = {
  id: string
  student_id?: string
  document_name: string
  pages: number
  copies: number
  print_type: 'remote' | 'walk_in'
  color: boolean
  size: string
  cost: number
  status: PrintStatus
  created_at: string
  pickup_time?: string
  payment_status: 'paid' | 'pending'
  accepted_at?: string
  printing_started_at?: string
  completed_at?: string
  collected_at?: string
  rejection_reason?: string
  payment_confirmed_at?: string
}

export type SystemStats = {
  total_orders: number
  pending: number
  accepted: number
  printing: number
  ready: number
  collected: number
}

// Health check
export async function getApiHealth(signal?: AbortSignal): Promise<ApiHealth> {
  const response = await fetch(`${API_BASE_URL}/api/health`, { signal })
  if (!response.ok) throw new Error(`PrintXpress API returned ${response.status}`)
  return response.json() as Promise<ApiHealth>
}

// Orders API
export async function createOrder(order: Partial<PrintOrder>): Promise<PrintOrder> {
  const response = await fetch(`${API_BASE_URL}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order)
  })
  if (!response.ok) throw new Error(`Failed to create order`)
  return response.json()
}

export async function listOrders(status?: PrintStatus): Promise<PrintOrder[]> {
  const url = status ? `${API_BASE_URL}/api/orders?status=${status}` : `${API_BASE_URL}/api/orders`
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Failed to list orders`)
  return response.json()
}

export async function getOrder(orderId: string): Promise<PrintOrder> {
  const response = await fetch(`${API_BASE_URL}/api/orders/${orderId}`)
  if (!response.ok) throw new Error(`Failed to get order`)
  return response.json()
}

export async function acceptOrder(orderId: string): Promise<PrintOrder> {
  const response = await fetch(`${API_BASE_URL}/api/orders/${orderId}/accept`, { method: 'PUT' })
  if (!response.ok) throw new Error(`Failed to accept order`)
  return response.json()
}

export async function startPrint(orderId: string): Promise<PrintOrder> {
  const response = await fetch(`${API_BASE_URL}/api/orders/${orderId}/start`, { method: 'PUT' })
  if (!response.ok) throw new Error(`Failed to start print`)
  return response.json()
}

export async function completeOrder(orderId: string): Promise<PrintOrder> {
  const response = await fetch(`${API_BASE_URL}/api/orders/${orderId}/complete`, { method: 'PUT' })
  if (!response.ok) throw new Error(`Failed to complete order`)
  return response.json()
}

export async function collectOrder(orderId: string): Promise<PrintOrder> {
  const response = await fetch(`${API_BASE_URL}/api/orders/${orderId}/collect`, { method: 'PUT' })
  if (!response.ok) throw new Error(`Failed to collect order`)
  return response.json()
}

export async function rejectOrder(orderId: string, reason: string = 'Invalid document'): Promise<PrintOrder> {
  const response = await fetch(`${API_BASE_URL}/api/orders/${orderId}/reject`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ reason })
  })
  if (!response.ok) throw new Error(`Failed to reject order`)
  return response.json()
}

export async function confirmPayment(orderId: string): Promise<PrintOrder> {
  const response = await fetch(`${API_BASE_URL}/api/payments/confirm`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ order_id: orderId })
  })
  if (!response.ok) throw new Error(`Failed to confirm payment`)
  return response.json()
}

export async function getStats(): Promise<SystemStats> {
  const response = await fetch(`${API_BASE_URL}/api/stats`)
  if (!response.ok) throw new Error(`Failed to get stats`)
  return response.json()
}