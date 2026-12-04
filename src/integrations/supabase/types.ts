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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      allergens: {
        Row: {
          code: string
          created_at: string
          id: string
          label: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          label: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          label?: string
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string
          entity_id: string | null
          entity_type: string
          id: string
          ip_address: string | null
          new_values: Json | null
          old_values: Json | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          entity_id?: string | null
          entity_type: string
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          old_values?: Json | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          entity_id?: string | null
          entity_type?: string
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          old_values?: Json | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      cold_rooms: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          name: string
          temp_max: number
          temp_min: number
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          temp_max: number
          temp_min: number
          type?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          temp_max?: number
          temp_min?: number
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      control_records: {
        Row: {
          allergenes_conformes: boolean | null
          allergenes_notes: string | null
          control_point_code: Database["public"]["Enums"]["control_point_code"]
          corps_etranger_detecte: boolean | null
          created_at: string
          dlc_conforme: boolean | null
          dlc_date: string | null
          dlc_notes: string | null
          id: string
          integrite_conforme: boolean | null
          integrite_notes: string | null
          lot_number: string | null
          notes: string | null
          operator_id: string
          order_id: string | null
          photos: string[] | null
          product: string | null
          raw_material_id: string | null
          status: Database["public"]["Enums"]["control_status"]
          supplier: string | null
          temperature: number | null
          temperature_conforme: boolean | null
          timestamp: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allergenes_conformes?: boolean | null
          allergenes_notes?: string | null
          control_point_code: Database["public"]["Enums"]["control_point_code"]
          corps_etranger_detecte?: boolean | null
          created_at?: string
          dlc_conforme?: boolean | null
          dlc_date?: string | null
          dlc_notes?: string | null
          id?: string
          integrite_conforme?: boolean | null
          integrite_notes?: string | null
          lot_number?: string | null
          notes?: string | null
          operator_id: string
          order_id?: string | null
          photos?: string[] | null
          product?: string | null
          raw_material_id?: string | null
          status?: Database["public"]["Enums"]["control_status"]
          supplier?: string | null
          temperature?: number | null
          temperature_conforme?: boolean | null
          timestamp?: string
          updated_at?: string
        }
        Update: {
          allergenes_conformes?: boolean | null
          allergenes_notes?: string | null
          control_point_code?: Database["public"]["Enums"]["control_point_code"]
          corps_etranger_detecte?: boolean | null
          created_at?: string
          dlc_conforme?: boolean | null
          dlc_date?: string | null
          dlc_notes?: string | null
          id?: string
          integrite_conforme?: boolean | null
          integrite_notes?: string | null
          lot_number?: string | null
          notes?: string | null
          operator_id?: string
          order_id?: string | null
          photos?: string[] | null
          product?: string | null
          raw_material_id?: string | null
          status?: Database["public"]["Enums"]["control_status"]
          supplier?: string | null
          temperature?: number | null
          temperature_conforme?: boolean | null
          timestamp?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "control_records_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "supplier_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "control_records_raw_material_id_fkey"
            columns: ["raw_material_id"]
            isOneToOne: false
            referencedRelation: "raw_materials"
            referencedColumns: ["id"]
          },
        ]
      }
      employees: {
        Row: {
          badge_id: string | null
          created_at: string
          email: string | null
          full_name: string
          hire_date: string | null
          id: string
          is_active: boolean
          photo_url: string | null
          position: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          badge_id?: string | null
          created_at?: string
          email?: string | null
          full_name: string
          hire_date?: string | null
          id?: string
          is_active?: boolean
          photo_url?: string | null
          position?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          badge_id?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          hire_date?: string | null
          id?: string
          is_active?: boolean
          photo_url?: string | null
          position?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      inco_change_logs: {
        Row: {
          action: string
          allergens_removed: string[] | null
          created_at: string
          html_after: string | null
          html_before: string | null
          id: string
          product_sheet_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          allergens_removed?: string[] | null
          created_at?: string
          html_after?: string | null
          html_before?: string | null
          id?: string
          product_sheet_id?: string | null
          user_id: string
        }
        Update: {
          action?: string
          allergens_removed?: string[] | null
          created_at?: string
          html_after?: string | null
          html_before?: string | null
          id?: string
          product_sheet_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "inco_change_logs_product_sheet_id_fkey"
            columns: ["product_sheet_id"]
            isOneToOne: false
            referencedRelation: "product_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      label_data: {
        Row: {
          carton_format: string | null
          cartons_per_layer: number | null
          cartons_per_pallet: number | null
          commercial_designation: string | null
          created_at: string
          id: string
          net_weight: number | null
          net_weight_unit: string | null
          pieces_per_carton: number | null
          product_image_url: string | null
          product_reference: string | null
          recipe_id: string
          storage_conditions: string | null
          thawing_instructions: string | null
          updated_at: string
          usage_instructions: string | null
        }
        ComputedFields: never
        Insert: {
          carton_format?: string | null
          cartons_per_layer?: number | null
          cartons_per_pallet?: number | null
          commercial_designation?: string | null
          created_at?: string
          id?: string
          net_weight?: number | null
          net_weight_unit?: string | null
          pieces_per_carton?: number | null
          product_image_url?: string | null
          product_reference?: string | null
          recipe_id: string
          storage_conditions?: string | null
          thawing_instructions?: string | null
          updated_at?: string
          usage_instructions?: string | null
        }
        Update: {
          carton_format?: string | null
          cartons_per_layer?: number | null
          cartons_per_pallet?: number | null
          commercial_designation?: string | null
          created_at?: string
          id?: string
          net_weight?: number | null
          net_weight_unit?: string | null
          pieces_per_carton?: number | null
          product_image_url?: string | null
          product_reference?: string | null
          recipe_id?: string
          storage_conditions?: string | null
          thawing_instructions?: string | null
          updated_at?: string
          usage_instructions?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "label_data_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: true
            referencedRelation: "recipe_baker_nutrition"
            referencedColumns: ["recipe_id"]
          },
          {
            foreignKeyName: "label_data_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: true
            referencedRelation: "recipe_nutrition"
            referencedColumns: ["recipe_id"]
          },
          {
            foreignKeyName: "label_data_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: true
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      label_templates: {
        Row: {
          active: boolean
          created_at: string
          id: string
          template_code: string
          template_name: string
          zpl_content: string | null
          zpl_filename: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          template_code: string
          template_name: string
          zpl_content?: string | null
          zpl_filename?: string | null
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          template_code?: string
          template_name?: string
          zpl_content?: string | null
          zpl_filename?: string | null
        }
        Relationships: []
      }
      metal_detector_audit_logs: {
        Row: {
          action: string
          control_id: string | null
          created_at: string
          deviation_id: string | null
          id: string
          new_values: Json | null
          old_values: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          control_id?: string | null
          created_at?: string
          deviation_id?: string | null
          id?: string
          new_values?: Json | null
          old_values?: Json | null
          user_id: string
        }
        Update: {
          action?: string
          control_id?: string | null
          created_at?: string
          deviation_id?: string | null
          id?: string
          new_values?: Json | null
          old_values?: Json | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "metal_detector_audit_logs_control_id_fkey"
            columns: ["control_id"]
            isOneToOne: false
            referencedRelation: "metal_detector_controls"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "metal_detector_audit_logs_deviation_id_fkey"
            columns: ["deviation_id"]
            isOneToOne: false
            referencedRelation: "metal_detector_deviations"
            referencedColumns: ["id"]
          },
        ]
      }
      metal_detector_controls: {
        Row: {
          calibration_date: string | null
          control_moment: string
          created_at: string
          id: string
          is_validated: boolean
          lot_number: string
          metal_detector_id: string
          notes: string | null
          operator_id: string
          product_reference: string
          production_blocked: boolean
          production_date: string
          production_line: string
          status: string
          supervisor_id: string | null
          test_kit_reference: string | null
          updated_at: string
          validated_at: string | null
        }
        ComputedFields: never
        Insert: {
          calibration_date?: string | null
          control_moment: string
          created_at?: string
          id?: string
          is_validated?: boolean
          lot_number: string
          metal_detector_id: string
          notes?: string | null
          operator_id: string
          product_reference: string
          production_blocked?: boolean
          production_date?: string
          production_line: string
          status?: string
          supervisor_id?: string | null
          test_kit_reference?: string | null
          updated_at?: string
          validated_at?: string | null
        }
        Update: {
          calibration_date?: string | null
          control_moment?: string
          created_at?: string
          id?: string
          is_validated?: boolean
          lot_number?: string
          metal_detector_id?: string
          notes?: string | null
          operator_id?: string
          product_reference?: string
          production_blocked?: boolean
          production_date?: string
          production_line?: string
          status?: string
          supervisor_id?: string | null
          test_kit_reference?: string | null
          updated_at?: string
          validated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "metal_detector_controls_metal_detector_id_fkey"
            columns: ["metal_detector_id"]
            isOneToOne: false
            referencedRelation: "metal_detectors"
            referencedColumns: ["id"]
          },
        ]
      }
      metal_detector_deviations: {
        Row: {
          cause_description: string
          control_id: string
          corrective_action: string
          created_at: string
          id: string
          product_decision: string
          release_justification: string | null
          retest_control_id: string | null
          supervisor_id: string
          supervisor_validated: boolean
          supervisor_validated_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cause_description: string
          control_id: string
          corrective_action: string
          created_at?: string
          id?: string
          product_decision: string
          release_justification?: string | null
          retest_control_id?: string | null
          supervisor_id: string
          supervisor_validated?: boolean
          supervisor_validated_at?: string | null
          updated_at?: string
        }
        Update: {
          cause_description?: string
          control_id?: string
          corrective_action?: string
          created_at?: string
          id?: string
          product_decision?: string
          release_justification?: string | null
          retest_control_id?: string | null
          supervisor_id?: string
          supervisor_validated?: boolean
          supervisor_validated_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "metal_detector_deviations_control_id_fkey"
            columns: ["control_id"]
            isOneToOne: false
            referencedRelation: "metal_detector_controls"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "metal_detector_deviations_retest_control_id_fkey"
            columns: ["retest_control_id"]
            isOneToOne: false
            referencedRelation: "metal_detector_controls"
            referencedColumns: ["id"]
          },
        ]
      }
      metal_detector_settings: {
        Row: {
          check_interval_hours: number
          id: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          check_interval_hours?: number
          id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          check_interval_hours?: number
          id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      metal_detector_test_configs: {
        Row: {
          created_at: string
          diameter_mm: number
          id: string
          is_active: boolean
          test_piece_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          diameter_mm: number
          id?: string
          is_active?: boolean
          test_piece_type: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          diameter_mm?: number
          id?: string
          is_active?: boolean
          test_piece_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      metal_detector_tests: {
        Row: {
          control_id: string
          created_at: string
          diameter_mm: number
          id: string
          result: string
          test_piece_type: string
          tested_at: string
        }
        ComputedFields: never
        Insert: {
          control_id: string
          created_at?: string
          diameter_mm: number
          id?: string
          result: string
          test_piece_type: string
          tested_at?: string
        }
        Update: {
          control_id?: string
          created_at?: string
          diameter_mm?: number
          id?: string
          result?: string
          test_piece_type?: string
          tested_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "metal_detector_tests_control_id_fkey"
            columns: ["control_id"]
            isOneToOne: false
            referencedRelation: "metal_detector_controls"
            referencedColumns: ["id"]
          },
        ]
      }
      metal_detectors: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          last_calibration_date: string | null
          name: string
          production_line: string
          serial_number: string | null
          test_kit_reference: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          last_calibration_date?: string | null
          name: string
          production_line: string
          serial_number?: string | null
          test_kit_reference?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          last_calibration_date?: string | null
          name?: string
          production_line?: string
          serial_number?: string | null
          test_kit_reference?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      nc_audit_logs: {
        Row: {
          action: string
          created_at: string
          id: string
          new_values: Json | null
          non_conformity_id: string
          old_values: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          new_values?: Json | null
          non_conformity_id: string
          old_values?: Json | null
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          new_values?: Json | null
          non_conformity_id?: string
          old_values?: Json | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "nc_audit_logs_non_conformity_id_fkey"
            columns: ["non_conformity_id"]
            isOneToOne: false
            referencedRelation: "non_conformities"
            referencedColumns: ["id"]
          },
        ]
      }
      non_conformities: {
        Row: {
          assigned_to: string | null
          control_point_code: Database["public"]["Enums"]["control_point_code"]
          control_record_id: string
          corrective_action: string | null
          corrective_action_date: string | null
          created_at: string
          description: string
          id: string
          photos: string[] | null
          preventive_action: string | null
          severity: Database["public"]["Enums"]["nc_severity"]
          status: Database["public"]["Enums"]["nc_status"]
          updated_at: string
          validated_at: string | null
          validated_by: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          control_point_code: Database["public"]["Enums"]["control_point_code"]
          control_record_id: string
          corrective_action?: string | null
          corrective_action_date?: string | null
          created_at?: string
          description: string
          id?: string
          photos?: string[] | null
          preventive_action?: string | null
          severity?: Database["public"]["Enums"]["nc_severity"]
          status?: Database["public"]["Enums"]["nc_status"]
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
        }
        Update: {
          assigned_to?: string | null
          control_point_code?: Database["public"]["Enums"]["control_point_code"]
          control_record_id?: string
          corrective_action?: string | null
          corrective_action_date?: string | null
          created_at?: string
          description?: string
          id?: string
          photos?: string[] | null
          preventive_action?: string | null
          severity?: Database["public"]["Enums"]["nc_severity"]
          status?: Database["public"]["Enums"]["nc_status"]
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "non_conformities_control_record_id_fkey"
            columns: ["control_record_id"]
            isOneToOne: false
            referencedRelation: "control_records"
            referencedColumns: ["id"]
          },
        ]
      }
      packaging_types: {
        Row: {
          active: boolean
          code: string
          created_at: string
          id: string
          label: string
          quantity: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          id?: string
          label: string
          quantity?: number
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          id?: string
          label?: string
          quantity?: number
        }
        Relationships: []
      }
      print_batch_items: {
        Row: {
          batch_id: string
          created_at: string
          ddm_override: string | null
          error_message: string | null
          id: string
          lot_override: string | null
          order_index: number
          printed_at: string | null
          product_id: string
          quantity: number
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          created_at?: string
          ddm_override?: string | null
          error_message?: string | null
          id?: string
          lot_override?: string | null
          order_index?: number
          printed_at?: string | null
          product_id: string
          quantity?: number
          status?: string
          updated_at?: string
        }
        Update: {
          batch_id?: string
          created_at?: string
          ddm_override?: string | null
          error_message?: string | null
          id?: string
          lot_override?: string | null
          order_index?: number
          printed_at?: string | null
          product_id?: string
          quantity?: number
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "print_batch_items_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "print_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      print_batches: {
        Row: {
          batch_number: string
          created_at: string
          created_by: string
          global_ddm: string | null
          global_lot: string | null
          id: string
          name: string | null
          printed_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          batch_number?: string
          created_at?: string
          created_by: string
          global_ddm?: string | null
          global_lot?: string | null
          id?: string
          name?: string | null
          printed_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          batch_number?: string
          created_at?: string
          created_by?: string
          global_ddm?: string | null
          global_lot?: string | null
          id?: string
          name?: string | null
          printed_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      print_favorites: {
        Row: {
          created_at: string
          id: string
          operator_id: string
          product_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          operator_id: string
          product_id: string
        }
        Update: {
          created_at?: string
          id?: string
          operator_id?: string
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "print_favorites_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "print_products"
            referencedColumns: ["id"]
          },
        ]
      }
      print_history: {
        Row: {
          ddm: string
          final_sku: string
          id: string
          lot_number: string
          old_code: string | null
          operator_id: string
          packaging: string
          printed_at: string
          product_id: string
          quantity: number
          sku_base: string
          slicing: string
          temperature: string
          template_name: string
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          ddm: string
          final_sku: string
          id?: string
          lot_number: string
          old_code?: string | null
          operator_id: string
          packaging: string
          printed_at?: string
          product_id: string
          quantity: number
          sku_base: string
          slicing: string
          temperature: string
          template_name: string
          variant_id?: string | null
        }
        Update: {
          ddm?: string
          final_sku?: string
          id?: string
          lot_number?: string
          old_code?: string | null
          operator_id?: string
          packaging?: string
          printed_at?: string
          product_id?: string
          quantity?: number
          sku_base?: string
          slicing?: string
          temperature?: string
          template_name?: string
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "print_history_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "product_sheet_packagings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "print_history_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "print_product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      print_jobs: {
        Row: {
          batch_id: string | null
          batch_item_id: string | null
          created_at: string
          error_message: string | null
          id: string
          operator_id: string
          print_method: string | null
          status: string
          zpl_payload: string | null
        }
        ComputedFields: never
        Insert: {
          batch_id?: string | null
          batch_item_id?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          operator_id: string
          print_method?: string | null
          status?: string
          zpl_payload?: string | null
        }
        Update: {
          batch_id?: string | null
          batch_item_id?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          operator_id?: string
          print_method?: string | null
          status?: string
          zpl_payload?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "print_jobs_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "print_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "print_jobs_batch_item_id_fkey"
            columns: ["batch_item_id"]
            isOneToOne: false
            referencedRelation: "print_batch_items"
            referencedColumns: ["id"]
          },
        ]
      }
      print_product_variants: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          packaging: string
          packaging_id: string | null
          product_id: string
          slicing: string
          temperature: string
          template_id: string | null
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          packaging: string
          packaging_id?: string | null
          product_id: string
          slicing: string
          temperature: string
          template_id?: string | null
          template_name: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          packaging?: string
          packaging_id?: string | null
          product_id?: string
          slicing?: string
          temperature?: string
          template_id?: string | null
          template_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "print_product_variants_packaging_id_fkey"
            columns: ["packaging_id"]
            isOneToOne: false
            referencedRelation: "packaging_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "print_product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "print_products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "print_product_variants_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "label_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      print_products: {
        Row: {
          active: boolean
          created_at: string
          family: string
          family_id: string | null
          id: string
          label: string
          old_code: string | null
          product_sheet_id: string | null
          recipe_id: string | null
          sku_base: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          family: string
          family_id?: string | null
          id?: string
          label: string
          old_code?: string | null
          product_sheet_id?: string | null
          recipe_id?: string | null
          sku_base: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          family?: string
          family_id?: string | null
          id?: string
          label?: string
          old_code?: string | null
          product_sheet_id?: string | null
          recipe_id?: string | null
          sku_base?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "print_products_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "product_families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "print_products_product_sheet_id_fkey"
            columns: ["product_sheet_id"]
            isOneToOne: false
            referencedRelation: "product_sheets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "print_products_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipe_baker_nutrition"
            referencedColumns: ["recipe_id"]
          },
          {
            foreignKeyName: "print_products_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipe_nutrition"
            referencedColumns: ["recipe_id"]
          },
          {
            foreignKeyName: "print_products_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      print_program_items: {
        Row: {
          created_at: string
          default_quantity: number
          id: string
          packaging_id: string | null
          print_order: number
          program_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          default_quantity?: number
          id?: string
          packaging_id?: string | null
          print_order?: number
          program_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          default_quantity?: number
          id?: string
          packaging_id?: string | null
          print_order?: number
          program_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "print_program_items_packaging_id_fkey"
            columns: ["packaging_id"]
            isOneToOne: false
            referencedRelation: "product_sheet_packagings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "print_program_items_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "print_programs"
            referencedColumns: ["id"]
          },
        ]
      }
      print_programs: {
        Row: {
          active: boolean
          created_at: string
          created_by: string
          customer_code: string | null
          customer_name: string | null
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          created_by: string
          customer_code?: string | null
          customer_name?: string | null
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          created_by?: string
          customer_code?: string | null
          customer_name?: string | null
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      product_families: {
        Row: {
          active: boolean
          code: string
          created_at: string
          id: string
          label: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          id?: string
          label: string
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          id?: string
          label?: string
        }
        Relationships: []
      }
      product_sheet_packagings: {
        Row: {
          active: boolean
          barcode_value: string | null
          carton_dimensions: string | null
          carton_weight: number | null
          cartons_per_layer: number | null
          created_at: string
          erp_code: string
          erp_label: string
          id: string
          in_print_catalog: boolean
          language: string
          layers_per_pallet: number | null
          packaging_code: string
          pieces_per_carton: number | null
          print_order: number
          product_sheet_id: string
          slicing_state: string
          temperature_state: string
          template_id: string | null
          translated_allergen_statement: string | null
          translated_at: string | null
          translated_ingredients_html: string | null
          translated_product_name: string | null
          translated_storage_instructions: string | null
          translated_thawing_instructions: string | null
          translated_traces_statement: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          barcode_value?: string | null
          carton_dimensions?: string | null
          carton_weight?: number | null
          cartons_per_layer?: number | null
          created_at?: string
          erp_code: string
          erp_label: string
          id?: string
          in_print_catalog?: boolean
          language?: string
          layers_per_pallet?: number | null
          packaging_code: string
          pieces_per_carton?: number | null
          print_order?: number
          product_sheet_id: string
          slicing_state?: string
          temperature_state?: string
          template_id?: string | null
          translated_allergen_statement?: string | null
          translated_at?: string | null
          translated_ingredients_html?: string | null
          translated_product_name?: string | null
          translated_storage_instructions?: string | null
          translated_thawing_instructions?: string | null
          translated_traces_statement?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          barcode_value?: string | null
          carton_dimensions?: string | null
          carton_weight?: number | null
          cartons_per_layer?: number | null
          created_at?: string
          erp_code?: string
          erp_label?: string
          id?: string
          in_print_catalog?: boolean
          language?: string
          layers_per_pallet?: number | null
          packaging_code?: string
          pieces_per_carton?: number | null
          print_order?: number
          product_sheet_id?: string
          slicing_state?: string
          temperature_state?: string
          template_id?: string | null
          translated_allergen_statement?: string | null
          translated_at?: string | null
          translated_ingredients_html?: string | null
          translated_product_name?: string | null
          translated_storage_instructions?: string | null
          translated_thawing_instructions?: string | null
          translated_traces_statement?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_sheet_packagings_product_sheet_id_fkey"
            columns: ["product_sheet_id"]
            isOneToOne: false
            referencedRelation: "product_sheets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_sheet_packagings_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "label_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      product_sheets: {
        Row: {
          allergen_statement: string | null
          carton_dimensions: string | null
          carton_weight: number | null
          cartons_per_layer: number | null
          created_at: string
          created_by: string | null
          description: string | null
          dlc_ddm_days: number | null
          dlc_ddm_type: string | null
          family_id: string | null
          id: string
          inco_html: string | null
          inco_html_original: string | null
          inco_status: string
          inco_validated_at: string | null
          inco_validated_by: string | null
          inco_validation_comment: string | null
          inco_version: number
          ingredients_declaration: string | null
          is_published: boolean
          layers_per_pallet: number | null
          net_weight: number | null
          net_weight_unit: string | null
          pieces_per_carton: number | null
          product_image_url: string | null
          product_name: string
          product_reference: string | null
          published_at: string | null
          quality_comment: string | null
          recipe_id: string
          shelf_life_days: number | null
          snapshot_allergens: Json | null
          snapshot_created_at: string | null
          snapshot_ingredients: Json | null
          snapshot_nutrition: Json | null
          snapshot_recipe_code: string | null
          snapshot_recipe_name: string | null
          storage_instructions: string | null
          thawing_instructions: string | null
          updated_at: string
          usage_instructions: string | null
          version: number
        }
        ComputedFields: never
        Insert: {
          allergen_statement?: string | null
          carton_dimensions?: string | null
          carton_weight?: number | null
          cartons_per_layer?: number | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          dlc_ddm_days?: number | null
          dlc_ddm_type?: string | null
          family_id?: string | null
          id?: string
          inco_html?: string | null
          inco_html_original?: string | null
          inco_status?: string
          inco_validated_at?: string | null
          inco_validated_by?: string | null
          inco_validation_comment?: string | null
          inco_version?: number
          ingredients_declaration?: string | null
          is_published?: boolean
          layers_per_pallet?: number | null
          net_weight?: number | null
          net_weight_unit?: string | null
          pieces_per_carton?: number | null
          product_image_url?: string | null
          product_name: string
          product_reference?: string | null
          published_at?: string | null
          quality_comment?: string | null
          recipe_id: string
          shelf_life_days?: number | null
          snapshot_allergens?: Json | null
          snapshot_created_at?: string | null
          snapshot_ingredients?: Json | null
          snapshot_nutrition?: Json | null
          snapshot_recipe_code?: string | null
          snapshot_recipe_name?: string | null
          storage_instructions?: string | null
          thawing_instructions?: string | null
          updated_at?: string
          usage_instructions?: string | null
          version?: number
        }
        Update: {
          allergen_statement?: string | null
          carton_dimensions?: string | null
          carton_weight?: number | null
          cartons_per_layer?: number | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          dlc_ddm_days?: number | null
          dlc_ddm_type?: string | null
          family_id?: string | null
          id?: string
          inco_html?: string | null
          inco_html_original?: string | null
          inco_status?: string
          inco_validated_at?: string | null
          inco_validated_by?: string | null
          inco_validation_comment?: string | null
          inco_version?: number
          ingredients_declaration?: string | null
          is_published?: boolean
          layers_per_pallet?: number | null
          net_weight?: number | null
          net_weight_unit?: string | null
          pieces_per_carton?: number | null
          product_image_url?: string | null
          product_name?: string
          product_reference?: string | null
          published_at?: string | null
          quality_comment?: string | null
          recipe_id?: string
          shelf_life_days?: number | null
          snapshot_allergens?: Json | null
          snapshot_created_at?: string | null
          snapshot_ingredients?: Json | null
          snapshot_nutrition?: Json | null
          snapshot_recipe_code?: string | null
          snapshot_recipe_name?: string | null
          storage_instructions?: string | null
          thawing_instructions?: string | null
          updated_at?: string
          usage_instructions?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "product_sheets_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "product_families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_sheets_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipe_baker_nutrition"
            referencedColumns: ["recipe_id"]
          },
          {
            foreignKeyName: "product_sheets_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipe_nutrition"
            referencedColumns: ["recipe_id"]
          },
          {
            foreignKeyName: "product_sheets_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      production_batch_shapings: {
        Row: {
          batch_id: string
          chariots: number
          created_at: string
          created_by: string | null
          id: string
          notes: string | null
          product_sheet_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          chariots?: number
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          product_sheet_id: string
          updated_at?: string
        }
        Update: {
          batch_id?: string
          chariots?: number
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          product_sheet_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_batch_shapings_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "production_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_batch_shapings_product_sheet_id_fkey"
            columns: ["product_sheet_id"]
            isOneToOne: false
            referencedRelation: "product_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      production_batches: {
        Row: {
          batch_number: number
          chariots: number | null
          comments: string | null
          created_at: string
          created_by: string | null
          dough_temperature: number | null
          id: string
          kneading_end: string | null
          kneading_start: string | null
          line_start: string | null
          oven_in: string | null
          oven_out: string | null
          plan_id: string
          production_end: string | null
          proofing_end: string | null
          proofing_start: string | null
          shaping_start: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          batch_number: number
          chariots?: number | null
          comments?: string | null
          created_at?: string
          created_by?: string | null
          dough_temperature?: number | null
          id?: string
          kneading_end?: string | null
          kneading_start?: string | null
          line_start?: string | null
          oven_in?: string | null
          oven_out?: string | null
          plan_id: string
          production_end?: string | null
          proofing_end?: string | null
          proofing_start?: string | null
          shaping_start?: string | null
          updated_at?: string
        }
        Update: {
          batch_number?: number
          chariots?: number | null
          comments?: string | null
          created_at?: string
          created_by?: string | null
          dough_temperature?: number | null
          id?: string
          kneading_end?: string | null
          kneading_start?: string | null
          line_start?: string | null
          oven_in?: string | null
          oven_out?: string | null
          plan_id?: string
          production_end?: string | null
          proofing_end?: string | null
          proofing_start?: string | null
          shaping_start?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_batches_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "production_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      production_journals: {
        Row: {
          chariots: number | null
          comments: string | null
          created_at: string
          created_by: string | null
          dough_temperature: number | null
          id: string
          kneading_end: string | null
          kneading_start: string | null
          line_start: string | null
          manager_name: string | null
          operator_name: string | null
          oven_in: string | null
          oven_out: string | null
          plan_id: string
          production_end: string | null
          proofing_end: string | null
          proofing_start: string | null
          recipe_id: string | null
          recipe_name: string
          shaping_start: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chariots?: number | null
          comments?: string | null
          created_at?: string
          created_by?: string | null
          dough_temperature?: number | null
          id?: string
          kneading_end?: string | null
          kneading_start?: string | null
          line_start?: string | null
          manager_name?: string | null
          operator_name?: string | null
          oven_in?: string | null
          oven_out?: string | null
          plan_id: string
          production_end?: string | null
          proofing_end?: string | null
          proofing_start?: string | null
          recipe_id?: string | null
          recipe_name: string
          shaping_start?: string | null
          updated_at?: string
        }
        Update: {
          chariots?: number | null
          comments?: string | null
          created_at?: string
          created_by?: string | null
          dough_temperature?: number | null
          id?: string
          kneading_end?: string | null
          kneading_start?: string | null
          line_start?: string | null
          manager_name?: string | null
          operator_name?: string | null
          oven_in?: string | null
          oven_out?: string | null
          plan_id?: string
          production_end?: string | null
          proofing_end?: string | null
          proofing_start?: string | null
          recipe_id?: string | null
          recipe_name?: string
          shaping_start?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_journals_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: true
            referencedRelation: "production_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_journals_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipe_baker_nutrition"
            referencedColumns: ["recipe_id"]
          },
          {
            foreignKeyName: "production_journals_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipe_nutrition"
            referencedColumns: ["recipe_id"]
          },
          {
            foreignKeyName: "production_journals_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      production_plans: {
        Row: {
          chariots: number
          completed_at: string | null
          created_at: string
          created_by: string | null
          id: string
          manager_name: string | null
          observations: string | null
          operator_name: string | null
          priority: Database["public"]["Enums"]["production_priority"]
          production_date: string
          quantity_total: number | null
          quantity_unit: string
          recipe_id: string | null
          recipe_name: string
          scheduled_time: string
          started_at: string | null
          status: Database["public"]["Enums"]["production_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chariots?: number
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          manager_name?: string | null
          observations?: string | null
          operator_name?: string | null
          priority?: Database["public"]["Enums"]["production_priority"]
          production_date?: string
          quantity_total?: number | null
          quantity_unit?: string
          recipe_id?: string | null
          recipe_name: string
          scheduled_time: string
          started_at?: string | null
          status?: Database["public"]["Enums"]["production_status"]
          updated_at?: string
        }
        Update: {
          chariots?: number
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          manager_name?: string | null
          observations?: string | null
          operator_name?: string | null
          priority?: Database["public"]["Enums"]["production_priority"]
          production_date?: string
          quantity_total?: number | null
          quantity_unit?: string
          recipe_id?: string | null
          recipe_name?: string
          scheduled_time?: string
          started_at?: string | null
          status?: Database["public"]["Enums"]["production_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_plans_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipe_baker_nutrition"
            referencedColumns: ["recipe_id"]
          },
          {
            foreignKeyName: "production_plans_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipe_nutrition"
            referencedColumns: ["recipe_id"]
          },
          {
            foreignKeyName: "production_plans_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          badge_id: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          is_active: boolean
          last_sign_in_at: string | null
          photo_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          badge_id?: string | null
          created_at?: string
          email: string
          full_name: string
          id: string
          is_active?: boolean
          last_sign_in_at?: string | null
          photo_url?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          badge_id?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          is_active?: boolean
          last_sign_in_at?: string | null
          photo_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      raw_materials: {
        Row: {
          allergens: string[] | null
          allergens_secondary: string[] | null
          carbohydrates: number | null
          category: string | null
          composition: string | null
          created_at: string
          density: number | null
          description: string | null
          energy_kcal: number | null
          energy_kj: number | null
          fat: number | null
          fds_url: string | null
          fiber: number | null
          id: string
          inco_name: string | null
          internal_comment: string | null
          is_active: boolean
          name: string
          order_unit: string | null
          price: number | null
          price_unit: string | null
          protein: number | null
          purchase_price: number | null
          purchase_unit: string | null
          requires_cold_storage: boolean
          requires_dlc_check: boolean
          salt: number | null
          saturated_fat: number | null
          storage_temp_max: number | null
          storage_temp_min: number | null
          sugars: number | null
          supplier_id: string | null
          supplier_reference: string | null
          type: string | null
          type_produit: string
          unit: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allergens?: string[] | null
          allergens_secondary?: string[] | null
          carbohydrates?: number | null
          category?: string | null
          composition?: string | null
          created_at?: string
          density?: number | null
          description?: string | null
          energy_kcal?: number | null
          energy_kj?: number | null
          fat?: number | null
          fds_url?: string | null
          fiber?: number | null
          id?: string
          inco_name?: string | null
          internal_comment?: string | null
          is_active?: boolean
          name: string
          order_unit?: string | null
          price?: number | null
          price_unit?: string | null
          protein?: number | null
          purchase_price?: number | null
          purchase_unit?: string | null
          requires_cold_storage?: boolean
          requires_dlc_check?: boolean
          salt?: number | null
          saturated_fat?: number | null
          storage_temp_max?: number | null
          storage_temp_min?: number | null
          sugars?: number | null
          supplier_id?: string | null
          supplier_reference?: string | null
          type?: string | null
          type_produit?: string
          unit?: string | null
          updated_at?: string
        }
        Update: {
          allergens?: string[] | null
          allergens_secondary?: string[] | null
          carbohydrates?: number | null
          category?: string | null
          composition?: string | null
          created_at?: string
          density?: number | null
          description?: string | null
          energy_kcal?: number | null
          energy_kj?: number | null
          fat?: number | null
          fds_url?: string | null
          fiber?: number | null
          id?: string
          inco_name?: string | null
          internal_comment?: string | null
          is_active?: boolean
          name?: string
          order_unit?: string | null
          price?: number | null
          price_unit?: string | null
          protein?: number | null
          purchase_price?: number | null
          purchase_unit?: string | null
          requires_cold_storage?: boolean
          requires_dlc_check?: boolean
          salt?: number | null
          saturated_fat?: number | null
          storage_temp_max?: number | null
          storage_temp_min?: number | null
          sugars?: number | null
          supplier_id?: string | null
          supplier_reference?: string | null
          type?: string | null
          type_produit?: string
          unit?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "raw_materials_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      rd_trial_ingredients: {
        Row: {
          baker_percentage: number | null
          created_at: string
          id: string
          ingredient_name: string
          observations: string | null
          order_index: number
          quantity: number
          raw_material_id: string | null
          trial_id: string
          unit: string
        }
        ComputedFields: never
        Insert: {
          baker_percentage?: number | null
          created_at?: string
          id?: string
          ingredient_name: string
          observations?: string | null
          order_index?: number
          quantity?: number
          raw_material_id?: string | null
          trial_id: string
          unit?: string
        }
        Update: {
          baker_percentage?: number | null
          created_at?: string
          id?: string
          ingredient_name?: string
          observations?: string | null
          order_index?: number
          quantity?: number
          raw_material_id?: string | null
          trial_id?: string
          unit?: string
        }
        Relationships: [
          {
            foreignKeyName: "rd_trial_ingredients_raw_material_id_fkey"
            columns: ["raw_material_id"]
            isOneToOne: false
            referencedRelation: "raw_materials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rd_trial_ingredients_trial_id_fkey"
            columns: ["trial_id"]
            isOneToOne: false
            referencedRelation: "rd_trials"
            referencedColumns: ["id"]
          },
        ]
      }
      rd_trial_journal: {
        Row: {
          author_id: string | null
          author_name: string | null
          comment: string
          created_at: string
          entry_time: string
          id: string
          trial_id: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          author_name?: string | null
          comment: string
          created_at?: string
          entry_time?: string
          id?: string
          trial_id: string
        }
        Update: {
          author_id?: string | null
          author_name?: string | null
          comment?: string
          created_at?: string
          entry_time?: string
          id?: string
          trial_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rd_trial_journal_trial_id_fkey"
            columns: ["trial_id"]
            isOneToOne: false
            referencedRelation: "rd_trials"
            referencedColumns: ["id"]
          },
        ]
      }
      rd_trial_rabats: {
        Row: {
          created_at: string
          id: string
          observation: string | null
          order_index: number
          rabat_time: string | null
          rabat_type: string | null
          trial_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          observation?: string | null
          order_index?: number
          rabat_time?: string | null
          rabat_type?: string | null
          trial_id: string
        }
        Update: {
          created_at?: string
          id?: string
          observation?: string | null
          order_index?: number
          rabat_time?: string | null
          rabat_type?: string | null
          trial_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rd_trial_rabats_trial_id_fkey"
            columns: ["trial_id"]
            isOneToOne: false
            referencedRelation: "rd_trials"
            referencedColumns: ["id"]
          },
        ]
      }
      rd_trial_versions: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          snapshot: NonNullable<Json>
          trial_id: string
          version_number: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          snapshot: NonNullable<Json>
          trial_id: string
          version_number: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          snapshot?: NonNullable<Json>
          trial_id?: string
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "rd_trial_versions_trial_id_fkey"
            columns: ["trial_id"]
            isOneToOne: false
            referencedRelation: "rd_trials"
            referencedColumns: ["id"]
          },
        ]
      }
      rd_trials: {
        Row: {
          appret_end: string | null
          appret_humidity: number | null
          appret_observations: string | null
          appret_start: string | null
          appret_temp: number | null
          autolyse_notes: string | null
          bassinage_notes: string | null
          conclusion_corrective: string | null
          conclusion_decision:
            | Database["public"]["Enums"]["rd_trial_decision"]
            | null
          conclusion_gaps: string | null
          conclusion_hypothesis: string | null
          conclusion_result: string | null
          cooking_duration_min: number | null
          cooking_observations: string | null
          cooking_temp: number | null
          created_at: string
          created_by: string | null
          detente_duration_min: number | null
          division_observations: string | null
          division_time: string | null
          eval_alveolage: number | null
          eval_average: number | null
          eval_coloration: number | null
          eval_croustillance: number | null
          eval_gout: number | null
          eval_maniabilite: number | null
          eval_notes: string | null
          eval_tenue: number | null
          eval_volume: number | null
          formulation_notes: string | null
          frasage_notes: string | null
          id: string
          is_archived: boolean
          kneading_observations: string | null
          kneading_total_min: number | null
          mixer_type: string | null
          objective: string | null
          operator_id: string | null
          operator_name: string | null
          oven_type: string | null
          patons_weight: number | null
          pointage_ambient_temp: number | null
          pointage_dough_temp: number | null
          pointage_end: string | null
          pointage_humidity: number | null
          pointage_observations: string | null
          pointage_start: string | null
          product_concerned: string | null
          recipe_id: string | null
          recipe_name_text: string | null
          recipe_version_text: string | null
          speed1_duration_min: number | null
          speed1_value: string | null
          speed2_duration_min: number | null
          speed2_value: string | null
          status: Database["public"]["Enums"]["rd_trial_status"]
          steam: boolean | null
          temp_actual_end_kneading: number | null
          temp_base: number | null
          temp_flour: number | null
          temp_lab: number | null
          temp_target: number | null
          temp_water: number | null
          total_hydration: number | null
          trial_date: string
          trial_name: string
          trial_number: string
          trial_version: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          appret_end?: string | null
          appret_humidity?: number | null
          appret_observations?: string | null
          appret_start?: string | null
          appret_temp?: number | null
          autolyse_notes?: string | null
          bassinage_notes?: string | null
          conclusion_corrective?: string | null
          conclusion_decision?:
            | Database["public"]["Enums"]["rd_trial_decision"]
            | null
          conclusion_gaps?: string | null
          conclusion_hypothesis?: string | null
          conclusion_result?: string | null
          cooking_duration_min?: number | null
          cooking_observations?: string | null
          cooking_temp?: number | null
          created_at?: string
          created_by?: string | null
          detente_duration_min?: number | null
          division_observations?: string | null
          division_time?: string | null
          eval_alveolage?: number | null
          eval_average?: number | null
          eval_coloration?: number | null
          eval_croustillance?: number | null
          eval_gout?: number | null
          eval_maniabilite?: number | null
          eval_notes?: string | null
          eval_tenue?: number | null
          eval_volume?: number | null
          formulation_notes?: string | null
          frasage_notes?: string | null
          id?: string
          is_archived?: boolean
          kneading_observations?: string | null
          kneading_total_min?: number | null
          mixer_type?: string | null
          objective?: string | null
          operator_id?: string | null
          operator_name?: string | null
          oven_type?: string | null
          patons_weight?: number | null
          pointage_ambient_temp?: number | null
          pointage_dough_temp?: number | null
          pointage_end?: string | null
          pointage_humidity?: number | null
          pointage_observations?: string | null
          pointage_start?: string | null
          product_concerned?: string | null
          recipe_id?: string | null
          recipe_name_text?: string | null
          recipe_version_text?: string | null
          speed1_duration_min?: number | null
          speed1_value?: string | null
          speed2_duration_min?: number | null
          speed2_value?: string | null
          status?: Database["public"]["Enums"]["rd_trial_status"]
          steam?: boolean | null
          temp_actual_end_kneading?: number | null
          temp_base?: number | null
          temp_flour?: number | null
          temp_lab?: number | null
          temp_target?: number | null
          temp_water?: number | null
          total_hydration?: number | null
          trial_date?: string
          trial_name: string
          trial_number?: string
          trial_version?: number
          updated_at?: string
        }
        Update: {
          appret_end?: string | null
          appret_humidity?: number | null
          appret_observations?: string | null
          appret_start?: string | null
          appret_temp?: number | null
          autolyse_notes?: string | null
          bassinage_notes?: string | null
          conclusion_corrective?: string | null
          conclusion_decision?:
            | Database["public"]["Enums"]["rd_trial_decision"]
            | null
          conclusion_gaps?: string | null
          conclusion_hypothesis?: string | null
          conclusion_result?: string | null
          cooking_duration_min?: number | null
          cooking_observations?: string | null
          cooking_temp?: number | null
          created_at?: string
          created_by?: string | null
          detente_duration_min?: number | null
          division_observations?: string | null
          division_time?: string | null
          eval_alveolage?: number | null
          eval_average?: number | null
          eval_coloration?: number | null
          eval_croustillance?: number | null
          eval_gout?: number | null
          eval_maniabilite?: number | null
          eval_notes?: string | null
          eval_tenue?: number | null
          eval_volume?: number | null
          formulation_notes?: string | null
          frasage_notes?: string | null
          id?: string
          is_archived?: boolean
          kneading_observations?: string | null
          kneading_total_min?: number | null
          mixer_type?: string | null
          objective?: string | null
          operator_id?: string | null
          operator_name?: string | null
          oven_type?: string | null
          patons_weight?: number | null
          pointage_ambient_temp?: number | null
          pointage_dough_temp?: number | null
          pointage_end?: string | null
          pointage_humidity?: number | null
          pointage_observations?: string | null
          pointage_start?: string | null
          product_concerned?: string | null
          recipe_id?: string | null
          recipe_name_text?: string | null
          recipe_version_text?: string | null
          speed1_duration_min?: number | null
          speed1_value?: string | null
          speed2_duration_min?: number | null
          speed2_value?: string | null
          status?: Database["public"]["Enums"]["rd_trial_status"]
          steam?: boolean | null
          temp_actual_end_kneading?: number | null
          temp_base?: number | null
          temp_flour?: number | null
          temp_lab?: number | null
          temp_target?: number | null
          temp_water?: number | null
          total_hydration?: number | null
          trial_date?: string
          trial_name?: string
          trial_number?: string
          trial_version?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rd_trials_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipe_baker_nutrition"
            referencedColumns: ["recipe_id"]
          },
          {
            foreignKeyName: "rd_trials_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipe_nutrition"
            referencedColumns: ["recipe_id"]
          },
          {
            foreignKeyName: "rd_trials_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      recipe_ingredients: {
        Row: {
          baker_percentage: number | null
          created_at: string
          id: string
          ingredient_recipe_id: string | null
          order_index: number
          quantity: number
          raw_material_id: string | null
          recipe_id: string
          unit: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          baker_percentage?: number | null
          created_at?: string
          id?: string
          ingredient_recipe_id?: string | null
          order_index?: number
          quantity: number
          raw_material_id?: string | null
          recipe_id: string
          unit?: string
          updated_at?: string
        }
        Update: {
          baker_percentage?: number | null
          created_at?: string
          id?: string
          ingredient_recipe_id?: string | null
          order_index?: number
          quantity?: number
          raw_material_id?: string | null
          recipe_id?: string
          unit?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recipe_ingredients_ingredient_recipe_id_fkey"
            columns: ["ingredient_recipe_id"]
            isOneToOne: false
            referencedRelation: "recipe_baker_nutrition"
            referencedColumns: ["recipe_id"]
          },
          {
            foreignKeyName: "recipe_ingredients_ingredient_recipe_id_fkey"
            columns: ["ingredient_recipe_id"]
            isOneToOne: false
            referencedRelation: "recipe_nutrition"
            referencedColumns: ["recipe_id"]
          },
          {
            foreignKeyName: "recipe_ingredients_ingredient_recipe_id_fkey"
            columns: ["ingredient_recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recipe_ingredients_raw_material_id_fkey"
            columns: ["raw_material_id"]
            isOneToOne: false
            referencedRelation: "raw_materials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recipe_ingredients_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipe_baker_nutrition"
            referencedColumns: ["recipe_id"]
          },
          {
            foreignKeyName: "recipe_ingredients_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipe_nutrition"
            referencedColumns: ["recipe_id"]
          },
          {
            foreignKeyName: "recipe_ingredients_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      recipes: {
        Row: {
          baking_ratio: number | null
          calculation_mode: string
          code: string | null
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          inco_declaration_mode: string | null
          inco_name: string | null
          is_active: boolean
          name: string
          process: string | null
          process_losses: number | null
          recipe_type: string
          status: string | null
          updated_at: string
          yield_quantity: number
          yield_unit: string
        }
        ComputedFields: never
        Insert: {
          baking_ratio?: number | null
          calculation_mode?: string
          code?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          inco_declaration_mode?: string | null
          inco_name?: string | null
          is_active?: boolean
          name: string
          process?: string | null
          process_losses?: number | null
          recipe_type?: string
          status?: string | null
          updated_at?: string
          yield_quantity?: number
          yield_unit?: string
        }
        Update: {
          baking_ratio?: number | null
          calculation_mode?: string
          code?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          inco_declaration_mode?: string | null
          inco_name?: string | null
          is_active?: boolean
          name?: string
          process?: string | null
          process_losses?: number | null
          recipe_type?: string
          status?: string | null
          updated_at?: string
          yield_quantity?: number
          yield_unit?: string
        }
        Relationships: []
      }
      storage_temperature_records: {
        Row: {
          cold_room_id: string
          created_at: string
          id: string
          is_conforme: boolean
          notes: string | null
          operator_id: string
          recorded_at: string
          status: string
          temperature: number
        }
        ComputedFields: never
        Insert: {
          cold_room_id: string
          created_at?: string
          id?: string
          is_conforme: boolean
          notes?: string | null
          operator_id: string
          recorded_at?: string
          status?: string
          temperature: number
        }
        Update: {
          cold_room_id?: string
          created_at?: string
          id?: string
          is_conforme?: boolean
          notes?: string | null
          operator_id?: string
          recorded_at?: string
          status?: string
          temperature?: number
        }
        Relationships: [
          {
            foreignKeyName: "storage_temperature_records_cold_room_id_fkey"
            columns: ["cold_room_id"]
            isOneToOne: false
            referencedRelation: "cold_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      supplier_order_lines: {
        Row: {
          created_at: string
          id: string
          order_id: string
          quantity_ordered: number
          raw_material_id: string
          unit: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          order_id: string
          quantity_ordered: number
          raw_material_id: string
          unit?: string
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string
          quantity_ordered?: number
          raw_material_id?: string
          unit?: string
        }
        Relationships: [
          {
            foreignKeyName: "supplier_order_lines_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "supplier_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_order_lines_raw_material_id_fkey"
            columns: ["raw_material_id"]
            isOneToOne: false
            referencedRelation: "raw_materials"
            referencedColumns: ["id"]
          },
        ]
      }
      supplier_orders: {
        Row: {
          comment: string | null
          created_at: string
          created_by: string
          expected_delivery_date: string | null
          id: string
          order_date: string
          order_number: string
          status: Database["public"]["Enums"]["order_status"]
          supplier_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          created_by: string
          expected_delivery_date?: string | null
          id?: string
          order_date?: string
          order_number?: string
          status?: Database["public"]["Enums"]["order_status"]
          supplier_id: string
          updated_at?: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          created_by?: string
          expected_delivery_date?: string | null
          id?: string
          order_date?: string
          order_number?: string
          status?: Database["public"]["Enums"]["order_status"]
          supplier_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "supplier_orders_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      supplier_reception_lines: {
        Row: {
          created_at: string
          id: string
          order_line_id: string | null
          quantity_received: number
          raw_material_id: string
          reception_id: string
          unit: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          order_line_id?: string | null
          quantity_received: number
          raw_material_id: string
          reception_id: string
          unit?: string
        }
        Update: {
          created_at?: string
          id?: string
          order_line_id?: string | null
          quantity_received?: number
          raw_material_id?: string
          reception_id?: string
          unit?: string
        }
        Relationships: [
          {
            foreignKeyName: "supplier_reception_lines_order_line_id_fkey"
            columns: ["order_line_id"]
            isOneToOne: false
            referencedRelation: "supplier_order_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_reception_lines_raw_material_id_fkey"
            columns: ["raw_material_id"]
            isOneToOne: false
            referencedRelation: "raw_materials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_reception_lines_reception_id_fkey"
            columns: ["reception_id"]
            isOneToOne: false
            referencedRelation: "supplier_receptions"
            referencedColumns: ["id"]
          },
        ]
      }
      supplier_receptions: {
        Row: {
          created_at: string
          delivery_note_number: string
          id: string
          notes: string | null
          operator_id: string
          order_id: string | null
          received_at: string
          supplier_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delivery_note_number: string
          id?: string
          notes?: string | null
          operator_id: string
          order_id?: string | null
          received_at?: string
          supplier_id: string
        }
        Update: {
          created_at?: string
          delivery_note_number?: string
          id?: string
          notes?: string | null
          operator_id?: string
          order_id?: string | null
          received_at?: string
          supplier_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "supplier_receptions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "supplier_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_receptions_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      suppliers: {
        Row: {
          address: string | null
          client_code: string | null
          contact_name: string | null
          created_at: string
          email: string | null
          email2: string | null
          id: string
          is_active: boolean
          name: string
          order_email: string | null
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          client_code?: string | null
          contact_name?: string | null
          created_at?: string
          email?: string | null
          email2?: string | null
          id?: string
          is_active?: boolean
          name: string
          order_email?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          client_code?: string | null
          contact_name?: string | null
          created_at?: string
          email?: string | null
          email2?: string | null
          id?: string
          is_active?: boolean
          name?: string
          order_email?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      time_corrections: {
        Row: {
          corrected_event_type: string | null
          corrected_recorded_at: string | null
          created_at: string
          id: string
          original_event_type: string
          original_recorded_at: string
          reason: string
          requested_by: string
          review_comment: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          time_entry_id: string
        }
        ComputedFields: never
        Insert: {
          corrected_event_type?: string | null
          corrected_recorded_at?: string | null
          created_at?: string
          id?: string
          original_event_type: string
          original_recorded_at: string
          reason: string
          requested_by: string
          review_comment?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          time_entry_id: string
        }
        Update: {
          corrected_event_type?: string | null
          corrected_recorded_at?: string | null
          created_at?: string
          id?: string
          original_event_type?: string
          original_recorded_at?: string
          reason?: string
          requested_by?: string
          review_comment?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          time_entry_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "time_corrections_time_entry_id_fkey"
            columns: ["time_entry_id"]
            isOneToOne: false
            referencedRelation: "time_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      time_entries: {
        Row: {
          badge_id: string
          created_at: string
          device_id: string | null
          employee_id: string
          event_type: string
          id: string
          is_manual_correction: boolean
          photo_url: string | null
          recorded_at: string
          scan_speed_ms: number | null
        }
        ComputedFields: never
        Insert: {
          badge_id: string
          created_at?: string
          device_id?: string | null
          employee_id: string
          event_type: string
          id?: string
          is_manual_correction?: boolean
          photo_url?: string | null
          recorded_at?: string
          scan_speed_ms?: number | null
        }
        Update: {
          badge_id?: string
          created_at?: string
          device_id?: string | null
          employee_id?: string
          event_type?: string
          id?: string
          is_manual_correction?: boolean
          photo_url?: string | null
          recorded_at?: string
          scan_speed_ms?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "time_entries_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_entries_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees_public"
            referencedColumns: ["id"]
          },
        ]
      }
      user_module_access: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          module: Database["public"]["Enums"]["app_module"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          module: Database["public"]["Enums"]["app_module"]
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          module?: Database["public"]["Enums"]["app_module"]
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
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
    }
    Views: {
      employees_public: {
        Row: {
          badge_id: string | null
          full_name: string | null
          id: string | null
          is_active: boolean | null
          photo_url: string | null
          position: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          badge_id?: string | null
          full_name?: string | null
          id?: string | null
          is_active?: boolean | null
          photo_url?: string | null
          position?: string | null
          user_id?: string | null
        }
        Update: {
          badge_id?: string | null
          full_name?: string | null
          id?: string | null
          is_active?: boolean | null
          photo_url?: string | null
          position?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      profiles_public: {
        Row: {
          avatar_url: string | null
          badge_id: string | null
          full_name: string | null
          id: string | null
          is_active: boolean | null
          photo_url: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          badge_id?: string | null
          full_name?: string | null
          id?: string | null
          is_active?: boolean | null
          photo_url?: string | null
        }
        Update: {
          avatar_url?: string | null
          badge_id?: string | null
          full_name?: string | null
          id?: string | null
          is_active?: boolean | null
          photo_url?: string | null
        }
        Relationships: []
      }
      recipe_baker_nutrition: {
        Row: {
          baking_ratio: number | null
          process_losses: number | null
          recipe_id: string | null
          recipe_name: string | null
          total_baker_percentage: number | null
          total_carbohydrates: number | null
          total_cost: number | null
          total_energy_kcal: number | null
          total_energy_kj: number | null
          total_fat: number | null
          total_fiber: number | null
          total_flour_percentage: number | null
          total_protein: number | null
          total_salt: number | null
          total_saturated_fat: number | null
          total_sugars: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      recipe_nutrition: {
        Row: {
          per_100g_carbohydrates: number | null
          per_100g_energy_kcal: number | null
          per_100g_energy_kj: number | null
          per_100g_fat: number | null
          per_100g_fiber: number | null
          per_100g_protein: number | null
          per_100g_salt: number | null
          per_100g_saturated_fat: number | null
          per_100g_sugars: number | null
          recipe_id: string | null
          recipe_name: string | null
          total_carbohydrates: number | null
          total_energy_kcal: number | null
          total_energy_kj: number | null
          total_fat: number | null
          total_fiber: number | null
          total_protein: number | null
          total_salt: number | null
          total_saturated_fat: number | null
          total_sugars: number | null
          yield_quantity: number | null
          yield_unit: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      generate_order_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_print_batch_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_rd_trial_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      has_any_role: {
        Args: {
          _roles: Database["public"]["Enums"]["app_role"][]
          _user_id: string
        }
        Returns: boolean
      }
      has_module_access: {
        Args: {
          _module: Database["public"]["Enums"]["app_module"]
          _user_id: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      round_sig: { Args: { sig_digits: number; val: number }; Returns: number }
    }
    Enums: {
      app_module:
        | "haccp"
        | "products"
        | "labeling"
        | "orders"
        | "time_tracking"
        | "rd"
        | "settings"
        | "production"
      app_role:
        | "operator"
        | "quality_assistant"
        | "admin"
        | "bureau_methodes"
        | "auditor"
      control_point_code:
        | "CP_RECEPTION"
        | "CP5_CORPS_ETRANGER"
        | "CP6_STOCKAGE_POSITIF"
        | "CP7_STOCKAGE_NEGATIF"
        | "CP8_DLC_PERIMEE"
        | "CP_STOCKAGE"
        | "CP_PRODUCTION"
      control_status: "conforme" | "acceptable" | "nonconforme" | "pending"
      nc_severity: "minor" | "major" | "critical"
      nc_status: "open" | "in_progress" | "resolved" | "validated"
      order_status: "draft" | "sent" | "partially_received" | "received"
      production_priority: "low" | "normal" | "high" | "urgent"
      production_status: "pending" | "in_progress" | "completed"
      rd_trial_decision: "redo" | "adjust" | "validated"
      rd_trial_status:
        | "preparation"
        | "in_progress"
        | "completed"
        | "validated"
        | "abandoned"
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
      app_module: [
        "haccp",
        "products",
        "labeling",
        "orders",
        "time_tracking",
        "rd",
        "settings",
        "production",
      ],
      app_role: [
        "operator",
        "quality_assistant",
        "admin",
        "bureau_methodes",
        "auditor",
      ],
      control_point_code: [
        "CP_RECEPTION",
        "CP5_CORPS_ETRANGER",
        "CP6_STOCKAGE_POSITIF",
        "CP7_STOCKAGE_NEGATIF",
        "CP8_DLC_PERIMEE",
        "CP_STOCKAGE",
        "CP_PRODUCTION",
      ],
      control_status: ["conforme", "acceptable", "nonconforme", "pending"],
      nc_severity: ["minor", "major", "critical"],
      nc_status: ["open", "in_progress", "resolved", "validated"],
      order_status: ["draft", "sent", "partially_received", "received"],
      production_priority: ["low", "normal", "high", "urgent"],
      production_status: ["pending", "in_progress", "completed"],
      rd_trial_decision: ["redo", "adjust", "validated"],
      rd_trial_status: [
        "preparation",
        "in_progress",
        "completed",
        "validated",
        "abandoned",
      ],
    },
  },
} as const
