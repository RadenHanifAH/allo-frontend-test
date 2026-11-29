export interface RocketManufacturer {
  id?: number
  name?: string
  country_code?: string | null
}

export interface Rocket {
  id: number
  full_name: string
  description: string | null
  image_url: string | null
  launch_cost: number | null
  maiden_flight: string | null
  manufacturer?: RocketManufacturer | null
  isCustom?: boolean
}

export interface RocketListResponse {
  count: number
  results: Rocket[]
}

export interface NewRocketPayload {
  full_name: string
  description: string
  image_url: string
  launch_cost: number | null
  country_code: string
  maiden_flight: string
}