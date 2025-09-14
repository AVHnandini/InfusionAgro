import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          role: 'farmer' | 'customer';
          full_name: string;
          phone: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          role: 'farmer' | 'customer';
          full_name: string;
          phone: string;
        };
        Update: {
          id?: string;
          email?: string;
          role?: 'farmer' | 'customer';
          full_name?: string;
          phone?: string;
          updated_at?: string;
        };
      };
      farmers: {
        Row: {
          id: string;
          profile_id: string;
          farm_name: string;
          location: string;
          farm_size: number;
          bank_account: string;
          bank_name: string;
          ifsc_code: string;
          weather_api_key: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          profile_id: string;
          farm_name: string;
          location: string;
          farm_size: number;
          bank_account: string;
          bank_name: string;
          ifsc_code: string;
          weather_api_key?: string;
        };
        Update: {
          farm_name?: string;
          location?: string;
          farm_size?: number;
          bank_account?: string;
          bank_name?: string;
          ifsc_code?: string;
          weather_api_key?: string;
          updated_at?: string;
        };
      };
      crops: {
        Row: {
          id: string;
          farmer_id: string;
          name: string;
          variety: string;
          quantity: number;
          unit: string;
          price_per_unit: number;
          harvest_date: string;
          expiry_date: string;
          description: string;
          image_url: string;
          status: 'available' | 'sold' | 'expired';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          farmer_id: string;
          name: string;
          variety: string;
          quantity: number;
          unit: string;
          price_per_unit: number;
          harvest_date: string;
          expiry_date: string;
          description: string;
          image_url?: string;
          status?: 'available' | 'sold' | 'expired';
        };
        Update: {
          name?: string;
          variety?: string;
          quantity?: number;
          unit?: string;
          price_per_unit?: number;
          harvest_date?: string;
          expiry_date?: string;
          description?: string;
          image_url?: string;
          status?: 'available' | 'sold' | 'expired';
          updated_at?: string;
        };
      };
      orders: {
        Row: {
          id: string;
          customer_id: string;
          farmer_id: string;
          crop_id: string;
          quantity: number;
          total_amount: number;
          status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
          order_date: string;
          delivery_date: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          customer_id: string;
          farmer_id: string;
          crop_id: string;
          quantity: number;
          total_amount: number;
          status?: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
          order_date?: string;
          delivery_date?: string;
        };
        Update: {
          status?: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
          delivery_date?: string;
          updated_at?: string;
        };
      };
      disease_detections: {
        Row: {
          id: string;
          user_id: string;
          image_url: string;
          predicted_disease: string;
          confidence: number;
          recommendations: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          image_url: string;
          predicted_disease: string;
          confidence: number;
          recommendations: string;
        };
        Update: {
          predicted_disease?: string;
          confidence?: number;
          recommendations?: string;
        };
      };
      iot_sensors: {
        Row: {
          id: string;
          farmer_id: string;
          sensor_type: 'pest_detection' | 'soil_moisture' | 'weather';
          device_id: string;
          location: string;
          last_reading: string;
          status: 'active' | 'inactive';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          farmer_id: string;
          sensor_type: 'pest_detection' | 'soil_moisture' | 'weather';
          device_id: string;
          location: string;
          last_reading?: string;
          status?: 'active' | 'inactive';
        };
        Update: {
          location?: string;
          last_reading?: string;
          status?: 'active' | 'inactive';
          updated_at?: string;
        };
      };

      fertilizer_orders: {
        Row: {
          id: string;
          user_id: string;
          items: any;
          total_amount: number;
          status: string;
          order_date: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          items: any;
          total_amount: number;
          status?: string;
          order_date?: string;
        };
        Update: {
          status?: string;
          order_date?: string;
        };
      };
    };
  };
}