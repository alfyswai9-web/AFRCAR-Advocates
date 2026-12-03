export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      appointment_requests: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          message: string
          phone: string | null
          preferred_date: string
          preferred_time: string
          sector: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id?: string
          message: string
          phone?: string | null
          preferred_date: string
          preferred_time: string
          sector: string
          status?: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          message?: string
          phone?: string | null
          preferred_date?: string
          preferred_time?: string
          sector?: string
          status?: string
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          category: string
          content: string
          created_at: string
          excerpt: string
          id: string
          image_alt: string
          image_url: string | null
          published_at: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          content?: string
          created_at?: string
          excerpt?: string
          id?: string
          image_alt?: string
          image_url?: string | null
          published_at?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          excerpt?: string
          id?: string
          image_alt?: string
          image_url?: string | null
          published_at?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      case_enquiries: {
        Row: {
          case_slug: string
          case_title: string
          created_at: string
          email: string
          full_name: string
          id: string
          message: string
          organisation: string | null
          phone: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          case_slug: string
          case_title: string
          created_at?: string
          email: string
          full_name: string
          id?: string
          message: string
          organisation?: string | null
          phone?: string | null
          status?: string
        }
        Update: {
          case_slug?: string
          case_title?: string
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          message?: string
          organisation?: string | null
          phone?: string | null
          status?: string
        }
        Relationships: []
      }
      client_matters: {
        Row: {
          client_email: string
          client_name: string
          created_at: string
          enquiry_id: string | null
          id: string
          practice_area: string | null
          reference: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_email: string
          client_name: string
          created_at?: string
          enquiry_id?: string | null
          id?: string
          practice_area?: string | null
          reference?: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          client_email?: string
          client_name?: string
          created_at?: string
          enquiry_id?: string | null
          id?: string
          practice_area?: string | null
          reference?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      matter_documents: {
        Row: {
          created_at: string
          file_name: string
          file_path: string
          id: string
          matter_id: string
          uploaded_by: string
          uploaded_by_firm: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_path: string
          id?: string
          matter_id: string
          uploaded_by: string
          uploaded_by_firm?: boolean
        }
        Update: {
          created_at?: string
          file_name?: string
          file_path?: string
          id?: string
          matter_id?: string
          uploaded_by?: string
          uploaded_by_firm?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "matter_documents_matter_id_fkey"
            columns: ["matter_id"]
            isOneToOne: false
            referencedRelation: "client_matters"
            referencedColumns: ["id"]
          },
        ]
      }
      matter_events: {
        Row: {
          created_at: string
          id: string
          kind: string
          location: string
          matter_id: string
          notes: string
          starts_at: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind?: string
          location?: string
          matter_id: string
          notes?: string
          starts_at: string
          title: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          location?: string
          matter_id?: string
          notes?: string
          starts_at?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "matter_events_matter_id_fkey"
            columns: ["matter_id"]
            isOneToOne: false
            referencedRelation: "client_matters"
            referencedColumns: ["id"]
          },
        ]
      }
      matter_messages: {
        Row: {
          body: string
          created_at: string
          id: string
          matter_id: string
          sender_id: string
          sender_is_firm: boolean
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          matter_id: string
          sender_id: string
          sender_is_firm?: boolean
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          matter_id?: string
          sender_id?: string
          sender_is_firm?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "matter_messages_matter_id_fkey"
            columns: ["matter_id"]
            isOneToOne: false
            referencedRelation: "client_matters"
            referencedColumns: ["id"]
          },
        ]
      }
      matter_updates: {
        Row: {
          created_at: string
          id: string
          matter_id: string
          message: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          matter_id: string
          message: string
        }
        Update: {
          created_at?: string
          id?: string
          matter_id?: string
          message?: string
        }
        Relationships: [
          {
            foreignKeyName: "matter_updates_matter_id_fkey"
            columns: ["matter_id"]
            isOneToOne: false
            referencedRelation: "client_matters"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_areas: {
        Row: {
          created_at: string
          experience: string[]
          id: string
          key_services: NonNullable<Json>
          overview: string
          slug: string
          sort_order: number
          tagline: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          experience?: string[]
          id?: string
          key_services?: NonNullable<Json>
          overview?: string
          slug: string
          sort_order?: number
          tagline?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          experience?: string[]
          id?: string
          key_services?: NonNullable<Json>
          overview?: string
          slug?: string
          sort_order?: number
          tagline?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          full_name: string
          id: string
          phone: string
        }
        ComputedFields: never
        Insert: {
          full_name?: string
          id: string
          phone?: string
        }
        Update: {
          full_name?: string
          id?: string
          phone?: string
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          author_about: string
          author_industry: string
          author_organisation: string
          category: string
          city: string
          created_at: string
          full_story: string[]
          id: string
          matter_outcome: string
          matter_service: string
          matter_year: string
          name: string
          quote: string
          role: string
          slug: string
          stars: number
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_about?: string
          author_industry?: string
          author_organisation?: string
          category: string
          city?: string
          created_at?: string
          full_story?: string[]
          id?: string
          matter_outcome?: string
          matter_service?: string
          matter_year?: string
          name: string
          quote: string
          role?: string
          slug: string
          stars?: number
          status?: string
          updated_at?: string
        }
        Update: {
          author_about?: string
          author_industry?: string
          author_organisation?: string
          category?: string
          city?: string
          created_at?: string
          full_story?: string[]
          id?: string
          matter_outcome?: string
          matter_service?: string
          matter_year?: string
          name?: string
          quote?: string
          role?: string
          slug?: string
          stars?: number
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_access_matter: { Args: { _matter_id: string }; Returns: boolean }
      claim_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_matter_client: { Args: { _matter_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
