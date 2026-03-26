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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      articles: {
        Row: {
          abstract_en: string
          abstract_pt: string
          affiliations: string[]
          authors: string[]
          conclusion_en: string
          conclusion_pt: string
          created_at: string
          id: number
          impact_area_en: string
          impact_area_pt: string
          instruments_en: string[]
          instruments_pt: string[]
          issue: number
          key_findings_en: string[]
          key_findings_pt: string[]
          language: string
          limitations_en: string
          limitations_pt: string
          main_results_en: string
          main_results_pt: string
          methodology_detail_en: string
          methodology_detail_pt: string
          methodology_en: string
          methodology_pt: string
          objectives_en: string[]
          objectives_pt: string[]
          pages: string
          recommendations_en: string
          recommendations_pt: string
          references: string[]
          result_type: string
          sample_detail_en: string
          sample_detail_pt: string
          sample_type_en: string
          sample_type_pt: string
          subtitle_en: string
          subtitle_pt: string
          tags_en: string[]
          tags_pt: string[]
          title_en: string
          title_pt: string
          updated_at: string
          year: number
        }
        Insert: {
          abstract_en?: string
          abstract_pt?: string
          affiliations?: string[]
          authors?: string[]
          conclusion_en?: string
          conclusion_pt?: string
          created_at?: string
          id: number
          impact_area_en?: string
          impact_area_pt?: string
          instruments_en?: string[]
          instruments_pt?: string[]
          issue: number
          key_findings_en?: string[]
          key_findings_pt?: string[]
          language: string
          limitations_en?: string
          limitations_pt?: string
          main_results_en?: string
          main_results_pt?: string
          methodology_detail_en?: string
          methodology_detail_pt?: string
          methodology_en?: string
          methodology_pt?: string
          objectives_en?: string[]
          objectives_pt?: string[]
          pages?: string
          recommendations_en?: string
          recommendations_pt?: string
          references?: string[]
          result_type: string
          sample_detail_en?: string
          sample_detail_pt?: string
          sample_type_en?: string
          sample_type_pt?: string
          subtitle_en?: string
          subtitle_pt?: string
          tags_en?: string[]
          tags_pt?: string[]
          title_en?: string
          title_pt?: string
          updated_at?: string
          year: number
        }
        Update: {
          abstract_en?: string
          abstract_pt?: string
          affiliations?: string[]
          authors?: string[]
          conclusion_en?: string
          conclusion_pt?: string
          created_at?: string
          id?: number
          impact_area_en?: string
          impact_area_pt?: string
          instruments_en?: string[]
          instruments_pt?: string[]
          issue?: number
          key_findings_en?: string[]
          key_findings_pt?: string[]
          language?: string
          limitations_en?: string
          limitations_pt?: string
          main_results_en?: string
          main_results_pt?: string
          methodology_detail_en?: string
          methodology_detail_pt?: string
          methodology_en?: string
          methodology_pt?: string
          objectives_en?: string[]
          objectives_pt?: string[]
          pages?: string
          recommendations_en?: string
          recommendations_pt?: string
          references?: string[]
          result_type?: string
          sample_detail_en?: string
          sample_detail_pt?: string
          sample_type_en?: string
          sample_type_pt?: string
          subtitle_en?: string
          subtitle_pt?: string
          tags_en?: string[]
          tags_pt?: string[]
          title_en?: string
          title_pt?: string
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      events: {
        Row: {
          created_at: string
          description_en: string
          description_pt: string
          end_date: string | null
          event_date: string
          external_url: string | null
          id: string
          location: string
          region: string
          status: string
          title_en: string
          title_pt: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description_en?: string
          description_pt?: string
          end_date?: string | null
          event_date: string
          external_url?: string | null
          id?: string
          location?: string
          region?: string
          status?: string
          title_en?: string
          title_pt?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description_en?: string
          description_pt?: string
          end_date?: string | null
          event_date?: string
          external_url?: string | null
          id?: string
          location?: string
          region?: string
          status?: string
          title_en?: string
          title_pt?: string
          updated_at?: string
        }
        Relationships: []
      }
      issues_meta: {
        Row: {
          issn: string
          issue: number
          pages: number
          total_articles: number
          year: number
        }
        Insert: {
          issn: string
          issue: number
          pages: number
          total_articles: number
          year: number
        }
        Update: {
          issn?: string
          issue?: number
          pages?: number
          total_articles?: number
          year?: number
        }
        Relationships: []
      }
      resources: {
        Row: {
          category: string
          created_at: string
          description: string
          file_size: string | null
          id: string
          sort_order: number
          thumbnail_url: string | null
          title: string
          type: string
          updated_at: string
          url: string
        }
        Insert: {
          category?: string
          created_at?: string
          description?: string
          file_size?: string | null
          id?: string
          sort_order?: number
          thumbnail_url?: string | null
          title: string
          type: string
          updated_at?: string
          url: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string
          file_size?: string | null
          id?: string
          sort_order?: number
          thumbnail_url?: string | null
          title?: string
          type?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
