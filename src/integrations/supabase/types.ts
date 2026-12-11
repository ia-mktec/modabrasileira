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
      aviamentos: {
        Row: {
          codigo: string | null
          cor: string | null
          created_at: string
          descricao: string
          fornecedor_id: string | null
          id: string
          preco_un: number | null
          tamanho: string | null
          tipo: string
        }
        ComputedFields: never
        Insert: {
          codigo?: string | null
          cor?: string | null
          created_at?: string
          descricao: string
          fornecedor_id?: string | null
          id?: string
          preco_un?: number | null
          tamanho?: string | null
          tipo: string
        }
        Update: {
          codigo?: string | null
          cor?: string | null
          created_at?: string
          descricao?: string
          fornecedor_id?: string | null
          id?: string
          preco_un?: number | null
          tamanho?: string | null
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "aviamentos_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      aviamentos_ordem: {
        Row: {
          aviamento_id: string | null
          descricao: string
          id: string
          ordem_corte_id: string
          quantidade: number
        }
        ComputedFields: never
        Insert: {
          aviamento_id?: string | null
          descricao: string
          id?: string
          ordem_corte_id: string
          quantidade?: number
        }
        Update: {
          aviamento_id?: string | null
          descricao?: string
          id?: string
          ordem_corte_id?: string
          quantidade?: number
        }
        Relationships: [
          {
            foreignKeyName: "aviamentos_ordem_aviamento_id_fkey"
            columns: ["aviamento_id"]
            isOneToOne: false
            referencedRelation: "aviamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "aviamentos_ordem_ordem_corte_id_fkey"
            columns: ["ordem_corte_id"]
            isOneToOne: false
            referencedRelation: "ordens_corte"
            referencedColumns: ["id"]
          },
        ]
      }
      aviamentos_pedido: {
        Row: {
          cor: string | null
          created_at: string
          descricao_item: string | null
          id: string
          modelo_ref: string | null
          numero_pedido: string
          partes_qtde: number | null
          preco_unitario: number | null
          tamanho: string | null
          tipo: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cor?: string | null
          created_at?: string
          descricao_item?: string | null
          id?: string
          modelo_ref?: string | null
          numero_pedido: string
          partes_qtde?: number | null
          preco_unitario?: number | null
          tamanho?: string | null
          tipo?: string | null
          updated_at?: string
        }
        Update: {
          cor?: string | null
          created_at?: string
          descricao_item?: string | null
          id?: string
          modelo_ref?: string | null
          numero_pedido?: string
          partes_qtde?: number | null
          preco_unitario?: number | null
          tamanho?: string | null
          tipo?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      cadastro_cores: {
        Row: {
          cod: string
          cor: string
          created_at: string
          hex: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cod: string
          cor: string
          created_at?: string
          hex?: string
          id?: string
          updated_at?: string
        }
        Update: {
          cod?: string
          cor?: string
          created_at?: string
          hex?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      clientes: {
        Row: {
          cidade: string | null
          cnpj: string | null
          contato: string | null
          created_at: string
          id: string
          prazo_recebimento: number | null
          razao_social: string
          status: string
          telefone: string | null
          uf: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cidade?: string | null
          cnpj?: string | null
          contato?: string | null
          created_at?: string
          id?: string
          prazo_recebimento?: number | null
          razao_social: string
          status?: string
          telefone?: string | null
          uf?: string | null
          updated_at?: string
        }
        Update: {
          cidade?: string | null
          cnpj?: string | null
          contato?: string | null
          created_at?: string
          id?: string
          prazo_recebimento?: number | null
          razao_social?: string
          status?: string
          telefone?: string | null
          uf?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      entrega_cliente: {
        Row: {
          cliente_id: string | null
          created_at: string
          created_by: string | null
          data_entrega: string | null
          id: string
          observacoes: string | null
          oficina_nome: string | null
          ordem_corte_id: string
          qtd_entregue: number | null
          recebimento_id: string | null
          segunda_qualidade: number | null
          status: string
          tempo_producao: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          created_at?: string
          created_by?: string | null
          data_entrega?: string | null
          id?: string
          observacoes?: string | null
          oficina_nome?: string | null
          ordem_corte_id: string
          qtd_entregue?: number | null
          recebimento_id?: string | null
          segunda_qualidade?: number | null
          status?: string
          tempo_producao?: string | null
          updated_at?: string
        }
        Update: {
          cliente_id?: string | null
          created_at?: string
          created_by?: string | null
          data_entrega?: string | null
          id?: string
          observacoes?: string | null
          oficina_nome?: string | null
          ordem_corte_id?: string
          qtd_entregue?: number | null
          recebimento_id?: string | null
          segunda_qualidade?: number | null
          status?: string
          tempo_producao?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "entrega_cliente_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entrega_cliente_ordem_corte_id_fkey"
            columns: ["ordem_corte_id"]
            isOneToOne: false
            referencedRelation: "ordens_corte"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entrega_cliente_recebimento_id_fkey"
            columns: ["recebimento_id"]
            isOneToOne: false
            referencedRelation: "recebimento"
            referencedColumns: ["id"]
          },
        ]
      }
      estoque_movimentacoes: {
        Row: {
          created_at: string
          created_by: string | null
          descricao: string | null
          id: string
          ordem_corte_id: string | null
          quantidade_kg: number
          tecido_id: string
          tipo: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          descricao?: string | null
          id?: string
          ordem_corte_id?: string | null
          quantidade_kg: number
          tecido_id: string
          tipo: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          descricao?: string | null
          id?: string
          ordem_corte_id?: string | null
          quantidade_kg?: number
          tecido_id?: string
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "estoque_movimentacoes_ordem_corte_id_fkey"
            columns: ["ordem_corte_id"]
            isOneToOne: false
            referencedRelation: "ordens_corte"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "estoque_movimentacoes_tecido_id_fkey"
            columns: ["tecido_id"]
            isOneToOne: false
            referencedRelation: "tecidos"
            referencedColumns: ["id"]
          },
        ]
      }
      expedicao: {
        Row: {
          created_at: string
          created_by: string | null
          data_saida: string | null
          id: string
          observacoes: string | null
          oficina_id: string | null
          oficina_nome: string | null
          ordem_corte_id: string
          preco_peca: number | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          data_saida?: string | null
          id?: string
          observacoes?: string | null
          oficina_id?: string | null
          oficina_nome?: string | null
          ordem_corte_id: string
          preco_peca?: number | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          data_saida?: string | null
          id?: string
          observacoes?: string | null
          oficina_id?: string | null
          oficina_nome?: string | null
          ordem_corte_id?: string
          preco_peca?: number | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "expedicao_oficina_id_fkey"
            columns: ["oficina_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expedicao_ordem_corte_id_fkey"
            columns: ["ordem_corte_id"]
            isOneToOne: false
            referencedRelation: "ordens_corte"
            referencedColumns: ["id"]
          },
        ]
      }
      ficha_gestor_custos: {
        Row: {
          comissao_percent: number
          created_at: string
          custo_acabamento: number
          custo_entretelagem: number
          custo_tecido_servico: number
          numero_pedido: string
          ordem_corte_id: string
          preco_venda: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          comissao_percent?: number
          created_at?: string
          custo_acabamento?: number
          custo_entretelagem?: number
          custo_tecido_servico?: number
          numero_pedido: string
          ordem_corte_id: string
          preco_venda?: number
          updated_at?: string
        }
        Update: {
          comissao_percent?: number
          created_at?: string
          custo_acabamento?: number
          custo_entretelagem?: number
          custo_tecido_servico?: number
          numero_pedido?: string
          ordem_corte_id?: string
          preco_venda?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ficha_gestor_custos_ordem_corte_id_fkey"
            columns: ["ordem_corte_id"]
            isOneToOne: true
            referencedRelation: "ordens_corte"
            referencedColumns: ["id"]
          },
        ]
      }
      fornecedores: {
        Row: {
          cidade: string | null
          cnpj: string | null
          contato: string | null
          created_at: string
          email: string | null
          id: string
          prazo_pagamento: number | null
          razao_social: string
          status: string
          telefone: string | null
          tipo: string
          uf: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cidade?: string | null
          cnpj?: string | null
          contato?: string | null
          created_at?: string
          email?: string | null
          id?: string
          prazo_pagamento?: number | null
          razao_social: string
          status?: string
          telefone?: string | null
          tipo?: string
          uf?: string | null
          updated_at?: string
        }
        Update: {
          cidade?: string | null
          cnpj?: string | null
          contato?: string | null
          created_at?: string
          email?: string | null
          id?: string
          prazo_pagamento?: number | null
          razao_social?: string
          status?: string
          telefone?: string | null
          tipo?: string
          uf?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      grade_corte: {
        Row: {
          cor: string
          g: number | null
          g1: number | null
          g2: number | null
          g3: number | null
          gg: number | null
          id: string
          m: number | null
          ordem_corte_id: string
          p: number | null
          pp: number | null
          tecido_id: string | null
        }
        ComputedFields: never
        Insert: {
          cor: string
          g?: number | null
          g1?: number | null
          g2?: number | null
          g3?: number | null
          gg?: number | null
          id?: string
          m?: number | null
          ordem_corte_id: string
          p?: number | null
          pp?: number | null
          tecido_id?: string | null
        }
        Update: {
          cor?: string
          g?: number | null
          g1?: number | null
          g2?: number | null
          g3?: number | null
          gg?: number | null
          id?: string
          m?: number | null
          ordem_corte_id?: string
          p?: number | null
          pp?: number | null
          tecido_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "grade_corte_ordem_corte_id_fkey"
            columns: ["ordem_corte_id"]
            isOneToOne: false
            referencedRelation: "ordens_corte"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grade_corte_tecido_id_fkey"
            columns: ["tecido_id"]
            isOneToOne: false
            referencedRelation: "tecidos"
            referencedColumns: ["id"]
          },
        ]
      }
      grade_expedicao: {
        Row: {
          cor: string
          expedicao_id: string
          g_exp: number | null
          g_prod: number | null
          g1_exp: number | null
          g1_prod: number | null
          g2_exp: number | null
          g2_prod: number | null
          g3_exp: number | null
          g3_prod: number | null
          gg_exp: number | null
          gg_prod: number | null
          id: string
          m_exp: number | null
          m_prod: number | null
          p_exp: number | null
          p_prod: number | null
          pp_exp: number | null
          pp_prod: number | null
        }
        ComputedFields: never
        Insert: {
          cor: string
          expedicao_id: string
          g_exp?: number | null
          g_prod?: number | null
          g1_exp?: number | null
          g1_prod?: number | null
          g2_exp?: number | null
          g2_prod?: number | null
          g3_exp?: number | null
          g3_prod?: number | null
          gg_exp?: number | null
          gg_prod?: number | null
          id?: string
          m_exp?: number | null
          m_prod?: number | null
          p_exp?: number | null
          p_prod?: number | null
          pp_exp?: number | null
          pp_prod?: number | null
        }
        Update: {
          cor?: string
          expedicao_id?: string
          g_exp?: number | null
          g_prod?: number | null
          g1_exp?: number | null
          g1_prod?: number | null
          g2_exp?: number | null
          g2_prod?: number | null
          g3_exp?: number | null
          g3_prod?: number | null
          gg_exp?: number | null
          gg_prod?: number | null
          id?: string
          m_exp?: number | null
          m_prod?: number | null
          p_exp?: number | null
          p_prod?: number | null
          pp_exp?: number | null
          pp_prod?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "grade_expedicao_expedicao_id_fkey"
            columns: ["expedicao_id"]
            isOneToOne: false
            referencedRelation: "expedicao"
            referencedColumns: ["id"]
          },
        ]
      }
      modelo_aviamentos: {
        Row: {
          created_at: string
          descricao: string | null
          id: string
          modelo_id: string
          observacao: string | null
          ordem: number
          quantidade: number | null
          unidade: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          descricao?: string | null
          id?: string
          modelo_id: string
          observacao?: string | null
          ordem?: number
          quantidade?: number | null
          unidade?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          descricao?: string | null
          id?: string
          modelo_id?: string
          observacao?: string | null
          ordem?: number
          quantidade?: number | null
          unidade?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "modelo_aviamentos_modelo_id_fkey"
            columns: ["modelo_id"]
            isOneToOne: false
            referencedRelation: "modelos"
            referencedColumns: ["id"]
          },
        ]
      }
      modelo_gradacao: {
        Row: {
          created_at: string
          id: string
          medida_a: number | null
          medida_b: number | null
          medida_c: number | null
          medida_d: number | null
          modelo_id: string
          numero_pedido: string | null
          observacao: string | null
          ordem: number
          tamanho: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          medida_a?: number | null
          medida_b?: number | null
          medida_c?: number | null
          medida_d?: number | null
          modelo_id: string
          numero_pedido?: string | null
          observacao?: string | null
          ordem?: number
          tamanho?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          medida_a?: number | null
          medida_b?: number | null
          medida_c?: number | null
          medida_d?: number | null
          modelo_id?: string
          numero_pedido?: string | null
          observacao?: string | null
          ordem?: number
          tamanho?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "modelo_gradacao_modelo_id_fkey"
            columns: ["modelo_id"]
            isOneToOne: false
            referencedRelation: "modelos"
            referencedColumns: ["id"]
          },
        ]
      }
      modelo_pedidos: {
        Row: {
          cliente: string | null
          consumo_tecido: number | null
          cor: string | null
          created_at: string
          created_by: string | null
          data_pedido: string
          modelo_ref: string
          numero_pedido: string
          observacoes: string | null
          piloto_entregue: boolean | null
          status_kanban: string
          tecido: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cliente?: string | null
          consumo_tecido?: number | null
          cor?: string | null
          created_at?: string
          created_by?: string | null
          data_pedido?: string
          modelo_ref: string
          numero_pedido: string
          observacoes?: string | null
          piloto_entregue?: boolean | null
          status_kanban?: string
          tecido?: string | null
          updated_at?: string
        }
        Update: {
          cliente?: string | null
          consumo_tecido?: number | null
          cor?: string | null
          created_at?: string
          created_by?: string | null
          data_pedido?: string
          modelo_ref?: string
          numero_pedido?: string
          observacoes?: string | null
          piloto_entregue?: boolean | null
          status_kanban?: string
          tecido?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      modelos: {
        Row: {
          arquivo_modelagem_url: string | null
          colecao: string | null
          consumo_gramas: number | null
          consumo_metros: number | null
          consumo_tecido: number | null
          corte: string | null
          created_at: string
          descricao: string
          entretela: boolean | null
          entretela_consumo_peca: number | null
          entretela_descricao: string | null
          entretela_quantidade: number | null
          forro_tecido2: boolean | null
          forro_tecido2_consumo_peca: number | null
          forro_tecido2_descricao: string | null
          forro_tecido2_quantidade: number | null
          foto_cliente_1_url: string | null
          foto_cliente_2_url: string | null
          id: string
          imagem_costas_url: string | null
          imagem_detalhamento_url: string | null
          imagem_url: string | null
          modelo: string | null
          observacoes: string | null
          qtde_rolos: number | null
          referencia: string
          risco: string | null
          status: string
          tamanhos_grade: string | null
          tecido_principal: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          arquivo_modelagem_url?: string | null
          colecao?: string | null
          consumo_gramas?: number | null
          consumo_metros?: number | null
          consumo_tecido?: number | null
          corte?: string | null
          created_at?: string
          descricao: string
          entretela?: boolean | null
          entretela_consumo_peca?: number | null
          entretela_descricao?: string | null
          entretela_quantidade?: number | null
          forro_tecido2?: boolean | null
          forro_tecido2_consumo_peca?: number | null
          forro_tecido2_descricao?: string | null
          forro_tecido2_quantidade?: number | null
          foto_cliente_1_url?: string | null
          foto_cliente_2_url?: string | null
          id?: string
          imagem_costas_url?: string | null
          imagem_detalhamento_url?: string | null
          imagem_url?: string | null
          modelo?: string | null
          observacoes?: string | null
          qtde_rolos?: number | null
          referencia: string
          risco?: string | null
          status?: string
          tamanhos_grade?: string | null
          tecido_principal?: string | null
          updated_at?: string
        }
        Update: {
          arquivo_modelagem_url?: string | null
          colecao?: string | null
          consumo_gramas?: number | null
          consumo_metros?: number | null
          consumo_tecido?: number | null
          corte?: string | null
          created_at?: string
          descricao?: string
          entretela?: boolean | null
          entretela_consumo_peca?: number | null
          entretela_descricao?: string | null
          entretela_quantidade?: number | null
          forro_tecido2?: boolean | null
          forro_tecido2_consumo_peca?: number | null
          forro_tecido2_descricao?: string | null
          forro_tecido2_quantidade?: number | null
          foto_cliente_1_url?: string | null
          foto_cliente_2_url?: string | null
          id?: string
          imagem_costas_url?: string | null
          imagem_detalhamento_url?: string | null
          imagem_url?: string | null
          modelo?: string | null
          observacoes?: string | null
          qtde_rolos?: number | null
          referencia?: string
          risco?: string | null
          status?: string
          tamanhos_grade?: string | null
          tecido_principal?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      ordens_corte: {
        Row: {
          cliente_id: string | null
          consumo_por_peca: number | null
          cortador: string | null
          created_at: string
          created_by: string | null
          data_corte: string | null
          enfestador: string | null
          enfestos: number | null
          id: string
          modelo_id: string | null
          modelo_ref: string | null
          numero: string
          numero_pedido: string | null
          observacoes: string | null
          perda_percent: number | null
          quantidade_pecas: number
          status: string
          tecido_id: string | null
          tecido_nome: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          consumo_por_peca?: number | null
          cortador?: string | null
          created_at?: string
          created_by?: string | null
          data_corte?: string | null
          enfestador?: string | null
          enfestos?: number | null
          id?: string
          modelo_id?: string | null
          modelo_ref?: string | null
          numero: string
          numero_pedido?: string | null
          observacoes?: string | null
          perda_percent?: number | null
          quantidade_pecas?: number
          status?: string
          tecido_id?: string | null
          tecido_nome?: string | null
          updated_at?: string
        }
        Update: {
          cliente_id?: string | null
          consumo_por_peca?: number | null
          cortador?: string | null
          created_at?: string
          created_by?: string | null
          data_corte?: string | null
          enfestador?: string | null
          enfestos?: number | null
          id?: string
          modelo_id?: string | null
          modelo_ref?: string | null
          numero?: string
          numero_pedido?: string | null
          observacoes?: string | null
          perda_percent?: number | null
          quantidade_pecas?: number
          status?: string
          tecido_id?: string | null
          tecido_nome?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ordens_corte_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ordens_corte_modelo_id_fkey"
            columns: ["modelo_id"]
            isOneToOne: false
            referencedRelation: "modelos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ordens_corte_tecido_id_fkey"
            columns: ["tecido_id"]
            isOneToOne: false
            referencedRelation: "tecidos"
            referencedColumns: ["id"]
          },
        ]
      }
      pedido_historico: {
        Row: {
          campo: string | null
          changed_by: string | null
          created_at: string
          id: string
          modelo_ref: string | null
          numero_pedido: string
          status_anterior: string | null
          status_novo: string | null
          valor_anterior: string | null
          valor_novo: string | null
        }
        ComputedFields: never
        Insert: {
          campo?: string | null
          changed_by?: string | null
          created_at?: string
          id?: string
          modelo_ref?: string | null
          numero_pedido: string
          status_anterior?: string | null
          status_novo?: string | null
          valor_anterior?: string | null
          valor_novo?: string | null
        }
        Update: {
          campo?: string | null
          changed_by?: string | null
          created_at?: string
          id?: string
          modelo_ref?: string | null
          numero_pedido?: string
          status_anterior?: string | null
          status_novo?: string | null
          valor_anterior?: string | null
          valor_novo?: string | null
        }
        Relationships: []
      }
      pedido_numero_controle: {
        Row: {
          id: number
          ultimo_numero: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          ultimo_numero?: number
          updated_at?: string
        }
        Update: {
          id?: number
          ultimo_numero?: number
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      recebimento: {
        Row: {
          created_at: string
          created_by: string | null
          data_envio: string | null
          data_recebimento: string | null
          defeitos: number | null
          expedicao_id: string
          id: string
          observacoes: string | null
          oficina_nome: string | null
          ordem_corte_id: string
          segunda_qualidade: number | null
          status: string
          total_pagar: number | null
          total_sem_defeitos: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          data_envio?: string | null
          data_recebimento?: string | null
          defeitos?: number | null
          expedicao_id: string
          id?: string
          observacoes?: string | null
          oficina_nome?: string | null
          ordem_corte_id: string
          segunda_qualidade?: number | null
          status?: string
          total_pagar?: number | null
          total_sem_defeitos?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          data_envio?: string | null
          data_recebimento?: string | null
          defeitos?: number | null
          expedicao_id?: string
          id?: string
          observacoes?: string | null
          oficina_nome?: string | null
          ordem_corte_id?: string
          segunda_qualidade?: number | null
          status?: string
          total_pagar?: number | null
          total_sem_defeitos?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recebimento_expedicao_id_fkey"
            columns: ["expedicao_id"]
            isOneToOne: false
            referencedRelation: "expedicao"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recebimento_ordem_corte_id_fkey"
            columns: ["ordem_corte_id"]
            isOneToOne: false
            referencedRelation: "ordens_corte"
            referencedColumns: ["id"]
          },
        ]
      }
      route_permissions: {
        Row: {
          created_at: string
          id: string
          permission: string
          role: Database["public"]["Enums"]["app_role"]
          route: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          permission: string
          role: Database["public"]["Enums"]["app_role"]
          route: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          permission?: string
          role?: Database["public"]["Enums"]["app_role"]
          route?: string
          updated_at?: string
        }
        Relationships: []
      }
      tecido_entradas: {
        Row: {
          cliente_id: string | null
          cliente_nome: string | null
          composicao: string | null
          cor: string | null
          created_at: string
          data_entrada: string | null
          id: string
          metragem_total: number | null
          nome_tecido: string
          ordem_corte1: string | null
          ordem_corte2: string | null
          qtde_rolos: number | null
          status: string | null
          unidade_medida: string | null
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          cliente_nome?: string | null
          composicao?: string | null
          cor?: string | null
          created_at?: string
          data_entrada?: string | null
          id?: string
          metragem_total?: number | null
          nome_tecido: string
          ordem_corte1?: string | null
          ordem_corte2?: string | null
          qtde_rolos?: number | null
          status?: string | null
          unidade_medida?: string | null
        }
        Update: {
          cliente_id?: string | null
          cliente_nome?: string | null
          composicao?: string | null
          cor?: string | null
          created_at?: string
          data_entrada?: string | null
          id?: string
          metragem_total?: number | null
          nome_tecido?: string
          ordem_corte1?: string | null
          ordem_corte2?: string | null
          qtde_rolos?: number | null
          status?: string | null
          unidade_medida?: string | null
        }
        Relationships: []
      }
      tecidos: {
        Row: {
          cliente_id: string | null
          composicao: string | null
          cor: string | null
          created_at: string
          estoque_kg: number
          id: string
          largura: number | null
          nome: string
          peso: number | null
          preco_kg: number
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          composicao?: string | null
          cor?: string | null
          created_at?: string
          estoque_kg?: number
          id?: string
          largura?: number | null
          nome: string
          peso?: number | null
          preco_kg?: number
          status?: string
          updated_at?: string
        }
        Update: {
          cliente_id?: string | null
          composicao?: string | null
          cor?: string | null
          created_at?: string
          estoque_kg?: number
          id?: string
          largura?: number | null
          nome?: string
          peso?: number | null
          preco_kg?: number
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tecidos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      tipos_modelo: {
        Row: {
          created_at: string
          id: string
          nome: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          nome: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          nome?: string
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
      baixar_tecido_ordem_corte: {
        Args: { p_ordem_id: string }
        Returns: undefined
      }
      can_access_any_route: {
        Args: { _routes: string[]; _user_id: string }
        Returns: boolean
      }
      can_edit_any_route: {
        Args: { _routes: string[]; _user_id: string }
        Returns: boolean
      }
      get_user_roles: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"][]
      }
      has_any_role: { Args: { _user_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      proximo_numero_pedido: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      recompute_tecido_estoque: {
        Args: { p_cliente_id: string; p_cor: string; p_nome: string }
        Returns: undefined
      }
      salvar_expedicao_atomico: {
        Args: { p_existing_id?: string; p_exp?: Json; p_grade?: Json }
        Returns: string
      }
      salvar_ordem_corte_atomico: {
        Args: {
          p_aviamentos?: Json
          p_existing_id?: string
          p_grade?: Json
          p_ordem?: Json
        }
        Returns: string
      }
      substituir_aviamentos_pedido_atomico: {
        Args: { p_aviamentos?: Json; p_numero_pedido: string }
        Returns: undefined
      }
      substituir_filhos_modelo_atomico: {
        Args: { p_aviamentos?: Json; p_gradacao?: Json; p_modelo_id: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role:
        | "corte"
        | "modelagem"
        | "expedicao"
        | "recebimento"
        | "acabamento"
        | "gestao"
        | "dev"
        | "servicos"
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
      app_role: [
        "corte",
        "modelagem",
        "expedicao",
        "recebimento",
        "acabamento",
        "gestao",
        "dev",
        "servicos",
      ],
    },
  },
} as const
