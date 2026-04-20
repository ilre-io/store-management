import { createClient } from '@supabase/supabase-js'

// Supabase 项目配置
const supabaseUrl = 'https://mkyyvmgqnfrtmsxggdmz.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1reXl2bWdxbmZydG1zeGdnZG16Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1MDMzNTksImV4cCI6MjA5MjA3OTM1OX0.HfrFZbtoagvLRTYSHibN0S8idh-8ogN2AeqQhADQIPw'

export const supabase = createClient(supabaseUrl, supabaseKey)

// 数据库表名
export const TABLES = {
  STOCK: 'stock',
  SALES: 'sales',
  DEMOS: 'demos',
  STOCK_IN: 'stock_in'
}
