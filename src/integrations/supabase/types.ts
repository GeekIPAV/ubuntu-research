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
      acoes_formacao: {
        Row: {
          categoria: string
          created_at: string
          data_acao: string | null
          entidade_id: string | null
          estado_inscricoes: string
          id: string
          notion_id: string | null
          titulo: string
          updated_at: string
        }
        Insert: {
          categoria?: string
          created_at?: string
          data_acao?: string | null
          entidade_id?: string | null
          estado_inscricoes?: string
          id?: string
          notion_id?: string | null
          titulo?: string
          updated_at?: string
        }
        Update: {
          categoria?: string
          created_at?: string
          data_acao?: string | null
          entidade_id?: string | null
          estado_inscricoes?: string
          id?: string
          notion_id?: string | null
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "acoes_formacao_entidade_id_fkey"
            columns: ["entidade_id"]
            isOneToOne: false
            referencedRelation: "notion_entities"
            referencedColumns: ["id"]
          },
        ]
      }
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
      certificates: {
        Row: {
          course_id: string
          id: string
          issued_at: string
          pdf_url: string
          user_id: string
        }
        Insert: {
          course_id: string
          id?: string
          issued_at?: string
          pdf_url?: string
          user_id: string
        }
        Update: {
          course_id?: string
          id?: string
          issued_at?: string
          pdf_url?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "certificates_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      component_permissions: {
        Row: {
          component_group: string
          component_key: string
          component_label_en: string
          component_label_pt: string
          created_at: string
          id: string
          is_visible: boolean
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string
        }
        Insert: {
          component_group?: string
          component_key: string
          component_label_en?: string
          component_label_pt?: string
          created_at?: string
          id?: string
          is_visible?: boolean
          role: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Update: {
          component_group?: string
          component_key?: string
          component_label_en?: string
          component_label_pt?: string
          created_at?: string
          id?: string
          is_visible?: boolean
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Relationships: []
      }
      course_enrollments: {
        Row: {
          course_id: string
          enrolled_at: string
          id: string
          user_id: string
        }
        Insert: {
          course_id: string
          enrolled_at?: string
          id?: string
          user_id: string
        }
        Update: {
          course_id?: string
          enrolled_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_enrollments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      course_modules: {
        Row: {
          course_id: string
          created_at: string
          description_en: string
          description_pt: string
          id: string
          sort_order: number
          title_en: string
          title_pt: string
          updated_at: string
          video_url: string | null
        }
        Insert: {
          course_id: string
          created_at?: string
          description_en?: string
          description_pt?: string
          id?: string
          sort_order?: number
          title_en?: string
          title_pt?: string
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          course_id?: string
          created_at?: string
          description_en?: string
          description_pt?: string
          id?: string
          sort_order?: number
          title_en?: string
          title_pt?: string
          updated_at?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_modules_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          created_at: string
          description_en: string
          description_pt: string
          id: string
          price_cents: number
          published: boolean
          sort_order: number
          stripe_price_id: string | null
          thumbnail_url: string | null
          title_en: string
          title_pt: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description_en?: string
          description_pt?: string
          id?: string
          price_cents?: number
          published?: boolean
          sort_order?: number
          stripe_price_id?: string | null
          thumbnail_url?: string | null
          title_en?: string
          title_pt?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description_en?: string
          description_pt?: string
          id?: string
          price_cents?: number
          published?: boolean
          sort_order?: number
          stripe_price_id?: string | null
          thumbnail_url?: string | null
          title_en?: string
          title_pt?: string
          updated_at?: string
        }
        Relationships: []
      }
      dashboard_templates: {
        Row: {
          created_at: string
          id: string
          position: number
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string
          widget_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          position?: number
          role: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          widget_id: string
        }
        Update: {
          created_at?: string
          id?: string
          position?: number
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          widget_id?: string
        }
        Relationships: []
      }
      enrollments: {
        Row: {
          created_at: string
          id: string
          notion_entity_id: string | null
          notion_program_id: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          notion_entity_id?: string | null
          notion_program_id: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          notion_entity_id?: string | null
          notion_program_id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      events: {
        Row: {
          agenda_items: Json | null
          cover_image_url: string | null
          created_at: string
          description_en: string
          description_pt: string
          end_date: string | null
          event_date: string
          external_url: string | null
          id: string
          location: string
          partners: Json | null
          region: string
          registration_url: string | null
          speakers: Json | null
          status: string
          title_en: string
          title_pt: string
          updated_at: string
        }
        Insert: {
          agenda_items?: Json | null
          cover_image_url?: string | null
          created_at?: string
          description_en?: string
          description_pt?: string
          end_date?: string | null
          event_date: string
          external_url?: string | null
          id?: string
          location?: string
          partners?: Json | null
          region?: string
          registration_url?: string | null
          speakers?: Json | null
          status?: string
          title_en?: string
          title_pt?: string
          updated_at?: string
        }
        Update: {
          agenda_items?: Json | null
          cover_image_url?: string | null
          created_at?: string
          description_en?: string
          description_pt?: string
          end_date?: string | null
          event_date?: string
          external_url?: string | null
          id?: string
          location?: string
          partners?: Json | null
          region?: string
          registration_url?: string | null
          speakers?: Json | null
          status?: string
          title_en?: string
          title_pt?: string
          updated_at?: string
        }
        Relationships: []
      }
      inscricoes_formacao: {
        Row: {
          acao_id: string
          estado: string
          id: string
          inscrito_em: string
          user_id: string
        }
        Insert: {
          acao_id: string
          estado?: string
          id?: string
          inscrito_em?: string
          user_id: string
        }
        Update: {
          acao_id?: string
          estado?: string
          id?: string
          inscrito_em?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "inscricoes_formacao_acao_id_fkey"
            columns: ["acao_id"]
            isOneToOne: false
            referencedRelation: "acoes_formacao"
            referencedColumns: ["id"]
          },
        ]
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
      library: {
        Row: {
          authors: string[]
          category: string
          cover_image_url: string | null
          created_at: string
          description_en: string
          description_pt: string
          external_url: string | null
          id: string
          isbn: string | null
          language: string
          publisher: string
          sort_order: number
          tags: string[]
          title: string
          type: string
          updated_at: string
          year: number
        }
        Insert: {
          authors?: string[]
          category?: string
          cover_image_url?: string | null
          created_at?: string
          description_en?: string
          description_pt?: string
          external_url?: string | null
          id?: string
          isbn?: string | null
          language?: string
          publisher?: string
          sort_order?: number
          tags?: string[]
          title: string
          type?: string
          updated_at?: string
          year?: number
        }
        Update: {
          authors?: string[]
          category?: string
          cover_image_url?: string | null
          created_at?: string
          description_en?: string
          description_pt?: string
          external_url?: string | null
          id?: string
          isbn?: string | null
          language?: string
          publisher?: string
          sort_order?: number
          tags?: string[]
          title?: string
          type?: string
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      module_lessons: {
        Row: {
          content_en: string
          content_pt: string
          created_at: string
          duration_minutes: number
          id: string
          module_id: string
          sort_order: number
          title_en: string
          title_pt: string
          updated_at: string
          video_url: string | null
        }
        Insert: {
          content_en?: string
          content_pt?: string
          created_at?: string
          duration_minutes?: number
          id?: string
          module_id: string
          sort_order?: number
          title_en?: string
          title_pt?: string
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          content_en?: string
          content_pt?: string
          created_at?: string
          duration_minutes?: number
          id?: string
          module_id?: string
          sort_order?: number
          title_en?: string
          title_pt?: string
          updated_at?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "module_lessons_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      module_quizzes: {
        Row: {
          correct_option_index: number
          created_at: string
          id: string
          module_id: string
          options_en: string[]
          options_pt: string[]
          question_en: string
          question_pt: string
          sort_order: number
        }
        Insert: {
          correct_option_index?: number
          created_at?: string
          id?: string
          module_id: string
          options_en?: string[]
          options_pt?: string[]
          question_en?: string
          question_pt?: string
          sort_order?: number
        }
        Update: {
          correct_option_index?: number
          created_at?: string
          id?: string
          module_id?: string
          options_en?: string[]
          options_pt?: string[]
          question_en?: string
          question_pt?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "module_quizzes_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      module_resources: {
        Row: {
          created_at: string
          file_type: string
          file_url: string
          id: string
          module_id: string
          sort_order: number
          title: string
        }
        Insert: {
          created_at?: string
          file_type?: string
          file_url?: string
          id?: string
          module_id: string
          sort_order?: number
          title?: string
        }
        Update: {
          created_at?: string
          file_type?: string
          file_url?: string
          id?: string
          module_id?: string
          sort_order?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "module_resources_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      notion_entities: {
        Row: {
          country: string
          created_at: string
          estado: string
          id: string
          logo_url: string | null
          name: string
          synced_at: string
          type: string
          updated_at: string
        }
        Insert: {
          country?: string
          created_at?: string
          estado?: string
          id: string
          logo_url?: string | null
          name?: string
          synced_at?: string
          type?: string
          updated_at?: string
        }
        Update: {
          country?: string
          created_at?: string
          estado?: string
          id?: string
          logo_url?: string | null
          name?: string
          synced_at?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      notion_programs: {
        Row: {
          cover_url: string | null
          created_at: string
          description_en: string
          description_pt: string
          end_date: string | null
          id: string
          location: string
          start_date: string | null
          status: string
          synced_at: string
          title_en: string
          title_pt: string
          updated_at: string
        }
        Insert: {
          cover_url?: string | null
          created_at?: string
          description_en?: string
          description_pt?: string
          end_date?: string | null
          id: string
          location?: string
          start_date?: string | null
          status?: string
          synced_at?: string
          title_en?: string
          title_pt?: string
          updated_at?: string
        }
        Update: {
          cover_url?: string | null
          created_at?: string
          description_en?: string
          description_pt?: string
          end_date?: string | null
          id?: string
          location?: string
          start_date?: string | null
          status?: string
          synced_at?: string
          title_en?: string
          title_pt?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          address: string
          avatar_url: string | null
          birth_date: string | null
          city: string
          codigo_postal_cp3: string | null
          codigo_postal_cp4: string | null
          concelho_nascimento: string | null
          concelho_residencia: string | null
          consentimento_dados: boolean
          country: string
          created_at: string
          doc_id_numero: string | null
          doc_id_tipo: string | null
          doc_id_validade: string | null
          full_name: string
          genero: string | null
          id: string
          instituicao_trabalho: string | null
          nif: string
          nivel_escolaridade: string | null
          organization: string
          pais_nacionalidade: string | null
          pais_origem: string | null
          phone: string
          postal_code: string
          primeiros_nomes: string | null
          profissao: string | null
          ultimos_nomes: string | null
          updated_at: string
        }
        Insert: {
          address?: string
          avatar_url?: string | null
          birth_date?: string | null
          city?: string
          codigo_postal_cp3?: string | null
          codigo_postal_cp4?: string | null
          concelho_nascimento?: string | null
          concelho_residencia?: string | null
          consentimento_dados?: boolean
          country?: string
          created_at?: string
          doc_id_numero?: string | null
          doc_id_tipo?: string | null
          doc_id_validade?: string | null
          full_name?: string
          genero?: string | null
          id: string
          instituicao_trabalho?: string | null
          nif?: string
          nivel_escolaridade?: string | null
          organization?: string
          pais_nacionalidade?: string | null
          pais_origem?: string | null
          phone?: string
          postal_code?: string
          primeiros_nomes?: string | null
          profissao?: string | null
          ultimos_nomes?: string | null
          updated_at?: string
        }
        Update: {
          address?: string
          avatar_url?: string | null
          birth_date?: string | null
          city?: string
          codigo_postal_cp3?: string | null
          codigo_postal_cp4?: string | null
          concelho_nascimento?: string | null
          concelho_residencia?: string | null
          consentimento_dados?: boolean
          country?: string
          created_at?: string
          doc_id_numero?: string | null
          doc_id_tipo?: string | null
          doc_id_validade?: string | null
          full_name?: string
          genero?: string | null
          id?: string
          instituicao_trabalho?: string | null
          nif?: string
          nivel_escolaridade?: string | null
          organization?: string
          pais_nacionalidade?: string | null
          pais_origem?: string | null
          phone?: string
          postal_code?: string
          primeiros_nomes?: string | null
          profissao?: string | null
          ultimos_nomes?: string | null
          updated_at?: string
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
      route_permissions: {
        Row: {
          created_at: string
          icon: string
          id: string
          is_granted: boolean
          role: Database["public"]["Enums"]["app_role"]
          route_group: string
          route_label_en: string
          route_label_pt: string
          route_path: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          icon?: string
          id?: string
          is_granted?: boolean
          role: Database["public"]["Enums"]["app_role"]
          route_group?: string
          route_label_en?: string
          route_label_pt?: string
          route_path: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          icon?: string
          id?: string
          is_granted?: boolean
          role?: Database["public"]["Enums"]["app_role"]
          route_group?: string
          route_label_en?: string
          route_label_pt?: string
          route_path?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      site_content: {
        Row: {
          content_en: string
          content_key: string
          content_pt: string
          id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          content_en?: string
          content_key: string
          content_pt?: string
          id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          content_en?: string
          content_key?: string
          content_pt?: string
          id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      user_lesson_progress: {
        Row: {
          completed_at: string
          id: string
          lesson_id: string
          user_id: string
        }
        Insert: {
          completed_at?: string
          id?: string
          lesson_id: string
          user_id: string
        }
        Update: {
          completed_at?: string
          id?: string
          lesson_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "module_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      user_quiz_results: {
        Row: {
          completed_at: string
          correct: boolean
          id: string
          quiz_id: string
          selected_option: number
          user_id: string
        }
        Insert: {
          completed_at?: string
          correct?: boolean
          id?: string
          quiz_id: string
          selected_option: number
          user_id: string
        }
        Update: {
          completed_at?: string
          correct?: boolean
          id?: string
          quiz_id?: string
          selected_option?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_quiz_results_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "module_quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_widget_positions: {
        Row: {
          id: string
          position: number
          updated_at: string
          user_id: string
          widget_id: string
        }
        Insert: {
          id?: string
          position?: number
          updated_at?: string
          user_id: string
          widget_id: string
        }
        Update: {
          id?: string
          position?: number
          updated_at?: string
          user_id?: string
          widget_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "gestor" | "formador" | "participante"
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
    Enums: {
      app_role: ["admin", "gestor", "formador", "participante"],
    },
  },
} as const
