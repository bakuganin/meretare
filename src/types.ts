/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface RestaurantTable {
  id: number;
  name: string;
  capacity: number;
  status: 'available' | 'reserved' | 'selected';
  x: number; // percentage from left
  y: number; // percentage from top
  area: 'window' | 'fireplace' | 'center';
  areaDescription: string;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: 'starters' | 'mains' | 'desserts' | 'drinks';
  isLocalAsset?: boolean;
}

export interface ReservationState {
  date: string;
  time: string;
  guests: number;
  tableId?: number;
  customerName?: string;
  customerPhone?: string;
  confirmed: boolean;
}
