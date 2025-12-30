
export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            users: {
                Row: {
                    id: string
                    name: string
                    email: string
                    church: string | null
                    role: 'member' | 'instructor' | 'admin'
                    created_at: string
                    updated_at: string | null
                }
                Insert: {
                    id?: string
                    name: string
                    email: string
                    church?: string | null
                    role?: 'member' | 'instructor' | 'admin'
                    created_at?: string
                    updated_at?: string | null
                }
                Update: {
                    id?: string
                    name?: string
                    email?: string
                    church?: string | null
                    role?: 'member' | 'instructor' | 'admin'
                    created_at?: string
                    updated_at?: string | null
                }
            }
            courses: {
                Row: {
                    id: string
                    category: '원리강론' | '통일사상' | '참부모론'
                    title: string
                    description: string | null
                    thumbnail_url: string | null
                    order: number
                    created_at: string
                    updated_at: string | null
                }
                Insert: {
                    id?: string
                    category: '원리강론' | '통일사상' | '참부모론'
                    title: string
                    description?: string | null
                    thumbnail_url?: string | null
                    order?: number
                    created_at?: string
                    updated_at?: string | null
                }
                Update: {
                    id?: string
                    category?: '원리강론' | '통일사상' | '참부모론'
                    title?: string
                    description?: string | null
                    thumbnail_url?: string | null
                    order?: number
                    created_at?: string
                    updated_at?: string | null
                }
            }
            // Add other tables as needed based on schema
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
    }
}
