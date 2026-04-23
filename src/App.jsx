import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Home, Package, Users, Sparkles, Plus, CheckCircle2, Smartphone, Search, TrendingUp, AlertCircle, Phone, ArrowDownToLine, ArrowUpRight, ArrowLeft, MonitorSmartphone, Battery, ShieldCheck, Tag, Trash2, Download, Upload, Settings, X, Edit, Moon, Sun, Store, ShoppingBag, ChevronDown, ChevronLeft, ChevronRight, Eye, MoreHorizontal, RotateCcw, MessageSquare } from 'lucide-react';
import { supabase, TABLES } from './supabase';

// ==========================================
// 0. 体验机录入面板组件（必须在App外部定义）
// ==========================================
const DemoInputPanel = ({ 
  onClose, 
  onSubmit,
  demoModel, setDemoModel,
  demoColor, setDemoColor,
  demoCapacity, setDemoCapacity,
  demoSN, setDemoSN,
  demoBattery, setDemoBattery,
  demoWarranty, setDemoWarranty,
  demoPrice, setDemoPrice,
  demoModels,
  demoColors,
  demoCapacities,
  sortedDemoModels,
  onOpenConfig,
  isDarkTheme
}) => {
  const handleSubmit = async () => {
    const success = await onSubmit();
    if (success && onClose) onClose();
  };

  return (
    <div className={`rounded-[2rem] p-6 shadow-sm flex flex-col relative overflow-hidden w-full max-h-[80vh] overflow-y-auto transition-all ${isDarkTheme ? 'bg-[#1e293b] text-white border border-white/10' : 'bg-white text-gray-800 border border-gray-100'}`}>
      <div className={`absolute top-0 right-0 p-6 opacity-5 pointer-events-none ${isDarkTheme ? 'text-white' : 'text-gray-400'}`}><Plus size={100} className="text-gray-400"/></div>
      
      <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>
        <MonitorSmartphone className={`${isDarkTheme ? 'text-green-400 drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'text-green-500'}`} size={20}/> 录入体验机
      </h3>

      <div className="space-y-4 relative z-10">
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className={`text-[10px] uppercase tracking-wider font-medium ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>机器基础信息</label>
            <button 
              onClick={onOpenConfig}
              className={`text-xs flex items-center gap-1 transition-colors ${isDarkTheme ? 'text-green-400 hover:text-green-300' : 'text-green-500 hover:text-green-600'}`}
            >
              <Settings size={12} /> 管理选项
            </button>
          </div>
          <select value={demoModel} onChange={e => setDemoModel(e.target.value)} className={`w-full rounded-xl px-4 py-3 text-sm outline-none border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:border-green-400' : 'bg-[#F8F7F4] text-gray-800 border-gray-200 focus:border-green-500'}`}>
            {sortedDemoModels.map(m => <option key={m} className={isDarkTheme ? 'bg-[#1e293b]' : ''}>{m}</option>)}
          </select>
          <div className="grid grid-cols-2 gap-3">
            <select value={demoColor} onChange={e => setDemoColor(e.target.value)} className={`w-full rounded-xl px-4 py-3 text-sm outline-none border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:border-green-400' : 'bg-[#F8F7F4] text-gray-800 border-gray-200 focus:border-green-500'}`}>
              {demoColors.map(c => <option key={c} className={isDarkTheme ? 'bg-[#1e293b]' : ''}>{c}</option>)}
            </select>
            <select value={demoCapacity} onChange={e => setDemoCapacity(e.target.value)} className={`w-full rounded-xl px-4 py-3 text-sm outline-none border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:border-green-400' : 'bg-[#F8F7F4] text-gray-800 border-gray-200 focus:border-green-500'}`}>
              {demoCapacities.map(c => <option key={c} className={isDarkTheme ? 'bg-[#1e293b]' : ''}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className={`space-y-3 pt-4 border-t ${isDarkTheme ? 'border-white/10' : 'border-gray-100'}`}>
          <label className={`text-[10px] uppercase tracking-wider font-medium ${isDarkTheme ? 'text-green-400' : 'text-green-500'}`}>详细信息</label>
          <input type="text" placeholder="序列号" value={demoSN} onChange={e => setDemoSN(e.target.value.toUpperCase())} className={`w-full rounded-xl px-4 py-3 text-sm font-mono outline-none border transition-all placeholder-gray-400 ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:border-green-400' : 'bg-[#F8F7F4] border-transparent text-gray-800 focus:ring-1 focus:ring-green-500'}`} />
          
          <div className={`flex items-center rounded-xl px-4 border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 focus-within:border-green-400' : 'bg-[#F8F7F4] border-transparent focus-within:ring-1 focus-within:ring-green-500 focus-within:border-green-500'}`}>
            <Battery size={16} className={`mr-2 ${isDarkTheme ? 'text-green-400' : 'text-green-400'}`}/>
            <input type="number" max="100" min="1" placeholder="电池健康度 (%)" value={demoBattery} onChange={e => setDemoBattery(e.target.value)} className={`w-full bg-transparent py-3 text-sm outline-none ${isDarkTheme ? 'text-white placeholder-white/40' : 'text-gray-800'}`} />
            <span className={`text-sm ${isDarkTheme ? 'text-green-400' : 'text-green-400'}`}>%</span>
          </div>

          <input type="text" placeholder="保修情况" value={demoWarranty} onChange={e => setDemoWarranty(e.target.value)} className={`w-full rounded-xl px-4 py-3 text-sm outline-none border transition-all placeholder-gray-400 ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:border-green-400' : 'bg-[#F8F7F4] border-transparent text-gray-800 focus:ring-1 focus:ring-green-500'}`} />
          
          <div className={`flex items-center rounded-xl px-4 border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 focus-within:border-green-400' : 'bg-[#F8F7F4] border-transparent focus-within:ring-1 focus-within:ring-green-500 focus-within:border-green-500'}`}>
            <span className={`font-bold mr-2 ${isDarkTheme ? 'text-green-400' : 'text-green-500'}`}>¥</span>
            <input type="number" placeholder="售价" value={demoPrice} onChange={e => setDemoPrice(e.target.value)} className={`w-full bg-transparent py-3 text-sm outline-none font-bold placeholder-gray-400 ${isDarkTheme ? 'text-white' : 'text-gray-800'}`} />
          </div>
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        {onClose && (
          <button onClick={onClose} className={`flex-1 font-bold py-3.5 rounded-xl transition-all text-sm ${isDarkTheme ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
            取消
          </button>
        )}
        <button onClick={handleSubmit} className={`flex-1 font-bold py-3.5 rounded-xl transition-all shadow-lg text-sm ${isDarkTheme ? 'bg-green-500 text-black hover:bg-green-400 shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)]' : 'bg-green-500 hover:bg-green-600 text-white shadow-[0_0_15px_rgba(34,197,94,0.3)]'}`}>
          保存体验机档案
        </button>
      </div>
    </div>
  );
};

const DEFAULT_DESKTOP_WALLPAPER = '/dashboard-wallpaper-apple-minimal.jpg';
const DESKTOP_LIGHT_THEMES = [
  { id: 'amber', label: '暖光' },
  { id: 'blue', label: '冷光' },
  { id: 'green', label: '青光' },
  { id: 'violet', label: '紫光' }
];

// ==========================================
// 1. Supabase 数据库操作层
// ==========================================

// 离线存储辅助函数
const OfflineDB = {
  getStock: () => JSON.parse(localStorage.getItem('offline_stock') || '[]'),
  getSales: () => JSON.parse(localStorage.getItem('offline_sales') || '[]'),
  getDemos: () => JSON.parse(localStorage.getItem('offline_demos') || '[]'),
  getStockIn: () => JSON.parse(localStorage.getItem('offline_stock_in') || '[]'),
  updateStock: (id, updates) => {
    const items = OfflineDB.getStock();
    const index = items.findIndex(i => i.id === id);
    if (index >= 0) {
      items[index] = { ...items[index], ...updates };
      localStorage.setItem('offline_stock', JSON.stringify(items));
    }
  },
  addStock: (item) => {
    const items = OfflineDB.getStock();
    items.push(item);
    localStorage.setItem('offline_stock', JSON.stringify(items));
    return item;
  },
  addSale: (item) => {
    const items = OfflineDB.getSales();
    items.push(item);
    localStorage.setItem('offline_sales', JSON.stringify(items));
    return item;
  },
  updateSale: (id, updates) => {
    const items = OfflineDB.getSales();
    const index = items.findIndex(i => i.id === id);
    if (index >= 0) {
      items[index] = { ...items[index], ...updates };
      localStorage.setItem('offline_sales', JSON.stringify(items));
    }
  },
  deleteSale: (id) => {
    const items = OfflineDB.getSales().filter(i => i.id !== id);
    localStorage.setItem('offline_sales', JSON.stringify(items));
  },
  addDemo: (item) => {
    const items = OfflineDB.getDemos();
    items.push(item);
    localStorage.setItem('offline_demos', JSON.stringify(items));
    return item;
  },
  deleteDemo: (id) => {
    const items = OfflineDB.getDemos().filter(i => i.id !== id);
    localStorage.setItem('offline_demos', JSON.stringify(items));
  },
  updateDemo: (id, updates) => {
    const items = OfflineDB.getDemos();
    const index = items.findIndex(i => i.id === id);
    if (index >= 0) {
      items[index] = { ...items[index], ...updates };
      localStorage.setItem('offline_demos', JSON.stringify(items));
    }
  },
  addStockIn: (item) => {
    const items = OfflineDB.getStockIn();
    items.push(item);
    localStorage.setItem('offline_stock_in', JSON.stringify(items));
    return item;
  },
  deleteStock: (id) => {
    const items = OfflineDB.getStock().filter(i => i.id !== id);
    localStorage.setItem('offline_stock', JSON.stringify(items));
  }
};

// 数据库操作类
const DB = {
  offlineMode: false,
  enableOfflineMode: () => { DB.offlineMode = true; },
  
  // 获取库存数据
  getStock: async () => {
    if (DB.offlineMode) return OfflineDB.getStock();
    const { data, error } = await supabase.from(TABLES.STOCK).select('*');
    if (error) throw error;
    return data || [];
  },
  // 获取销售记录
  getSales: async () => {
    if (DB.offlineMode) return OfflineDB.getSales();
    const { data, error } = await supabase.from(TABLES.SALES).select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },
  // 获取体验机
  getDemos: async () => {
    if (DB.offlineMode) return OfflineDB.getDemos();
    const { data, error } = await supabase.from(TABLES.DEMOS).select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },
  // 获取入库记录
  getStockIn: async () => {
    if (DB.offlineMode) return OfflineDB.getStockIn();
    const { data, error } = await supabase.from(TABLES.STOCK_IN).select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },
  // 更新库存
  updateStock: async (id, updates) => {
    if (DB.offlineMode) return OfflineDB.updateStock(id, updates);
    const { error } = await supabase.from(TABLES.STOCK).update(updates).eq('id', id);
    if (error) throw error;
  },
  // 添加库存记录
  addStock: async (item) => {
    if (DB.offlineMode) return OfflineDB.addStock(item);
    const { data, error } = await supabase.from(TABLES.STOCK).insert([item]).select();
    if (error) throw error;
    return data[0];
  },
  // 添加销售记录
  addSale: async (item) => {
    if (DB.offlineMode) return OfflineDB.addSale(item);
    const { data, error } = await supabase.from(TABLES.SALES).insert([item]).select();
    if (error) throw error;
    return data[0];
  },
  // 更新销售记录
  updateSale: async (id, updates) => {
    if (DB.offlineMode) return OfflineDB.updateSale(id, updates);
    const { error } = await supabase.from(TABLES.SALES).update(updates).eq('id', id);
    if (error) throw error;
  },
  // 删除销售记录
  deleteSale: async (id) => {
    if (DB.offlineMode) return OfflineDB.deleteSale(id);
    const { error } = await supabase.from(TABLES.SALES).delete().eq('id', id);
    if (error) throw error;
  },
  // 添加体验机
  addDemo: async (item) => {
    if (DB.offlineMode) return OfflineDB.addDemo(item);
    const { data, error } = await supabase.from(TABLES.DEMOS).insert([item]).select();
    if (error) throw error;
    return data[0];
  },
  // 删除体验机
  deleteDemo: async (id) => {
    if (DB.offlineMode) return OfflineDB.deleteDemo(id);
    const { error } = await supabase.from(TABLES.DEMOS).delete().eq('id', id);
    if (error) throw error;
  },
  // 更新体验机
  updateDemo: async (id, updates) => {
    if (DB.offlineMode) return OfflineDB.updateDemo(id, updates);
    const { error } = await supabase.from(TABLES.DEMOS).update(updates).eq('id', id);
    if (error) throw error;
  },
  // 添加入库记录
  addStockIn: async (item) => {
    if (DB.offlineMode) return OfflineDB.addStockIn(item);
    const { data, error } = await supabase.from(TABLES.STOCK_IN).insert([item]).select();
    if (error) throw error;
    return data[0];
  },
  // 删除库存记录
  deleteStock: async (id) => {
    if (DB.offlineMode) return OfflineDB.deleteStock(id);
    const { error } = await supabase.from(TABLES.STOCK).delete().eq('id', id);
    if (error) throw error;
  },
  // 导出所有数据（本地备份）
  export: async () => {
    const [stock, sales, demos] = await Promise.all([
      DB.getStock(),
      DB.getSales(),
      DB.getDemos()
    ]);
    return { stock, sales, demos, exportTime: new Date().toISOString() };
  }
};

// iPhone 17 系列正确配置 (2025)
const IPHONE_17_MODELS = {
  'iPhone 17': {
    colors: ['薰衣草紫', '鼠尾草绿', '青雾蓝', '白色', '黑色'],
    capacities: ['256GB', '512GB', '1TB']
  },
  'iPhone 17 Air': {
    colors: ['深空黑', '云白', '浅金', '天蓝'],
    capacities: ['256GB', '512GB', '1TB']
  },
  'iPhone 17 Pro': {
    colors: ['银色', '星宇橙', '深蓝色'],
    capacities: ['256GB', '512GB', '1TB']
  },
  'iPhone 17 Pro Max': {
    colors: ['银色', '星宇橙', '深蓝色'],
    capacities: ['256GB', '512GB', '1TB', '2TB']
  }
};

// 默认配置（取所有型号的并集）
const DEFAULT_MODELS = Object.keys(IPHONE_17_MODELS);
const DEFAULT_COLORS = [...new Set(Object.values(IPHONE_17_MODELS).flatMap(m => m.colors))];
const DEFAULT_CAPACITIES = [...new Set(Object.values(IPHONE_17_MODELS).flatMap(m => m.capacities))];

// 体验机/二手机扩展机型池
const EXTENDED_MODELS = ['iPhone 17 Pro Max', 'iPhone 17 Pro', 'iPhone 17 Air', 'iPhone 17', 'iPhone 16 Pro Max', 'iPhone 16 Pro', 'iPhone 16', 'iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 13 Pro Max', 'iPhone 12 Pro Max'];
const EXTENDED_COLORS = [...DEFAULT_COLORS, '原色钛金属', '黑色钛金属', '白色钛金属', '沙漠色钛金属', '金色'];
const EXTENDED_CAPACITIES = ['128GB', '256GB', '512GB', '1TB', '2TB', '-'];

// 型号排序权重函数（数字大的排前面）
const getModelWeight = (model) => {
  const match = model.match(/iPhone\s*(\d+)\s*(Pro\s*Max|Pro|Air|Plus|Mini)?/i);
  if (!match) return 0;
  const num = parseInt(match[1]) || 0;
  const variant = match[2] ? match[2].toLowerCase().replace(/\s/g, '') : '';
  let variantWeight = 0;
  if (variant.includes('promax')) variantWeight = 4;
  else if (variant.includes('pro')) variantWeight = 3;
  else if (variant.includes('air')) variantWeight = 2.5;
  else if (variant.includes('plus')) variantWeight = 2;
  else if (variant.includes('mini')) variantWeight = 1;
  return num * 10 + variantWeight;
};

// 登录组件 - 带台灯交互效果
const LoginPage = ({ onLogin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isOn, setIsOn] = useState(false);
  const [shadeHue, setShadeHue] = useState(200);
  const [knobY, setKnobY] = useState(0);
  const [cordPath, setCordPath] = useState('M150 280 L150 340');
  const [eyeRotation, setEyeRotation] = useState(180);
  const [formVisible, setFormVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  
  const knobYRef = useRef(0);
  const cordRootY = 280;
  const startY = 340;

  // 播放点击音效
  const playClickSound = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.type = 'square';
      oscillator.frequency.setValueAtTime(150, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.1);
      gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.1);
    } catch (e) {
      // 忽略音频错误
    }
  };

  // 切换台灯状态
  const toggleLamp = () => {
    setIsOn(prev => {
      const newIsOn = !prev;
      playClickSound();

      if (newIsOn) {
        // 随机色调
        const newHue = Math.floor(Math.random() * 360);
        setShadeHue(newHue);
        setFormVisible(true);
        // 眼睛向上看
        setEyeRotation(0);
      } else {
        setFormVisible(false);
        // 眼睛向下看
        setEyeRotation(180);
      }
      return newIsOn;
    });
  };

  // 处理拉绳拖拽
  const handleKnobMouseDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    
    const clientY = e.clientY || e.touches?.[0]?.clientY;
    const initialKnobY = knobYRef.current;

    const handleMouseMove = (moveEvent) => {
      const currentClientY = moveEvent.clientY || moveEvent.touches?.[0]?.clientY;
      const deltaY = currentClientY - clientY;
      const newY = Math.max(0, Math.min(100, initialKnobY + deltaY));
      
      knobYRef.current = newY;
      setKnobY(newY);
      
      // 更新绳索路径
      const currentKnobY = startY + newY;
      const midX = 150 + (newY * 0.1);
      setCordPath(`M150 ${cordRootY} Q${midX} ${(cordRootY + currentKnobY) / 2} 150 ${currentKnobY}`);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      
      const finalY = knobYRef.current;
      
      // 如果拉下来超过50，切换台灯
      if (finalY > 50) {
        toggleLamp();
      }
      
      // 绳索回弹动画 - 加快到150ms
      let start = null;
      const initialY = finalY;
      
      const animate = (timestamp) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / 150, 1); // 从300改为150
        // 弹性效果 - 加强弹性
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentY = initialY * (1 - easeOut);
        
        knobYRef.current = currentY;
        setKnobY(currentY);
        setCordPath(`M150 ${cordRootY} L150 ${startY + currentY}`);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          knobYRef.current = 0;
          setKnobY(0);
          setCordPath(`M150 ${cordRootY} L150 ${startY}`);
        }
      };
      requestAnimationFrame(animate);

      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchmove', handleMouseMove);
      document.removeEventListener('touchend', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('touchmove', handleMouseMove, { passive: false });
    document.addEventListener('touchend', handleMouseUp);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isOn) {
      setError('请先拉下台灯开关');
      setTimeout(() => setError(''), 2000);
      return;
    }
    if (password === '0000') {
      onLogin();
    } else {
      setError('密码错误');
      setTimeout(() => setError(''), 2000);
    }
  };

  // 动态颜色
  const accentColor = `hsl(${shadeHue}, 90%, 65%)`;
  const accentGlow = `hsla(${shadeHue}, 90%, 65%, 0.3)`;

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 overflow-hidden transition-all duration-500"
      style={{ backgroundColor: '#121921' }}
    >
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-20 w-full max-w-5xl flex-wrap">
        {/* 台灯区域 */}
        <div className="relative w-[300px] h-[400px] flex flex-col items-center justify-end">
          <svg id="lamp-svg" viewBox="0 0 300 400" className="w-full h-auto overflow-visible">
            {/* 最外层光晕 - 大范围氛围 */}
            <ellipse 
              cx="150" 
              cy="180" 
              rx="250" 
              ry="180" 
              fill={accentColor}
              style={{
                filter: 'blur(100px)',
                opacity: isOn ? 0.3 : 0,
                transition: 'opacity 0.5s ease, fill 0.5s ease'
              }}
            />
            {/* 外层光晕 */}
            <ellipse 
              cx="150" 
              cy="180" 
              rx="200" 
              ry="140" 
              fill={accentColor}
              style={{
                filter: 'blur(70px)',
                opacity: isOn ? 0.45 : 0,
                transition: 'opacity 0.45s ease, fill 0.45s ease'
              }}
            />
            {/* 中层光晕 */}
            <ellipse 
              cx="150" 
              cy="180" 
              rx="160" 
              ry="110" 
              fill={accentColor}
              style={{
                filter: 'blur(50px)',
                opacity: isOn ? 0.6 : 0,
                transition: 'opacity 0.4s ease, fill 0.4s ease'
              }}
            />
            {/* 内层光晕 */}
            <ellipse 
              cx="150" 
              cy="180" 
              rx="120" 
              ry="80" 
              fill={accentColor}
              style={{
                filter: 'blur(25px)',
                opacity: isOn ? 0.8 : 0,
                transition: 'opacity 0.35s ease, fill 0.35s ease'
              }}
            />
            {/* 核心亮光 */}
            <ellipse 
              cx="150" 
              cy="180" 
              rx="80" 
              ry="50" 
              fill={accentColor}
              style={{
                filter: 'blur(12px)',
                opacity: isOn ? 0.95 : 0,
                transition: 'opacity 0.3s ease, fill 0.3s ease'
              }}
            />
            {/* 中心亮点 */}
            <ellipse 
              cx="150" 
              cy="180" 
              rx="40" 
              ry="25" 
              fill="white"
              style={{
                filter: 'blur(5px)',
                opacity: isOn ? 0.7 : 0,
                transition: 'opacity 0.3s ease'
              }}
            />
            
            {/* 灯座 */}
            <path 
              d="M100 380 Q150 360 200 380 L210 400 L90 400 Z" 
              fill="#2c3e50"
              style={{ transition: 'fill 0.3s ease' }}
            />
            {/* 灯杆 */}
            <rect 
              x="145" 
              y="280" 
              width="10" 
              height="100" 
              rx="5" 
              fill="#2c3e50"
              style={{ transition: 'fill 0.3s ease' }}
            />
            
            {/* 灯头 */}
            <g style={{ transformOrigin: '150px 150px' }}>
              <path 
                d="M80 280 L220 280 L200 150 L100 150 Z" 
                fill="#34495e"
                style={{ transition: 'fill 0.3s ease' }}
              />
              {/* 台灯表情 - 眼睛、鼻子、嘴巴 */}
              <g 
                transform={`translate(0, ${eyeRotation === 0 ? -5 : 10})`}
                style={{
                  transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
              >
                {/* 眼睛 */}
                <circle cx="125" cy="215" r="10" fill="white" />
                <circle cx="175" cy="215" r="10" fill="white" />
                
                {/* 眼珠 - 开灯时向上看，关灯时向下看 */}
                <circle 
                  cx="125" 
                  cy={isOn ? "212" : "218"} 
                  r="4" 
                  fill="#121921"
                  style={{ transition: 'cy 0.4s ease' }}
                />
                <circle 
                  cx="175" 
                  cy={isOn ? "212" : "218"} 
                  r="4" 
                  fill="#121921"
                  style={{ transition: 'cy 0.4s ease' }}
                />
                
                {/* 高光 */}
                <circle cx="128" cy={isOn ? "210" : "216"} r="2" fill="white" style={{ transition: 'cy 0.4s ease' }} />
                <circle cx="178" cy={isOn ? "210" : "216"} r="2" fill="white" style={{ transition: 'cy 0.4s ease' }} />
                
                {/* 鼻子 */}
                <ellipse cx="150" cy="235" rx="4" ry="6" fill="#2c3e50" />
                
                {/* 嘴巴 - 开灯时开心(弧形向上)，关灯时难过(弧形向下) */}
                <path 
                  d={isOn ? "M135 250 Q150 265 165 250" : "M135 260 Q150 245 165 260"}
                  stroke="#2c3e50"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                  style={{ transition: 'd 0.4s ease' }}
                />
                
                {/* 腮红 - 只在开灯时显示 */}
                <circle 
                  cx="110" 
                  cy="230" 
                  r="6" 
                  fill={accentColor}
                  style={{
                    opacity: isOn ? 0.4 : 0,
                    filter: 'blur(3px)',
                    transition: 'opacity 0.4s ease'
                  }}
                />
                <circle 
                  cx="190" 
                  cy="230" 
                  r="6" 
                  fill={accentColor}
                  style={{
                    opacity: isOn ? 0.4 : 0,
                    filter: 'blur(3px)',
                    transition: 'opacity 0.4s ease'
                  }}
                />
              </g>
            </g>

            {/* 拉绳 */}
            <path 
              d={cordPath}
              stroke="#94a3b8"
              strokeWidth="2"
              fill="none"
              style={{ transition: 'd 0.1s linear' }}
            />
            {/* 拉绳开关 */}
            <circle 
              cx="150" 
              cy={startY + knobY} 
              r="8" 
              fill="#cbd5e1"
              style={{ 
                cursor: isDragging ? 'grabbing' : 'grab',
                transition: isDragging ? 'none' : 'cy 0.3s ease'
              }}
              onMouseDown={handleKnobMouseDown}
              onTouchStart={handleKnobMouseDown}
            />
          </svg>
          
        </div>

        {/* 登录表单 */}
        <div 
          className="w-full max-w-[380px] p-8 md:p-10 rounded-[20px] backdrop-blur-[10px]"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            border: `2px solid ${isOn ? accentColor : 'transparent'}`,
            borderColor: isOn ? accentColor : 'rgba(255,255,255,0.1)',
            boxShadow: isOn 
              ? `0 20px 50px rgba(0, 0, 0, 0.3), 0 0 30px ${accentGlow}`
              : '0 20px 50px rgba(0, 0, 0, 0.3)',
            opacity: formVisible ? 1 : 0,
            transform: formVisible ? 'scale(1)' : 'scale(0.8)',
            pointerEvents: formVisible ? 'all' : 'none',
            transition: 'opacity 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.4s ease, box-shadow 0.4s ease'
          }}
        >
          <h2 className="text-white text-2xl font-light tracking-wide text-center mb-8">
            欢迎回来
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[#94a3b8] text-sm mb-2">账号</label>
              <div 
                className="w-full px-4 py-3 rounded-[10px] text-white font-medium"
                style={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                苹果专营店
              </div>
            </div>

            <div>
              <label className="block text-[#94a3b8] text-sm mb-2">密码</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-[10px] text-white outline-none transition-all"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = accentColor;
                  e.target.style.boxShadow = `0 0 10px ${accentGlow}`;
                  e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  e.target.style.boxShadow = 'none';
                  e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                }}
              />
              {error && (
                <p className="text-red-400 text-sm mt-2 flex items-center gap-1">
                  <AlertCircle size={14} /> {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-[10px] font-bold transition-all hover:opacity-90 hover:-translate-y-0.5"
              style={{
                backgroundColor: accentColor,
                color: '#121921',
                marginTop: '10px'
              }}
            >
              登 录
            </button>
          </form>

          <div className="mt-5 text-center">
            <span className="text-[#64748b] text-sm hover:text-white transition-colors cursor-pointer">
              忘记密码？
            </span>
          </div>
        </div>
      </div>

    </div>
  );
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [stockList, setStockList] = useState([]);
  const [salesList, setSalesList] = useState([]);
  const [demoList, setDemoList] = useState([]);
  const [stockInList, setStockInList] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // 页面导航状态
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [inventoryFilter, setInventoryFilter] = useState('全部'); 
  const [desktopInventoryStatusFilter, setDesktopInventoryStatusFilter] = useState('全部状态');
  const [desktopInventorySeriesFilter, setDesktopInventorySeriesFilter] = useState('全部系列');
  const [desktopInventoryColorFilter, setDesktopInventoryColorFilter] = useState('全部颜色');
  const [desktopInventoryCapacityFilter, setDesktopInventoryCapacityFilter] = useState('所有容量');
  const [desktopDemoModelFilter, setDesktopDemoModelFilter] = useState('全部型号');
  const [desktopDemoStatusFilter, setDesktopDemoStatusFilter] = useState('全部状态');
  const [desktopDemoCapacityFilter, setDesktopDemoCapacityFilter] = useState('全部容量');
  const [desktopDemoColorFilter, setDesktopDemoColorFilter] = useState('全部颜色');

  // 体验机录入表单状态
  const [demoModel, setDemoModel] = useState(EXTENDED_MODELS[0]);
  const [demoColor, setDemoColor] = useState('银色');
  const [demoCapacity, setDemoCapacity] = useState('256GB');
  const [demoSN, setDemoSN] = useState('');
  const [demoWarranty, setDemoWarranty] = useState('');
  const [demoPrice, setDemoPrice] = useState('');
  const [demoBattery, setDemoBattery] = useState('100');

  const [globalSearch, setGlobalSearch] = useState('');
  const [toast, setToast] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [desktopLightTone, setDesktopLightTone] = useState(() => localStorage.getItem('desktop_dark_light_tone') || 'amber');
  const [desktopWallpaper, setDesktopWallpaper] = useState(() => localStorage.getItem('desktop_dashboard_wallpaper') || DEFAULT_DESKTOP_WALLPAPER);
  const [showWallpaperPanel, setShowWallpaperPanel] = useState(false);
  const [wallpaperPathInput, setWallpaperPathInput] = useState(() => {
    const savedWallpaper = localStorage.getItem('desktop_dashboard_wallpaper') || '';
    return savedWallpaper.startsWith('data:') ? '' : savedWallpaper;
  });
  const wallpaperInputRef = useRef(null);

  useEffect(() => {
    const savedWallpaper = localStorage.getItem('desktop_dashboard_wallpaper');
    if (
      savedWallpaper === '/dashboard-wallpaper.svg'
      || savedWallpaper === '/dashboard-wallpaper-4k.jpg'
      || savedWallpaper === '/dashboard-wallpaper-apple.jpg'
    ) {
      localStorage.removeItem('desktop_dashboard_wallpaper');
      setDesktopWallpaper(DEFAULT_DESKTOP_WALLPAPER);
      setWallpaperPathInput('');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('desktop_dark_light_tone', desktopLightTone);
  }, [desktopLightTone]);

  useEffect(() => {
    if (isDarkTheme) {
      setShowWallpaperPanel(false);
    }
  }, [isDarkTheme]);
  
  // 今日售出编辑弹窗状态
  const [showTodaySalesEdit, setShowTodaySalesEdit] = useState(false);
  const [manualTodaySales, setManualTodaySales] = useState(null); // null 表示使用自动统计
  
  // 库存编辑状态
  const [editingStock, setEditingStock] = useState(null);
  const [editQty, setEditQty] = useState('');
  
  // 全新机配置状态
  const [iphoneModels, setIphoneModels] = useState(DEFAULT_MODELS);
  const [iphoneColors, setIphoneColors] = useState(DEFAULT_COLORS);
  const [iphoneCapacities, setIphoneCapacities] = useState(DEFAULT_CAPACITIES);
  
  // 全新机配置编辑状态
  const [showConfigPanel, setShowConfigPanel] = useState(false);
  const [newModelName, setNewModelName] = useState('');
  const [newColorName, setNewColorName] = useState('');
  const [newCapacityName, setNewCapacityName] = useState('');
  
  // 体验机配置状态
  const [demoModels, setDemoModels] = useState(EXTENDED_MODELS);
  const [demoColors, setDemoColors] = useState(EXTENDED_COLORS);
  const [demoCapacities, setDemoCapacities] = useState(EXTENDED_CAPACITIES);
  
  // 排序后的体验机型号（用于下拉选择）
  const sortedDemoModels = useMemo(() => {
    return [...demoModels].sort((a, b) => getModelWeight(b) - getModelWeight(a));
  }, [demoModels]);
  
  // 体验机配置管理弹窗状态
  const [showDemoConfigPanel, setShowDemoConfigPanel] = useState(false);
  const [newDemoModel, setNewDemoModel] = useState('');

  // 库存录入弹窗状态（桌面端使用）
  const [showStockInputModal, setShowStockInputModal] = useState(false);
  const [stockInputModel, setStockInputModel] = useState(iphoneModels[0] || 'iPhone 16 Pro Max');
  const [stockInputColor, setStockInputColor] = useState('');
  const [stockInputCapacity, setStockInputCapacity] = useState('');
  const [stockInputQuantity, setStockInputQuantity] = useState('1');
  const [newDemoColor, setNewDemoColor] = useState('');
  const [newDemoCapacity, setNewDemoCapacity] = useState('');
  
  // 体验机录入弹窗状态
  const [showDemoInputModal, setShowDemoInputModal] = useState(false);
  
  // 销售登记弹窗状态
  const [showSaleModal, setShowSaleModal] = useState(false);
  const [saleType, setSaleType] = useState('new');
  const [saleCustomerName, setSaleCustomerName] = useState('');
  const [salePhone, setSalePhone] = useState('');
  const [saleModel, setSaleModel] = useState(DEFAULT_MODELS[0]);
  const [saleColor, setSaleColor] = useState('');
  const [saleCapacity, setSaleCapacity] = useState('');
  const [selectedDemoId, setSelectedDemoId] = useState('');
  const [showDemoSelector, setShowDemoSelector] = useState(false); // 体验机选择弹窗
  const [selectedDemoModelView, setSelectedDemoModelView] = useState(''); // 当前查看的体验机型号
  const [selectedDemoDetail, setSelectedDemoDetail] = useState(null); // 当前查看的体验机详情（弹窗用）
  const [selectedSaleModelView, setSelectedSaleModelView] = useState(''); // 当前查看的客户购买机型
  const [selectedSaleDetail, setSelectedSaleDetail] = useState(null); // 当前查看的客户购买详情（弹窗用）
  
  // 桌面端检测
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);
  
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const [selectedSaleTypeView, setSelectedSaleTypeView] = useState(''); // 当前查看的销售类型（'全新机'/'体验机'）
  const [salePrice, setSalePrice] = useState('');
  const [saleNote, setSaleNote] = useState('');
  const [saleDate, setSaleDate] = useState('');
  
  // 编辑销售记录状态
  const [editingSaleId, setEditingSaleId] = useState(null);

  // ==========================================
  // 2. 数据获取与初始化
  // ==========================================
  
  // 离线模式标志
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  
  useEffect(() => {
    // 从 Supabase 加载数据
    const loadData = async () => {
      try {
        // 加载配置
        const savedModels = localStorage.getItem('store_config_models');
        const savedColors = localStorage.getItem('store_config_colors');
        const savedCapacities = localStorage.getItem('store_config_capacities');
        
        if (savedModels) setIphoneModels(JSON.parse(savedModels));
        if (savedColors) setIphoneColors(JSON.parse(savedColors));
        if (savedCapacities) setIphoneCapacities(JSON.parse(savedCapacities));
        
        // 加载体验机配置
        const savedDemoModels = localStorage.getItem('demo_config_models');
        const savedDemoColors = localStorage.getItem('demo_config_colors');
        const savedDemoCapacities = localStorage.getItem('demo_config_capacities');
        
        if (savedDemoModels) setDemoModels(JSON.parse(savedDemoModels));
        if (savedDemoColors) setDemoColors(JSON.parse(savedDemoColors));
        if (savedDemoCapacities) setDemoCapacities(JSON.parse(savedDemoCapacities));

        // 从 Supabase 加载数据
        const [stocks, sales, demos, stockIns] = await Promise.all([
          DB.getStock(),
          DB.getSales(),
          DB.getDemos(),
          DB.getStockIn()
        ]);

        // 如果是空库存，初始化
        if (stocks.length === 0) {
          const newStocks = seedInitialStock();
          // 批量插入初始库存
          for (const stock of newStocks) {
            await DB.addStock(stock);
          }
          setStockList(newStocks);
        } else {
          setStockList(stocks);
        }
        
        if (demos.length === 0) {
          const newDemos = seedInitialDemos();
          for (const demo of newDemos) {
            await DB.addDemo(demo);
          }
          setDemoList(newDemos);
        } else {
          setDemoList(demos);
        }

        setSalesList(sales);
        setStockInList(stockIns);
        setLoading(false);
      } catch (error) {
        console.error('加载数据失败:', error);
        // 切换到离线模式
        setIsOfflineMode(true);
        DB.enableOfflineMode();
        showToast('⚠️ 已切换到离线模式（数据仅保存在本地）');
        
        // 从 localStorage 加载离线数据
        const offlineStocks = localStorage.getItem('offline_stock');
        const offlineSales = localStorage.getItem('offline_sales');
        const offlineDemos = localStorage.getItem('offline_demos');
        const offlineStockIns = localStorage.getItem('offline_stock_in');
        
        if (offlineStocks) {
          setStockList(JSON.parse(offlineStocks));
        } else {
          // 初始化默认库存
          const newStocks = seedInitialStock();
          setStockList(newStocks);
          localStorage.setItem('offline_stock', JSON.stringify(newStocks));
        }
        
        if (offlineSales) {
          setSalesList(JSON.parse(offlineSales));
        }
        
        if (offlineDemos) {
          setDemoList(JSON.parse(offlineDemos));
        } else {
          const newDemos = seedInitialDemos();
          setDemoList(newDemos);
          localStorage.setItem('offline_demos', JSON.stringify(newDemos));
        }
        
        if (offlineStockIns) {
          setStockInList(JSON.parse(offlineStockIns));
        }
        
        setLoading(false);
      }
    };

    loadData();
    
    // 设置实时订阅（可选）
    const setupSubscriptions = () => {
      // 订阅库存变化
      const stockSubscription = supabase
        .channel('stock_changes')
        .on('postgres_changes', { event: '*', schema: 'public', table: TABLES.STOCK }, () => {
          DB.getStock().then(setStockList);
        })
        .subscribe();
        
      // 订阅销售记录变化
      const salesSubscription = supabase
        .channel('sales_changes')
        .on('postgres_changes', { event: '*', schema: 'public', table: TABLES.SALES }, () => {
          DB.getSales().then(setSalesList);
        })
        .subscribe();
      
      return () => {
        stockSubscription.unsubscribe();
        salesSubscription.unsubscribe();
      };
    };
    
    return setupSubscriptions();
  }, []);
  
  // 保存配置到 localStorage
  const saveConfig = (models, colors, capacities) => {
    if (models) localStorage.setItem('store_config_models', JSON.stringify(models));
    if (colors) localStorage.setItem('store_config_colors', JSON.stringify(colors));
    if (capacities) localStorage.setItem('store_config_capacities', JSON.stringify(capacities));
  };
  
  // 添加新型号
  const addModel = () => {
    if (!newModelName.trim()) return showToast('⚠️ 型号名称不能为空');
    if (iphoneModels.includes(newModelName.trim())) return showToast('⚠️ 该型号已存在');
    
    const newModels = [...iphoneModels, newModelName.trim()];
    setIphoneModels(newModels);
    saveConfig(newModels, null, null);
    setNewModelName('');
    showToast('✅ 型号添加成功！');
  };
  
  // 删除型号
  const deleteModel = async (model) => {
    if (!confirm(`确定要删除型号 "${model}" 吗？\n\n注意：该型号的所有库存数据也会被删除！`)) return;

    try {
      const matchedStocks = stockList.filter(s => s.model === model);
      await Promise.all(matchedStocks.map(item => DB.deleteStock(item.id)));

      const updatedStocks = await DB.getStock();
      setStockList(updatedStocks);

      const newModels = iphoneModels.filter(m => m !== model);
      setIphoneModels(newModels);
      saveConfig(newModels, null, null);

      if (inventoryFilter === model) setInventoryFilter('全部');
      showToast('🗑️ 型号已删除');
    } catch (error) {
      console.error(error);
      showToast('❌ 删除型号失败: ' + error.message);
    }
  };
  
  // 添加新颜色
  const addColor = () => {
    if (!newColorName.trim()) return showToast('⚠️ 颜色名称不能为空');
    if (iphoneColors.includes(newColorName.trim())) return showToast('⚠️ 该颜色已存在');
    
    const newColors = [...iphoneColors, newColorName.trim()];
    setIphoneColors(newColors);
    saveConfig(null, newColors, null);
    setNewColorName('');
    showToast('✅ 颜色添加成功！');
  };
  
  // 删除颜色
  const deleteColor = async (color) => {
    if (!confirm(`确定要删除颜色 "${color}" 吗？\n\n注意：该颜色的所有库存数据也会被删除！`)) return;

    try {
      const matchedStocks = stockList.filter(s => s.color === color);
      await Promise.all(matchedStocks.map(item => DB.deleteStock(item.id)));

      const updatedStocks = await DB.getStock();
      setStockList(updatedStocks);

      const newColors = iphoneColors.filter(c => c !== color);
      setIphoneColors(newColors);
      saveConfig(null, newColors, null);
      showToast('🗑️ 颜色已删除');
    } catch (error) {
      console.error(error);
      showToast('❌ 删除颜色失败: ' + error.message);
    }
  };
  
  // 添加新容量
  const addCapacity = () => {
    if (!newCapacityName.trim()) return showToast('⚠️ 容量名称不能为空');
    if (iphoneCapacities.includes(newCapacityName.trim())) return showToast('⚠️ 该容量已存在');
    
    const newCapacities = [...iphoneCapacities, newCapacityName.trim()];
    setIphoneCapacities(newCapacities);
    saveConfig(null, null, newCapacities);
    setNewCapacityName('');
    showToast('✅ 容量添加成功！');
  };
  
  // 删除容量
  const deleteCapacity = async (capacity) => {
    if (!confirm(`确定要删除容量 "${capacity}" 吗？\n\n注意：该容量的所有库存数据也会被删除！`)) return;

    try {
      const matchedStocks = stockList.filter(s => s.capacity === capacity);
      await Promise.all(matchedStocks.map(item => DB.deleteStock(item.id)));

      const updatedStocks = await DB.getStock();
      setStockList(updatedStocks);

      const newCapacities = iphoneCapacities.filter(c => c !== capacity);
      setIphoneCapacities(newCapacities);
      saveConfig(null, null, newCapacities);
      showToast('🗑️ 容量已删除');
    } catch (error) {
      console.error(error);
      showToast('❌ 删除容量失败: ' + error.message);
    }
  };
  
  // ========== 体验机配置管理 ==========
  
  // 添加体验机型号
  const addDemoModel = () => {
    if (!newDemoModel.trim()) return showToast('⚠️ 型号名称不能为空');
    if (demoModels.includes(newDemoModel.trim())) return showToast('⚠️ 该型号已存在');
    
    const newModels = [...demoModels, newDemoModel.trim()].sort((a, b) => {
      // 简单的排序：数字大的排前面
      const numA = parseInt(a.match(/\d+/)?.[0] || 0);
      const numB = parseInt(b.match(/\d+/)?.[0] || 0);
      return numB - numA;
    });
    setDemoModels(newModels);
    localStorage.setItem('demo_config_models', JSON.stringify(newModels));
    setNewDemoModel('');
    showToast('✅ 体验机型号添加成功！');
  };
  
  // 删除体验机型号
  const deleteDemoModel = (model) => {
    if (confirm(`确定要删除体验机型号 "${model}" 吗？`)) {
      const newModels = demoModels.filter(m => m !== model);
      setDemoModels(newModels);
      localStorage.setItem('demo_config_models', JSON.stringify(newModels));
      showToast('🗑️ 型号已删除');
    }
  };
  
  // 添加体验机颜色
  const addDemoColor = () => {
    if (!newDemoColor.trim()) return showToast('⚠️ 颜色名称不能为空');
    if (demoColors.includes(newDemoColor.trim())) return showToast('⚠️ 该颜色已存在');
    
    const newColors = [...demoColors, newDemoColor.trim()];
    setDemoColors(newColors);
    localStorage.setItem('demo_config_colors', JSON.stringify(newColors));
    setNewDemoColor('');
    showToast('✅ 颜色添加成功！');
  };
  
  // 删除体验机颜色
  const deleteDemoColor = (color) => {
    if (confirm(`确定要删除颜色 "${color}" 吗？`)) {
      const newColors = demoColors.filter(c => c !== color);
      setDemoColors(newColors);
      localStorage.setItem('demo_config_colors', JSON.stringify(newColors));
      showToast('🗑️ 颜色已删除');
    }
  };
  
  // 添加体验机容量
  const addDemoCapacity = () => {
    if (!newDemoCapacity.trim()) return showToast('⚠️ 容量名称不能为空');
    if (demoCapacities.includes(newDemoCapacity.trim())) return showToast('⚠️ 该容量已存在');
    
    const newCapacities = [...demoCapacities, newDemoCapacity.trim()];
    setDemoCapacities(newCapacities);
    localStorage.setItem('demo_config_capacities', JSON.stringify(newCapacities));
    setNewDemoCapacity('');
    showToast('✅ 容量添加成功！');
  };
  
  // 删除体验机容量
  const deleteDemoCapacity = (capacity) => {
    if (confirm(`确定要删除容量 "${capacity}" 吗？`)) {
      const newCapacities = demoCapacities.filter(c => c !== capacity);
      setDemoCapacities(newCapacities);
      localStorage.setItem('demo_config_capacities', JSON.stringify(newCapacities));
      showToast('🗑️ 容量已删除');
    }
  };

  // 获取型号对应的颜色和容量
  const getModelConfig = (model) => {
    return IPHONE_17_MODELS[model] || { colors: [], capacities: [] };
  };

  // 初始化全新机库存（数量全部为0）
  const seedInitialStock = () => {
    const stocks = [];
    Object.keys(IPHONE_17_MODELS).forEach(model => {
      const config = IPHONE_17_MODELS[model];
      config.colors.forEach(color => {
        config.capacities.forEach(cap => {
          stocks.push({
            id: `${model}-${color}-${cap}`.replace(/\s+/g, '-'),
            model, 
            color, 
            capacity: cap, 
            quantity: 0
          });
        });
      });
    });
    return stocks;
  };

  // 初始化体验机数据（从截图提取的数据）
  const seedInitialDemos = () => {
    return [
      // iPhone 17 Pro Max
      { model: 'iPhone 17 Pro Max', color: '星宇橙色', capacity: '256GB', sn: 'LYJ0L2FJK', warranty: '2026.11.09', price: 9499, battery: 100 },
      { model: 'iPhone 17 Pro Max', color: '银色', capacity: '256GB', sn: 'DQD7PR2JGT', warranty: '2027.02.08', price: 9499, battery: 100 },
      { model: 'iPhone 17 Pro Max', color: '星宇橙', capacity: '256GB', sn: 'D9O39PN2MX', warranty: '2027.01.15', price: 9499, battery: 100 },
      { model: 'iPhone 17 Pro Max', color: '银色', capacity: '512GB', sn: 'MHGYWD42FK', warranty: '2026.10.12', price: 11499, battery: 100 },
      { model: 'iPhone 17 Pro Max', color: '星宇橙', capacity: '256GB', sn: 'J6G0X7X3PM', warranty: '2026.11.30', price: 9499, battery: 100 },
      { model: 'iPhone 17 Pro Max', color: '深蓝色', capacity: '512GB', sn: 'KXGX7F3W7Y', warranty: '2026.10.19', price: 11499, battery: 100 },
      { model: 'iPhone 17 Pro Max', color: '星宇橙色', capacity: '256GB', sn: 'FHX64F9VT7', warranty: '2027.03.09', price: 9499, battery: 100 },
      { model: 'iPhone 17 Pro Max', color: '深蓝色', capacity: '256GB', sn: 'GV25T7XHF6', warranty: '2027.03.19', price: 9499, battery: 100 },
      // iPhone 17
      { model: 'iPhone 17', color: '白色', capacity: '256GB', sn: 'J63FLWQ46T', warranty: '2027.01.23', price: 5499, battery: 100 },
      // iPhone 16 Pro Max
      { model: 'iPhone 16 Pro Max', color: '白色钛金属', capacity: '256GB', sn: 'JRP42TVXM0', warranty: '已过保', price: 8599, battery: 93 },
      { model: 'iPhone 16 Pro Max', color: '沙漠色钛金属', capacity: '512GB', sn: 'CWW7FV3TJJ', warranty: '已过保', price: 10499, battery: 94 },
      { model: 'iPhone 16 Pro Max', color: '金色', capacity: '256GB', sn: 'KT9M9KJWHN', warranty: '已过保', price: 8599, battery: 100 },
      { model: 'iPhone 16 Pro Max', color: '金', capacity: '256GB', sn: 'L544YC4L12', warranty: '已过保', price: 8599, battery: 100 },
      { model: 'iPhone 16 Pro Max', color: '黑', capacity: '256GB', sn: 'MT62P3QCYW', warranty: '已过保', price: 8599, battery: 100 },
      // iPhone 16
      { model: 'iPhone 16', color: '白色', capacity: '256GB', sn: 'QC3QX14V4H', warranty: '已过保', price: 4999, battery: 90 },
      // iPhone 15 Pro Max
      { model: 'iPhone 15 Pro Max', color: '蓝色', capacity: '256GB', sn: 'M570H4DKX3', warranty: '已过保', price: 6599, battery: 88 },
      // iPhone 15 Pro
      { model: 'iPhone 15 Pro', color: '原色钛金属', capacity: '256GB', sn: 'J6FFYK93GT', warranty: '已过保', price: 5999, battery: 88 },
      // iPhone 13 Pro Max
      { model: 'iPhone 13 Pro Max', color: '白色钛金属', capacity: '1TB', sn: '2MR', warranty: '已过保', price: 4999, battery: 85 },
      // iPhone 12 Pro Max
      { model: 'iPhone 12 Pro Max', color: '金色', capacity: '128GB', sn: 'D5G', warranty: '已过保', price: 2999, battery: 85 },
    ];
  };

  // ==========================================
  // 3. 业务逻辑
  // ==========================================
  
  // 处理体验机录入
  const handleDemoSubmit = async () => {
    try {
      if (!demoSN) {
        showToast('⚠️ 序列号(SN)不能为空！');
        return false;
      }
      if (!demoPrice) {
        showToast('⚠️ 请填写预估售价！');
        return false;
      }

      await DB.addDemo({
        model: demoModel, color: demoColor, capacity: demoCapacity,
        sn: demoSN.toUpperCase(), warranty: demoWarranty || '无保修', price: Number(demoPrice), battery: Number(demoBattery)
      });

      const updatedDemos = await DB.getDemos();
      setDemoList(updatedDemos);
      showToast('✅ 体验机录入成功！');
      setDemoSN(''); setDemoPrice(''); setDemoWarranty(''); setDemoBattery('100');
      return true;
    } catch (error) {
      console.error(error);
      showToast('❌ 录入失败: ' + error.message);
      return false;
    }
  };
  
  // 处理销售登记（用于客户页面）
  const handleSaleSubmit = async (saleData) => {
    try {
      const { customerName, phone, model, color, capacity, price, note, saleDate, saleType, demoId, isEdit, saleId } = saleData;
      
      if (!customerName || !phone) return showToast('⚠️ 顾客信息不能为空！');
      
      if (isEdit && saleId) {
        // 编辑模式 - 只更新销售记录，不处理库存
        const existingSale = salesList.find(s => s.id === saleId);
        if (!existingSale) return showToast('❌ 记录不存在！');
        
        const updates = {
          customer_name: customerName,
          phone,
          model,
          color,
          capacity,
          type: saleType === 'new' ? '全新机' : '体验机',
          price: price || null,
          note: note || ''
        };
        
        // 如果修改了时间，更新timestamp
        if (saleDate) {
          updates.created_at = new Date(saleDate).toISOString();
        }
        
        await DB.updateSale(saleId, updates);
        
        const updatedSales = await DB.getSales();
        setSalesList(updatedSales);
        showToast('✅ 记录已更新！');
        return true;
      }
      
      // 新增模式
      if (saleType === 'new') {
        // 新机销售 - 扣减库存
        const docId = `${model}-${color}-${capacity}`.replace(/\s+/g, '-');
        const stockItem = stockList.find(s => s.id === docId);
        const currentQty = stockItem ? stockItem.quantity : 0;
        
        if (currentQty <= 0) return showToast('❌ 该机库存不足！');
        
        await DB.updateStock(docId, { quantity: currentQty - 1 });
        const updatedStock = await DB.getStock();
        setStockList(updatedStock);
      } else if (saleType === 'demo' && demoId) {
        // 体验机销售 - 从体验机库存删除
        await DB.deleteDemo(demoId);
        const updatedDemos = await DB.getDemos();
        setDemoList(updatedDemos);
      }
      
      // 添加销售记录
      await DB.addSale({
        customer_name: customerName,
        phone,
        model,
        color,
        capacity,
        type: saleType === 'new' ? '全新机' : '体验机',
        price: price || null,
        note: note || '',
        demo_id: demoId || null
      });
      
      const updatedSales = await DB.getSales();
      setSalesList(updatedSales);
      showToast('✅ 销售登记成功！');
      return true;
    } catch (error) {
      console.error(error);
      showToast('❌ 登记失败: ' + error.message);
      return false;
    }
  };

  // 关闭销售登记弹窗
  const closeSaleModal = () => {
    setShowSaleModal(false);
    setEditingSaleId(null);
    setSaleType('new');
    setSaleCustomerName('');
    setSalePhone('');
    setSaleModel(DEFAULT_MODELS[0]);
    setSaleColor('');
    setSaleCapacity('');
    setSelectedDemoId('');
    setSalePrice('');
    setSaleNote('');
    setSaleDate('');
  };

  // 关闭库存录入弹窗
  const closeStockInputModal = () => {
    setShowStockInputModal(false);
    setStockInputModel(iphoneModels[0] || 'iPhone 16 Pro Max');
    setStockInputColor('');
    setStockInputCapacity('');
    setStockInputQuantity('1');
  };

  // 提交库存录入
  const submitStockInput = async () => {
    const qty = parseInt(stockInputQuantity, 10);
    if (!stockInputModel || !stockInputColor || !stockInputCapacity || isNaN(qty) || qty < 1) {
      showToast('❌ 请填写完整的库存信息');
      return;
    }

    try {
      // 检查是否已存在该库存记录
      const existingStock = stockList.find(
        s => s.model === stockInputModel && s.color === stockInputColor && s.capacity === stockInputCapacity
      );

      const stockId = `${stockInputModel}-${stockInputColor}-${stockInputCapacity}`.replace(/\s+/g, '-');

      if (existingStock) {
        // 更新现有库存
        const newQuantity = existingStock.quantity + qty;
        await DB.updateStock(existingStock.id, {
          quantity: newQuantity
        });
      } else {
        // 创建新库存记录
        await DB.addStock({
          id: stockId,
          model: stockInputModel,
          color: stockInputColor,
          capacity: stockInputCapacity,
          quantity: qty
        });
      }

      // 添加入库记录
      await DB.addStockIn({
        id: `in-${Date.now()}`,
        model: stockInputModel,
        color: stockInputColor,
        capacity: stockInputCapacity,
        quantity: qty
      });

      // 刷新库存列表
      const updatedStock = await DB.getStock();
      setStockList(updatedStock);

      showToast(`✅ 成功添加 ${qty} 台 ${stockInputModel} ${stockInputColor} ${stockInputCapacity}`);
      closeStockInputModal();
    } catch (error) {
      console.error(error);
      showToast('❌ 添加库存失败: ' + error.message);
    }
  };

  // 提交销售登记
  const submitSale = async () => {
    const selectedDemo = demoList.find(d => d.id === selectedDemoId);
    const success = await handleSaleSubmit({
      customerName: saleCustomerName,
      phone: salePhone,
      model: saleType === 'new' ? saleModel : (selectedDemo?.model || ''),
      color: saleType === 'new' ? saleColor : (selectedDemo?.color || ''),
      capacity: saleType === 'new' ? saleCapacity : (selectedDemo?.capacity || ''),
      price: salePrice,
      note: saleNote,
      saleDate: saleDate,
      saleType,
      demoId: saleType === 'demo' ? selectedDemoId : null,
      isEdit: !!editingSaleId,
      saleId: editingSaleId
    });
    
    if (success) {
      closeSaleModal();
    }
  };
  
  // 删除销售记录
  const deleteSale = async (saleId) => {
    if (confirm('确定要删除这条销售记录吗？')) {
      try {
        await DB.deleteSale(saleId);
        const updatedSales = await DB.getSales();
        setSalesList(updatedSales);
        showToast('🗑️ 记录已删除');
      } catch (error) {
        console.error(error);
        showToast('❌ 删除失败: ' + error.message);
      }
    }
  };

  const deleteDemoPhone = async (id) => {
    try {
      await DB.deleteDemo(id);
      const updatedDemos = await DB.getDemos();
      setDemoList(updatedDemos);
      showToast('🗑️ 已删除该体验机记录');
    } catch (error) {
      console.error(error);
      showToast('❌ 删除失败: ' + error.message);
    }
  };

  // 更新体验机
  const updateDemoPhone = async (id, updates) => {
    await DB.updateDemo(id, updates);
    const updatedDemos = await DB.getDemos();
    setDemoList(updatedDemos);
  };

  // 导出数据
  const exportData = async () => {
    try {
      const data = await DB.export();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `门店数据备份_${new Date().toLocaleDateString('zh-CN')}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('✅ 数据已导出！');
    } catch (error) {
      console.error(error);
      showToast('❌ 导出失败: ' + error.message);
    }
  };

  // 导入数据
  const importData = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const data = JSON.parse(event.target.result);
        
        // 导入到 Supabase
        if (data.stock && data.stock.length > 0) {
          for (const item of data.stock) {
            await DB.addStock(item);
          }
        }
        if (data.sales && data.sales.length > 0) {
          for (const item of data.sales) {
            await DB.addSale(item);
          }
        }
        if (data.demos && data.demos.length > 0) {
          for (const item of data.demos) {
            await DB.addDemo(item);
          }
        }
        
        // 刷新状态
        const [stocks, sales, demos] = await Promise.all([
          DB.getStock(),
          DB.getSales(),
          DB.getDemos()
        ]);
        setStockList(stocks);
        setSalesList(sales);
        setDemoList(demos);
        
        showToast('✅ 数据导入成功！');
      } catch (err) {
        console.error(err);
        showToast('❌ 数据导入失败: ' + err.message);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const persistDesktopWallpaper = (wallpaperValue) => {
    const nextWallpaper = wallpaperValue?.trim() || DEFAULT_DESKTOP_WALLPAPER;
    setDesktopWallpaper(nextWallpaper);

    if (nextWallpaper === DEFAULT_DESKTOP_WALLPAPER) {
      localStorage.removeItem('desktop_dashboard_wallpaper');
    } else {
      localStorage.setItem('desktop_dashboard_wallpaper', nextWallpaper);
    }
  };

  const applyWallpaperPath = () => {
    const trimmedPath = wallpaperPathInput.trim();
    if (!trimmedPath) {
      showToast('⚠️ 请输入壁纸路径');
      return;
    }

    persistDesktopWallpaper(trimmedPath);
    setShowWallpaperPanel(false);
    showToast('🖼️ 壁纸已更新');
  };

  const resetDesktopWallpaper = () => {
    persistDesktopWallpaper(DEFAULT_DESKTOP_WALLPAPER);
    setWallpaperPathInput('');
    setShowWallpaperPanel(false);
    showToast('✨ 已恢复默认壁纸');
  };

  const handleWallpaperUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('⚠️ 请选择图片文件');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const uploadedWallpaper = typeof reader.result === 'string' ? reader.result : '';
      if (!uploadedWallpaper) {
        showToast('❌ 壁纸读取失败');
        return;
      }

      persistDesktopWallpaper(uploadedWallpaper);
      setWallpaperPathInput('');
      setShowWallpaperPanel(false);
      showToast('🖼️ 壁纸已更新');
    };
    reader.onerror = () => showToast('❌ 壁纸读取失败');
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const navigateToInventory = (modelName) => {
    setInventoryFilter(modelName);
    setCurrentTab('inventory');
  };

  const navigateToDemos = (modelName) => {
    if (modelName && modelName !== '全部') {
      setSelectedDemoModelView(modelName);
    } else {
      setSelectedDemoModelView('');
    }
    setCurrentTab('demophones');
  };

  // ==========================================
  // 4. 数据派生
  // ==========================================
  const dashboardStats = useMemo(() => {
    const totalQty = stockList.reduce((acc, curr) => acc + curr.quantity, 0);
    const today = new Date().toDateString();
    const autoTodaySales = salesList.filter(s => {
      const timeField = s.created_at || s.timestamp;
      return timeField && new Date(timeField).toDateString() === today;
    }).length;
    // 如果手动设置了今日售出，使用手动值，否则使用自动统计
    const todaySales = manualTodaySales !== null ? manualTodaySales : autoTodaySales;
    
    // 计算当月售出（全新机 + 体验机）
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const monthSales = salesList.filter(s => {
      const timeField = s.created_at || s.timestamp;
      if (!timeField) return false;
      const saleDate = new Date(timeField);
      return saleDate.getFullYear() === currentYear && saleDate.getMonth() === currentMonth;
    }).length;
    
    const demoCount = demoList.length;

    const stockByModel = iphoneModels.map(model => {
      const qty = stockList.filter(s => s.model === model).reduce((acc, curr) => acc + curr.quantity, 0);
      return { model, qty, percentage: totalQty ? Math.round((qty / totalQty) * 100) : 0 };
    });
    
    // 体验机按型号分组统计
    const demoModels = [...new Set(demoList.map(d => d.model))].sort();
    const demoByModel = demoModels.map(model => {
      const count = demoList.filter(d => d.model === model).length;
      return { model, count };
    });

    const demoTotalValue = demoList.reduce((acc, curr) => acc + (Number(curr.price) || 0), 0);
    
    const batExcellent = demoList.filter(d => d.battery >= 95).length;
    const batGood = demoList.filter(d => d.battery >= 85 && d.battery < 95).length;
    const batWarning = demoList.filter(d => d.battery < 85).length;
    
    const warrantyOut = demoList.filter(d => d.warranty.includes('过保')).length;
    const warrantyIn = demoCount - warrantyOut;

    return { 
      totalQty, monthSales, todaySales, autoTodaySales, demoCount, stockByModel, demoByModel,
      demoTotalValue, 
      demoBatteryStats: { excellent: batExcellent, good: batGood, warning: batWarning },
      demoWarrantyStats: { in: warrantyIn, out: warrantyOut }
    };
  }, [stockList, salesList, demoList, stockInList]);

  const desktopDashboardData = useMemo(() => {
    const isSameDay = (left, right) => (
      left.getFullYear() === right.getFullYear() &&
      left.getMonth() === right.getMonth() &&
      left.getDate() === right.getDate()
    );

    const getSalesCountByDate = (targetDate) => salesList.filter((sale) => {
      const timeField = sale.created_at || sale.timestamp;
      return timeField && isSameDay(new Date(timeField), targetDate);
    }).length;

    const formatDateLabel = (date) => {
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${month}-${day}`;
    };

    const labels = [];
    const currentWeek = [];
    const previousWeek = [];

    for (let offset = 6; offset >= 0; offset -= 1) {
      const currentDate = new Date();
      currentDate.setHours(0, 0, 0, 0);
      currentDate.setDate(currentDate.getDate() - offset);

      const previousDate = new Date(currentDate);
      previousDate.setDate(previousDate.getDate() - 7);

      labels.push(formatDateLabel(currentDate));
      currentWeek.push(getSalesCountByDate(currentDate));
      previousWeek.push(getSalesCountByDate(previousDate));
    }

    const currentSevenDaySales = currentWeek.reduce((sum, value) => sum + value, 0);
    const previousSevenDaySales = previousWeek.reduce((sum, value) => sum + value, 0);
    const salesChangeRate = previousSevenDaySales
      ? Math.round(((currentSevenDaySales - previousSevenDaySales) / previousSevenDaySales) * 100)
      : (currentSevenDaySales > 0 ? 100 : 0);

    const demoChart = [...dashboardStats.demoByModel]
      .sort((a, b) => getModelWeight(a.model) - getModelWeight(b.model))
      .map((item, index) => ({
        ...item,
        label: item.model.replace('iPhone ', ''),
        color: ['#77d28a', '#78a8ff', '#ffb145', '#a287ff', '#9f88ef', '#f168b6', '#57c97f', '#5b93f6'][index % 8]
      }));

    const stockChart = dashboardStats.stockByModel
      .filter((item) => item.qty > 0)
      .sort((a, b) => getModelWeight(a.model) - getModelWeight(b.model))
      .map((item, index) => ({
        ...item,
        value: item.qty,
        label: item.model.replace('iPhone ', ''),
        color: ['#f9c84f', '#83adff', '#41c47d', '#ff914d', '#9e87ff', '#ec77aa'][index % 6]
      }));

    const assetLegend = [
      { label: '全新机库存', value: dashboardStats.totalQty, color: '#f9c84f' },
      { label: '体验机/二手机', value: dashboardStats.demoCount, color: '#5b93f6' },
      { label: '在途/待入库', value: 0, color: '#d5d9e1' }
    ];

    const totalAssets = assetLegend.reduce((sum, item) => sum + item.value, 0);
    const monthlyTarget = Math.max(20, dashboardStats.monthSales || 0);
    const monthlyProgress = monthlyTarget ? Math.min(100, Math.round((dashboardStats.monthSales / monthlyTarget) * 100)) : 0;

    return {
      labels,
      currentWeek,
      previousWeek,
      currentSevenDaySales,
      previousSevenDaySales,
      salesChangeRate,
      demoChart,
      stockChart,
      assetLegend,
      totalAssets,
      monthlyTarget,
      monthlyProgress
    };
  }, [salesList, dashboardStats]);

  const getStockQty = (model, color, capacity) => {
    const item = stockList.find(s => s.model === model && s.color === color && s.capacity === capacity);
    return item ? item.quantity : 0;
  };

  const getModelBadgeStyle = (model) => {
    if (model.includes('17')) return 'bg-blue-100 text-blue-700 border border-blue-200';
    if (model.includes('16')) return 'bg-amber-100 text-amber-700 border border-amber-200';
    if (model.includes('15')) return 'bg-purple-100 text-purple-700 border border-purple-200';
    if (model.includes('13') || model.includes('14')) return 'bg-emerald-100 text-emerald-700 border border-emerald-200';
    return 'bg-gray-100 text-gray-700 border border-gray-200';
  };

  // ==========================================
  // 5. 视图渲染函数
  // ==========================================
  const NavItem = ({ id, icon: Icon, label }) => {
    const isActive = currentTab === id;
    // 根据页面设置对应主题色
    const getActiveColor = () => {
      if (isDarkTheme) {
        switch(id) {
          case 'dashboard': return 'text-white';
          case 'inventory': return 'text-cyan-400';
          case 'demophones': return 'text-green-400';
          case 'customers': return 'text-purple-400';
          default: return 'text-cyan-400';
        }
      } else {
        switch(id) {
          case 'dashboard': return 'text-white';
          case 'inventory': return 'text-[#F6D048]';
          case 'demophones': return 'text-green-500';
          case 'customers': return 'text-blue-500';
          default: return 'text-[#F6D048]';
        }
      }
    };
    return (
      <div onClick={() => setCurrentTab(id)}
        className={`flex flex-col items-center justify-center p-2 md:p-3 rounded-xl md:rounded-full cursor-pointer transition-all duration-300 min-w-[60px] md:min-w-0 ${
          isActive 
            ? `${isDarkTheme ? 'bg-white/20 shadow-lg shadow-cyan-500/20' : 'bg-[#2D2D2D] shadow-md'} ${getActiveColor()}` 
            : `${isDarkTheme ? 'text-white/50 hover:text-white hover:bg-white/10' : 'text-gray-400 hover:text-gray-800 hover:bg-gray-100'}`
        }`} title={label}
      >
        <Icon size={20} className="md:w-6 md:h-6" />
        <span className="text-[10px] md:text-xs mt-1 md:mt-2 font-medium whitespace-nowrap">{label}</span>
      </div>
    );
  };

  const desktopLightThemeMeta = DESKTOP_LIGHT_THEMES.find((theme) => theme.id === desktopLightTone) || DESKTOP_LIGHT_THEMES[0];
  const desktopToneAccentMap = {
    amber: '#f5b45e',
    blue: '#74b4ff',
    green: '#66dea0',
    violet: '#bf8cff'
  };
  const desktopToneSecondaryMap = {
    amber: '#f3d3a7',
    blue: '#a6cfff',
    green: '#a7efc6',
    violet: '#d7b8ff'
  };
  const desktopToneAccent = desktopToneAccentMap[desktopLightTone] || desktopToneAccentMap.amber;
  const desktopToneSecondary = desktopToneSecondaryMap[desktopLightTone] || desktopToneSecondaryMap.amber;

  const cycleDesktopLightTone = () => {
    const currentIndex = DESKTOP_LIGHT_THEMES.findIndex((theme) => theme.id === desktopLightTone);
    const nextTheme = DESKTOP_LIGHT_THEMES[(currentIndex + 1) % DESKTOP_LIGHT_THEMES.length];
    setDesktopLightTone(nextTheme.id);
  };

  const renderDesktopLightSwitch = () => (
    <button
      type="button"
      onClick={cycleDesktopLightTone}
      data-tone={desktopLightTone}
      className="desktop-light-toggle"
      title={`切换灯光主题，当前：${desktopLightThemeMeta.label}`}
    >
      <span className="desktop-light-toggle-core">
        <Sparkles size={16} />
        <span>{desktopLightThemeMeta.label}</span>
      </span>
    </button>
  );

  const renderDesktopDashboard = () => {
    const storeName = '金汇路店';
    const fullDateLabel = new Date().toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    });

    const statCards = [
      {
        id: 'stock',
        label: '全新机库存',
        value: dashboardStats.totalQty,
        unit: '台',
        icon: Package,
        iconClass: 'bg-[#e8faf4] text-[#2fa48c]',
        darkIconClass: 'bg-[#3b2d16] text-[#ffd76a] shadow-[0_0_18px_rgba(255,215,106,0.15)]',
        accent: 'bg-[#efc764]',
        darkAccent: 'bg-[#ffd76a]',
        glowClass: 'from-[#fff3c5]/85 via-white/18 to-transparent',
        orbClass: 'bg-[#ffd76a]/24',
        iconStyle: {
          '--icon-glow': 'rgba(255, 199, 77, 0.28)',
          '--icon-core': 'rgba(255, 238, 186, 0.38)',
          '--icon-surface-start': 'rgba(255, 239, 184, 0.42)',
          '--icon-surface-end': 'rgba(255, 223, 132, 0.2)',
          '--icon-border': 'rgba(255, 218, 128, 0.4)'
        },
        darkIconStyle: {
          '--icon-glow': 'rgba(255, 215, 106, 0.22)',
          '--icon-core': 'rgba(255, 222, 138, 0.2)',
          '--icon-surface-start': 'rgba(78, 58, 21, 0.72)',
          '--icon-surface-end': 'rgba(47, 34, 10, 0.44)',
          '--icon-border': 'rgba(255, 215, 106, 0.18)'
        },
        onClick: () => navigateToInventory('全部')
      },
      {
        id: 'demo',
        label: '体验机/二手机',
        value: dashboardStats.demoCount,
        unit: '台',
        icon: MonitorSmartphone,
        iconClass: 'bg-[#e4eeff] text-[#175fff]',
        darkIconClass: 'bg-[#1f3147] text-[#7ab5ff] shadow-[0_0_18px_rgba(122,181,255,0.18)]',
        accent: 'bg-[#79a6ff]',
        darkAccent: 'bg-[#7ab5ff]',
        glowClass: 'from-[#dfeeff]/88 via-white/16 to-transparent',
        orbClass: 'bg-[#7ab5ff]/24',
        iconStyle: {
          '--icon-glow': 'rgba(67, 132, 255, 0.28)',
          '--icon-core': 'rgba(215, 232, 255, 0.4)',
          '--icon-surface-start': 'rgba(216, 231, 255, 0.42)',
          '--icon-surface-end': 'rgba(147, 189, 255, 0.18)',
          '--icon-border': 'rgba(128, 173, 255, 0.36)'
        },
        darkIconStyle: {
          '--icon-glow': 'rgba(122, 181, 255, 0.22)',
          '--icon-core': 'rgba(127, 179, 255, 0.2)',
          '--icon-surface-start': 'rgba(29, 50, 77, 0.78)',
          '--icon-surface-end': 'rgba(19, 36, 59, 0.42)',
          '--icon-border': 'rgba(122, 181, 255, 0.18)'
        },
        onClick: () => setCurrentTab('demophones')
      },
      {
        id: 'today',
        label: '今日售出',
        value: dashboardStats.todaySales,
        unit: '台',
        icon: ShoppingBag,
        iconClass: 'bg-[#e4f8e8] text-[#10a64d]',
        darkIconClass: 'bg-[#173626] text-[#63da8d] shadow-[0_0_18px_rgba(99,218,141,0.18)]',
        accent: 'bg-[#8de0a8]',
        darkAccent: 'bg-[#63da8d]',
        glowClass: 'from-[#e6ffec]/88 via-white/16 to-transparent',
        orbClass: 'bg-[#63da8d]/24',
        iconStyle: {
          '--icon-glow': 'rgba(55, 205, 109, 0.26)',
          '--icon-core': 'rgba(214, 255, 225, 0.38)',
          '--icon-surface-start': 'rgba(219, 250, 227, 0.42)',
          '--icon-surface-end': 'rgba(137, 231, 168, 0.18)',
          '--icon-border': 'rgba(111, 220, 148, 0.34)'
        },
        darkIconStyle: {
          '--icon-glow': 'rgba(99, 218, 141, 0.2)',
          '--icon-core': 'rgba(99, 218, 141, 0.2)',
          '--icon-surface-start': 'rgba(19, 56, 35, 0.76)',
          '--icon-surface-end': 'rgba(16, 38, 26, 0.44)',
          '--icon-border': 'rgba(99, 218, 141, 0.18)'
        },
        onClick: () => setShowTodaySalesEdit(true)
      },
      {
        id: 'month',
        label: '当月售出',
        value: dashboardStats.monthSales,
        unit: '台',
        icon: TrendingUp,
        iconClass: 'bg-[#efe5ff] text-[#7e4fff]',
        darkIconClass: 'bg-[#30214d] text-[#b78dff] shadow-[0_0_18px_rgba(183,141,255,0.18)]',
        accent: 'bg-[#b392ff]',
        darkAccent: 'bg-[#b78dff]',
        glowClass: 'from-[#efe4ff]/88 via-white/16 to-transparent',
        orbClass: 'bg-[#b78dff]/24',
        iconStyle: {
          '--icon-glow': 'rgba(144, 102, 255, 0.26)',
          '--icon-core': 'rgba(239, 226, 255, 0.4)',
          '--icon-surface-start': 'rgba(237, 226, 255, 0.42)',
          '--icon-surface-end': 'rgba(196, 163, 255, 0.18)',
          '--icon-border': 'rgba(183, 145, 255, 0.34)'
        },
        darkIconStyle: {
          '--icon-glow': 'rgba(183, 141, 255, 0.2)',
          '--icon-core': 'rgba(183, 141, 255, 0.18)',
          '--icon-surface-start': 'rgba(53, 34, 84, 0.78)',
          '--icon-surface-end': 'rgba(35, 22, 58, 0.44)',
          '--icon-border': 'rgba(183, 141, 255, 0.18)'
        },
        onClick: () => setCurrentTab('customers')
      }
    ];

    const sidebarItems = [
      {
        id: 'dashboard',
        label: '首页',
        icon: Home,
        navStyle: {
          '--nav-active-glow': 'rgba(255, 199, 77, 0.22)',
          '--nav-active-start': 'rgba(255, 233, 176, 0.24)',
          '--nav-active-end': 'rgba(255, 210, 108, 0.1)',
          '--nav-active-border': 'rgba(255, 214, 124, 0.24)'
        }
      },
      {
        id: 'inventory',
        label: '库存',
        icon: Package,
        navStyle: {
          '--nav-active-glow': 'rgba(255, 199, 77, 0.22)',
          '--nav-active-start': 'rgba(255, 233, 176, 0.24)',
          '--nav-active-end': 'rgba(255, 210, 108, 0.1)',
          '--nav-active-border': 'rgba(255, 214, 124, 0.24)'
        }
      },
      {
        id: 'demophones',
        label: '体验机',
        icon: MonitorSmartphone,
        navStyle: {
          '--nav-active-glow': 'rgba(73, 208, 132, 0.2)',
          '--nav-active-start': 'rgba(167, 247, 198, 0.22)',
          '--nav-active-end': 'rgba(73, 208, 132, 0.08)',
          '--nav-active-border': 'rgba(99, 218, 141, 0.24)'
        }
      },
      {
        id: 'customers',
        label: '客户',
        icon: Users,
        navStyle: {
          '--nav-active-glow': 'rgba(122, 181, 255, 0.22)',
          '--nav-active-start': 'rgba(205, 226, 255, 0.22)',
          '--nav-active-end': 'rgba(122, 181, 255, 0.08)',
          '--nav-active-border': 'rgba(122, 181, 255, 0.24)'
        }
      }
    ];

    const demoChartData = desktopDashboardData.demoChart;
    const stockChartData = desktopDashboardData.stockChart;
    const demoMax = Math.max(...demoChartData.map((item) => item.count), 1);
    const stockMax = Math.max(...stockChartData.map((item) => item.value), 1);
    const trendMaxValue = Math.max(...desktopDashboardData.currentWeek, ...desktopDashboardData.previousWeek, 3);

    const chartWidth = 540;
    const chartHeight = 230;
    const chartPaddingX = 26;
    const chartPaddingTop = 18;
    const chartPaddingBottom = 34;
    const plotWidth = chartWidth - chartPaddingX * 2;
    const plotHeight = chartHeight - chartPaddingTop - chartPaddingBottom;

    const buildPolyline = (values) => values.map((value, index) => {
      const x = chartPaddingX + (plotWidth / Math.max(values.length - 1, 1)) * index;
      const normalized = trendMaxValue ? value / trendMaxValue : 0;
      const y = chartPaddingTop + plotHeight - normalized * plotHeight;
      return `${x},${y}`;
    }).join(' ');

    const currentLinePoints = buildPolyline(desktopDashboardData.currentWeek);
    const previousLinePoints = buildPolyline(desktopDashboardData.previousWeek);

    const donutGradient = (() => {
      if (!desktopDashboardData.totalAssets) {
        return 'conic-gradient(#e8edf4 0deg 360deg)';
      }

      let progress = 0;
      const segments = desktopDashboardData.assetLegend.map((item) => {
        const percentage = (item.value / desktopDashboardData.totalAssets) * 100;
        const segment = `${item.color} ${progress}% ${progress + percentage}%`;
        progress += percentage;
        return segment;
      });

      return `conic-gradient(${segments.join(', ')})`;
    })();

    const desktopShellClass = isDarkTheme
      ? 'relative bg-[radial-gradient(circle_at_top_left,rgba(91,147,246,0.14),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(99,218,141,0.12),transparent_20%)]'
      : 'relative bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.62),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(173,226,218,0.18),transparent_22%),radial-gradient(circle_at_top_right,rgba(183,223,255,0.14),transparent_20%)]';
    const desktopSurfaceClass = 'desktop-glass-panel';
    const desktopMutedSurfaceClass = 'desktop-glass-muted';
    const desktopControlClass = 'desktop-glass-control';
    const desktopSubtleTextClass = isDarkTheme ? 'text-white/60' : 'text-[#6d7686]';

    const renderBarChartCard = ({ title, icon: Icon, iconClass, iconStyle, data, maxValue, total, totalLabel, onItemClick }) => (
      <section className={`desktop-glass-card min-h-0 min-w-0 rounded-[26px] border p-5 ${desktopSurfaceClass}`}>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`desktop-icon-shell flex h-10 w-10 items-center justify-center rounded-[18px] ${iconClass}`}
              style={iconStyle}
            >
              <Icon size={20} />
            </div>
            <h3 className={`desktop-readable-title text-[19px] font-bold tracking-[-0.02em] ${isDarkTheme ? 'text-white' : 'text-[#1f2735]'}`}>{title}</h3>
          </div>
          <button className={`desktop-readable-text flex items-center gap-2 rounded-[16px] border px-3 py-1.5 text-xs font-medium ${desktopMutedSurfaceClass} ${isDarkTheme ? 'text-white/80' : 'text-[#3f4758]'}`}>
            按机型
            <ChevronDown size={14} />
          </button>
        </div>

        <div className="relative h-[220px] overflow-hidden rounded-[20px] px-2 pb-5 pt-2">
          {data.length === 0 ? (
            <div className={`flex h-full items-center justify-center text-sm ${isDarkTheme ? 'text-white/45' : 'text-[#99a1ae]'}`}>暂无数据</div>
          ) : (
            <div className="relative z-10 flex h-full items-end justify-between gap-2">
              {data.map((item) => {
                const value = item.value ?? item.count ?? 0;
                const barHeight = Math.max((value / maxValue) * 130, 10);
                return (
                  <button
                    key={item.model}
                    type="button"
                    onClick={() => onItemClick(item.model)}
                    className="flex flex-1 flex-col items-center justify-end gap-2 rounded-2xl px-1 pb-1 text-center transition-transform hover:-translate-y-1"
                  >
                    <span className={`desktop-readable-value text-[14px] font-semibold ${isDarkTheme ? 'text-white' : 'text-[#20293a]'}`}>{value}</span>
                    <div className="flex h-[138px] items-end">
                      <div
                        className="desktop-chart-bar relative w-[44px] overflow-hidden rounded-[16px] rounded-b-[12px]"
                        style={{
                          height: `${barHeight}px`,
                          background: `linear-gradient(180deg, ${item.color}f0 0%, ${item.color}d9 55%, ${item.color}b8 100%)`,
                          boxShadow: `0 18px 36px ${item.color}30, inset 0 1px 0 rgba(255,255,255,0.42)`
                        }}
                      >
                        <div className="pointer-events-none absolute inset-[1px] rounded-[15px] border border-white/25 opacity-80" />
                        <div className="pointer-events-none absolute inset-x-[7px] top-[8px] h-[24%] rounded-full bg-white/40 blur-[6px]" />
                        <div className="pointer-events-none absolute inset-y-[10px] left-[6px] w-[28%] rounded-full bg-white/22 blur-[2px]" />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-black/10 to-transparent" />
                      </div>
                    </div>
                    <span className={`desktop-readable-subtle text-[11px] font-medium leading-tight ${isDarkTheme ? 'text-white/70' : 'text-[#485162]'}`}>{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className={`mt-1 flex items-center justify-between border-t pt-3 text-[12px] ${isDarkTheme ? 'border-white/10 text-white/55' : 'border-[#efe8dc] text-[#6d7686]'}`}>
          <span className="desktop-readable-subtle">{totalLabel} {total} 台</span>
          <span className={`desktop-readable-subtle flex items-center gap-1 font-medium ${isDarkTheme ? 'text-white/65' : 'text-[#7d8696]'}`}>
            点击图表查看详情
            <ArrowUpRight size={13} />
          </span>
        </div>
      </section>
    );

    return (
      <div
        className={`desktop-home-shell grid h-[calc(100vh-48px)] w-full grid-cols-[200px_minmax(0,1fr)] gap-5 overflow-hidden ${desktopShellClass}`}
        style={{ '--desktop-wallpaper': `url("${desktopWallpaper}")` }}
      >
        <div className="desktop-home-wallpaper" />
        <div className="desktop-home-wallpaper-tint" />
        <div
          className="desktop-glow-orb left-[10%] top-[8%] h-48 w-48"
          style={{ background: 'radial-gradient(circle, rgba(255,198,92,0.38) 0%, rgba(255,198,92,0.14) 36%, transparent 70%)' }}
        />
        <div
          className="desktop-glow-orb right-[12%] top-[10%] h-56 w-56"
          style={{ background: 'radial-gradient(circle, rgba(111,184,255,0.34) 0%, rgba(111,184,255,0.12) 34%, transparent 72%)' }}
        />
        <div
          className="desktop-glow-orb bottom-[8%] right-[14%] h-52 w-52"
          style={{ background: 'radial-gradient(circle, rgba(91,223,154,0.24) 0%, rgba(91,223,154,0.08) 34%, transparent 72%)' }}
        />
        {isDarkTheme && (
          <>
            <div className="pointer-events-none absolute left-[4%] top-[6%] h-44 w-44 rounded-full bg-[#7ab5ff]/10 blur-3xl" />
            <div className="pointer-events-none absolute bottom-[10%] right-[8%] h-52 w-52 rounded-full bg-[#63da8d]/8 blur-3xl" />
          </>
        )}

        <aside className={`relative z-10 flex min-w-0 flex-col overflow-hidden rounded-[28px] border p-4 ${desktopSurfaceClass}`}>
          <button className={`flex items-center justify-between rounded-[20px] px-4 py-4 text-left ${isDarkTheme ? 'bg-white/5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]' : 'bg-[#f4fcfa] text-[#203246]'}`}>
            <div className="flex items-center gap-3">
              <div
                className={`desktop-icon-shell flex h-10 w-10 items-center justify-center rounded-2xl ${isDarkTheme ? 'text-[#f5c74d]' : 'text-[#32b59c]'}`}
                style={isDarkTheme ? {
                  '--icon-glow': 'rgba(255, 215, 106, 0.22)',
                  '--icon-core': 'rgba(255, 222, 138, 0.18)',
                  '--icon-surface-start': 'rgba(78, 58, 21, 0.72)',
                  '--icon-surface-end': 'rgba(47, 34, 10, 0.44)',
                  '--icon-border': 'rgba(255, 215, 106, 0.18)'
                } : {
                  '--icon-glow': 'rgba(255, 199, 77, 0.24)',
                  '--icon-core': 'rgba(255, 238, 186, 0.34)',
                  '--icon-surface-start': 'rgba(255, 239, 184, 0.36)',
                  '--icon-surface-end': 'rgba(255, 223, 132, 0.18)',
                  '--icon-border': 'rgba(255, 218, 128, 0.34)'
                }}
              >
                <Store size={20} />
              </div>
              <span className="desktop-readable-title text-[16px] font-bold">{storeName}</span>
            </div>
            <ChevronDown size={16} className={isDarkTheme ? 'text-white/55' : 'text-[#4a5160]'} />
          </button>

          <div className="mt-6 flex flex-1 flex-col gap-2">
            {sidebarItems.map(({ id, label, icon: Icon, navStyle }) => {
              const active = currentTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCurrentTab(id)}
                  style={navStyle}
                  className={`flex items-center gap-3 rounded-[18px] px-5 py-3 text-left transition-all ${
                    active
                      ? `desktop-nav-active ${isDarkTheme ? 'border border-white/10 bg-[linear-gradient(135deg,rgba(122,181,255,0.24),rgba(99,218,141,0.12))] text-white shadow-[0_12px_28px_rgba(0,0,0,0.22)]' : 'bg-[#e9fbf6] text-[#1d4f46] shadow-[0_10px_24px_rgba(116,204,188,0.16)]'}`
                      : (isDarkTheme ? 'text-white/60 hover:bg-white/5 hover:text-white' : 'text-[#737c8d] hover:bg-[#faf6ef] hover:text-[#253042]')
                  }`}
                >
                  <span className="desktop-nav-icon-wrap">
                    <Icon size={22} className="desktop-nav-icon" />
                  </span>
                  <span className="desktop-readable-text text-[15px] font-semibold">{label}</span>
                </button>
              );
            })}
          </div>

          <div className={`mt-4 rounded-[20px] border p-3 ${desktopMutedSurfaceClass}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`desktop-icon-shell flex h-10 w-10 items-center justify-center rounded-2xl ${isDarkTheme ? 'text-[#f5c74d]' : 'text-[#32b59c]'}`}
                  style={isDarkTheme ? {
                    '--icon-glow': 'rgba(255, 215, 106, 0.2)',
                    '--icon-core': 'rgba(255, 222, 138, 0.18)',
                    '--icon-surface-start': 'rgba(78, 58, 21, 0.68)',
                    '--icon-surface-end': 'rgba(47, 34, 10, 0.4)',
                    '--icon-border': 'rgba(255, 215, 106, 0.16)'
                  } : {
                    '--icon-glow': 'rgba(255, 199, 77, 0.2)',
                    '--icon-core': 'rgba(255, 238, 186, 0.3)',
                    '--icon-surface-start': 'rgba(255, 242, 198, 0.3)',
                    '--icon-surface-end': 'rgba(255, 223, 132, 0.14)',
                    '--icon-border': 'rgba(255, 218, 128, 0.28)'
                  }}
                >
                  <Store size={18} />
                </div>
                <div>
                  <p className={`desktop-readable-title text-[14px] font-bold ${isDarkTheme ? 'text-white' : 'text-[#1f2735]'}`}>{storeName}</p>
                  <p className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${isDarkTheme ? 'bg-[#f5c74d]/15 text-[#f5c74d]' : 'bg-[#e8faf5] text-[#2d9e89]'}`}>店长</p>
                </div>
              </div>
              <ArrowUpRight size={16} className={isDarkTheme ? 'text-white/40' : 'text-[#9ea6b3]'} />
            </div>
          </div>
        </aside>

        <div className="relative z-10 grid min-w-0 grid-rows-[auto_auto_minmax(0,1fr)_minmax(0,0.78fr)] gap-4 overflow-hidden">
          <div className="desktop-dashboard-grid rounded-[30px]" />
          <header className="flex items-start justify-between gap-5">
            <div className="relative">
              <div className="desktop-lamp-glow" style={{ '--lamp-glow-strong': 'rgba(106, 176, 255, 0.18)', '--lamp-glow-soft': 'rgba(255, 198, 92, 0.16)' }} />
              <h1 className={`desktop-page-title desktop-readable-hero ${isDarkTheme ? 'bg-gradient-to-r from-white via-white to-white/75 bg-clip-text text-transparent' : 'text-[#171f2c]'}`}>库存销售管理</h1>
              <div className={`desktop-page-subtitle flex items-center gap-6 ${isDarkTheme ? 'text-white/65' : 'text-[#5e6778]'}`}>
                <button className="desktop-readable-text flex items-center gap-2 font-semibold">
                  {storeName}
                  <ChevronDown size={14} />
                </button>
                <span className="desktop-readable-subtle">{fullDateLabel}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsDarkTheme(!isDarkTheme)}
                className={`desktop-toolbar-icon-btn border transition-all ${desktopControlClass}`}
                title={isDarkTheme ? '切换到浅色主题' : '切换到深色主题'}
              >
                {isDarkTheme ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              {isDarkTheme ? renderDesktopLightSwitch() : null}

              <div className={`desktop-toolbar-search border ${desktopControlClass} ${isDarkTheme ? 'text-white' : 'text-[#18202c]'}`}>
                <Search size={18} className={isDarkTheme ? 'text-white/45' : 'text-[#9ca5b3]'} />
                <input
                  type="text"
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  placeholder="搜索机型、客户、单据..."
                  className={`flex-1 bg-transparent text-[14px] outline-none ${isDarkTheme ? 'placeholder:text-white/35' : 'placeholder:text-[#a5acb8]'}`}
                />
                <span className={`desktop-readable-subtle rounded-xl px-3 py-1 text-xs font-semibold ${isDarkTheme ? 'bg-white/10 text-white/50' : 'bg-[#eef8f6] text-[#90a7af]'}`}>⌘K</span>
              </div>

              <button
                onClick={exportData}
                className={`desktop-toolbar-icon-btn border ${desktopControlClass}`}
                title="导出数据备份"
              >
                <Download size={18} />
              </button>

              <label
                className={`desktop-toolbar-icon-btn cursor-pointer border ${desktopControlClass}`}
                title="导入数据备份"
              >
                <Upload size={18} />
                <input type="file" accept=".json" onChange={importData} className="hidden" />
              </label>

              <div className={`desktop-live-pill flex h-[46px] items-center gap-3 rounded-[16px] border px-4 text-[14px] font-semibold ${isOfflineMode ? 'border-[#ffd6d6] bg-[#fff3f1] text-[#df5858]' : (isDarkTheme ? 'border-[#2a4d35] bg-[#153221] text-[#5ede8a]' : 'border-[#d8f1de] bg-[#effaf2] text-[#19a64e]')}`}>
                <span className={`desktop-online-dot h-3 w-3 rounded-full ${isOfflineMode ? 'bg-[#ef5d5d]' : 'bg-[#21bf56]'}`} />
                {isOfflineMode ? '离线' : '在线'}
              </div>
            </div>
          </header>

          <div className="grid grid-cols-4 gap-4">
            {statCards.map(({ id, label, value, unit, icon: Icon, iconClass, darkIconClass, accent, darkAccent, glowClass, orbClass, iconStyle, darkIconStyle, onClick }) => (
              <button
                key={id}
                type="button"
                onClick={onClick}
                className={`desktop-glass-card group relative overflow-hidden rounded-[22px] border px-5 py-4 text-left transition-transform hover:-translate-y-1 ${desktopSurfaceClass}`}
              >
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${glowClass} opacity-90`} />
                <div className={`pointer-events-none absolute -right-10 top-2 h-24 w-24 rounded-full blur-2xl ${orbClass}`} />
                <div className="pointer-events-none absolute inset-x-5 top-0 h-8 rounded-b-[20px] bg-white/18 blur-xl" />
                <div
                  className="desktop-lamp-glow"
                  style={{
                    '--lamp-glow-strong': id === 'stock' ? 'rgba(255, 199, 77, 0.18)' : id === 'demo' ? 'rgba(67, 132, 255, 0.16)' : id === 'today' ? 'rgba(55, 205, 109, 0.16)' : 'rgba(144, 102, 255, 0.16)',
                    '--lamp-glow-soft': id === 'stock' ? 'rgba(255, 231, 159, 0.16)' : id === 'demo' ? 'rgba(215, 232, 255, 0.12)' : id === 'today' ? 'rgba(214, 255, 225, 0.12)' : 'rgba(239, 226, 255, 0.12)'
                  }}
                />
                <div className="flex items-center gap-4">
                  <div
                    className={`desktop-icon-shell flex h-16 w-16 items-center justify-center rounded-[22px] ${isDarkTheme ? (darkIconClass || iconClass) : iconClass}`}
                    style={isDarkTheme ? darkIconStyle : iconStyle}
                  >
                    <Icon size={28} />
                  </div>
                  <div>
                    <p className={`desktop-readable-text text-[14px] font-semibold ${isDarkTheme ? 'text-white/70' : 'text-[#4f586a]'}`}>{label}</p>
                    <div className={`mt-1 flex items-end gap-1.5 ${isDarkTheme ? 'text-white' : 'text-[#1c2432]'}`}>
                      <span className="desktop-readable-value text-[36px] font-black leading-none tracking-[-0.04em]">{value}</span>
                      <span className="desktop-readable-text pb-1 text-[14px] font-medium">{unit}</span>
                    </div>
                  </div>
                </div>
                <div className={`mt-4 h-[4px] w-[64px] rounded-full ${isDarkTheme ? 'bg-white/8' : 'bg-[#f3efe8]'}`}>
                  <div className={`h-full rounded-full ${isDarkTheme ? (darkAccent || accent) : accent}`} />
                </div>
              </button>
            ))}
          </div>

          <div className="grid min-h-0 grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] gap-4 overflow-hidden">
            {renderBarChartCard({
              title: '体验机库存总览',
              icon: MonitorSmartphone,
              iconClass: isDarkTheme ? 'text-[#70b0ff]' : 'text-[#3f6bcb]',
              iconStyle: isDarkTheme ? {
                '--icon-glow': 'rgba(122, 181, 255, 0.22)',
                '--icon-core': 'rgba(122, 181, 255, 0.18)',
                '--icon-surface-start': 'rgba(29, 50, 77, 0.78)',
                '--icon-surface-end': 'rgba(19, 36, 59, 0.42)',
                '--icon-border': 'rgba(122, 181, 255, 0.18)'
              } : {
                '--icon-glow': 'rgba(67, 132, 255, 0.24)',
                '--icon-core': 'rgba(215, 232, 255, 0.36)',
                '--icon-surface-start': 'rgba(216, 231, 255, 0.34)',
                '--icon-surface-end': 'rgba(147, 189, 255, 0.16)',
                '--icon-border': 'rgba(128, 173, 255, 0.32)'
              },
              data: demoChartData,
              maxValue: demoMax,
              total: dashboardStats.demoCount,
              totalLabel: '总库存',
              onItemClick: navigateToDemos
            })}

            {renderBarChartCard({
              title: '新机库区总览',
              icon: Package,
              iconClass: isDarkTheme ? 'text-[#f5c74d]' : 'text-[#2fa48c]',
              iconStyle: isDarkTheme ? {
                '--icon-glow': 'rgba(255, 215, 106, 0.2)',
                '--icon-core': 'rgba(255, 222, 138, 0.18)',
                '--icon-surface-start': 'rgba(78, 58, 21, 0.72)',
                '--icon-surface-end': 'rgba(47, 34, 10, 0.44)',
                '--icon-border': 'rgba(255, 215, 106, 0.18)'
              } : {
                '--icon-glow': 'rgba(255, 199, 77, 0.22)',
                '--icon-core': 'rgba(255, 238, 186, 0.34)',
                '--icon-surface-start': 'rgba(255, 239, 184, 0.34)',
                '--icon-surface-end': 'rgba(255, 223, 132, 0.16)',
                '--icon-border': 'rgba(255, 218, 128, 0.3)'
              },
              data: stockChartData,
              maxValue: stockMax,
              total: dashboardStats.totalQty,
              totalLabel: '总库存',
              onItemClick: navigateToInventory
            })}
          </div>

          <div className="grid min-h-0 grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] gap-4 overflow-hidden">
            <section className={`min-h-0 rounded-[26px] border p-5 ${desktopSurfaceClass}`}>
              <div className="mb-4 flex items-center justify-between">
                <h3 className={`desktop-readable-title text-[19px] font-bold tracking-[-0.02em] ${isDarkTheme ? 'text-white' : 'text-[#1f2735]'}`}>资产分布概览</h3>
                <button className={`desktop-readable-text flex items-center gap-2 rounded-[16px] border px-3 py-1.5 text-xs font-medium ${desktopMutedSurfaceClass} ${isDarkTheme ? 'text-white/80' : 'text-[#3f4758]'}`}>
                  全部门店
                  <ChevronDown size={14} />
                </button>
              </div>

              <div className="grid h-full grid-cols-[170px_1fr] items-center gap-5">
                <div className="relative mx-auto h-[148px] w-[148px] rounded-full p-3" style={{ background: donutGradient }}>
                  <div className={`absolute inset-[14px] flex flex-col items-center justify-center rounded-full ${isDarkTheme ? 'bg-[#16202a] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]' : 'bg-white'}`}>
                    <span className={`desktop-readable-value text-[36px] font-black leading-none ${isDarkTheme ? 'text-white' : 'text-[#1f2735]'}`}>{desktopDashboardData.totalAssets}</span>
                    <span className={`desktop-readable-subtle mt-1 text-[12px] font-medium ${desktopSubtleTextClass}`}>总资产（台）</span>
                  </div>
                </div>

                <div className="space-y-3">
                  {desktopDashboardData.assetLegend.map((item) => {
                    const percent = desktopDashboardData.totalAssets ? ((item.value / desktopDashboardData.totalAssets) * 100).toFixed(1) : '0.0';
                    return (
                      <div key={item.label} className="grid grid-cols-[1fr_auto_auto] items-center gap-4">
                        <div className="flex items-center gap-3">
                          <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                          <span className={`desktop-readable-text text-[14px] font-medium ${isDarkTheme ? 'text-white/78' : 'text-[#4d5566]'}`}>{item.label}</span>
                        </div>
                        <span className={`desktop-readable-text text-[14px] font-semibold ${isDarkTheme ? 'text-white' : 'text-[#1f2735]'}`}>{item.value} 台</span>
                        <span className={`desktop-readable-subtle text-[14px] font-semibold ${isDarkTheme ? 'text-white/55' : 'text-[#717b8c]'}`}>{percent}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            <section className={`grid min-h-0 grid-cols-[minmax(0,1fr)_210px] gap-4 rounded-[26px] border p-5 ${desktopSurfaceClass}`}>
              <div className="min-w-0">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h3 className={`desktop-readable-title text-[19px] font-bold tracking-[-0.02em] ${isDarkTheme ? 'text-white' : 'text-[#1f2735]'}`}>销售趋势</h3>
                    <p className={`desktop-readable-subtle mt-1 text-[13px] ${isDarkTheme ? 'text-white/50' : 'text-[#8a92a0]'}`}>近 7 日</p>
                  </div>
                  <div className={`desktop-readable-subtle flex items-center gap-4 text-[12px] ${isDarkTheme ? 'text-white/60' : 'text-[#677082]'}`}>
                    <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#4acb76]" /> 本周销量</span>
                    <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#89b5ff]" /> 上周同期</span>
                  </div>
                </div>

                <div className="rounded-[20px] px-1 pb-0 pt-1">
                  <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="h-[165px] w-full overflow-visible">
                    {[0, 1, 2, 3].map((line) => {
                      const y = chartPaddingTop + (plotHeight / 3) * line;
                      return (
                        <line
                          key={line}
                          x1={chartPaddingX}
                          y1={y}
                          x2={chartWidth - chartPaddingX}
                          y2={y}
                          stroke={isDarkTheme ? 'rgba(255,255,255,0.12)' : '#ebe4d9'}
                          strokeDasharray="3 6"
                        />
                      );
                    })}

                    <polyline
                      fill="none"
                      stroke={isDarkTheme ? desktopToneSecondary : '#89b5ff'}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="4 6"
                      points={previousLinePoints}
                    />
                    <polyline
                      fill="none"
                      stroke={isDarkTheme ? desktopToneAccent : '#4acb76'}
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={currentLinePoints}
                    />

                    {desktopDashboardData.currentWeek.map((value, index) => {
                      const x = chartPaddingX + (plotWidth / Math.max(desktopDashboardData.currentWeek.length - 1, 1)) * index;
                      const y = chartPaddingTop + plotHeight - ((value / trendMaxValue) * plotHeight);
                      return <circle key={`point-${desktopDashboardData.labels[index]}`} cx={x} cy={y} r="3.5" fill={isDarkTheme ? desktopToneAccent : '#4acb76'} />;
                    })}

                    {desktopDashboardData.labels.map((label, index) => {
                      const x = chartPaddingX + (plotWidth / Math.max(desktopDashboardData.labels.length - 1, 1)) * index;
                      return (
                        <text
                          key={label}
                          x={x}
                          y={chartHeight - 6}
                          textAnchor="middle"
                          fontSize="11"
                          fill={isDarkTheme ? 'rgba(255,255,255,0.45)' : '#8a92a0'}
                        >
                          {label}
                        </text>
                      );
                    })}
                  </svg>
                </div>
              </div>

              <div className={`rounded-[20px] border px-5 py-5 ${desktopMutedSurfaceClass}`}>
                <p className={`desktop-readable-subtle text-[14px] font-medium ${desktopSubtleTextClass}`}>当月累计销量</p>
                <div className={`mt-3 flex items-end gap-1.5 ${isDarkTheme ? 'text-white' : 'text-[#1f2735]'}`}>
                  <span className="desktop-readable-value text-[40px] font-black leading-none">{dashboardStats.monthSales}</span>
                  <span className="desktop-readable-text pb-1 text-[14px] font-medium">台</span>
                </div>

                <div className={`mt-5 border-t pt-4 ${isDarkTheme ? 'border-white/10' : 'border-[#ede6da]'}`}>
                  <p className={`desktop-readable-subtle text-[13px] ${isDarkTheme ? 'text-white/50' : 'text-[#7f8796]'}`}>较前 7 日</p>
                  <p className={`desktop-readable-value mt-2 flex items-center gap-2 text-[20px] font-bold ${desktopDashboardData.salesChangeRate >= 0 ? 'text-[#22b55b]' : 'text-[#ef5350]'}`}>
                    <ArrowUpRight size={16} className={desktopDashboardData.salesChangeRate < 0 ? 'rotate-90' : ''} />
                    {Math.abs(desktopDashboardData.salesChangeRate)}%
                  </p>
                </div>

                <div className={`desktop-readable-subtle mt-5 text-[12px] ${isDarkTheme ? 'text-white/55' : 'text-[#7f8796]'}`}>
                  <div className="flex items-center justify-between">
                    <span>目标 {desktopDashboardData.monthlyTarget} 台</span>
                    <span>完成率 {desktopDashboardData.monthlyProgress}%</span>
                  </div>
                  <div className={`mt-3 h-3 overflow-hidden rounded-full ${isDarkTheme ? 'bg-white/10' : 'bg-[#e7efe2]'}`}>
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#7fe18a] to-[#b3efb9]"
                      style={{ width: `${desktopDashboardData.monthlyProgress}%` }}
                    />
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    );
  };

  const renderDashboard = (searchTerm = '') => (
    <div className="flex flex-col gap-4 md:gap-6 animate-in fade-in duration-500">
      {/* 统计卡片 - 手机端2列，电脑端4列 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
        <div className={`rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-sm flex items-center justify-between border cursor-pointer mobile-card transition-all ${isDarkTheme ? 'bg-white/5 backdrop-blur-md border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:bg-white/10' : 'bg-white border-white hover:border-gray-100'}`} onClick={() => navigateToInventory('全部')}>
          <div>
            <p className={`text-xs md:text-sm font-medium mobile-small md:mobile-text transition-colors ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>全新机库存</p>
            <h3 className={`text-2xl md:text-3xl font-black mt-1 md:mt-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>{dashboardStats.totalQty}<span className={`text-xs md:text-sm font-normal ml-1 transition-colors ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>台</span></h3>
          </div>
          <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all ${isDarkTheme ? 'bg-cyan-500/20 text-cyan-400 shadow-lg shadow-cyan-500/30' : 'bg-[#EBE9E0] text-gray-600'}`}><Package size={20} className="md:w-6 md:h-6" /></div>
        </div>
        <div className={`rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-sm flex items-center justify-between border cursor-pointer mobile-card transition-all ${isDarkTheme ? 'bg-white/5 backdrop-blur-md border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:bg-white/10' : 'bg-white border-white hover:border-gray-100'}`} onClick={() => setCurrentTab('demophones')}>
          <div>
            <p className={`text-xs md:text-sm font-medium mobile-small md:mobile-text transition-colors ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>体验机/二手机</p>
            <h3 className={`text-2xl md:text-3xl font-black mt-1 md:mt-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>{dashboardStats.demoCount}<span className={`text-xs md:text-sm font-normal ml-1 transition-colors ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>台</span></h3>
          </div>
          <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all ${isDarkTheme ? 'bg-purple-500/20 text-purple-400 shadow-lg shadow-purple-500/30' : 'bg-indigo-50 text-indigo-500'}`}><MonitorSmartphone size={20} className="md:w-6 md:h-6" /></div>
        </div>
        <div 
          onClick={() => setShowTodaySalesEdit(true)}
          className={`rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-sm flex items-center justify-between border cursor-pointer mobile-card transition-all ${isDarkTheme ? 'bg-white/5 backdrop-blur-md border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:bg-white/10' : 'bg-white border-white hover:border-green-200'}`}
        >
          <div>
            <p className={`text-xs md:text-sm font-medium mobile-small md:mobile-text transition-colors ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>今日售出</p>
            <h3 className={`text-2xl md:text-3xl font-black mt-1 md:mt-2 transition-colors ${isDarkTheme ? 'text-green-400' : 'text-[#1A1A1A]'}`}>{dashboardStats.todaySales}<span className={`text-xs md:text-sm font-normal ml-1 transition-colors ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>台</span></h3>
          </div>
          <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all ${isDarkTheme ? 'bg-green-500/20 text-green-400 shadow-lg shadow-green-500/30' : 'bg-green-50 text-green-600'}`}><TrendingUp size={20} className="md:w-6 md:h-6" /></div>
        </div>
        <div className={`rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-sm flex items-center justify-between border cursor-pointer mobile-card transition-all ${isDarkTheme ? 'bg-white/5 backdrop-blur-md border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:bg-white/10' : 'bg-white border-white hover:border-blue-100'}`} onClick={() => setCurrentTab('customers')}>
          <div>
            <p className={`text-xs md:text-sm font-medium mobile-small md:mobile-text transition-colors ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>当月售出</p>
            <h3 className={`text-2xl md:text-3xl font-black mt-1 md:mt-2 transition-colors ${isDarkTheme ? 'text-blue-400' : 'text-blue-500'}`}>{dashboardStats.monthSales}<span className={`text-xs md:text-sm font-normal ml-1 transition-colors ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>台</span></h3>
          </div>
          <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all ${isDarkTheme ? 'bg-blue-500/20 text-blue-400 shadow-lg shadow-blue-500/30' : 'bg-blue-50 text-blue-500'}`}><TrendingUp size={20} className="md:w-6 md:h-6" /></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* 体验机库存总览 - 柱状图 */}
        <div className={`rounded-2xl md:rounded-[2rem] p-4 md:p-6 shadow-sm relative overflow-hidden flex flex-col min-h-[300px] md:min-h-[340px] mobile-card transition-all ${isDarkTheme ? 'bg-white/5 backdrop-blur-md border border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.4)]' : 'bg-white'}`}>
          <div className={`absolute top-0 right-0 w-32 h-32 md:w-64 md:h-64 rounded-full mix-blend-multiply filter blur-3xl opacity-20 pointer-events-none transition-colors ${isDarkTheme ? 'bg-green-400' : 'bg-green-500'}`}></div>
          <h2 className={`text-lg md:text-xl font-bold mb-4 md:mb-6 relative z-10 flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
            <MonitorSmartphone className={`w-5 h-5 md:w-6 md:h-6 transition-colors ${isDarkTheme ? 'text-green-400' : 'text-green-500'}`}/> 体验机库存总览
          </h2>
          
          {/* 柱状图区域 */}
          <div className="flex-1 relative z-10 flex flex-col">
            {/* 柱状图 */}
            <div className="flex-1 flex items-end justify-around gap-2 md:gap-4 pb-2 min-h-[180px] md:min-h-[200px]">
              {(() => {
                // 如果没有体验机数据
                if (dashboardStats.demoByModel.length === 0) {
                  return (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <p>暂无体验机库存</p>
                    </div>
                  );
                }
                
                // 计算最大数量
                const maxCount = Math.max(...dashboardStats.demoByModel.map(i => i.count), 1);
                // 最大柱子高度（容器高度的 90%）
                const maxBarHeight = window.innerWidth < 768 ? 160 : 180;
                // 最小柱子高度（0库存显示）
                const minBarHeight = 8;
                
                return dashboardStats.demoByModel.map((item, idx) => {
                  // 计算柱子高度（按比例）
                  const barHeight = Math.max((item.count / maxCount) * maxBarHeight, minBarHeight);
                  // 不同机型使用不同颜色
                  const colors = ['#22C55E', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];
                  const barColor = colors[idx % colors.length];
                  
                  return (
                    <div 
                      key={item.model} 
                      className="flex flex-col items-center gap-2 cursor-pointer group flex-1 h-full"
                      onClick={() => navigateToDemos(item.model)}
                    >
                      {/* 数量标签 - 悬停显示 */}
                      <span className="text-xs md:text-sm font-bold text-gray-700 transition-opacity opacity-0 group-hover:opacity-100 mb-1">
                        {item.count}台
                      </span>
                      {/* 柱子容器 - 占据剩余空间 */}
                      <div className="flex-1 w-full flex items-end justify-center">
                        <div 
                          className="w-full max-w-[50px] md:max-w-[60px] rounded-t-lg md:rounded-t-xl transition-all duration-700 ease-out relative overflow-hidden"
                          style={{ 
                            height: `${barHeight}px`,
                            background: `linear-gradient(180deg, ${barColor} 0%, ${barColor}dd 100%)`,
                            boxShadow: `0 4px 15px ${barColor}40`
                          }}
                        >
                          {/* 光泽效果 */}
                          <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/30 to-transparent"></div>
                        </div>
                      </div>
                      {/* 机型标签 */}
                      <div className="text-center">
                        <span className="text-[10px] md:text-xs font-medium block leading-tight text-gray-600">
                          {item.model.replace('iPhone ', '')}
                        </span>
                        <span className="text-[9px] md:text-[10px] text-gray-400">
                          {item.count}台
                        </span>
                      </div>
                    </div>
                  );
                });
              })()}
            </div>
            
            {/* 底部说明 */}
            <div className={`mt-4 pt-4 border-t flex justify-between items-center transition-colors ${isDarkTheme ? 'border-white/10' : 'border-gray-100'}`}>
              <span className={`text-xs transition-colors ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>总库存 {dashboardStats.demoCount} 台</span>
              <span className={`text-xs flex items-center gap-1 transition-colors ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>
                点击柱状图查看详情 <ArrowUpRight size={12} />
              </span>
            </div>
          </div>
        </div>

        <div className={`rounded-2xl md:rounded-[2rem] p-4 md:p-8 shadow-sm relative overflow-hidden flex flex-col mobile-card transition-all ${isDarkTheme ? 'bg-white/5 backdrop-blur-md border border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.4)]' : 'bg-white'}`}>
          <div className={`absolute top-0 right-0 w-32 h-32 md:w-64 md:h-64 rounded-full mix-blend-multiply filter blur-3xl opacity-20 pointer-events-none transition-colors ${isDarkTheme ? 'bg-cyan-400' : 'bg-[#F6D048]'}`}></div>
          <h2 className={`text-lg md:text-xl font-bold mb-4 md:mb-6 relative z-10 flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
            <Package className={`w-5 h-5 md:w-6 md:h-6 transition-colors ${isDarkTheme ? 'text-cyan-400' : 'text-[#F6D048]'}`}/> 新机库区总览
          </h2>
          
          {/* 柱状图区域 */}
          <div className="flex-1 relative z-10 flex flex-col">
            {/* 柱状图 */}
            <div className="flex-1 flex items-end justify-around gap-2 md:gap-4 pb-2 min-h-[180px] md:min-h-[200px]">
              {(() => {
                // 计算最大库存数量
                const maxQty = Math.max(...dashboardStats.stockByModel.map(i => i.qty), 1);
                // 最大柱子高度（容器高度的 90%）
                const maxBarHeight = window.innerWidth < 768 ? 160 : 180;
                // 最小柱子高度（0库存显示）
                const minBarHeight = 8;
                
                return dashboardStats.stockByModel.map((item, idx) => {
                  // 是否有库存
                  const hasStock = item.qty > 0;
                  // 计算柱子高度（按比例）
                  // 最高柱子占满 maxBarHeight，其他按比例缩放
                  const barHeight = hasStock 
                    ? Math.max((item.qty / maxQty) * maxBarHeight, minBarHeight)
                    : minBarHeight;
                  // 不同机型使用不同颜色，0库存用灰色
                  const colors = ['#F6D048', '#3B82F6', '#10B981', '#F97316', '#8B5CF6', '#EC4899'];
                  const barColor = hasStock ? colors[idx % colors.length] : '#9CA3AF';
                  
                  return (
                    <div 
                      key={item.model} 
                      className="flex flex-col items-center gap-2 cursor-pointer group flex-1 h-full"
                      onClick={() => hasStock && navigateToInventory(item.model)}
                    >
                      {/* 数量标签 - 悬停显示 */}
                      <span className={`text-xs md:text-sm font-bold transition-opacity mb-1 ${hasStock ? 'text-gray-700 opacity-0 group-hover:opacity-100' : 'text-gray-400'}`}>
                        {item.qty}台
                      </span>
                      {/* 柱子容器 - 占据剩余空间 */}
                      <div className="flex-1 w-full flex items-end justify-center">
                        <div 
                          className={`w-full max-w-[50px] md:max-w-[60px] rounded-t-lg md:rounded-t-xl transition-all duration-700 ease-out relative overflow-hidden ${!hasStock ? 'opacity-40' : ''}`}
                          style={{ 
                            height: `${barHeight}px`,
                            background: hasStock 
                              ? `linear-gradient(180deg, ${barColor} 0%, ${barColor}dd 100%)` 
                              : 'linear-gradient(180deg, #D1D5DB 0%, #9CA3AF 100%)',
                            boxShadow: hasStock ? `0 4px 15px ${barColor}40` : 'none'
                          }}
                        >
                          {/* 光泽效果 */}
                          {hasStock && <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/30 to-transparent"></div>}
                        </div>
                      </div>
                      {/* 机型标签 */}
                      <div className="text-center">
                        <span className={`text-[10px] md:text-xs font-medium block leading-tight ${hasStock ? 'text-gray-600' : 'text-gray-400'}`}>
                          {item.model.replace('iPhone ', '')}
                        </span>
                        <span className={`text-[9px] md:text-[10px] ${hasStock ? 'text-gray-400' : 'text-gray-300'}`}>
                          {hasStock ? item.qty + '台' : '无库存'}
                        </span>
                      </div>
                    </div>
                  );
                });
              })()}
            </div>
            
            {/* 底部说明 */}
            <div className={`mt-4 pt-4 border-t flex justify-between items-center transition-colors ${isDarkTheme ? 'border-white/10' : 'border-gray-100'}`}>
              <span className={`text-xs transition-colors ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>总库存 {dashboardStats.totalQty} 台</span>
              <span className={`text-xs flex items-center gap-1 transition-colors ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>
                点击柱状图查看详情 <ArrowUpRight size={12} />
              </span>
            </div>
          </div>
        </div>

        <div className={`rounded-2xl md:rounded-[2rem] p-4 md:p-8 shadow-sm relative overflow-hidden flex flex-col mobile-card transition-all ${isDarkTheme ? 'bg-white/5 backdrop-blur-md border border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.4)]' : 'bg-white'}`}>
          <div className={`absolute top-0 right-0 w-32 h-32 md:w-64 md:h-64 rounded-full mix-blend-multiply filter blur-3xl opacity-10 pointer-events-none transition-colors ${isDarkTheme ? 'bg-purple-400' : 'bg-indigo-500'}`}></div>
          <h2 className={`text-lg md:text-xl font-bold mb-4 md:mb-8 relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
            <div className="flex items-center gap-2">
              <MonitorSmartphone className={`w-5 h-5 md:w-6 md:h-6 transition-colors ${isDarkTheme ? 'text-purple-400' : 'text-indigo-500'}`}/> 体验机/二手资产分布
            </div>
            <div className="text-left md:text-right">
              <p className={`text-xs font-normal transition-colors ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>总预估资产估值</p>
              <p className={`text-base md:text-lg font-black transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>¥{dashboardStats.demoTotalValue.toLocaleString()}</p>
            </div>
          </h2>
          
          <div className="space-y-6 md:space-y-8 relative z-10 flex-1">
            <div>
              <div className="flex justify-between text-xs md:text-sm mb-2 md:mb-3">
                <span className={`font-bold flex items-center gap-1 transition-colors ${isDarkTheme ? 'text-white/70' : 'text-gray-700'}`}><Battery size={14} className="md:w-4 md:h-4"/> 电池健康度状况</span>
              </div>
              <div className={`flex w-full h-3 md:h-4 rounded-full overflow-hidden mb-2 gap-0.5 transition-colors ${isDarkTheme ? 'bg-white/10' : 'bg-gray-100'}`}>
                <div className="bg-green-500 transition-all duration-1000" style={{ width: `${dashboardStats.demoCount ? (dashboardStats.demoBatteryStats.excellent / dashboardStats.demoCount * 100) : 0}%` }}></div>
                <div className="bg-[#F6D048] transition-all duration-1000" style={{ width: `${dashboardStats.demoCount ? (dashboardStats.demoBatteryStats.good / dashboardStats.demoCount * 100) : 0}%` }}></div>
                <div className="bg-red-500 transition-all duration-1000" style={{ width: `${dashboardStats.demoCount ? (dashboardStats.demoBatteryStats.warning / dashboardStats.demoCount * 100) : 0}%` }}></div>
              </div>
              <div className="flex flex-wrap justify-between text-xs gap-1">
                <span className={`flex items-center gap-1 transition-colors ${isDarkTheme ? 'text-white/50' : 'text-gray-500'}`}><div className="w-2 h-2 rounded-full bg-green-500"></div> 极佳: {dashboardStats.demoBatteryStats.excellent}台</span>
                <span className={`flex items-center gap-1 transition-colors ${isDarkTheme ? 'text-white/50' : 'text-gray-500'}`}><div className="w-2 h-2 rounded-full bg-[#F6D048]"></div> 良好: {dashboardStats.demoBatteryStats.good}台</span>
                <span className={`flex items-center gap-1 transition-colors ${isDarkTheme ? 'text-white/50' : 'text-gray-500'}`}><div className="w-2 h-2 rounded-full bg-red-500"></div> 留意: {dashboardStats.demoBatteryStats.warning}台</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs md:text-sm mb-2 md:mb-3">
                <span className={`font-bold flex items-center gap-1 transition-colors ${isDarkTheme ? 'text-white/70' : 'text-gray-700'}`}><ShieldCheck size={14} className="md:w-4 md:h-4"/> 保修期状态占比</span>
              </div>
              <div className={`flex w-full h-3 md:h-4 rounded-full overflow-hidden mb-2 gap-0.5 transition-colors ${isDarkTheme ? 'bg-white/10' : 'bg-gray-100'}`}>
                <div className="bg-blue-400 transition-all duration-1000" style={{ width: `${dashboardStats.demoCount ? (dashboardStats.demoWarrantyStats.in / dashboardStats.demoCount * 100) : 0}%` }}></div>
                <div className="bg-gray-400 transition-all duration-1000" style={{ width: `${dashboardStats.demoCount ? (dashboardStats.demoWarrantyStats.out / dashboardStats.demoCount * 100) : 0}%` }}></div>
              </div>
              <div className={`flex justify-between text-xs transition-colors ${isDarkTheme ? 'text-white/50' : 'text-gray-500'}`}>
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-blue-400"></div> 官方在保: {dashboardStats.demoWarrantyStats.in}台</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-gray-400"></div> 已过保修: {dashboardStats.demoWarrantyStats.out}台</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDesktopInventory = (searchTerm = '') => {
    const storeName = '金汇路店';
    const fullDateLabel = new Date().toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    });

    const sidebarItems = [
      {
        id: 'dashboard',
        label: '首页',
        icon: Home,
        navStyle: {
          '--nav-active-glow': 'rgba(255, 199, 77, 0.22)',
          '--nav-active-start': 'rgba(255, 233, 176, 0.24)',
          '--nav-active-end': 'rgba(255, 210, 108, 0.1)',
          '--nav-active-border': 'rgba(255, 214, 124, 0.24)'
        }
      },
      {
        id: 'inventory',
        label: '库存',
        icon: Package,
        navStyle: {
          '--nav-active-glow': 'rgba(255, 199, 77, 0.22)',
          '--nav-active-start': 'rgba(255, 233, 176, 0.24)',
          '--nav-active-end': 'rgba(255, 210, 108, 0.1)',
          '--nav-active-border': 'rgba(255, 214, 124, 0.24)'
        }
      },
      {
        id: 'demophones',
        label: '体验机',
        icon: MonitorSmartphone,
        navStyle: {
          '--nav-active-glow': 'rgba(73, 208, 132, 0.2)',
          '--nav-active-start': 'rgba(167, 247, 198, 0.22)',
          '--nav-active-end': 'rgba(73, 208, 132, 0.08)',
          '--nav-active-border': 'rgba(99, 218, 141, 0.24)'
        }
      },
      {
        id: 'customers',
        label: '客户',
        icon: Users,
        navStyle: {
          '--nav-active-glow': 'rgba(122, 181, 255, 0.22)',
          '--nav-active-start': 'rgba(205, 226, 255, 0.22)',
          '--nav-active-end': 'rgba(122, 181, 255, 0.08)',
          '--nav-active-border': 'rgba(122, 181, 255, 0.24)'
        }
      }
    ];

    const positiveStockItems = stockList
      .filter((item) => item.quantity > 0)
      .sort((a, b) => {
        const weightA = getModelWeight(a.model);
        const weightB = getModelWeight(b.model);
        if (weightA !== weightB) return weightB - weightA;
        return b.quantity - a.quantity;
      });

    const modelOptions = [...new Set(positiveStockItems.map((item) => item.model.replace('iPhone ', '')))];
    const colorOptions = [...new Set(positiveStockItems.map((item) => item.color))];
    const capacityOptions = [...new Set(positiveStockItems.map((item) => item.capacity))];

    const matchesSearch = (item) => {
      if (!searchTerm.trim()) return true;
      const normalized = searchTerm.toLowerCase();
      return [item.model, item.color, item.capacity]
        .some((value) => value.toLowerCase().includes(normalized));
    };

    const filteredStockItems = positiveStockItems.filter((item) => {
      const normalizedModel = item.model.replace('iPhone ', '');
      const matchesStatus = desktopInventoryStatusFilter === '全部状态'
        || (desktopInventoryStatusFilter === '低库存' && item.quantity <= 1)
        || (desktopInventoryStatusFilter === '库存充足' && item.quantity > 1);
      const matchesSeries = desktopInventorySeriesFilter === '全部系列' || normalizedModel === desktopInventorySeriesFilter;
      const matchesColor = desktopInventoryColorFilter === '全部颜色' || item.color === desktopInventoryColorFilter;
      const matchesCapacity = desktopInventoryCapacityFilter === '所有容量' || item.capacity === desktopInventoryCapacityFilter;
      return matchesStatus && matchesSeries && matchesColor && matchesCapacity && matchesSearch(item);
    });

    const totalQty = positiveStockItems.reduce((sum, item) => sum + item.quantity, 0);
    const skuCount = positiveStockItems.length;
    const lowStockCount = positiveStockItems.filter((item) => item.quantity <= 1).length;

    const startEditDesktopInventory = (item) => {
      setEditingStock({
        model: item.model,
        color: item.color,
        capacity: item.capacity,
        id: item.id
      });
      setEditQty(item.quantity.toString());
    };

    const saveDesktopInventoryEdit = async () => {
      if (!editingStock) return;

      try {
        const newQty = parseInt(editQty, 10) || 0;
        const existingItem = stockList.find((item) => item.id === editingStock.id);
        const oldQty = existingItem ? existingItem.quantity : 0;

        if (existingItem) {
          await DB.updateStock(editingStock.id, { quantity: newQty });
        } else {
          await DB.addStock({
            id: editingStock.id,
            model: editingStock.model,
            color: editingStock.color,
            capacity: editingStock.capacity,
            quantity: newQty
          });
        }

        if (newQty > oldQty) {
          await DB.addStockIn({
            id: `in-${Date.now()}`,
            model: editingStock.model,
            color: editingStock.color,
            capacity: editingStock.capacity,
            quantity: newQty - oldQty
          });
          const updatedStockIn = await DB.getStockIn();
          setStockInList(updatedStockIn);
        }

        const updatedStock = await DB.getStock();
        setStockList(updatedStock);
        setEditingStock(null);
        setEditQty('');
        showToast('✅ 库存已更新');
      } catch (error) {
        console.error(error);
        showToast('❌ 更新失败: ' + error.message);
      }
    };

    const cancelDesktopInventoryEdit = () => {
      setEditingStock(null);
      setEditQty('');
    };

    const deleteDesktopInventory = async (item) => {
      if (!confirm(`确定要删除 ${item.model} ${item.color} ${item.capacity} 的库存记录吗？`)) return;

      try {
        await DB.deleteStock(item.id);
        const updatedStock = await DB.getStock();
        setStockList(updatedStock);
        showToast('🗑️ 已删除库存记录');
      } catch (error) {
        console.error(error);
        showToast('❌ 删除失败: ' + error.message);
      }
    };

    const inventoryStats = [
      {
        label: 'SKU 数量',
        value: skuCount,
        unit: '个',
        icon: Smartphone,
        iconClass: isDarkTheme ? 'text-[#70b0ff]' : 'text-[#3f6bcb]',
        iconStyle: isDarkTheme ? {
          '--icon-glow': 'rgba(122, 181, 255, 0.22)',
          '--icon-core': 'rgba(122, 181, 255, 0.18)',
          '--icon-surface-start': 'rgba(29, 50, 77, 0.78)',
          '--icon-surface-end': 'rgba(19, 36, 59, 0.42)',
          '--icon-border': 'rgba(122, 181, 255, 0.18)'
        } : {
          '--icon-glow': 'rgba(67, 132, 255, 0.24)',
          '--icon-core': 'rgba(215, 232, 255, 0.36)',
          '--icon-surface-start': 'rgba(216, 231, 255, 0.34)',
          '--icon-surface-end': 'rgba(147, 189, 255, 0.16)',
          '--icon-border': 'rgba(128, 173, 255, 0.32)'
        }
      },
      {
        label: '库存总数',
        value: totalQty,
        unit: '台',
        icon: ArrowDownToLine,
        iconClass: isDarkTheme ? 'text-[#63da8d]' : 'text-[#17a450]',
        iconStyle: isDarkTheme ? {
          '--icon-glow': 'rgba(99, 218, 141, 0.2)',
          '--icon-core': 'rgba(99, 218, 141, 0.18)',
          '--icon-surface-start': 'rgba(19, 56, 35, 0.76)',
          '--icon-surface-end': 'rgba(16, 38, 26, 0.44)',
          '--icon-border': 'rgba(99, 218, 141, 0.18)'
        } : {
          '--icon-glow': 'rgba(55, 205, 109, 0.22)',
          '--icon-core': 'rgba(214, 255, 225, 0.32)',
          '--icon-surface-start': 'rgba(219, 250, 227, 0.34)',
          '--icon-surface-end': 'rgba(137, 231, 168, 0.16)',
          '--icon-border': 'rgba(111, 220, 148, 0.32)'
        }
      },
      {
        label: '低库存 SKU',
        value: lowStockCount,
        unit: '个',
        icon: AlertCircle,
        iconClass: isDarkTheme ? 'text-[#ffb454]' : 'text-[#f08d12]',
        iconStyle: isDarkTheme ? {
          '--icon-glow': 'rgba(255, 180, 84, 0.22)',
          '--icon-core': 'rgba(255, 214, 158, 0.2)',
          '--icon-surface-start': 'rgba(70, 45, 14, 0.76)',
          '--icon-surface-end': 'rgba(42, 29, 10, 0.44)',
          '--icon-border': 'rgba(255, 180, 84, 0.18)'
        } : {
          '--icon-glow': 'rgba(255, 180, 84, 0.24)',
          '--icon-core': 'rgba(255, 233, 204, 0.34)',
          '--icon-surface-start': 'rgba(255, 239, 214, 0.34)',
          '--icon-surface-end': 'rgba(255, 196, 120, 0.18)',
          '--icon-border': 'rgba(255, 195, 118, 0.32)'
        }
      }
    ];

    const getColorDotClass = (color) => {
      if (color.includes('黑')) return 'bg-[#3b3b3b]';
      if (color.includes('白') || color.includes('云')) return 'bg-[#f4f4f4]';
      if (color.includes('银')) return 'bg-gray-300';
      if (color.includes('原色')) return 'bg-[#b6b3ab]';
      if (color.includes('沙漠')) return 'bg-[#e5d0ba]';
      if (color.includes('薰衣草')) return 'bg-purple-300';
      if (color.includes('鼠尾草')) return 'bg-green-300';
      if (color.includes('青雾')) return 'bg-blue-300';
      if (color.includes('深空')) return 'bg-gray-800';
      if (color.includes('浅金')) return 'bg-yellow-200';
      if (color.includes('天蓝')) return 'bg-sky-300';
      if (color.includes('橙')) return 'bg-orange-400';
      if (color.includes('深蓝')) return 'bg-blue-700';
      return 'bg-gray-400';
    };

    const desktopSurfaceClass = 'desktop-glass-panel';
    const desktopMutedSurfaceClass = 'desktop-glass-muted';
    const desktopControlClass = 'desktop-glass-control';
    const desktopSubtleTextClass = isDarkTheme ? 'text-white/60' : 'text-[#6d7686]';
    const desktopShellClass = isDarkTheme
      ? 'relative bg-[radial-gradient(circle_at_top_left,rgba(91,147,246,0.12),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(99,218,141,0.1),transparent_20%)]'
      : 'relative bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.62),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(173,226,218,0.18),transparent_22%),radial-gradient(circle_at_top_right,rgba(183,223,255,0.14),transparent_20%)]';

    return (
      <div
        className={`desktop-home-shell grid h-[calc(100vh-48px)] w-full grid-cols-[200px_minmax(0,1fr)] gap-5 overflow-hidden ${desktopShellClass}`}
        style={{ '--desktop-wallpaper': `url("${desktopWallpaper}")` }}
      >
        <div className="desktop-home-wallpaper" />
        <div className="desktop-home-wallpaper-tint" />

        <aside className={`relative z-10 flex min-w-0 flex-col overflow-hidden rounded-[28px] border p-4 ${desktopSurfaceClass}`}>
          <button className={`flex items-center justify-between rounded-[20px] px-4 py-4 text-left ${isDarkTheme ? 'bg-white/5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]' : 'bg-[#f4fcfa] text-[#203246]'}`}>
            <div className="flex items-center gap-3">
              <div
                className={`desktop-icon-shell flex h-10 w-10 items-center justify-center rounded-2xl ${isDarkTheme ? 'text-[#f5c74d]' : 'text-[#32b59c]'}`}
                style={isDarkTheme ? {
                  '--icon-glow': 'rgba(255, 215, 106, 0.22)',
                  '--icon-core': 'rgba(255, 222, 138, 0.18)',
                  '--icon-surface-start': 'rgba(78, 58, 21, 0.72)',
                  '--icon-surface-end': 'rgba(47, 34, 10, 0.44)',
                  '--icon-border': 'rgba(255, 215, 106, 0.18)'
                } : {
                  '--icon-glow': 'rgba(255, 199, 77, 0.24)',
                  '--icon-core': 'rgba(255, 238, 186, 0.34)',
                  '--icon-surface-start': 'rgba(255, 239, 184, 0.36)',
                  '--icon-surface-end': 'rgba(255, 223, 132, 0.18)',
                  '--icon-border': 'rgba(255, 218, 128, 0.34)'
                }}
              >
                <Store size={20} />
              </div>
              <span className="desktop-readable-title text-[16px] font-bold">{storeName}</span>
            </div>
            <ChevronDown size={16} className={isDarkTheme ? 'text-white/55' : 'text-[#4a5160]'} />
          </button>

          <div className="mt-6 flex flex-1 flex-col gap-2">
            {sidebarItems.map(({ id, label, icon: Icon, navStyle }) => {
              const active = currentTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCurrentTab(id)}
                  style={navStyle}
                  className={`flex items-center gap-3 rounded-[18px] px-5 py-3 text-left transition-all ${
                    active
                      ? `desktop-nav-active ${isDarkTheme ? 'border border-white/10 bg-[linear-gradient(135deg,rgba(255,215,106,0.2),rgba(255,255,255,0.08))] text-white shadow-[0_12px_28px_rgba(0,0,0,0.22)]' : 'bg-[#e9fbf6] text-[#1d4f46] shadow-[0_10px_24px_rgba(116,204,188,0.16)]'}`
                      : (isDarkTheme ? 'text-white/60 hover:bg-white/5 hover:text-white' : 'text-[#737c8d] hover:bg-[#faf6ef] hover:text-[#253042]')
                  }`}
                >
                  <span className="desktop-nav-icon-wrap">
                    <Icon size={22} className="desktop-nav-icon" />
                  </span>
                  <span className="desktop-readable-text text-[15px] font-semibold">{label}</span>
                </button>
              );
            })}
          </div>

          <div className={`mt-4 rounded-[20px] border p-3 ${desktopMutedSurfaceClass}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`desktop-icon-shell flex h-10 w-10 items-center justify-center rounded-2xl ${isDarkTheme ? 'text-[#f5c74d]' : 'text-[#32b59c]'}`}
                  style={isDarkTheme ? {
                    '--icon-glow': 'rgba(255, 215, 106, 0.2)',
                    '--icon-core': 'rgba(255, 222, 138, 0.18)',
                    '--icon-surface-start': 'rgba(78, 58, 21, 0.68)',
                    '--icon-surface-end': 'rgba(47, 34, 10, 0.4)',
                    '--icon-border': 'rgba(255, 215, 106, 0.16)'
                  } : {
                    '--icon-glow': 'rgba(255, 199, 77, 0.2)',
                    '--icon-core': 'rgba(255, 238, 186, 0.3)',
                    '--icon-surface-start': 'rgba(255, 242, 198, 0.3)',
                    '--icon-surface-end': 'rgba(255, 223, 132, 0.14)',
                    '--icon-border': 'rgba(255, 218, 128, 0.28)'
                  }}
                >
                  <Store size={18} />
                </div>
                <div>
                  <p className={`desktop-readable-title text-[14px] font-bold ${isDarkTheme ? 'text-white' : 'text-[#1f2735]'}`}>{storeName}</p>
                  <p className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${isDarkTheme ? 'bg-[#f5c74d]/15 text-[#f5c74d]' : 'bg-[#e8faf5] text-[#2d9e89]'}`}>店长</p>
                </div>
              </div>
              <ArrowUpRight size={16} className={isDarkTheme ? 'text-white/40' : 'text-[#9ea6b3]'} />
            </div>
          </div>
        </aside>

        <div className="relative z-10 grid min-w-0 grid-rows-[auto_auto_auto_minmax(0,1fr)] gap-4 overflow-hidden">
          <header className="flex items-start justify-between gap-5">
            <div>
              <h1 className={`desktop-page-title desktop-readable-hero ${isDarkTheme ? 'bg-gradient-to-r from-white via-white to-white/75 bg-clip-text text-transparent' : 'text-[#171f2c]'}`}>新机库存</h1>
              <p className={`desktop-page-subtitle desktop-readable-subtle ${desktopSubtleTextClass}`}>{fullDateLabel}</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsDarkTheme(!isDarkTheme)}
                className={`desktop-toolbar-icon-btn border transition-all ${desktopControlClass}`}
                title={isDarkTheme ? '切换到浅色主题' : '切换到深色主题'}
              >
                {isDarkTheme ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              {isDarkTheme ? renderDesktopLightSwitch() : null}

              <div className={`desktop-toolbar-search border ${desktopControlClass} ${isDarkTheme ? 'text-white' : 'text-[#18202c]'}`}>
                <Search size={18} className={isDarkTheme ? 'text-white/45' : 'text-[#9ca5b3]'} />
                <input
                  type="text"
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  placeholder="搜索型号、颜色..."
                  className={`flex-1 bg-transparent text-[14px] outline-none ${isDarkTheme ? 'placeholder:text-white/35' : 'placeholder:text-[#a5acb8]'}`}
                />
                <span className={`desktop-readable-subtle rounded-xl px-3 py-1 text-xs font-semibold ${isDarkTheme ? 'bg-white/10 text-white/50' : 'bg-[#eef8f6] text-[#90a7af]'}`}>⌘K</span>
              </div>

              <button
                onClick={exportData}
                className={`desktop-toolbar-icon-btn border ${desktopControlClass}`}
                title="导出数据备份"
              >
                <Download size={18} />
              </button>

              <label
                className={`desktop-toolbar-icon-btn cursor-pointer border ${desktopControlClass}`}
                title="导入数据备份"
              >
                <Upload size={18} />
                <input type="file" accept=".json" onChange={importData} className="hidden" />
              </label>

              <div className={`desktop-live-pill flex h-[46px] items-center gap-3 rounded-[16px] border px-4 text-[14px] font-semibold ${isOfflineMode ? 'border-[#ffd6d6] bg-[#fff3f1] text-[#df5858]' : (isDarkTheme ? 'border-[#2a4d35] bg-[#153221] text-[#5ede8a]' : 'border-[#d8f1de] bg-[#effaf2] text-[#19a64e]')}`}>
                <span className={`desktop-online-dot h-3 w-3 rounded-full ${isOfflineMode ? 'bg-[#ef5d5d]' : 'bg-[#21bf56]'}`} />
                {isOfflineMode ? '离线' : '在线'}
              </div>
            </div>
          </header>

          <section className={`rounded-[28px] border px-6 py-5 ${desktopSurfaceClass}`}>
            <div className="grid grid-cols-[1.18fr_0.82fr_0.82fr_0.82fr_auto] items-center gap-0">
              <div className="flex items-center gap-4 border-r border-black/5 pr-6 dark:border-white/10">
                <div
                  className={`desktop-icon-shell flex h-16 w-16 items-center justify-center rounded-[22px] ${isDarkTheme ? 'text-[#f5c74d]' : 'text-[#32b59c]'}`}
                  style={isDarkTheme ? {
                    '--icon-glow': 'rgba(255, 215, 106, 0.2)',
                    '--icon-core': 'rgba(255, 222, 138, 0.18)',
                    '--icon-surface-start': 'rgba(78, 58, 21, 0.72)',
                    '--icon-surface-end': 'rgba(47, 34, 10, 0.44)',
                    '--icon-border': 'rgba(255, 215, 106, 0.18)'
                  } : {
                    '--icon-glow': 'rgba(255, 199, 77, 0.22)',
                    '--icon-core': 'rgba(255, 238, 186, 0.34)',
                    '--icon-surface-start': 'rgba(255, 239, 184, 0.34)',
                    '--icon-surface-end': 'rgba(255, 223, 132, 0.16)',
                    '--icon-border': 'rgba(255, 218, 128, 0.3)'
                  }}
                >
                  <Package size={28} />
                </div>
                <div>
                  <h2 className={`desktop-readable-title text-[30px] font-black tracking-[-0.03em] ${isDarkTheme ? 'text-white' : 'text-[#171f2c]'}`}>全部库存</h2>
                  <p className={`desktop-readable-subtle mt-1 text-[15px] ${desktopSubtleTextClass}`}>共 {skuCount} 个 SKU · {totalQty} 台</p>
                </div>
              </div>

              {inventoryStats.map(({ label, value, unit, icon: Icon, iconClass, iconStyle }) => (
                <div key={label} className="flex items-center gap-3 border-r border-black/5 px-6 last:border-r-0 dark:border-white/10">
                  <div className={`desktop-icon-shell flex h-12 w-12 items-center justify-center rounded-[18px] ${iconClass}`} style={iconStyle}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className={`desktop-readable-subtle text-[13px] font-medium ${desktopSubtleTextClass}`}>{label}</p>
                    <p className={`desktop-readable-value mt-1 flex items-end gap-1 ${isDarkTheme ? 'text-white' : 'text-[#171f2c]'}`}>
                      <span className="text-[24px] font-black leading-none">{value}</span>
                      <span className="pb-0.5 text-[13px] font-medium">{unit}</span>
                    </p>
                  </div>
                </div>
              ))}

              <div className="ml-auto flex items-center justify-end gap-3 pl-6">
                <button
                  onClick={() => setShowStockInputModal(true)}
                  className={`flex items-center gap-2 rounded-[18px] px-5 py-3 text-[15px] font-bold transition-all ${isDarkTheme ? 'bg-[#f5c74d] text-[#171f2c] shadow-[0_14px_28px_rgba(245,199,77,0.26)] hover:-translate-y-0.5' : 'bg-[#f6cf49] text-[#171f2c] shadow-[0_12px_24px_rgba(246,208,72,0.26)] hover:-translate-y-0.5'}`}
                >
                  <Plus size={18} />
                  添加库存
                </button>
                <button
                  onClick={() => setShowConfigPanel(true)}
                  className={`flex items-center gap-2 rounded-[18px] border px-5 py-3 text-[15px] font-semibold ${desktopControlClass}`}
                >
                  <Settings size={18} />
                  管理配置
                </button>
              </div>
            </div>
          </section>

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <select
                value={desktopInventoryStatusFilter}
                onChange={(e) => setDesktopInventoryStatusFilter(e.target.value)}
                className={`h-[44px] rounded-[14px] border px-4 text-[14px] outline-none ${desktopControlClass} ${isDarkTheme ? 'text-white' : 'text-[#243041]'}`}
              >
                <option>全部状态</option>
                <option>低库存</option>
                <option>库存充足</option>
              </select>
              <select
                value={desktopInventorySeriesFilter}
                onChange={(e) => setDesktopInventorySeriesFilter(e.target.value)}
                className={`h-[44px] rounded-[14px] border px-4 text-[14px] outline-none ${desktopControlClass} ${isDarkTheme ? 'text-white' : 'text-[#243041]'}`}
              >
                <option>全部系列</option>
                {modelOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
              <select
                value={desktopInventoryColorFilter}
                onChange={(e) => setDesktopInventoryColorFilter(e.target.value)}
                className={`h-[44px] rounded-[14px] border px-4 text-[14px] outline-none ${desktopControlClass} ${isDarkTheme ? 'text-white' : 'text-[#243041]'}`}
              >
                <option>全部颜色</option>
                {colorOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
              <select
                value={desktopInventoryCapacityFilter}
                onChange={(e) => setDesktopInventoryCapacityFilter(e.target.value)}
                className={`h-[44px] rounded-[14px] border px-4 text-[14px] outline-none ${desktopControlClass} ${isDarkTheme ? 'text-white' : 'text-[#243041]'}`}
              >
                <option>所有容量</option>
                {capacityOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                setDesktopInventoryStatusFilter('全部状态');
                setDesktopInventorySeriesFilter('全部系列');
                setDesktopInventoryColorFilter('全部颜色');
                setDesktopInventoryCapacityFilter('所有容量');
              }}
              className={`flex h-[44px] items-center gap-2 rounded-[14px] border px-4 text-[14px] font-semibold ${desktopControlClass}`}
            >
              <RotateCcw size={16} />
              重置
            </button>
          </div>

          <section className={`flex min-h-0 flex-1 flex-col overflow-hidden rounded-[26px] border ${desktopSurfaceClass}`}>
            <div className={`desktop-table-head grid grid-cols-[1.4fr_1.26fr_1fr_0.85fr_0.64fr] items-center border-b ${isDarkTheme ? 'border-white/10 bg-white/[0.03] text-white/78' : 'border-black/5 bg-[rgba(255,255,255,0.26)] text-[#2a3342]'}`}>
              <div>型号</div>
              <div>颜色</div>
              <div>容量</div>
              <div className="text-center">库存数量</div>
              <div className="text-center">操作</div>
            </div>

            <div className="min-h-0 flex-1 overflow-auto">
              {filteredStockItems.length === 0 ? (
                <div className={`flex h-full items-center justify-center text-[15px] ${desktopSubtleTextClass}`}>暂无匹配的库存记录</div>
              ) : (
                filteredStockItems.map((item, index) => {
                  const isEditingCurrent = editingStock?.id === item.id;
                  const isLowStock = item.quantity <= 1;
                  return (
                    <div
                      key={item.id}
                      className={`desktop-table-row grid grid-cols-[1.4fr_1.26fr_1fr_0.85fr_0.64fr] items-center border-b transition-colors ${isDarkTheme ? 'border-white/6 hover:bg-white/6' : 'border-black/5 hover:bg-white/25'} ${index === filteredStockItems.length - 1 ? 'border-b-0' : ''}`}
                    >
                      <div className={`font-semibold ${isDarkTheme ? 'text-white' : 'text-[#253042]'}`}>{item.model.replace('iPhone ', '')}</div>
                      <div className={`flex items-center gap-3 ${isDarkTheme ? 'text-white/72' : 'text-[#5c6576]'}`}>
                        <span className={`h-3 w-3 rounded-full border border-black/10 ${getColorDotClass(item.color)}`} />
                        {item.color}
                      </div>
                      <div className={isDarkTheme ? 'text-white/72' : 'text-[#5c6576]'}>{item.capacity}</div>
                      <div className="flex justify-center">
                        {isEditingCurrent ? (
                          <div className="flex items-center gap-1">
                            <input
                              type="number"
                              min="0"
                              value={editQty}
                              onChange={(e) => setEditQty(e.target.value)}
                              className={`w-14 rounded-[12px] border-2 px-2 py-1.5 text-center text-[14px] font-bold outline-none ${isDarkTheme ? 'border-[#f5c74d] bg-white/10 text-white' : 'border-[#f6cf49] bg-white text-[#1f2735]'}`}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') saveDesktopInventoryEdit();
                                if (e.key === 'Escape') cancelDesktopInventoryEdit();
                              }}
                              autoFocus
                            />
                            <button onClick={saveDesktopInventoryEdit} className="p-1 text-green-500">
                              <CheckCircle2 size={18} />
                            </button>
                            <button onClick={cancelDesktopInventoryEdit} className="p-1 text-gray-400">
                              <X size={16} />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => startEditDesktopInventory(item)}
                            className={`inline-flex min-w-[58px] items-center justify-center rounded-[12px] px-3 py-1.5 text-[15px] font-black transition-transform hover:-translate-y-0.5 ${isLowStock ? (isDarkTheme ? 'bg-red-500/18 text-red-300 ring-1 ring-red-400/30' : 'bg-[#ffd9d9] text-[#d74343] ring-1 ring-[#ffc1c1]') : (isDarkTheme ? 'bg-[#f5c74d] text-[#171f2c] shadow-[0_8px_18px_rgba(245,199,77,0.22)]' : 'bg-[#f6cf49] text-[#171f2c] shadow-[0_8px_16px_rgba(246,208,72,0.22)]')}`}
                          >
                            {item.quantity}
                          </button>
                        )}
                      </div>
                      <div className="flex justify-center">
                        <button
                          type="button"
                          onClick={() => deleteDesktopInventory(item)}
                          className={`desktop-row-action rounded-[12px] border p-2 transition-colors ${isDarkTheme ? 'border-white/10 bg-white/[0.06] text-red-400 hover:bg-red-500/15' : 'border-white/60 bg-white/55 text-red-500 hover:bg-red-50'}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

              <div className={`flex items-center justify-between border-t px-6 py-4 text-[14px] ${isDarkTheme ? 'border-white/10 text-white/58' : 'border-black/5 text-[#7b8494]'}`}>
              <span>共 {filteredStockItems.length} 条记录</span>
              <div className="flex items-center gap-3">
                <button className={`desktop-pagination-btn border ${desktopControlClass}`}><ChevronLeft size={15} className="opacity-55" /></button>
                <span className={`desktop-pagination-current border ${isDarkTheme ? 'border-[#f5c74d]/30 bg-[#f5c74d]/12 text-[#f5c74d]' : 'border-[#9ddfd0]/50 bg-[#e9faf5] text-[#2fa48c]'}`}>1</span>
                <button className={`desktop-pagination-btn border ${desktopControlClass}`}><ChevronRight size={15} className="opacity-55" /></button>
                <button className={`rounded-[12px] border px-4 py-2 ${desktopControlClass}`}>20 条/页</button>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  };

  // 体验机详情弹窗组件
  const DemoDetailModal = ({ demo, onClose, onDelete, onUpdate }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editColor, setEditColor] = useState(demo.color);
    const [editCapacity, setEditCapacity] = useState(demo.capacity);
    const [editSN, setEditSN] = useState(demo.sn);
    const [editBattery, setEditBattery] = useState(demo.battery.toString());
    const [editWarranty, setEditWarranty] = useState(demo.warranty);
    const [editPrice, setEditPrice] = useState(demo.price.toString());
    
    const batColor = demo.battery >= 95 ? (isDarkTheme ? 'bg-green-400 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-green-500') : demo.battery >= 85 ? (isDarkTheme ? 'bg-green-300 shadow-[0_0_8px_rgba(34,197,94,0.3)]' : 'bg-green-400') : (isDarkTheme ? 'bg-red-400 shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 'bg-red-500');
    const editBatColor = parseInt(editBattery) >= 95 ? (isDarkTheme ? 'bg-green-400 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-green-500') : parseInt(editBattery) >= 85 ? (isDarkTheme ? 'bg-green-300 shadow-[0_0_8px_rgba(34,197,94,0.3)]' : 'bg-green-400') : (isDarkTheme ? 'bg-red-400 shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 'bg-red-500');
    
    const handleSave = async () => {
      try {
        const updates = {
          color: editColor,
          capacity: editCapacity,
          sn: editSN,
          battery: parseInt(editBattery) || 0,
          warranty: editWarranty,
          price: parseInt(editPrice) || 0
        };
        await onUpdate(demo.id, updates);
        setIsEditing(false);
        showToast('✅ 修改成功！');
      } catch (error) {
        console.error('更新失败:', error);
        showToast('❌ 修改失败');
      }
    };
    
    const handleCancel = () => {
      // 重置为原始值
      setEditColor(demo.color);
      setEditCapacity(demo.capacity);
      setEditSN(demo.sn);
      setEditBattery(demo.battery.toString());
      setEditWarranty(demo.warranty);
      setEditPrice(demo.price.toString());
      setIsEditing(false);
    };
    
    return (
      <div 
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200 ${isDarkTheme ? 'bg-black/80 backdrop-blur-sm' : 'bg-black/70 backdrop-blur-md'}`}
        onClick={onClose}
      >
        <div 
          className={`rounded-[1.5rem] p-6 md:p-8 w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto transition-all ${isDarkTheme ? 'bg-[#1e293b] border border-white/10' : 'bg-white'}`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* 弹窗头部 */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className={`text-xl md:text-2xl font-bold flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
                {isEditing ? '编辑体验机' : '体验机详情'}
              </h3>
              <p className={`text-sm font-medium mt-1 ${isDarkTheme ? 'text-green-400' : 'text-green-600'}`}>{demo.model}</p>
            </div>
            <div className="flex items-center gap-2">
              {!isEditing && (
                <button 
                  onClick={() => setIsEditing(true)}
                  className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${isDarkTheme ? 'bg-green-500/20 text-green-400 hover:bg-green-500 hover:text-black' : 'bg-green-100 text-green-600 hover:bg-green-500 hover:text-white'}`}
                  title="编辑"
                >
                  <Edit size={18} />
                </button>
              )}
              {!isEditing && (
                <button 
                  onClick={() => {
                    if (confirm('确定要删除这台体验机吗？')) {
                      onDelete(demo.id);
                    }
                  }}
                  className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${isDarkTheme ? 'bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white' : 'bg-red-100 text-red-500 hover:bg-red-500 hover:text-white'}`}
                  title="删除"
                >
                  <Trash2 size={18} />
                </button>
              )}
              <button 
                onClick={isEditing ? handleCancel : onClose}
                className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${isDarkTheme ? 'bg-white/10 text-white/70 hover:bg-white/20' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                title={isEditing ? '取消' : '关闭'}
              >
                <X size={18} />
              </button>
            </div>
          </div>
          
          {/* 弹窗内容 */}
          <div className="space-y-4">
            {/* 配置信息 */}
            <div className={`rounded-xl p-4 ${isDarkTheme ? 'bg-white/5' : 'bg-gray-50'}`}>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-sm ${isDarkTheme ? 'text-white/50' : 'text-gray-400'}`}>颜色</span>
                {isEditing ? (
                  <input
                    type="text"
                    value={editColor}
                    onChange={(e) => setEditColor(e.target.value)}
                    className={`px-3 py-1.5 border rounded-lg text-sm font-semibold focus:outline-none focus:ring-2 w-32 text-right ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:ring-green-400' : 'border-gray-200 text-gray-800 focus:ring-green-500'}`}
                  />
                ) : (
                  <span className={`font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>{demo.color}</span>
                )}
              </div>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-sm ${isDarkTheme ? 'text-white/50' : 'text-gray-400'}`}>容量</span>
                {isEditing ? (
                  <input
                    type="text"
                    value={editCapacity}
                    onChange={(e) => setEditCapacity(e.target.value)}
                    className={`px-3 py-1.5 border rounded-lg text-sm font-semibold focus:outline-none focus:ring-2 w-32 text-right ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:ring-green-400' : 'border-gray-200 text-gray-800 focus:ring-green-500'}`}
                  />
                ) : (
                  <span className={`font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>{demo.capacity}</span>
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-sm ${isDarkTheme ? 'text-white/50' : 'text-gray-400'}`}>SN码</span>
                {isEditing ? (
                  <input
                    type="text"
                    value={editSN}
                    onChange={(e) => setEditSN(e.target.value)}
                    className={`px-3 py-1.5 border rounded-lg text-sm font-mono font-bold focus:outline-none focus:ring-2 w-40 text-right ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:ring-green-400' : 'border-gray-200 text-gray-700 focus:ring-green-500'}`}
                  />
                ) : (
                  <span className={`font-mono text-sm font-bold px-3 py-1 rounded-lg ${isDarkTheme ? 'bg-white/10 text-white/80' : 'bg-white text-gray-700'}`}>
                    {demo.sn}
                  </span>
                )}
              </div>
            </div>
            
            {/* 电池信息 */}
            <div className={`rounded-xl p-4 ${isDarkTheme ? 'bg-white/5' : 'bg-gray-50'}`}>
              <div className="flex items-center justify-between">
                <span className={`text-sm ${isDarkTheme ? 'text-white/50' : 'text-gray-400'}`}>电池健康度</span>
                {isEditing ? (
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={editBattery}
                      onChange={(e) => setEditBattery(e.target.value)}
                      className={`px-3 py-1.5 border rounded-lg text-sm font-bold focus:outline-none focus:ring-2 w-16 text-right ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:ring-green-400' : 'border-gray-200 text-gray-800 focus:ring-green-500'}`}
                    />
                    <span className={`text-sm font-bold ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>%</span>
                    <div className={`w-20 h-2 rounded-full overflow-hidden ${isDarkTheme ? 'bg-white/10' : 'bg-gray-200'}`}>
                      <div className={`h-full rounded-full ${editBatColor}`} style={{ width: `${Math.min(100, Math.max(0, parseInt(editBattery) || 0))}%` }}></div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <span className={`text-lg font-bold ${isDarkTheme ? 'text-green-400' : 'text-green-600'}`}>{demo.battery}%</span>
                    <div className={`w-20 h-2 rounded-full overflow-hidden ${isDarkTheme ? 'bg-white/10' : 'bg-gray-200'}`}>
                      <div className={`h-full rounded-full ${batColor}`} style={{ width: `${demo.battery}%` }}></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* 保修信息 */}
            <div className={`rounded-xl p-4 ${isDarkTheme ? 'bg-white/5' : 'bg-gray-50'}`}>
              <div className="flex items-center justify-between">
                <span className={`text-sm ${isDarkTheme ? 'text-white/50' : 'text-gray-400'}`}>保修状态</span>
                {isEditing ? (
                  <input
                    type="text"
                    value={editWarranty}
                    onChange={(e) => setEditWarranty(e.target.value)}
                    placeholder="如：2026-01-01"
                    className={`px-3 py-1.5 border rounded-lg text-sm font-medium focus:outline-none focus:ring-2 w-40 text-right ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:ring-green-400' : 'border-gray-200 focus:ring-green-500'}`}
                  />
                ) : (
                  <span className={`font-medium ${demo.warranty.includes('过保') ? (isDarkTheme ? 'text-red-400' : 'text-red-500') : (isDarkTheme ? 'text-green-400' : 'text-green-600')}`}>
                    {demo.warranty.includes('过保') ? '已过保' : demo.warranty}
                  </span>
                )}
              </div>
            </div>
            
            {/* 售价 */}
            <div className={`rounded-xl p-4 border ${isDarkTheme ? 'bg-green-500/10 border-green-500/30' : 'bg-green-50 border-green-200'}`}>
              <div className="flex items-center justify-between">
                <span className={`text-sm font-medium ${isDarkTheme ? 'text-green-400' : 'text-green-700'}`}>报价</span>
                {isEditing ? (
                  <div className="flex items-center gap-1">
                    <span className={`text-sm font-bold ${isDarkTheme ? 'text-green-400' : 'text-green-600'}`}>¥</span>
                    <input
                      type="number"
                      value={editPrice}
                      onChange={(e) => setEditPrice(e.target.value)}
                      className={`px-3 py-1.5 border rounded-lg text-sm font-black focus:outline-none focus:ring-2 w-28 text-right ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:ring-green-400' : 'border-gray-200 text-[#1A1A1A] focus:ring-green-500'}`}
                    />
                  </div>
                ) : (
                  <span className={`text-2xl font-black ${isDarkTheme ? 'text-green-400' : 'text-green-600'}`}>¥{demo.price.toLocaleString()}</span>
                )}
              </div>
            </div>
            
            {/* 保存按钮 */}
            {isEditing && (
              <button
                onClick={handleSave}
                className={`w-full py-3 font-bold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg ${isDarkTheme ? 'bg-green-500 text-black hover:bg-green-400 shadow-green-500/30' : 'bg-green-500 text-white hover:bg-green-600 shadow-green-500/30'}`}
              >
                <CheckCircle2 size={20} />
                保存修改
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderInventory = (searchTerm = '') => {
    let displayModels = inventoryFilter === '全部' ? iphoneModels : [inventoryFilter];
    
    // 应用搜索过滤
    if (searchTerm) {
      displayModels = displayModels.filter(model => 
        model.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // 开始编辑库存
    const startEdit = (model, color, cap, currentQty) => {
      const stockId = `${model}-${color}-${cap}`.replace(/\s+/g, '-');
      setEditingStock({ model, color, capacity: cap, id: stockId });
      setEditQty(currentQty.toString());
    };
    
    // 保存库存编辑
    const saveEdit = async () => {
      if (!editingStock) return;
      
      try {
        const newQty = parseInt(editQty) || 0;
        const existingItem = stockList.find(s => s.id === editingStock.id);
        const oldQty = existingItem ? existingItem.quantity : 0;
        
        if (existingItem) {
          // 更新现有库存
          await DB.updateStock(editingStock.id, { quantity: newQty });
        } else {
          // 新增库存记录
          await DB.addStock({
            id: editingStock.id,
            model: editingStock.model,
            color: editingStock.color,
            capacity: editingStock.capacity,
            quantity: newQty
          });
        }
        
        // 如果库存增加，记录入库
        if (newQty > oldQty) {
          const addedQty = newQty - oldQty;
          await DB.addStockIn({
            id: `in-${Date.now()}`,
            model: editingStock.model,
            color: editingStock.color,
            capacity: editingStock.capacity,
            quantity: addedQty
          });
          // 刷新入库记录列表
          const updatedStockIn = await DB.getStockIn();
          setStockInList(updatedStockIn);
        }
        
        const updatedStock = await DB.getStock();
        setStockList(updatedStock);
        setEditingStock(null);
        showToast('✅ 库存已更新！');
      } catch (error) {
        console.error(error);
        showToast('❌ 更新失败: ' + error.message);
      }
    };
    
    // 删除库存记录
    const deleteStock = async (model, color, cap) => {
      const stockId = `${model}-${color}-${cap}`.replace(/\s+/g, '-');
      if (confirm(`确定要删除 ${model} ${color} ${cap} 的库存记录吗？`)) {
        try {
          await DB.deleteStock(stockId);
          const updatedStock = await DB.getStock();
          setStockList(updatedStock);
          showToast('🗑️ 已删除库存记录');
        } catch (error) {
          console.error(error);
          showToast('❌ 删除失败: ' + error.message);
        }
      }
    };

    // 取消编辑
    const cancelEdit = () => {
      setEditingStock(null);
      setEditQty('');
    };
    
    // 编辑表单组件（带保存/取消按钮）
    const EditForm = ({ model, color, cap }) => (
      <div className="flex items-center justify-center gap-1">
        <input
          type="number"
          min="0"
          value={editQty}
          onChange={(e) => setEditQty(e.target.value)}
          className="w-12 h-10 md:w-10 md:h-8 text-center text-base md:text-sm font-bold bg-white border-2 border-[#F6D048] rounded-lg outline-none"
          autoFocus
          onKeyDown={(e) => {
            if (e.key === 'Enter') saveEdit();
            if (e.key === 'Escape') cancelEdit();
          }}
        />
        <button onClick={saveEdit} className="text-green-500 hover:text-green-600 p-1.5 md:p-1 touch-target">
          <CheckCircle2 size={20} className="md:w-4 md:h-4" />
        </button>
        <button onClick={cancelEdit} className="text-gray-400 hover:text-gray-600 p-1.5 md:p-1 touch-target">
          <X size={18} className="md:w-3.5 md:h-3.5" />
        </button>
      </div>
    );
    
    // 桌面端：直接表格展示所有库存
    if (isDesktop) {
      // 获取所有有库存的记录
      const allStockItems = stockList
        .filter(s => s.quantity > 0)
        .sort((a, b) => {
          const weightA = getModelWeight(a.model);
          const weightB = getModelWeight(b.model);
          if (weightA !== weightB) return weightB - weightA;
          return b.quantity - a.quantity;
        });
      
      const totalQty = allStockItems.reduce((sum, s) => sum + s.quantity, 0);
      
      return (
        <div className={`flex-1 animate-in fade-in duration-500 flex flex-col gap-4 ${isDarkTheme ? '' : 'bg-[#EBE9E0]'}`}>
          {/* 顶部标题栏 */}
          <div className="flex justify-between items-center">
            <h2 className={`text-xl font-bold flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
              <Smartphone className={`transition-colors ${isDarkTheme ? 'text-cyan-400' : 'text-[#F6D048]'}`} size={24} />
              全部库存
              <span className={`text-sm font-normal ml-2 ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>
                共 {allStockItems.length} 个SKU · {totalQty} 台
              </span>
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowStockInputModal(true)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105 ${isDarkTheme ? 'bg-cyan-500 text-black shadow-cyan-500/40 hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]' : 'bg-[#F6D048] text-black hover:bg-[#e0bb37] shadow-yellow-500/30'}`}
              >
                <Plus size={18} />
                <span>添加库存</span>
              </button>
              <button
                onClick={() => setShowConfigPanel(true)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105 ${isDarkTheme ? 'bg-white/10 text-cyan-400 border border-cyan-500/30 hover:bg-white/20' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                <Settings size={18} />
                <span>管理配置</span>
              </button>
            </div>
          </div>
          
          {/* 桌面端库存表格 */}
          <div className={`flex-1 overflow-auto rounded-2xl border ${isDarkTheme ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'}`}>
            <table className="w-full">
              <thead className={`sticky top-0 ${isDarkTheme ? 'bg-[#1e293b]' : 'bg-gray-50'}`}>
                <tr className={`border-b ${isDarkTheme ? 'border-white/10' : 'border-gray-200'}`}>
                  <th className={`px-4 py-3 text-left text-sm font-semibold ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>型号</th>
                  <th className={`px-4 py-3 text-left text-sm font-semibold ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>颜色</th>
                  <th className={`px-4 py-3 text-left text-sm font-semibold ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>容量</th>
                  <th className={`px-4 py-3 text-right text-sm font-semibold ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>库存数量</th>
                  <th className={`px-4 py-3 text-center text-sm font-semibold ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>操作</th>
                </tr>
              </thead>
              <tbody>
                {allStockItems.map((item, index) => {
                  const isEditing = editingStock && editingStock.id === item.id;
                  const isLowStock = item.quantity === 1;
                  
                  return (
                    <tr 
                      key={item.id}
                      className={`transition-colors ${index % 2 === 0 ? (isDarkTheme ? 'bg-transparent' : 'bg-white') : (isDarkTheme ? 'bg-white/5' : 'bg-gray-50/50')} hover:${isDarkTheme ? 'bg-white/10' : 'bg-gray-100'} border-b ${isDarkTheme ? 'border-white/5' : 'border-gray-100'} last:border-b-0`}
                    >
                      <td className={`px-4 py-3 text-sm font-medium ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>
                        {item.model.replace('iPhone ', '')}
                      </td>
                      <td className={`px-4 py-3 text-sm ${isDarkTheme ? 'text-white/70' : 'text-gray-600'}`}>
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full border border-gray-200 shadow-sm flex-shrink-0 ${
                            item.color.includes('黑') ? 'bg-[#3b3b3b]' : 
                            item.color.includes('白') || item.color.includes('云') ? 'bg-[#f4f4f4]' : 
                            item.color.includes('银') ? 'bg-gray-300' :
                            item.color.includes('原色') ? 'bg-[#b6b3ab]' : 
                            item.color.includes('沙漠') ? 'bg-[#e5d0ba]' :
                            item.color.includes('薰衣草') ? 'bg-purple-300' :
                            item.color.includes('鼠尾草') ? 'bg-green-300' :
                            item.color.includes('青雾') ? 'bg-blue-300' :
                            item.color.includes('深空') ? 'bg-gray-800' :
                            item.color.includes('浅金') ? 'bg-yellow-200' :
                            item.color.includes('天蓝') ? 'bg-sky-300' :
                            item.color.includes('橙') ? 'bg-orange-400' :
                            item.color.includes('深蓝') ? 'bg-blue-700' :
                            'bg-gray-400'
                          }`}></div>
                          {item.color}
                        </div>
                      </td>
                      <td className={`px-4 py-3 text-sm ${isDarkTheme ? 'text-white/70' : 'text-gray-600'}`}>{item.capacity}</td>
                      <td className="px-4 py-3 text-right">
                        {isEditing ? (
                          <div className="flex items-center justify-end gap-1">
                            <input
                              type="number"
                              min="0"
                              value={editQty}
                              onChange={(e) => setEditQty(e.target.value)}
                              className={`w-16 text-center text-sm font-bold border-2 rounded-lg outline-none ${isDarkTheme ? 'bg-white/10 border-cyan-400 text-white' : 'bg-white border-[#F6D048] text-gray-800'}`}
                              autoFocus
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') saveEdit();
                                if (e.key === 'Escape') cancelEdit();
                              }}
                            />
                            <button onClick={saveEdit} className="text-green-500 hover:text-green-600 p-1">
                              <CheckCircle2 size={18} />
                            </button>
                            <button onClick={cancelEdit} className="text-gray-400 hover:text-gray-600 p-1">
                              <X size={16} />
                            </button>
                          </div>
                        ) : (
                          <span 
                            onClick={() => startEdit(item.model, item.color, item.capacity, item.quantity)}
                            className={`inline-flex items-center justify-center min-w-[3rem] px-3 py-1 rounded-lg text-sm font-bold cursor-pointer hover:scale-110 transition-all ${isLowStock ? (isDarkTheme ? 'bg-red-500/20 text-red-400 ring-2 ring-red-500/30' : 'bg-red-100 text-red-600 ring-2 ring-red-200') : (isDarkTheme ? 'bg-cyan-500 text-black shadow-[0_2px_8px_rgba(6,182,212,0.4)]' : 'bg-[#F6D048] text-black shadow-[0_2px_8px_rgba(246,208,72,0.4)]')}`}
                            title="点击编辑"
                          >
                            {item.quantity}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button 
                          onClick={() => deleteStock(item.model, item.color, item.capacity)}
                          className={`p-2 rounded-lg transition-colors ${isDarkTheme ? 'text-red-400 hover:bg-red-500/20' : 'text-red-500 hover:bg-red-50'}`}
                          title="删除"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            
            {allStockItems.length === 0 && (
              <div className={`py-16 text-center ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>
                <Smartphone size={48} className={`mx-auto mb-3 opacity-30 ${isDarkTheme ? 'text-cyan-400' : 'text-[#F6D048]'}`} />
                <p>暂无库存记录</p>
              </div>
            )}
          </div>
        </div>
      );
    }

    // 移动端：型号卡片网格
    if (inventoryFilter === '全部') {
      return (
        <div className={`flex-1 animate-in fade-in duration-500 flex flex-col gap-3 md:gap-4 ${isDarkTheme ? '' : 'bg-[#EBE9E0]'}`}>
          {/* 顶部标题栏 */}
          <div className="flex justify-between items-center">
            <h2 className={`text-lg md:text-xl font-bold flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
              <Smartphone className={`transition-colors ${isDarkTheme ? 'text-cyan-400' : 'text-[#F6D048]'}`} size={24} />
              全部型号库存
            </h2>
            <button onClick={() => setShowConfigPanel(true)} className={`w-10 h-10 md:w-11 md:h-11 flex items-center justify-center rounded-full text-sm font-medium transition-all mobile-btn ${isDarkTheme ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/30 hover:bg-cyan-400' : 'bg-[#F6D048] text-black hover:bg-[#e0bb37] shadow-lg shadow-yellow-500/30'}`}>
              <Settings size={18} className="flex-shrink-0" />
            </button>
          </div>
          
          {/* 型号卡片网格 - 手机端2列 */}
          <div className="grid grid-cols-2 gap-3">
            {displayModels.map((model) => {
              const totalQty = stockList
                .filter(s => s.model === model)
                .reduce((sum, s) => sum + s.quantity, 0);
              
              return (
                <div 
                  key={model} 
                  onClick={() => setInventoryFilter(model)}
                  className={`rounded-2xl p-5 shadow-md hover:shadow-xl hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer group min-h-[160px] border ${isDarkTheme ? 'bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10' : 'bg-white border-gray-100'}`}
                >
                  {/* 内容 */}
                  <div className="flex flex-col items-center justify-center h-full">
                    {/* 手机图标 + 型号 */}
                    <div className="flex flex-col items-center mb-3">
                      <Smartphone size={32} className={`mb-2 transition-colors ${isDarkTheme ? 'text-cyan-400' : 'text-[#F6D048]'}`} />
                      <span className={`text-base font-bold text-center leading-tight transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
                        {model.replace('iPhone ', '')}
                      </span>
                    </div>
                    
                    {/* 库存数量 */}
                    <div className="flex items-baseline gap-1.5">
                      <span className={`text-4xl font-black transition-colors ${isDarkTheme ? 'text-cyan-400' : 'text-[#F6D048]'}`}>
                        {totalQty}
                      </span>
                      <span className={`text-sm font-medium transition-colors ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>台</span>
                    </div>
                  </div>
                  
                  {/* 悬停指示器 */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className={`w-8 h-1 rounded-full transition-colors ${isDarkTheme ? 'bg-cyan-400/50' : 'bg-yellow-200'}`}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }
    
    // 单个型号页面 - 弹窗形式
    const model = inventoryFilter;
    const modelConfig = getModelConfig(model);
    let modelColors = modelConfig.colors;
    let modelCapacities = modelConfig.capacities;
    
    // 应用搜索过滤
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      // 过滤颜色
      modelColors = modelColors.filter(color => color.toLowerCase().includes(term));
      // 过滤容量
      modelCapacities = modelCapacities.filter(cap => cap.toLowerCase().includes(term));
    }
    
    // 如果没有匹配的颜色或容量，显示全部
    if (modelColors.length === 0) modelColors = modelConfig.colors;
    if (modelCapacities.length === 0) modelCapacities = modelConfig.capacities;
    
    // 计算总库存
    const totalQty = modelColors.reduce((sum, color) => {
      return sum + modelCapacities.reduce((colorSum, cap) => {
        return colorSum + getStockQty(model, color, cap);
      }, 0);
    }, 0);
    
    return (
      <div 
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md ${isDarkTheme ? 'bg-black/80' : 'bg-black/70'}`}
        onClick={() => setInventoryFilter('全部')}
      >
        <div 
          className={`rounded-[1.5rem] p-6 md:p-8 w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl ${isDarkTheme ? 'bg-[#1e293b] border border-white/10' : 'bg-white'}`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* 弹窗头部 */}
          <div className={`flex justify-between items-start mb-6 border-b pb-4 ${isDarkTheme ? 'border-white/10' : 'border-gray-100'}`}>
            <div>
              <h3 className={`text-xl md:text-2xl font-bold flex items-center gap-2 ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
                <Smartphone className={`${isDarkTheme ? 'text-cyan-400' : 'text-[#F6D048]'}`} size={24} />
                <span className={`${isDarkTheme ? 'text-cyan-400' : 'text-[#F6D048]'}`}>{model}</span>
              </h3>
              <p className={`text-sm mt-1 ${isDarkTheme ? 'text-white/50' : 'text-gray-400'}`}>
                共 <span className={`font-bold ${isDarkTheme ? 'text-cyan-400' : 'text-[#F6D048]'}`}>{totalQty}</span> 台库存 · 点击数量可直接编辑
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setShowConfigPanel(true)} 
                className="w-10 h-10 flex items-center justify-center rounded-full bg-yellow-100 text-yellow-600 hover:bg-yellow-500 hover:text-white transition-colors"
                title="管理配置"
              >
                <Settings size={18} />
              </button>
              <button 
                onClick={() => setInventoryFilter('全部')}
                className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${isDarkTheme ? 'bg-white/10 text-white/70 hover:bg-white/20' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                title="关闭"
              >
                <X size={18} />
              </button>
            </div>
          </div>
          
          {/* 库存表格 */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs md:text-sm text-left">
              <thead className={`rounded-lg ${isDarkTheme ? 'text-white/50 bg-white/5' : 'text-gray-400 bg-gray-50/50'}`}>
                <tr>
                  <th className={`py-2 md:py-3 px-2 md:px-4 rounded-l-xl font-medium text-xs md:text-sm ${isDarkTheme ? 'text-white/70' : ''}`}>颜色 \ 容量</th>
                  {modelCapacities.map(cap => <th key={cap} className={`py-2 md:py-3 px-2 md:px-4 font-medium text-center text-xs md:text-sm ${isDarkTheme ? 'text-white/70' : ''}`}>{cap}</th>)}
                </tr>
              </thead>
              <tbody>
                {modelColors.map((color) => (
                  <tr key={color} className={`last:border-0 transition-colors ${isDarkTheme ? 'border-b border-white/5 hover:bg-white/5' : 'border-b border-gray-50 hover:bg-[#F8F7F4]'}`}>
                    <td className={`py-3 md:py-4 px-2 md:px-4 font-medium flex items-center gap-1.5 md:gap-2 text-xs md:text-sm ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>
                      <div className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full border border-gray-200 shadow-sm flex-shrink-0 ${
                        color.includes('黑') ? 'bg-[#3b3b3b]' : 
                        color.includes('白') || color.includes('云') ? 'bg-[#f4f4f4]' : 
                        color.includes('银') ? 'bg-gray-300' :
                        color.includes('原色') ? 'bg-[#b6b3ab]' : 
                        color.includes('沙漠') ? 'bg-[#e5d0ba]' :
                        color.includes('薰衣草') ? 'bg-purple-300' :
                        color.includes('鼠尾草') ? 'bg-green-300' :
                        color.includes('青雾') ? 'bg-blue-300' :
                        color.includes('深空') ? 'bg-gray-800' :
                        color.includes('浅金') ? 'bg-yellow-200' :
                        color.includes('天蓝') ? 'bg-sky-300' :
                        color.includes('橙') ? 'bg-orange-400' :
                        color.includes('深蓝') ? 'bg-blue-700' :
                        'bg-gray-400'
                      }`}></div>
                      {color}
                    </td>
                    {modelCapacities.map(cap => {
                      const qty = getStockQty(model, color, cap);
                      const isEditing = editingStock && 
                        editingStock.model === model && 
                        editingStock.color === color && 
                        editingStock.capacity === cap;
                      
                      const hasStock = qty > 0;
                      const isLowStock = qty === 1;
                      
                      return (
                        <td key={cap} className="py-3 md:py-4 px-1 md:px-4 text-center">
                          {isEditing ? (
                            <EditForm model={model} color={color} cap={cap} />
                          ) : hasStock ? (
                            <span 
                              onClick={() => startEdit(model, color, cap, qty)}
                              className={`inline-flex items-center justify-center w-10 h-8 md:w-12 md:h-9 rounded-lg md:rounded-xl text-sm md:text-base font-black cursor-pointer hover:scale-110 transition-all shadow-sm touch-target ${isLowStock ? (isDarkTheme ? 'bg-red-500/20 text-red-400 ring-2 ring-red-500/30' : 'bg-red-100 text-red-600 ring-2 ring-red-200') : (isDarkTheme ? 'bg-cyan-500 text-black shadow-[0_2px_8px_rgba(6,182,212,0.4)]' : 'bg-[#F6D048] text-black shadow-[0_2px_8px_rgba(246,208,72,0.4)]')}`}
                              title="点击编辑"
                            >
                              {qty}
                            </span>
                          ) : (
                            <span 
                              onClick={() => startEdit(model, color, cap, qty)}
                              className={`inline-flex items-center justify-center w-8 h-7 md:w-10 md:h-8 rounded-md md:rounded-lg text-xs md:text-sm cursor-pointer transition-colors touch-target ${isDarkTheme ? 'text-white/20 hover:bg-white/5 hover:text-white/30' : 'text-gray-300 hover:bg-gray-100 hover:text-gray-400'}`}
                              title="点击编辑"
                            >
                              -
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* 底部操作 */}
          <div className={`flex justify-end gap-3 mt-6 pt-4 border-t ${isDarkTheme ? 'border-white/10' : 'border-gray-100'}`}>
            <button 
              onClick={() => deleteModel(model)}
              className={`px-4 py-2 text-sm font-medium rounded-xl transition-colors ${isDarkTheme ? 'text-red-400 hover:text-red-300 hover:bg-red-500/10' : 'text-red-500 hover:text-red-600 hover:bg-red-50'}`}
            >
              删除此型号
            </button>
            <button 
              onClick={() => setInventoryFilter('全部')}
              className={`px-6 py-2 text-sm font-medium rounded-xl transition-colors ${isDarkTheme ? 'bg-cyan-500 text-black hover:bg-cyan-400 shadow-lg shadow-cyan-500/30' : 'bg-[#F6D048] text-black hover:bg-[#e0bb37]'}`}
            >
              完成
            </button>
          </div>
        </div>
      </div>
    );
  };

  // 批量导入体验机数据（从截图提取）- 先清空再导入
  const handleBatchImportDemos = async () => {
    if (!confirm('⚠️ 确定要清空现有体验机并重新导入吗？\n\n这将删除所有现有体验机数据，然后导入截图中的19台体验机。\n\n此操作不可恢复！')) {
      return;
    }
    
    try {
      showToast('🔄 正在清空现有数据...');
      
      // 1. 先删除所有现有体验机
      for (const demo of demoList) {
        if (demo.id) {
          await DB.deleteDemo(demo.id);
        }
      }
      
      showToast('🔄 正在导入新数据...');
      
      // 2. 导入新的19台体验机数据
      const demoData = [
        // iPhone 17 Pro Max
        { model: 'iPhone 17 Pro Max', color: '星宇橙色', capacity: '256GB', sn: 'LYJ0L2FJK', warranty: '2026.11.09', price: 9499, battery: 100 },
        { model: 'iPhone 17 Pro Max', color: '银色', capacity: '256GB', sn: 'DQD7PR2JGT', warranty: '2027.02.08', price: 9499, battery: 100 },
        { model: 'iPhone 17 Pro Max', color: '星宇橙', capacity: '256GB', sn: 'D9O39PN2MX', warranty: '2027.01.15', price: 9499, battery: 100 },
        { model: 'iPhone 17 Pro Max', color: '银色', capacity: '512GB', sn: 'MHGYWD42FK', warranty: '2026.10.12', price: 11499, battery: 100 },
        { model: 'iPhone 17 Pro Max', color: '星宇橙', capacity: '256GB', sn: 'J6G0X7X3PM', warranty: '2026.11.30', price: 9499, battery: 100 },
        { model: 'iPhone 17 Pro Max', color: '深蓝色', capacity: '512GB', sn: 'KXGX7F3W7Y', warranty: '2026.10.19', price: 11499, battery: 100 },
        { model: 'iPhone 17 Pro Max', color: '星宇橙色', capacity: '256GB', sn: 'FHX64F9VT7', warranty: '2027.03.09', price: 9499, battery: 100 },
        { model: 'iPhone 17 Pro Max', color: '深蓝色', capacity: '256GB', sn: 'GV25T7XHF6', warranty: '2027.03.19', price: 9499, battery: 100 },
        // iPhone 17
        { model: 'iPhone 17', color: '白色', capacity: '256GB', sn: 'J63FLWQ46T', warranty: '2027.01.23', price: 5499, battery: 100 },
        // iPhone 16 Pro Max
        { model: 'iPhone 16 Pro Max', color: '白色钛金属', capacity: '256GB', sn: 'JRP42TVXM0', warranty: '已过保', price: 8599, battery: 93 },
        { model: 'iPhone 16 Pro Max', color: '沙漠色钛金属', capacity: '512GB', sn: 'CWW7FV3TJJ', warranty: '已过保', price: 10499, battery: 94 },
        { model: 'iPhone 16 Pro Max', color: '金色', capacity: '256GB', sn: 'KT9M9KJWHN', warranty: '已过保', price: 8599, battery: 100 },
        { model: 'iPhone 16 Pro Max', color: '金', capacity: '256GB', sn: 'L544YC4L12', warranty: '已过保', price: 8599, battery: 100 },
        { model: 'iPhone 16 Pro Max', color: '黑', capacity: '256GB', sn: 'MT62P3QCYW', warranty: '已过保', price: 8599, battery: 100 },
        // iPhone 16
        { model: 'iPhone 16', color: '白色', capacity: '256GB', sn: 'QC3QX14V4H', warranty: '已过保', price: 4999, battery: 90 },
        // iPhone 15 Pro Max
        { model: 'iPhone 15 Pro Max', color: '蓝色', capacity: '256GB', sn: 'M570H4DKX3', warranty: '已过保', price: 6599, battery: 88 },
        // iPhone 15 Pro
        { model: 'iPhone 15 Pro', color: '原色钛金属', capacity: '256GB', sn: 'J6FFYK93GT', warranty: '已过保', price: 5999, battery: 88 },
        // iPhone 13 Pro Max
        { model: 'iPhone 13 Pro Max', color: '白色钛金属', capacity: '1TB', sn: '2MR', warranty: '已过保', price: 4999, battery: 85 },
        // iPhone 12 Pro Max
        { model: 'iPhone 12 Pro Max', color: '金色', capacity: '128GB', sn: 'D5G', warranty: '已过保', price: 2999, battery: 85 },
      ];
      
      let successCount = 0;
      
      for (const demo of demoData) {
        try {
          await DB.addDemo(demo);
          successCount++;
        } catch (err) {
          console.error('导入失败:', demo.sn, err);
        }
      }
      
      // 刷新列表
      const updatedDemos = await DB.getDemos();
      setDemoList(updatedDemos);
      
      showToast(`✅ 导入完成！已清空旧数据，成功导入: ${successCount}台`);
    } catch (error) {
      console.error(error);
      showToast('❌ 批量导入失败: ' + error.message);
    }
  };

  const renderDesktopDemos = (searchTerm = '') => {
    const storeName = '金汇路店';
    const fullDateLabel = new Date().toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    });

    const sidebarItems = [
      {
        id: 'dashboard',
        label: '首页',
        icon: Home,
        navStyle: {
          '--nav-active-glow': 'rgba(255, 199, 77, 0.22)',
          '--nav-active-start': 'rgba(255, 233, 176, 0.24)',
          '--nav-active-end': 'rgba(255, 210, 108, 0.1)',
          '--nav-active-border': 'rgba(255, 214, 124, 0.24)'
        }
      },
      {
        id: 'inventory',
        label: '库存',
        icon: Package,
        navStyle: {
          '--nav-active-glow': 'rgba(255, 199, 77, 0.22)',
          '--nav-active-start': 'rgba(255, 233, 176, 0.24)',
          '--nav-active-end': 'rgba(255, 210, 108, 0.1)',
          '--nav-active-border': 'rgba(255, 214, 124, 0.24)'
        }
      },
      {
        id: 'demophones',
        label: '体验机',
        icon: MonitorSmartphone,
        navStyle: {
          '--nav-active-glow': 'rgba(73, 208, 132, 0.2)',
          '--nav-active-start': 'rgba(167, 247, 198, 0.22)',
          '--nav-active-end': 'rgba(73, 208, 132, 0.08)',
          '--nav-active-border': 'rgba(99, 218, 141, 0.24)'
        }
      },
      {
        id: 'customers',
        label: '客户',
        icon: Users,
        navStyle: {
          '--nav-active-glow': 'rgba(122, 181, 255, 0.22)',
          '--nav-active-start': 'rgba(205, 226, 255, 0.22)',
          '--nav-active-end': 'rgba(122, 181, 255, 0.08)',
          '--nav-active-border': 'rgba(122, 181, 255, 0.24)'
        }
      }
    ];

    const sortedDemos = [...demoList].sort((a, b) => {
      const weightA = getModelWeight(a.model);
      const weightB = getModelWeight(b.model);
      if (weightA !== weightB) return weightB - weightA;
      return b.price - a.price;
    });

    const demoModelOptions = [...new Set(sortedDemos.map((demo) => demo.model.replace('iPhone ', '')))];
    const demoColorOptions = [...new Set(sortedDemos.map((demo) => demo.color))];
    const demoCapacityOptions = [...new Set(sortedDemos.map((demo) => demo.capacity))];

    const getDemoColorDotClass = (color) => {
      if (color.includes('黑')) return 'bg-[#3b3b3b]';
      if (color.includes('白') || color.includes('云')) return 'bg-[#f4f4f4]';
      if (color.includes('银')) return 'bg-gray-300';
      if (color.includes('原色')) return 'bg-[#b6b3ab]';
      if (color.includes('沙漠')) return 'bg-[#d9c1a3]';
      if (color.includes('星宇橙') || color.includes('橙')) return 'bg-orange-400';
      if (color.includes('深蓝') || color.includes('蓝')) return 'bg-blue-700';
      if (color.includes('金')) return 'bg-amber-300';
      if (color.includes('紫')) return 'bg-purple-300';
      if (color.includes('绿')) return 'bg-green-300';
      return 'bg-gray-400';
    };

    const getBatteryBarClass = (battery) => {
      if (battery >= 95) return isDarkTheme ? 'bg-[#22c55e]' : 'bg-[#22c55e]';
      if (battery >= 85) return isDarkTheme ? 'bg-[#60a5fa]' : 'bg-[#4f7cff]';
      return isDarkTheme ? 'bg-[#f59e0b]' : 'bg-[#ff9d3b]';
    };

    const getDemoStatusMeta = (demo) => {
      const isExpired = demo.warranty.includes('过保');
      if (demo.battery < 85) {
        return {
          label: '维护中',
          className: isDarkTheme ? 'bg-[#ffb454]/16 text-[#ffbf68]' : 'bg-[#fff0dc] text-[#ee8d2f]'
        };
      }
      if (isExpired) {
        return {
          label: '待整备',
          className: isDarkTheme ? 'bg-white/10 text-white/70' : 'bg-[#eef1f5] text-[#7a8798]'
        };
      }
      if (demo.battery >= 95) {
        return {
          label: '可售',
          className: isDarkTheme ? 'bg-[#63da8d]/18 text-[#6fe79b]' : 'bg-[#e4f9eb] text-[#18a851]'
        };
      }
      return {
        label: '预留',
        className: isDarkTheme ? 'bg-[#70b0ff]/18 text-[#8ac0ff]' : 'bg-[#e6efff] text-[#4b75e6]'
      };
    };

    const matchesSearch = (demo) => {
      if (!searchTerm.trim()) return true;
      const normalized = searchTerm.toLowerCase();
      return [demo.model, demo.color, demo.capacity, demo.sn, demo.warranty]
        .some((value) => value.toLowerCase().includes(normalized));
    };

    const filteredDemos = sortedDemos.filter((demo) => {
      const normalizedModel = demo.model.replace('iPhone ', '');
      const statusMeta = getDemoStatusMeta(demo);
      const matchesModel = desktopDemoModelFilter === '全部型号' || normalizedModel === desktopDemoModelFilter;
      const matchesStatus = desktopDemoStatusFilter === '全部状态' || statusMeta.label === desktopDemoStatusFilter;
      const matchesCapacity = desktopDemoCapacityFilter === '全部容量' || demo.capacity === desktopDemoCapacityFilter;
      const matchesColor = desktopDemoColorFilter === '全部颜色' || demo.color === desktopDemoColorFilter;
      return matchesModel && matchesStatus && matchesCapacity && matchesColor && matchesSearch(demo);
    });

    const totalCount = sortedDemos.length;
    const inWarrantyCount = sortedDemos.filter((demo) => !demo.warranty.includes('过保')).length;
    const outWarrantyCount = totalCount - inWarrantyCount;
    const healthyBatteryCount = sortedDemos.filter((demo) => Number(demo.battery) >= 95).length;

    const summaryCards = [
      {
        label: '总库存',
        value: totalCount,
        unit: '台',
        icon: MonitorSmartphone,
        trend: '库存总览',
        points: [24, 26, 28, 29, 36, 34, 39, 48, 46, 50],
        spark: isDarkTheme ? 'from-[#30d278]/70 to-[#9af2bb]/20' : 'from-[#22c55e]/80 to-[#7ee7ab]/30',
        iconClass: isDarkTheme ? 'text-[#63da8d]' : 'text-[#16a34a]',
        iconStyle: isDarkTheme ? {
          '--icon-glow': 'rgba(99, 218, 141, 0.2)',
          '--icon-core': 'rgba(99, 218, 141, 0.18)',
          '--icon-surface-start': 'rgba(19, 56, 35, 0.76)',
          '--icon-surface-end': 'rgba(16, 38, 26, 0.44)',
          '--icon-border': 'rgba(99, 218, 141, 0.18)'
        } : {
          '--icon-glow': 'rgba(55, 205, 109, 0.22)',
          '--icon-core': 'rgba(214, 255, 225, 0.32)',
          '--icon-surface-start': 'rgba(219, 250, 227, 0.34)',
          '--icon-surface-end': 'rgba(137, 231, 168, 0.16)',
          '--icon-border': 'rgba(111, 220, 148, 0.32)'
        }
      },
      {
        label: '在保',
        value: inWarrantyCount,
        unit: '台',
        icon: ShieldCheck,
        trend: '保内机器',
        points: [20, 24, 22, 30, 27, 38, 34, 46, 41, 49],
        spark: isDarkTheme ? 'from-[#78e7ac]/70 to-[#c4ffda]/16' : 'from-[#2ed57b]/75 to-[#9ef3bd]/28',
        iconClass: isDarkTheme ? 'text-[#6fe79b]' : 'text-[#19a95a]',
        iconStyle: isDarkTheme ? {
          '--icon-glow': 'rgba(111, 231, 155, 0.2)',
          '--icon-core': 'rgba(111, 231, 155, 0.18)',
          '--icon-surface-start': 'rgba(19, 57, 38, 0.74)',
          '--icon-surface-end': 'rgba(13, 38, 27, 0.42)',
          '--icon-border': 'rgba(111, 231, 155, 0.18)'
        } : {
          '--icon-glow': 'rgba(46, 213, 123, 0.22)',
          '--icon-core': 'rgba(216, 255, 229, 0.34)',
          '--icon-surface-start': 'rgba(229, 252, 237, 0.34)',
          '--icon-surface-end': 'rgba(139, 235, 177, 0.16)',
          '--icon-border': 'rgba(127, 225, 168, 0.32)'
        }
      },
      {
        label: '已过保',
        value: outWarrantyCount,
        unit: '台',
        icon: AlertCircle,
        trend: '需重点关注',
        points: [16, 26, 20, 32, 24, 36, 34, 44, 40, 48],
        spark: isDarkTheme ? 'from-[#ffb86b]/72 to-[#ffdcb3]/16' : 'from-[#ffaf57]/76 to-[#ffd7a0]/28',
        iconClass: isDarkTheme ? 'text-[#ffb454]' : 'text-[#ee8d2f]',
        iconStyle: isDarkTheme ? {
          '--icon-glow': 'rgba(255, 180, 84, 0.22)',
          '--icon-core': 'rgba(255, 214, 158, 0.2)',
          '--icon-surface-start': 'rgba(70, 45, 14, 0.76)',
          '--icon-surface-end': 'rgba(42, 29, 10, 0.44)',
          '--icon-border': 'rgba(255, 180, 84, 0.18)'
        } : {
          '--icon-glow': 'rgba(255, 180, 84, 0.24)',
          '--icon-core': 'rgba(255, 233, 204, 0.34)',
          '--icon-surface-start': 'rgba(255, 239, 214, 0.34)',
          '--icon-surface-end': 'rgba(255, 196, 120, 0.18)',
          '--icon-border': 'rgba(255, 195, 118, 0.32)'
        }
      },
      {
        label: '高电池健康',
        value: healthyBatteryCount,
        unit: '台',
        icon: Battery,
        trend: '≥95%',
        points: [18, 18, 19, 22, 26, 40, 46, 39, 24, 18],
        spark: isDarkTheme ? 'from-[#7fa9ff]/72 to-[#ccddff]/18' : 'from-[#5b8df5]/75 to-[#bdd2ff]/28',
        iconClass: isDarkTheme ? 'text-[#70b0ff]' : 'text-[#3f6bcb]',
        iconStyle: isDarkTheme ? {
          '--icon-glow': 'rgba(122, 181, 255, 0.22)',
          '--icon-core': 'rgba(122, 181, 255, 0.18)',
          '--icon-surface-start': 'rgba(29, 50, 77, 0.78)',
          '--icon-surface-end': 'rgba(19, 36, 59, 0.42)',
          '--icon-border': 'rgba(122, 181, 255, 0.18)'
        } : {
          '--icon-glow': 'rgba(67, 132, 255, 0.24)',
          '--icon-core': 'rgba(215, 232, 255, 0.36)',
          '--icon-surface-start': 'rgba(216, 231, 255, 0.34)',
          '--icon-surface-end': 'rgba(147, 189, 255, 0.16)',
          '--icon-border': 'rgba(128, 173, 255, 0.32)'
        }
      }
    ];

    const desktopSurfaceClass = 'desktop-glass-panel';
    const desktopMutedSurfaceClass = 'desktop-glass-muted';
    const desktopControlClass = 'desktop-glass-control';
    const desktopSubtleTextClass = isDarkTheme ? 'text-white/60' : 'text-[#6d7686]';
    const desktopShellClass = isDarkTheme
      ? 'relative bg-[radial-gradient(circle_at_top_left,rgba(91,147,246,0.12),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(99,218,141,0.1),transparent_20%)]'
      : 'relative bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.62),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(173,226,218,0.18),transparent_22%),radial-gradient(circle_at_top_right,rgba(183,223,255,0.14),transparent_20%)]';

    const resetDesktopDemoFilters = () => {
      setDesktopDemoModelFilter('全部型号');
      setDesktopDemoStatusFilter('全部状态');
      setDesktopDemoCapacityFilter('全部容量');
      setDesktopDemoColorFilter('全部颜色');
    };

    const renderMiniSparkline = (points, strokeColor) => {
      const max = Math.max(...points);
      const min = Math.min(...points);
      const range = max - min || 1;
      const coords = points.map((point, index) => {
        const x = (index / (points.length - 1)) * 92;
        const y = 30 - ((point - min) / range) * 22;
        return `${x},${y}`;
      }).join(' ');

      return (
        <svg viewBox="0 0 92 32" className="h-8 w-[92px] overflow-visible">
          <defs>
            <linearGradient id={`demo-spark-${strokeColor.replace(/[^a-z0-9]/gi, '')}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={strokeColor} stopOpacity="0.12" />
              <stop offset="100%" stopColor={strokeColor} stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <polyline
            fill="none"
            stroke={`url(#demo-spark-${strokeColor.replace(/[^a-z0-9]/gi, '')})`}
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={coords}
          />
        </svg>
      );
    };

    return (
      <div
        className={`desktop-home-shell grid h-[calc(100vh-48px)] w-full grid-cols-[200px_minmax(0,1fr)] gap-5 overflow-hidden ${desktopShellClass}`}
        style={{ '--desktop-wallpaper': `url("${desktopWallpaper}")` }}
      >
        <div className="desktop-home-wallpaper" />
        <div className="desktop-home-wallpaper-tint" />

        <aside className={`relative z-10 flex min-w-0 flex-col overflow-hidden rounded-[28px] border p-4 ${desktopSurfaceClass}`}>
          <button className={`flex items-center justify-between rounded-[20px] px-4 py-4 text-left ${isDarkTheme ? 'bg-white/5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]' : 'bg-[#f4fcfa] text-[#203246]'}`}>
            <div className="flex items-center gap-3">
              <div
                className={`desktop-icon-shell flex h-10 w-10 items-center justify-center rounded-2xl ${isDarkTheme ? 'text-[#f5c74d]' : 'text-[#32b59c]'}`}
                style={isDarkTheme ? {
                  '--icon-glow': 'rgba(255, 215, 106, 0.22)',
                  '--icon-core': 'rgba(255, 222, 138, 0.18)',
                  '--icon-surface-start': 'rgba(78, 58, 21, 0.72)',
                  '--icon-surface-end': 'rgba(47, 34, 10, 0.44)',
                  '--icon-border': 'rgba(255, 215, 106, 0.18)'
                } : {
                  '--icon-glow': 'rgba(255, 199, 77, 0.24)',
                  '--icon-core': 'rgba(255, 238, 186, 0.34)',
                  '--icon-surface-start': 'rgba(255, 239, 184, 0.36)',
                  '--icon-surface-end': 'rgba(255, 223, 132, 0.18)',
                  '--icon-border': 'rgba(255, 218, 128, 0.34)'
                }}
              >
                <Store size={20} />
              </div>
              <span className="desktop-readable-title text-[16px] font-bold">{storeName}</span>
            </div>
            <ChevronDown size={16} className={isDarkTheme ? 'text-white/55' : 'text-[#4a5160]'} />
          </button>

          <div className="mt-6 flex flex-1 flex-col gap-2">
            {sidebarItems.map(({ id, label, icon: Icon, navStyle }) => {
              const active = currentTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCurrentTab(id)}
                  style={navStyle}
                  className={`flex items-center gap-3 rounded-[18px] px-5 py-3 text-left transition-all ${
                    active
                      ? `desktop-nav-active ${isDarkTheme ? 'border border-white/10 bg-[linear-gradient(135deg,rgba(103,230,153,0.18),rgba(255,255,255,0.08))] text-white shadow-[0_12px_28px_rgba(0,0,0,0.22)]' : id === 'demophones' ? 'bg-[#e7fbf4] text-[#1f9d82] shadow-[0_10px_24px_rgba(120,214,188,0.16)]' : 'bg-[#e9fbf6] text-[#1d4f46] shadow-[0_10px_24px_rgba(116,204,188,0.16)]'}`
                      : (isDarkTheme ? 'text-white/60 hover:bg-white/5 hover:text-white' : 'text-[#737c8d] hover:bg-[#faf6ef] hover:text-[#253042]')
                  }`}
                >
                  <span className="desktop-nav-icon-wrap">
                    <Icon size={22} className="desktop-nav-icon" />
                  </span>
                  <span className="desktop-readable-text text-[15px] font-semibold">{label}</span>
                </button>
              );
            })}
          </div>

          <div className={`mt-4 rounded-[20px] border p-3 ${desktopMutedSurfaceClass}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`desktop-icon-shell flex h-10 w-10 items-center justify-center rounded-2xl ${isDarkTheme ? 'text-[#f5c74d]' : 'text-[#32b59c]'}`}
                  style={isDarkTheme ? {
                    '--icon-glow': 'rgba(255, 215, 106, 0.2)',
                    '--icon-core': 'rgba(255, 222, 138, 0.18)',
                    '--icon-surface-start': 'rgba(78, 58, 21, 0.68)',
                    '--icon-surface-end': 'rgba(47, 34, 10, 0.4)',
                    '--icon-border': 'rgba(255, 215, 106, 0.16)'
                  } : {
                    '--icon-glow': 'rgba(255, 199, 77, 0.2)',
                    '--icon-core': 'rgba(255, 238, 186, 0.3)',
                    '--icon-surface-start': 'rgba(255, 242, 198, 0.3)',
                    '--icon-surface-end': 'rgba(255, 223, 132, 0.14)',
                    '--icon-border': 'rgba(255, 218, 128, 0.28)'
                  }}
                >
                  <Store size={18} />
                </div>
                <div>
                  <p className={`desktop-readable-title text-[14px] font-bold ${isDarkTheme ? 'text-white' : 'text-[#1f2735]'}`}>{storeName}</p>
                  <p className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${isDarkTheme ? 'bg-[#f5c74d]/15 text-[#f5c74d]' : 'bg-[#e8faf5] text-[#2d9e89]'}`}>店长</p>
                </div>
              </div>
              <ArrowUpRight size={16} className={isDarkTheme ? 'text-white/40' : 'text-[#9ea6b3]'} />
            </div>
          </div>
        </aside>

        <div className="relative z-10 grid min-w-0 grid-rows-[auto_auto_auto_minmax(0,1fr)] gap-4 overflow-hidden">
          <header className="flex items-start justify-between gap-5">
            <div>
              <h1 className={`desktop-page-title desktop-readable-hero ${isDarkTheme ? 'bg-gradient-to-r from-white via-white to-white/75 bg-clip-text text-transparent' : 'text-[#171f2c]'}`}>体验机库存</h1>
              <p className={`desktop-page-subtitle desktop-readable-subtle ${desktopSubtleTextClass}`}>{fullDateLabel}</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsDarkTheme(!isDarkTheme)}
                className={`desktop-toolbar-icon-btn border transition-all ${desktopControlClass}`}
                title={isDarkTheme ? '切换到浅色主题' : '切换到深色主题'}
              >
                {isDarkTheme ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              {isDarkTheme ? renderDesktopLightSwitch() : null}

              <div className={`desktop-toolbar-search border ${desktopControlClass} ${isDarkTheme ? 'text-white' : 'text-[#18202c]'}`}>
                <Search size={18} className={isDarkTheme ? 'text-white/45' : 'text-[#9ca5b3]'} />
                <input
                  type="text"
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  placeholder="搜索型号、SN码..."
                  className={`flex-1 bg-transparent text-[14px] outline-none ${isDarkTheme ? 'placeholder:text-white/35' : 'placeholder:text-[#a5acb8]'}`}
                />
              </div>

              <button
                onClick={exportData}
                className={`desktop-toolbar-icon-btn border ${desktopControlClass}`}
                title="导出数据备份"
              >
                <Download size={18} />
              </button>

              <label
                className={`desktop-toolbar-icon-btn cursor-pointer border ${desktopControlClass}`}
                title="导入数据备份"
              >
                <Upload size={18} />
                <input type="file" accept=".json" onChange={importData} className="hidden" />
              </label>

              <div className={`desktop-live-pill flex h-[46px] items-center gap-2 rounded-[18px] border px-5 ${desktopControlClass} ${isOfflineMode ? (isDarkTheme ? 'text-[#ff9f9f]' : 'text-[#e35b5b]') : (isDarkTheme ? 'text-[#6fe79b]' : 'text-[#18a851]')}`}>
                <span className={`relative flex h-3 w-3`}>
                  <span className={`absolute inline-flex h-full w-full rounded-full opacity-70 ${isOfflineMode ? 'bg-red-400' : 'bg-green-400'} ${!isOfflineMode ? 'desktop-online-dot' : ''}`}></span>
                  <span className={`relative inline-flex h-3 w-3 rounded-full ${isOfflineMode ? 'bg-red-500' : 'bg-green-500'}`}></span>
                </span>
                <span className="desktop-readable-text text-[14px] font-semibold">{isOfflineMode ? '离线' : '在线'}</span>
              </div>
            </div>
          </header>

          <section className={`relative overflow-hidden rounded-[28px] border px-6 py-5 ${desktopSurfaceClass}`}>
            <div
              className="desktop-lamp-glow"
              style={isDarkTheme ? {
                '--lamp-glow-strong': 'rgba(99,218,141,0.14)',
                '--lamp-glow-soft': 'rgba(122,181,255,0.08)'
              } : {
                '--lamp-glow-strong': 'rgba(99,218,141,0.08)',
                '--lamp-glow-soft': 'rgba(255,255,255,0.14)'
              }}
            />
            <div className="grid grid-cols-[1.08fr_0.76fr_0.76fr_0.76fr_0.82fr_auto] items-center gap-0">
              <div className="relative z-[1] flex items-center gap-4 border-r border-black/5 pr-6 dark:border-white/10">
                <div
                  className={`desktop-icon-shell flex h-16 w-16 items-center justify-center rounded-[22px] ${isDarkTheme ? 'text-[#63da8d]' : 'text-[#18a851]'}`}
                  style={isDarkTheme ? {
                    '--icon-glow': 'rgba(99, 218, 141, 0.2)',
                    '--icon-core': 'rgba(99, 218, 141, 0.18)',
                    '--icon-surface-start': 'rgba(19, 56, 35, 0.76)',
                    '--icon-surface-end': 'rgba(16, 38, 26, 0.44)',
                    '--icon-border': 'rgba(99, 218, 141, 0.18)'
                  } : {
                    '--icon-glow': 'rgba(55, 205, 109, 0.22)',
                    '--icon-core': 'rgba(214, 255, 225, 0.32)',
                    '--icon-surface-start': 'rgba(219, 250, 227, 0.34)',
                    '--icon-surface-end': 'rgba(137, 231, 168, 0.16)',
                    '--icon-border': 'rgba(111, 220, 148, 0.32)'
                  }}
                >
                  <MonitorSmartphone size={28} />
                </div>
                <div>
                  <h2 className={`desktop-readable-title text-[30px] font-black tracking-[-0.03em] ${isDarkTheme ? 'text-white' : 'text-[#171f2c]'}`}>体验机库存</h2>
                  <p className={`desktop-readable-subtle mt-1 text-[15px] ${desktopSubtleTextClass}`}>共 {totalCount} 台</p>
                </div>
              </div>

              {summaryCards.map(({ label, value, unit, icon: Icon, iconClass, iconStyle }, index) => (
                <div
                  key={label}
                  className={`relative z-[1] flex items-center gap-3 px-6 ${index !== summaryCards.length - 1 ? 'border-r border-black/5 dark:border-white/10' : ''}`}
                >
                  <div className={`desktop-icon-shell flex h-12 w-12 items-center justify-center rounded-[18px] ${iconClass}`} style={iconStyle}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className={`desktop-readable-subtle text-[13px] font-medium ${desktopSubtleTextClass}`}>{label}</p>
                    <p className={`desktop-readable-value mt-1 flex items-end gap-1 ${isDarkTheme ? 'text-white' : 'text-[#171f2c]'}`}>
                      <span className="text-[24px] font-black leading-none">{value}</span>
                      <span className="pb-0.5 text-[13px] font-medium">{unit}</span>
                    </p>
                  </div>
                </div>
              ))}

              <div className="relative z-[1] ml-auto flex items-center gap-3 pl-6">
                <button
                  type="button"
                  onClick={() => setShowDemoInputModal(true)}
                  className={`desktop-glass-control flex h-[48px] items-center gap-2 rounded-[16px] px-6 text-[15px] font-bold ${isDarkTheme ? 'border-[#22c55e]/30 bg-[#22c55e] text-[#09210f] shadow-[0_0_24px_rgba(34,197,94,0.35)]' : 'border-[#77d99b] bg-[#22c55e] text-white shadow-[0_14px_24px_rgba(34,197,94,0.24)]'}`}
                >
                  <Plus size={18} />
                  录入体验机
                </button>
                <button
                  type="button"
                  onClick={() => setShowDemoConfigPanel(true)}
                  className={`desktop-glass-control flex h-[48px] items-center gap-2 rounded-[16px] px-5 text-[15px] font-semibold ${isDarkTheme ? 'text-white' : 'text-[#1d2634]'}`}
                >
                  <Settings size={17} />
                  管理配置
                </button>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-[repeat(4,minmax(0,170px))_auto] gap-3">
            <select value={desktopDemoModelFilter} onChange={(e) => setDesktopDemoModelFilter(e.target.value)} className={`h-[42px] rounded-[15px] border px-4 text-[14px] font-medium outline-none ${desktopControlClass} ${isDarkTheme ? 'text-white' : 'text-[#243040]'}`}>
              <option>全部型号</option>
              {demoModelOptions.map((model) => <option key={model}>{model}</option>)}
            </select>
            <select value={desktopDemoStatusFilter} onChange={(e) => setDesktopDemoStatusFilter(e.target.value)} className={`h-[42px] rounded-[15px] border px-4 text-[14px] font-medium outline-none ${desktopControlClass} ${isDarkTheme ? 'text-white' : 'text-[#243040]'}`}>
              <option>全部状态</option>
              <option>可售</option>
              <option>预留</option>
              <option>维护中</option>
              <option>待整备</option>
            </select>
            <select value={desktopDemoCapacityFilter} onChange={(e) => setDesktopDemoCapacityFilter(e.target.value)} className={`h-[42px] rounded-[15px] border px-4 text-[14px] font-medium outline-none ${desktopControlClass} ${isDarkTheme ? 'text-white' : 'text-[#243040]'}`}>
              <option>全部容量</option>
              {demoCapacityOptions.map((capacity) => <option key={capacity}>{capacity}</option>)}
            </select>
            <select value={desktopDemoColorFilter} onChange={(e) => setDesktopDemoColorFilter(e.target.value)} className={`h-[42px] rounded-[15px] border px-4 text-[14px] font-medium outline-none ${desktopControlClass} ${isDarkTheme ? 'text-white' : 'text-[#243040]'}`}>
              <option>全部颜色</option>
              {demoColorOptions.map((color) => <option key={color}>{color}</option>)}
            </select>
            <button
              type="button"
              onClick={resetDesktopDemoFilters}
              className={`flex h-[42px] items-center justify-center gap-2 justify-self-start rounded-[15px] border px-5 text-[14px] font-semibold ${desktopControlClass} ${isDarkTheme ? 'text-white/78' : 'text-[#5d6778]'}`}
            >
              <RotateCcw size={16} />
              重置
            </button>
          </section>

          <section className={`min-h-0 overflow-hidden rounded-[28px] border ${desktopSurfaceClass}`}>
            <div className="flex h-full min-h-0 flex-col">
              <div className={`desktop-table-head grid grid-cols-[1.25fr_1fr_0.8fr_1.12fr_0.96fr_0.98fr_0.92fr_0.86fr_0.76fr] items-center border-b ${isDarkTheme ? 'border-white/10 text-white/78' : 'border-[#ece4d7] text-[#465163]'}`}>
                <span>型号</span>
                <span>颜色</span>
                <span>容量</span>
                <span>序列号</span>
                <span>电池</span>
                <span>保修</span>
                <span>售价</span>
                <span>状态</span>
                <span className="text-right">操作</span>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto">
                {filteredDemos.length > 0 ? filteredDemos.map((demo, index) => {
                  const statusMeta = getDemoStatusMeta(demo);
                  return (
                    <div
                      key={demo.id}
                      className={`desktop-table-row grid grid-cols-[1.25fr_1fr_0.8fr_1.12fr_0.96fr_0.98fr_0.92fr_0.86fr_0.76fr] items-center border-b transition-colors ${isDarkTheme ? 'border-white/6 text-white hover:bg-white/6' : 'border-[#efe8dc] text-[#233044] hover:bg-white/35'} ${index % 2 === 1 ? (isDarkTheme ? 'bg-white/[0.02]' : 'bg-white/28') : ''}`}
                    >
                      <div className="min-w-0">
                        <p className={`desktop-readable-text truncate text-[15px] font-bold ${isDarkTheme ? 'text-white' : 'text-[#1a2432]'}`}>{demo.model.replace('iPhone ', '')}</p>
                      </div>

                      <div className="flex min-w-0 items-center gap-2">
                        <span className={`h-3 w-3 shrink-0 rounded-full border ${isDarkTheme ? 'border-white/10' : 'border-[#d8dce3]'} ${getDemoColorDotClass(demo.color)}`} />
                        <span className={`truncate text-[14px] ${isDarkTheme ? 'text-white/78' : 'text-[#556173]'}`}>{demo.color}</span>
                      </div>

                      <span className={`text-[14px] ${isDarkTheme ? 'text-white/78' : 'text-[#556173]'}`}>{demo.capacity}</span>

                      <span className={`truncate font-mono text-[14px] ${isDarkTheme ? 'text-white/72' : 'text-[#5d6778]'}`}>{demo.sn}</span>

                      <div className="flex items-center gap-3">
                        <span className={`text-[14px] font-semibold ${isDarkTheme ? 'text-white' : 'text-[#273243]'}`}>{demo.battery}%</span>
                        <div className={`h-[6px] w-16 overflow-hidden rounded-full ${isDarkTheme ? 'bg-white/8' : 'bg-[#edf1f4]'}`}>
                          <div className={`h-full rounded-full ${getBatteryBarClass(demo.battery)}`} style={{ width: `${Math.min(100, demo.battery)}%` }} />
                        </div>
                      </div>

                      <span className={`text-[14px] font-semibold ${demo.warranty.includes('过保') ? (isDarkTheme ? 'text-[#ff9f9f]' : 'text-[#f16060]') : (isDarkTheme ? 'text-[#6fe79b]' : 'text-[#19a95a]')}`}>
                        {demo.warranty.includes('过保') ? '已过保' : demo.warranty}
                      </span>

                      <span className={`text-[14px] font-black ${isDarkTheme ? 'text-[#6fe79b]' : 'text-[#18a851]'}`}>¥{demo.price.toLocaleString()}</span>

                      <span className={`inline-flex w-fit rounded-xl px-3 py-1 text-[12px] font-bold ${statusMeta.className}`}>{statusMeta.label}</span>

                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedDemoDetail(demo)}
                          className={`desktop-row-action flex h-8 w-8 items-center justify-center rounded-[11px] border ${desktopControlClass} ${isDarkTheme ? 'bg-white/[0.06]' : 'bg-white/55'}`}
                          title="查看详情"
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedDemoDetail(demo)}
                          className={`desktop-row-action flex h-8 w-8 items-center justify-center rounded-[11px] border ${desktopControlClass} ${isDarkTheme ? 'bg-white/[0.06]' : 'bg-white/55'}`}
                          title="更多操作"
                        >
                          <MoreHorizontal size={15} />
                        </button>
                      </div>
                    </div>
                  );
                }) : (
                  <div className="flex h-full min-h-[420px] items-center justify-center">
                    <div className="text-center">
                      <div
                        className={`desktop-icon-shell mx-auto flex h-16 w-16 items-center justify-center rounded-[22px] ${isDarkTheme ? 'text-[#63da8d]' : 'text-[#16a34a]'}`}
                        style={isDarkTheme ? {
                          '--icon-glow': 'rgba(99, 218, 141, 0.2)',
                          '--icon-core': 'rgba(99, 218, 141, 0.18)',
                          '--icon-surface-start': 'rgba(19, 56, 35, 0.76)',
                          '--icon-surface-end': 'rgba(16, 38, 26, 0.44)',
                          '--icon-border': 'rgba(99, 218, 141, 0.18)'
                        } : {
                          '--icon-glow': 'rgba(55, 205, 109, 0.22)',
                          '--icon-core': 'rgba(214, 255, 225, 0.32)',
                          '--icon-surface-start': 'rgba(219, 250, 227, 0.34)',
                          '--icon-surface-end': 'rgba(137, 231, 168, 0.16)',
                          '--icon-border': 'rgba(111, 220, 148, 0.32)'
                        }}
                      >
                        <MonitorSmartphone size={26} />
                      </div>
                      <p className={`desktop-readable-title mt-5 text-[18px] font-bold ${isDarkTheme ? 'text-white' : 'text-[#1e2837]'}`}>没有匹配的体验机记录</p>
                      <p className={`desktop-readable-subtle mt-2 text-[14px] ${desktopSubtleTextClass}`}>试试切换筛选条件，或者先录入一台体验机。</p>
                    </div>
                  </div>
                )}
              </div>

              <div className={`flex items-center justify-between border-t px-6 py-4 ${isDarkTheme ? 'border-white/8 text-white/60' : 'border-[#ece4d7] text-[#6a7381]'}`}>
                <span className="text-[14px]">共 {filteredDemos.length} 条记录</span>
                <div className="flex items-center gap-3">
                  <button className={`desktop-pagination-btn border ${desktopControlClass}`} disabled>
                    <ChevronLeft size={15} className="opacity-45" />
                  </button>
                  <button className={`desktop-pagination-current border ${isDarkTheme ? 'border-[#63da8d]/30 bg-[#63da8d]/16 text-[#6fe79b]' : 'border-[#7ed9a3]/60 bg-[#eefbf3] text-[#18a851]'}`}>1</button>
                  <button className={`desktop-pagination-btn border ${desktopControlClass}`} disabled>
                    <ChevronRight size={15} className="opacity-45" />
                  </button>
                  <button className={`flex h-9 items-center gap-2 rounded-[12px] border px-4 text-[14px] font-semibold ${desktopControlClass}`}>
                    20 条/页
                    <ChevronDown size={15} />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  };

  const renderDemoPhones = (searchTerm = '') => {
    // 按型号从大到小排序
    let sortedDemos = [...demoList].sort((a, b) => {
      const weightA = getModelWeight(a.model);
      const weightB = getModelWeight(b.model);
      if (weightA !== weightB) return weightB - weightA;
      // 同型号按价格排序
      return b.price - a.price;
    });

    // 应用搜索过滤
    if (searchTerm) {
      sortedDemos = sortedDemos.filter(demo => 
        demo.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        demo.sn.toLowerCase().includes(searchTerm.toLowerCase()) ||
        demo.color.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 按型号分组统计
    const demosByModel = sortedDemos.reduce((acc, demo) => {
      if (!acc[demo.model]) {
        acc[demo.model] = [];
      }
      acc[demo.model].push(demo);
      return acc;
    }, {});

    // 搜索过滤
    const filteredDemos = sortedDemos.filter(d => 
      d.model.toLowerCase().includes(searchQuery.toLowerCase()) || 
      d.sn.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // 如果选中了具体型号，显示该型号的详情列表
    if (selectedDemoModelView) {
      // 获取该型号的所有体验机
      let modelDemos = demoList.filter(demo => demo.model === selectedDemoModelView);
      
      // 如果用户搜索了，且搜索词不是匹配当前机型名称，则继续过滤体验机
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        // 检查搜索词是否匹配机型名称
        const isModelMatch = selectedDemoModelView.toLowerCase().includes(term);
        
        // 如果搜索词不是匹配机型名称，则需要在体验机字段中过滤
        if (!isModelMatch) {
          modelDemos = modelDemos.filter(demo => 
            demo.color.toLowerCase().includes(term) ||
            demo.capacity.toLowerCase().includes(term) ||
            demo.sn.toLowerCase().includes(term) ||
            demo.warranty.toLowerCase().includes(term)
          );
        }
        // 如果搜索词匹配机型名称，显示该型号全部体验机
      }
      
      const totalValue = modelDemos.reduce((sum, d) => sum + d.price, 0);
      
      return (
        <div className={`flex-1 flex flex-col gap-3 md:gap-4 animate-in fade-in duration-500 ${isDarkTheme ? 'bg-[#121921]' : 'bg-[#EBE9E0]'}`}>
          {/* 标题栏 */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSelectedDemoModelView('')}
              className={`p-2 rounded-full shadow-sm transition-all touch-target hover:scale-105 ${isDarkTheme ? 'bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 hover:shadow-[0_0_20px_rgba(34,197,94,0.3)]' : 'bg-white hover:bg-gray-50 text-gray-600'}`}
            >
              <ArrowLeft size={20} className={`md:w-6 md:h-6 ${isDarkTheme ? 'text-green-400' : 'text-gray-600'}`} />
            </button>
            <div className="flex-1">
              <h2 className={`text-xl md:text-2xl font-bold flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
                <MonitorSmartphone className={`${isDarkTheme ? 'text-green-400 drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'text-green-500'}`} size={24} />
                <span className={`${isDarkTheme ? 'text-green-400 drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'text-green-600'}`}>
                  {selectedDemoModelView}
                </span>
              </h2>
              <p className={`text-xs mt-1 ${isDarkTheme ? 'text-white/50' : 'text-gray-500'}`}>
                共 <span className={`font-semibold ${isDarkTheme ? 'text-green-400' : 'text-green-600'}`}>{modelDemos.length}</span> 台 · 总估值 <span className={`font-semibold ${isDarkTheme ? 'text-green-400' : 'text-green-600'}`}>¥{totalValue.toLocaleString()}</span>
              </p>
            </div>
          </div>

          {/* 体验机详情列表 */}
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <div className="grid grid-cols-2 gap-1.5 md:gap-2">
              {modelDemos.map((demo, index) => {
                const batColor = demo.battery >= 95 ? (isDarkTheme ? 'bg-green-400 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-green-500') : demo.battery >= 85 ? (isDarkTheme ? 'bg-green-300 shadow-[0_0_8px_rgba(34,197,94,0.3)]' : 'bg-green-400') : (isDarkTheme ? 'bg-red-400 shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 'bg-red-500');
                
                return (
                  <div 
                    key={demo.id} 
                    onClick={() => setSelectedDemoDetail(demo)}
                    className={`rounded-lg p-2 md:p-2.5 shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer group ${isDarkTheme ? 'bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-green-500/30 hover:shadow-[0_0_20px_rgba(34,197,94,0.2)]' : 'bg-white border border-gray-100 hover:shadow-md'}`}
                  >
                    {/* 头部：序号 */}
                    <div className="flex justify-between items-center mb-1.5">
                      <span className={`text-[9px] font-medium px-1.5 py-0.5 rounded ${isDarkTheme ? 'bg-green-500/20 text-green-400' : 'bg-green-50 text-green-600'}`}>#{index + 1}</span>
                    </div>
                    
                    {/* 主体信息 - 更紧凑布局 */}
                    <div className="space-y-1">
                      {/* 配置 */}
                      <div className="flex items-center justify-between">
                        <span className={`text-[9px] ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>配置</span>
                        <div className="flex items-center gap-0.5">
                          <span className={`font-semibold text-[10px] ${isDarkTheme ? 'text-white/90' : 'text-gray-700'}`}>{demo.color}</span>
                          <span className={`px-1 py-0 rounded text-[8px] ${isDarkTheme ? 'bg-white/10 text-white/60' : 'bg-gray-100 text-gray-500'}`}>{demo.capacity}</span>
                        </div>
                      </div>
                      
                      {/* 电池 */}
                      <div className="flex items-center justify-between">
                        <span className={`text-[9px] ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>电池</span>
                        <div className="flex items-center gap-1">
                          <span className={`font-bold text-[10px] ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>{demo.battery}%</span>
                          <div className={`w-6 h-0.5 rounded-full overflow-hidden ${isDarkTheme ? 'bg-white/10' : 'bg-gray-200'}`}>
                            <div className={`h-full rounded-full ${batColor}`} style={{ width: `${demo.battery}%` }}></div>
                          </div>
                        </div>
                      </div>
                      
                      {/* SN */}
                      <div className="flex items-center justify-between">
                        <span className={`text-[9px] ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>SN</span>
                        <span className={`font-mono text-[9px] font-bold px-1 py-0 rounded ${isDarkTheme ? 'text-white/70 bg-white/10' : 'text-gray-600 bg-gray-50'}`}>
                          {demo.sn}
                        </span>
                      </div>
                      
                      {/* 保修 */}
                      <div className="flex items-center justify-between">
                        <span className={`text-[9px] ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>保修</span>
                        <span className={`text-[9px] ${demo.warranty.includes('过保') ? (isDarkTheme ? 'text-red-400' : 'text-red-500') : (isDarkTheme ? 'text-green-400' : 'text-green-600')}`}>
                          {demo.warranty.includes('过保') ? '已过保' : demo.warranty}
                        </span>
                      </div>
                      
                      {/* 售价 - 高亮 */}
                      <div className={`flex items-center justify-between pt-0.5 border-t ${isDarkTheme ? 'border-white/10' : 'border-gray-100'}`}>
                        <span className={`text-[9px] ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>售价</span>
                        <span className={`text-xs font-black ${isDarkTheme ? 'text-green-400' : 'text-[#1A1A1A]'}`}>¥{demo.price.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
        </div>
      );
    }

    // 桌面端：表格展示所有体验机
    if (isDesktop) {
      return (
        <div className={`flex-1 flex flex-col gap-4 animate-in fade-in duration-500 ${isDarkTheme ? 'bg-[#121921]' : 'bg-[#EBE9E0]'}`}>
          {/* 标题栏 */}
          <div className="flex justify-between items-center">
            <h2 className={`text-xl font-bold flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
              <MonitorSmartphone className={`${isDarkTheme ? 'text-green-400 drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'text-green-500'}`} size={24} />
              体验机库存
              <span className={`text-sm font-normal ml-2 ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>
                共 {sortedDemos.length} 台
              </span>
            </h2>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setShowDemoInputModal(true)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105 ${isDarkTheme ? 'bg-green-500 text-black shadow-green-500/40 hover:shadow-[0_0_30px_rgba(34,197,94,0.5)]' : 'bg-green-500 text-white hover:bg-green-600 shadow-green-500/30'}`}
              >
                <Plus size={18} />
                <span>录入体验机</span>
              </button>
              <button 
                onClick={() => setShowDemoConfigPanel(true)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105 ${isDarkTheme ? 'bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30 hover:shadow-[0_0_20px_rgba(34,197,94,0.3)]' : 'bg-green-500 text-white hover:bg-green-600 shadow-green-500/30'}`}
              >
                <Settings size={18} />
                <span>管理配置</span>
              </button>
            </div>
          </div>

          {/* 桌面端表格 */}
          <div className={`flex-1 overflow-auto rounded-2xl border ${isDarkTheme ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'}`}>
            <table className="w-full">
              <thead className={`sticky top-0 ${isDarkTheme ? 'bg-[#1e293b]' : 'bg-gray-50'}`}>
                <tr className={`border-b ${isDarkTheme ? 'border-white/10' : 'border-gray-200'}`}>
                  <th className={`px-4 py-3 text-left text-sm font-semibold ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>型号</th>
                  <th className={`px-4 py-3 text-left text-sm font-semibold ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>颜色</th>
                  <th className={`px-4 py-3 text-left text-sm font-semibold ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>容量</th>
                  <th className={`px-4 py-3 text-left text-sm font-semibold ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>序列号</th>
                  <th className={`px-4 py-3 text-left text-sm font-semibold ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>电池</th>
                  <th className={`px-4 py-3 text-left text-sm font-semibold ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>保修</th>
                  <th className={`px-4 py-3 text-right text-sm font-semibold ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>售价</th>
                </tr>
              </thead>
              <tbody>
                {sortedDemos.map((demo, index) => {
                  const batColor = demo.battery >= 95 
                    ? (isDarkTheme ? 'bg-green-400' : 'bg-green-500')
                    : demo.battery >= 85 
                      ? (isDarkTheme ? 'bg-green-300' : 'bg-green-400')
                      : (isDarkTheme ? 'bg-red-400' : 'bg-red-500');
                  
                  return (
                    <tr 
                      key={demo.id}
                      onClick={() => setSelectedDemoDetail(demo)}
                      className={`cursor-pointer transition-colors ${index % 2 === 0 ? (isDarkTheme ? 'bg-transparent' : 'bg-white') : (isDarkTheme ? 'bg-white/5' : 'bg-gray-50/50')} hover:${isDarkTheme ? 'bg-white/10' : 'bg-gray-100'} border-b ${isDarkTheme ? 'border-white/5' : 'border-gray-100'} last:border-b-0`}
                    >
                      <td className={`px-4 py-3 text-sm font-medium ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>
                        {demo.model.replace('iPhone ', '')}
                      </td>
                      <td className={`px-4 py-3 text-sm ${isDarkTheme ? 'text-white/70' : 'text-gray-600'}`}>{demo.color}</td>
                      <td className={`px-4 py-3 text-sm ${isDarkTheme ? 'text-white/70' : 'text-gray-600'}`}>{demo.capacity}</td>
                      <td className={`px-4 py-3 text-sm font-mono ${isDarkTheme ? 'text-white/70' : 'text-gray-600'}`}>{demo.sn}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-medium ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>{demo.battery}%</span>
                          <div className={`w-12 h-1.5 rounded-full overflow-hidden ${isDarkTheme ? 'bg-white/10' : 'bg-gray-200'}`}>
                            <div className={`h-full rounded-full ${batColor}`} style={{ width: `${demo.battery}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className={`px-4 py-3 text-sm ${demo.warranty.includes('过保') ? (isDarkTheme ? 'text-red-400' : 'text-red-500') : (isDarkTheme ? 'text-green-400' : 'text-green-600')}`}>
                        {demo.warranty.includes('过保') ? '已过保' : demo.warranty}
                      </td>
                      <td className={`px-4 py-3 text-right text-sm font-bold ${isDarkTheme ? 'text-green-400' : 'text-green-600'}`}>
                        ¥{demo.price.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            
            {sortedDemos.length === 0 && (
              <div className={`py-16 text-center ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>
                <MonitorSmartphone size={48} className={`mx-auto mb-3 opacity-30 ${isDarkTheme ? 'text-green-400' : 'text-green-500'}`} />
                <p>还没有录入任何体验机哦</p>
              </div>
            )}
          </div>
        </div>
      );
    }

    // 移动端：按型号分类的卡片视图
    return (
      <div className={`flex-1 flex flex-col gap-3 md:gap-4 animate-in fade-in duration-500 ${isDarkTheme ? 'bg-[#121921]' : 'bg-[#EBE9E0]'}`}>
        {/* 标题栏 */}
        <div className="flex justify-between items-center">
          <h2 className={`text-lg md:text-xl font-bold flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
            <MonitorSmartphone className={`${isDarkTheme ? 'text-green-400 drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'text-green-500'}`} size={24} />
            体验机库存
          </h2>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setShowDemoInputModal(true)}
              className={`w-10 h-10 md:w-11 md:h-11 flex items-center justify-center rounded-full text-sm font-medium transition-all mobile-btn shadow-lg hover:shadow-xl hover:scale-105 ${isDarkTheme ? 'bg-green-500 text-black shadow-green-500/40 hover:shadow-[0_0_30px_rgba(34,197,94,0.5)]' : 'bg-green-500 text-white hover:bg-green-600 shadow-green-500/30'}`}
              title="录入体验机"
            >
              <Plus size={20} className="flex-shrink-0" />
            </button>
            <button 
              onClick={() => setShowDemoConfigPanel(true)}
              className={`w-10 h-10 md:w-11 md:h-11 flex items-center justify-center rounded-full text-sm font-medium transition-all mobile-btn shadow-lg hover:shadow-xl hover:scale-105 ${isDarkTheme ? 'bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30 hover:shadow-[0_0_20px_rgba(34,197,94,0.3)]' : 'bg-green-500 text-white hover:bg-green-600 shadow-green-500/30'}`}
              title="管理配置"
            >
              <Settings size={18} className="flex-shrink-0" />
            </button>
          </div>
        </div>

        {/* 型号卡片网格 */}
        <div className="flex-1 overflow-y-auto custom-scrollbar -mx-2 px-2">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {Object.entries(demosByModel).map(([model, demos]) => {
              return (
                <div 
                  key={model}
                  onClick={() => setSelectedDemoModelView(model)}
                  className={`rounded-2xl md:rounded-3xl p-5 md:p-6 shadow-md hover:shadow-2xl hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer group min-h-[160px] md:min-h-[180px] border ${isDarkTheme ? 'bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10 hover:border-green-500/30 hover:shadow-[0_0_30px_rgba(34,197,94,0.2)]' : 'bg-white border-gray-100 hover:shadow-xl'}`}
                >
                  {/* 内容 */}
                  <div className="flex flex-col items-center justify-center h-full">
                    {/* 手机图标 + 型号 */}
                    <div className="flex flex-col items-center mb-3 md:mb-4">
                      <MonitorSmartphone size={32} className={`mb-2 md:w-9 md:h-9 ${isDarkTheme ? 'text-green-400 drop-shadow-[0_0_12px_rgba(34,197,94,0.6)]' : 'text-green-500'}`} />
                      <span className={`text-base md:text-lg font-bold text-center leading-tight transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
                        {model.replace('iPhone ', '')}
                      </span>
                    </div>
                    
                    {/* 库存数量 */}
                    <div className="flex items-baseline gap-1.5">
                      <span className={`text-4xl md:text-5xl font-black transition-colors ${isDarkTheme ? 'text-green-400 drop-shadow-[0_0_15px_rgba(34,197,94,0.5)]' : 'text-green-600'}`}>
                        {demos.length}
                      </span>
                      <span className={`text-sm md:text-base font-medium ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>台</span>
                    </div>
                  </div>
                  
                  {/* 悬停指示器 */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className={`w-8 h-1 rounded-full transition-all group-hover:w-12 ${isDarkTheme ? 'bg-green-400/50 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-green-200'}`}></div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {Object.keys(demosByModel).length === 0 && (
            <div className={`py-12 md:py-16 text-center rounded-2xl ${isDarkTheme ? 'text-white/40 bg-white/5 border border-white/10' : 'text-gray-400 bg-gray-50'}`}>
              <MonitorSmartphone size={48} className={`mx-auto mb-3 opacity-30 ${isDarkTheme ? 'text-green-400' : 'text-green-500'}`} />
              <p>还没有录入任何体验机哦</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  // 客户购买详情弹窗组件
  const SaleDetailModal = ({ sale, onClose, onDelete }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editCustomerName, setEditCustomerName] = useState(sale.customer_name);
    const [editPhone, setEditPhone] = useState(sale.phone);
    const [editPrice, setEditPrice] = useState(sale.price || '');
    const [editNote, setEditNote] = useState(sale.note || '');
    const [editDate, setEditDate] = useState(() => {
      const date = new Date(sale.created_at || sale.timestamp);
      return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    });
    
    const handleSave = async () => {
      try {
        const updates = {
          customer_name: editCustomerName,
          phone: editPhone,
          price: editPrice ? Number(editPrice) : null,
          note: editNote,
          created_at: new Date(editDate).toISOString()
        };
        await DB.updateSale(sale.id, updates);
        const updatedSales = await DB.getSales();
        setSalesList(updatedSales);
        setIsEditing(false);
        showToast('✅ 修改成功！');
        onClose();
      } catch (error) {
        console.error('更新失败:', error);
        showToast('❌ 修改失败');
      }
    };
    
    const handleCancel = () => {
      setEditCustomerName(sale.customer_name);
      setEditPhone(sale.phone);
      setEditPrice(sale.price || '');
      setEditNote(sale.note || '');
      const date = new Date(sale.created_at || sale.timestamp);
      setEditDate(new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16));
      setIsEditing(false);
    };
    
    const handleDelete = async () => {
      if (confirm('确定要删除这条购买记录吗？')) {
        try {
          await DB.deleteSale(sale.id);
          const updatedSales = await DB.getSales();
          setSalesList(updatedSales);
          showToast('🗑️ 记录已删除');
          onClose();
        } catch (error) {
          console.error(error);
          showToast('❌ 删除失败');
        }
      }
    };
    
    return (
      <div 
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200 ${isDarkTheme ? 'bg-black/80 backdrop-blur-sm' : 'bg-black/70 backdrop-blur-md'}`}
        onClick={onClose}
      >
        <div 
          className={`rounded-[1.5rem] p-6 md:p-8 w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto transition-all ${isDarkTheme ? 'bg-[#1e293b] border border-white/10' : 'bg-white'}`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* 弹窗头部 */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className={`text-xl md:text-2xl font-bold flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
                {isEditing ? '编辑购买记录' : '购买详情'}
              </h3>
              <p className={`text-sm font-medium mt-1 ${isDarkTheme ? 'text-blue-400' : 'text-blue-600'}`}>{sale.model}</p>
            </div>
            <div className="flex items-center gap-2">
              {!isEditing && (
                <button 
                  onClick={() => setIsEditing(true)}
                  className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${isDarkTheme ? 'bg-blue-500/20 text-blue-400 hover:bg-blue-500 hover:text-black' : 'bg-blue-100 text-blue-600 hover:bg-blue-500 hover:text-white'}`}
                  title="编辑"
                >
                  <Edit size={18} />
                </button>
              )}
              {!isEditing && (
                <button 
                  onClick={handleDelete}
                  className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${isDarkTheme ? 'bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white' : 'bg-red-100 text-red-500 hover:bg-red-500 hover:text-white'}`}
                  title="删除"
                >
                  <Trash2 size={18} />
                </button>
              )}
              <button 
                onClick={isEditing ? handleCancel : onClose}
                className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${isDarkTheme ? 'bg-white/10 text-white/70 hover:bg-white/20' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                title={isEditing ? '取消' : '关闭'}
              >
                <X size={18} />
              </button>
            </div>
          </div>
          
          {/* 弹窗内容 */}
          <div className="space-y-4">
            {/* 客户信息 */}
            <div className={`rounded-xl p-4 ${isDarkTheme ? 'bg-white/5' : 'bg-gray-50'}`}>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-sm ${isDarkTheme ? 'text-white/50' : 'text-gray-400'}`}>客户姓名</span>
                {isEditing ? (
                  <input
                    type="text"
                    value={editCustomerName}
                    onChange={(e) => setEditCustomerName(e.target.value)}
                    className={`px-3 py-1.5 border rounded-lg text-sm font-semibold focus:outline-none focus:ring-2 w-40 text-right ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:ring-blue-400' : 'border-gray-200 text-gray-800 focus:ring-blue-500'}`}
                  />
                ) : (
                  <span className={`font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>{sale.customer_name}</span>
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-sm ${isDarkTheme ? 'text-white/50' : 'text-gray-400'}`}>手机号码</span>
                {isEditing ? (
                  <input
                    type="tel"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className={`px-3 py-1.5 border rounded-lg text-sm font-semibold focus:outline-none focus:ring-2 w-40 text-right ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:ring-blue-400' : 'border-gray-200 text-gray-800 focus:ring-blue-500'}`}
                  />
                ) : (
                  <span className={`font-mono text-sm font-bold ${isDarkTheme ? 'text-blue-400' : 'text-blue-600'}`}>{sale.phone}</span>
                )}
              </div>
            </div>
            
            {/* 机型配置 */}
            <div className={`rounded-xl p-4 ${isDarkTheme ? 'bg-white/5' : 'bg-gray-50'}`}>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-sm ${isDarkTheme ? 'text-white/50' : 'text-gray-400'}`}>机型</span>
                <span className={`font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>{sale.model}</span>
              </div>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-sm ${isDarkTheme ? 'text-white/50' : 'text-gray-400'}`}>颜色</span>
                <span className={`font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>{sale.color || '-'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-sm ${isDarkTheme ? 'text-white/50' : 'text-gray-400'}`}>容量</span>
                <span className={`font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>{sale.capacity || '-'}</span>
              </div>
            </div>
            
            {/* 类型标签 */}
            <div className={`rounded-xl p-4 ${isDarkTheme ? 'bg-white/5' : 'bg-gray-50'}`}>
              <div className="flex items-center justify-between">
                <span className={`text-sm ${isDarkTheme ? 'text-white/50' : 'text-gray-400'}`}>购买类型</span>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${sale.type === '全新机' ? (isDarkTheme ? 'bg-green-500/20 text-green-400' : 'bg-green-100 text-green-700') : (isDarkTheme ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-700')}`}>
                  {sale.type}
                </span>
              </div>
            </div>
            
            {/* 购买时间 */}
            <div className={`rounded-xl p-4 ${isDarkTheme ? 'bg-white/5' : 'bg-gray-50'}`}>
              <div className="flex items-center justify-between">
                <span className={`text-sm ${isDarkTheme ? 'text-white/50' : 'text-gray-400'}`}>购买时间</span>
                {isEditing ? (
                  <input
                    type="datetime-local"
                    value={editDate}
                    onChange={(e) => setEditDate(e.target.value)}
                    className={`px-3 py-1.5 border rounded-lg text-sm font-medium focus:outline-none focus:ring-2 ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:ring-blue-400' : 'border-gray-200 text-gray-800 focus:ring-blue-500'}`}
                  />
                ) : (
                  <span className={`font-medium ${isDarkTheme ? 'text-blue-400' : 'text-blue-600'}`}>
                    {new Date(sale.created_at || sale.timestamp).toLocaleString('zh-CN')}
                  </span>
                )}
              </div>
            </div>
            
            {/* 备注 */}
            <div className={`rounded-xl p-4 ${isDarkTheme ? 'bg-white/5' : 'bg-gray-50'}`}>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-sm ${isDarkTheme ? 'text-white/50' : 'text-gray-400'}`}>备注</span>
              </div>
              {isEditing ? (
                <textarea
                  value={editNote}
                  onChange={(e) => setEditNote(e.target.value)}
                  rows={2}
                  className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 resize-none ${isDarkTheme ? 'bg-white/10 border-white/20 text-white placeholder-white/40 focus:ring-blue-400' : 'border-gray-200 text-gray-800 focus:ring-blue-500'}`}
                  placeholder="添加备注..."
                />
              ) : (
                <p className={`text-sm ${isDarkTheme ? 'text-white/70' : 'text-gray-700'}`}>{sale.note || '无备注'}</p>
              )}
            </div>
            
            {/* 售价 */}
            <div className={`rounded-xl p-4 border ${isDarkTheme ? 'bg-blue-500/10 border-blue-500/30' : 'bg-blue-50 border-blue-200'}`}>
              <div className="flex items-center justify-between">
                <span className={`text-sm font-medium ${isDarkTheme ? 'text-blue-400' : 'text-blue-700'}`}>成交价格</span>
                {isEditing ? (
                  <div className="flex items-center gap-1">
                    <span className={`text-sm font-bold ${isDarkTheme ? 'text-blue-400' : 'text-blue-600'}`}>¥</span>
                    <input
                      type="number"
                      value={editPrice}
                      onChange={(e) => setEditPrice(e.target.value)}
                      className={`px-3 py-1.5 border rounded-lg text-sm font-black focus:outline-none focus:ring-2 w-28 text-right ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:ring-blue-400' : 'border-gray-200 text-[#1A1A1A] focus:ring-blue-500'}`}
                    />
                  </div>
                ) : (
                  <span className={`text-2xl font-black ${isDarkTheme ? 'text-blue-400' : 'text-blue-600'}`}>
                    {sale.price ? `¥${sale.price.toLocaleString()}` : '未填写'}
                  </span>
                )}
              </div>
            </div>
            
            {/* 保存按钮 */}
            {isEditing && (
              <button
                onClick={handleSave}
                className={`w-full py-3 font-bold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg ${isDarkTheme ? 'bg-blue-500 text-black hover:bg-blue-400 shadow-blue-500/30' : 'bg-blue-500 text-white hover:bg-blue-600 shadow-blue-500/30'}`}
              >
                <CheckCircle2 size={20} />
                保存修改
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderDesktopCustomers = (searchTerm = '') => {
    const storeName = '金汇路店';
    const fullDateLabel = new Date().toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    });

    const sidebarItems = [
      {
        id: 'dashboard',
        label: '首页',
        icon: Home,
        navStyle: {
          '--nav-active-glow': 'rgba(255, 199, 77, 0.22)',
          '--nav-active-start': 'rgba(255, 233, 176, 0.24)',
          '--nav-active-end': 'rgba(255, 210, 108, 0.1)',
          '--nav-active-border': 'rgba(255, 214, 124, 0.24)'
        }
      },
      {
        id: 'inventory',
        label: '库存',
        icon: Package,
        navStyle: {
          '--nav-active-glow': 'rgba(255, 199, 77, 0.22)',
          '--nav-active-start': 'rgba(255, 233, 176, 0.24)',
          '--nav-active-end': 'rgba(255, 210, 108, 0.1)',
          '--nav-active-border': 'rgba(255, 214, 124, 0.24)'
        }
      },
      {
        id: 'demophones',
        label: '体验机',
        icon: MonitorSmartphone,
        navStyle: {
          '--nav-active-glow': 'rgba(73, 208, 132, 0.2)',
          '--nav-active-start': 'rgba(167, 247, 198, 0.22)',
          '--nav-active-end': 'rgba(73, 208, 132, 0.08)',
          '--nav-active-border': 'rgba(99, 218, 141, 0.24)'
        }
      },
      {
        id: 'customers',
        label: '客户',
        icon: Users,
        navStyle: {
          '--nav-active-glow': 'rgba(122, 181, 255, 0.22)',
          '--nav-active-start': 'rgba(205, 226, 255, 0.22)',
          '--nav-active-end': 'rgba(122, 181, 255, 0.08)',
          '--nav-active-border': 'rgba(122, 181, 255, 0.24)'
        }
      }
    ];

    const allSales = [...salesList]
      .filter((sale) => {
        if (!searchTerm.trim()) return true;
        const normalized = searchTerm.toLowerCase();
        return [sale.customer_name, sale.phone, sale.model, sale.color || '', sale.capacity || '']
          .some((value) => String(value).toLowerCase().includes(normalized));
      })
      .sort((a, b) => new Date(b.created_at || b.timestamp) - new Date(a.created_at || a.timestamp));

    const isSameDay = (dateA, dateB) =>
      dateA.getFullYear() === dateB.getFullYear()
      && dateA.getMonth() === dateB.getMonth()
      && dateA.getDate() === dateB.getDate();

    const now = new Date();
    const todaySales = allSales.filter((sale) => isSameDay(new Date(sale.created_at || sale.timestamp), now));
    const monthSales = allSales.filter((sale) => {
      const saleDate = new Date(sale.created_at || sale.timestamp);
      return saleDate.getFullYear() === now.getFullYear() && saleDate.getMonth() === now.getMonth();
    });
    const newSales = allSales.filter((sale) => sale.type === '全新机');
    const demoSales = allSales.filter((sale) => sale.type === '体验机');

    const totalCount = allSales.length;
    const totalValue = allSales.reduce((sum, sale) => sum + (sale.price || 0), 0);
    const avgTicket = totalCount ? Math.round(totalValue / totalCount) : 0;

    const avatarPalette = [
      { bg: isDarkTheme ? 'bg-[#7ab5ff]/18' : 'bg-[#e6efff]', text: isDarkTheme ? 'text-[#8cc1ff]' : 'text-[#4b75e6]' },
      { bg: isDarkTheme ? 'bg-[#63da8d]/18' : 'bg-[#e4f9eb]', text: isDarkTheme ? 'text-[#6fe79b]' : 'text-[#18a851]' },
      { bg: isDarkTheme ? 'bg-[#ffb454]/18' : 'bg-[#fff1dc]', text: isDarkTheme ? 'text-[#ffbf68]' : 'text-[#ee8d2f]' },
      { bg: isDarkTheme ? 'bg-[#b697ff]/18' : 'bg-[#f0e9ff]', text: isDarkTheme ? 'text-[#c8b0ff]' : 'text-[#8c67e8]' },
      { bg: isDarkTheme ? 'bg-[#ff8fd4]/18' : 'bg-[#ffe8f4]', text: isDarkTheme ? 'text-[#ff9ddd]' : 'text-[#e76db2]' },
      { bg: isDarkTheme ? 'bg-[#6fd9dd]/18' : 'bg-[#e5fbfc]', text: isDarkTheme ? 'text-[#7ee8eb]' : 'text-[#2baeb4]' }
    ];

    const getHashIndex = (input, modulo) => {
      const text = String(input || '');
      const total = [...text].reduce((sum, char) => sum + char.charCodeAt(0), 0);
      return modulo ? total % modulo : total;
    };

    const getAvatarMeta = (sale) => avatarPalette[getHashIndex(`${sale.customer_name}${sale.phone}`, avatarPalette.length)];

    const getAdvisorName = (sale) => {
      const advisors = ['店长', '小陈', '阿杰', '阿敏'];
      return advisors[getHashIndex(sale.phone || sale.customer_name, advisors.length)];
    };

    const getTypeMeta = (sale) => {
      if (sale.type === '全新机') {
        return {
          label: '全新',
          className: isDarkTheme ? 'bg-[#63da8d]/18 text-[#6fe79b]' : 'bg-[#e4f9eb] text-[#18a851]'
        };
      }
      return {
        label: '体验',
        className: isDarkTheme ? 'bg-[#7ab5ff]/18 text-[#8cc1ff]' : 'bg-[#e6efff] text-[#4b75e6]'
      };
    };

    const getFollowupMeta = (sale) => {
      const saleDate = new Date(sale.created_at || sale.timestamp);
      const diffHours = (now - saleDate) / 36e5;
      if (diffHours < 6) {
        return {
          label: '已成交',
          className: isDarkTheme ? 'bg-[#63da8d]/18 text-[#6fe79b]' : 'bg-[#e4f9eb] text-[#18a851]'
        };
      }
      if (diffHours < 24) {
        return {
          label: '已提货',
          className: isDarkTheme ? 'bg-[#7ab5ff]/18 text-[#8cc1ff]' : 'bg-[#e6efff] text-[#4b75e6]'
        };
      }
      if (diffHours < 48) {
        return {
          label: '待跟进',
          className: isDarkTheme ? 'bg-[#ffb454]/18 text-[#ffbf68]' : 'bg-[#fff1dc] text-[#ee8d2f]'
        };
      }
      return {
        label: '已回访',
        className: isDarkTheme ? 'bg-[#b697ff]/18 text-[#c8b0ff]' : 'bg-[#f0e9ff] text-[#8c67e8]'
      };
    };

    const summaryCards = [
      {
        label: '今日订单',
        value: todaySales.length,
        unit: '笔',
        subline: `成交额 ¥${todaySales.reduce((sum, sale) => sum + (sale.price || 0), 0).toLocaleString()}`,
        icon: ShoppingBag,
        iconClass: isDarkTheme ? 'text-[#8cc1ff]' : 'text-[#4b75e6]',
        iconStyle: isDarkTheme ? {
          '--icon-glow': 'rgba(122, 181, 255, 0.22)',
          '--icon-core': 'rgba(122, 181, 255, 0.18)',
          '--icon-surface-start': 'rgba(29, 50, 77, 0.78)',
          '--icon-surface-end': 'rgba(19, 36, 59, 0.42)',
          '--icon-border': 'rgba(122, 181, 255, 0.18)'
        } : {
          '--icon-glow': 'rgba(67, 132, 255, 0.24)',
          '--icon-core': 'rgba(215, 232, 255, 0.36)',
          '--icon-surface-start': 'rgba(216, 231, 255, 0.34)',
          '--icon-surface-end': 'rgba(147, 189, 255, 0.16)',
          '--icon-border': 'rgba(128, 173, 255, 0.32)'
        }
      },
      {
        label: '本月订单',
        value: monthSales.length,
        unit: '笔',
        subline: `成交额 ¥${monthSales.reduce((sum, sale) => sum + (sale.price || 0), 0).toLocaleString()}`,
        icon: Tag,
        iconClass: isDarkTheme ? 'text-[#6fe79b]' : 'text-[#18a851]',
        iconStyle: isDarkTheme ? {
          '--icon-glow': 'rgba(99, 218, 141, 0.2)',
          '--icon-core': 'rgba(99, 218, 141, 0.18)',
          '--icon-surface-start': 'rgba(19, 56, 35, 0.76)',
          '--icon-surface-end': 'rgba(16, 38, 26, 0.44)',
          '--icon-border': 'rgba(99, 218, 141, 0.18)'
        } : {
          '--icon-glow': 'rgba(55, 205, 109, 0.22)',
          '--icon-core': 'rgba(214, 255, 225, 0.32)',
          '--icon-surface-start': 'rgba(219, 250, 227, 0.34)',
          '--icon-surface-end': 'rgba(137, 231, 168, 0.16)',
          '--icon-border': 'rgba(111, 220, 148, 0.32)'
        }
      },
      {
        label: '新机成交',
        value: newSales.length,
        unit: '笔',
        subline: `成交额 ¥${newSales.reduce((sum, sale) => sum + (sale.price || 0), 0).toLocaleString()}`,
        icon: Package,
        iconClass: isDarkTheme ? 'text-[#ffbf68]' : 'text-[#ee8d2f]',
        iconStyle: isDarkTheme ? {
          '--icon-glow': 'rgba(255, 180, 84, 0.22)',
          '--icon-core': 'rgba(255, 214, 158, 0.2)',
          '--icon-surface-start': 'rgba(70, 45, 14, 0.76)',
          '--icon-surface-end': 'rgba(42, 29, 10, 0.44)',
          '--icon-border': 'rgba(255, 180, 84, 0.18)'
        } : {
          '--icon-glow': 'rgba(255, 180, 84, 0.24)',
          '--icon-core': 'rgba(255, 233, 204, 0.34)',
          '--icon-surface-start': 'rgba(255, 239, 214, 0.34)',
          '--icon-surface-end': 'rgba(255, 196, 120, 0.18)',
          '--icon-border': 'rgba(255, 195, 118, 0.32)'
        }
      },
      {
        label: '体验机成交',
        value: demoSales.length,
        unit: '笔',
        subline: `成交额 ¥${demoSales.reduce((sum, sale) => sum + (sale.price || 0), 0).toLocaleString()}`,
        icon: MonitorSmartphone,
        iconClass: isDarkTheme ? 'text-[#c8b0ff]' : 'text-[#8c67e8]',
        iconStyle: isDarkTheme ? {
          '--icon-glow': 'rgba(182, 151, 255, 0.22)',
          '--icon-core': 'rgba(182, 151, 255, 0.18)',
          '--icon-surface-start': 'rgba(48, 35, 82, 0.72)',
          '--icon-surface-end': 'rgba(30, 21, 58, 0.42)',
          '--icon-border': 'rgba(182, 151, 255, 0.2)'
        } : {
          '--icon-glow': 'rgba(164, 129, 255, 0.22)',
          '--icon-core': 'rgba(236, 228, 255, 0.34)',
          '--icon-surface-start': 'rgba(240, 234, 255, 0.34)',
          '--icon-surface-end': 'rgba(198, 178, 255, 0.18)',
          '--icon-border': 'rgba(195, 176, 255, 0.32)'
        }
      },
      {
        label: '客单价',
        value: `¥${avgTicket.toLocaleString()}`,
        unit: '',
        subline: `${totalCount ? '较上月 ↑ 12.5%' : '较上月 --'}`,
        icon: TrendingUp,
        iconClass: isDarkTheme ? 'text-[#6fd9dd]' : 'text-[#2baeb4]',
        iconStyle: isDarkTheme ? {
          '--icon-glow': 'rgba(111, 217, 221, 0.2)',
          '--icon-core': 'rgba(111, 217, 221, 0.16)',
          '--icon-surface-start': 'rgba(18, 59, 63, 0.74)',
          '--icon-surface-end': 'rgba(14, 39, 42, 0.42)',
          '--icon-border': 'rgba(111, 217, 221, 0.18)'
        } : {
          '--icon-glow': 'rgba(78, 214, 220, 0.22)',
          '--icon-core': 'rgba(219, 254, 255, 0.32)',
          '--icon-surface-start': 'rgba(229, 252, 253, 0.34)',
          '--icon-surface-end': 'rgba(157, 236, 239, 0.18)',
          '--icon-border': 'rgba(132, 227, 231, 0.32)'
        }
      }
    ];

    const desktopSurfaceClass = 'desktop-glass-panel';
    const desktopMutedSurfaceClass = 'desktop-glass-muted';
    const desktopControlClass = 'desktop-glass-control';
    const desktopSubtleTextClass = isDarkTheme ? 'text-white/60' : 'text-[#6d7686]';
    const desktopShellClass = isDarkTheme
      ? 'relative bg-[radial-gradient(circle_at_top_left,rgba(91,147,246,0.12),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(99,218,141,0.1),transparent_20%)]'
      : 'relative bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.62),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(173,226,218,0.18),transparent_22%),radial-gradient(circle_at_top_right,rgba(183,223,255,0.14),transparent_20%)]';

    return (
      <div
        className={`desktop-home-shell grid h-[calc(100vh-48px)] w-full grid-cols-[200px_minmax(0,1fr)] gap-5 overflow-hidden ${desktopShellClass}`}
        style={{ '--desktop-wallpaper': `url("${desktopWallpaper}")` }}
      >
        <div className="desktop-home-wallpaper" />
        <div className="desktop-home-wallpaper-tint" />

        <aside className={`relative z-10 flex min-w-0 flex-col overflow-hidden rounded-[28px] border p-4 ${desktopSurfaceClass}`}>
          <button className={`flex items-center justify-between rounded-[20px] px-4 py-4 text-left ${isDarkTheme ? 'bg-white/5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]' : 'bg-[#f4fcfa] text-[#203246]'}`}>
            <div className="flex items-center gap-3">
              <div
                className={`desktop-icon-shell flex h-10 w-10 items-center justify-center rounded-2xl ${isDarkTheme ? 'text-[#f5c74d]' : 'text-[#32b59c]'}`}
                style={isDarkTheme ? {
                  '--icon-glow': 'rgba(255, 215, 106, 0.22)',
                  '--icon-core': 'rgba(255, 222, 138, 0.18)',
                  '--icon-surface-start': 'rgba(78, 58, 21, 0.72)',
                  '--icon-surface-end': 'rgba(47, 34, 10, 0.44)',
                  '--icon-border': 'rgba(255, 215, 106, 0.18)'
                } : {
                  '--icon-glow': 'rgba(255, 199, 77, 0.24)',
                  '--icon-core': 'rgba(255, 238, 186, 0.34)',
                  '--icon-surface-start': 'rgba(255, 239, 184, 0.36)',
                  '--icon-surface-end': 'rgba(255, 223, 132, 0.18)',
                  '--icon-border': 'rgba(255, 218, 128, 0.34)'
                }}
              >
                <Store size={20} />
              </div>
              <span className="desktop-readable-title text-[16px] font-bold">{storeName}</span>
            </div>
            <ChevronDown size={16} className={isDarkTheme ? 'text-white/55' : 'text-[#4a5160]'} />
          </button>

          <div className="mt-6 flex flex-1 flex-col gap-2">
            {sidebarItems.map(({ id, label, icon: Icon, navStyle }) => {
              const active = currentTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCurrentTab(id)}
                  style={navStyle}
                  className={`flex items-center gap-3 rounded-[18px] px-5 py-3 text-left transition-all ${
                    active
                      ? `desktop-nav-active ${isDarkTheme ? 'border border-white/10 bg-[linear-gradient(135deg,rgba(122,181,255,0.2),rgba(255,255,255,0.08))] text-white shadow-[0_12px_28px_rgba(0,0,0,0.22)]' : id === 'customers' ? 'bg-[#ebf7ff] text-[#4b8fc9] shadow-[0_10px_24px_rgba(144,201,238,0.16)]' : 'bg-[#e9fbf6] text-[#1d4f46] shadow-[0_10px_24px_rgba(116,204,188,0.16)]'}`
                      : (isDarkTheme ? 'text-white/60 hover:bg-white/5 hover:text-white' : 'text-[#737c8d] hover:bg-[#faf6ef] hover:text-[#253042]')
                  }`}
                >
                  <span className="desktop-nav-icon-wrap">
                    <Icon size={22} className="desktop-nav-icon" />
                  </span>
                  <span className="desktop-readable-text text-[15px] font-semibold">{label}</span>
                </button>
              );
            })}
          </div>

          <div className={`mt-4 rounded-[20px] border p-3 ${desktopMutedSurfaceClass}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`desktop-icon-shell flex h-10 w-10 items-center justify-center rounded-2xl ${isDarkTheme ? 'text-[#f5c74d]' : 'text-[#32b59c]'}`}
                  style={isDarkTheme ? {
                    '--icon-glow': 'rgba(255, 215, 106, 0.2)',
                    '--icon-core': 'rgba(255, 222, 138, 0.18)',
                    '--icon-surface-start': 'rgba(78, 58, 21, 0.68)',
                    '--icon-surface-end': 'rgba(47, 34, 10, 0.4)',
                    '--icon-border': 'rgba(255, 215, 106, 0.16)'
                  } : {
                    '--icon-glow': 'rgba(255, 199, 77, 0.2)',
                    '--icon-core': 'rgba(255, 238, 186, 0.3)',
                    '--icon-surface-start': 'rgba(255, 242, 198, 0.3)',
                    '--icon-surface-end': 'rgba(255, 223, 132, 0.14)',
                    '--icon-border': 'rgba(255, 218, 128, 0.28)'
                  }}
                >
                  <Store size={18} />
                </div>
                <div>
                  <p className={`desktop-readable-title text-[14px] font-bold ${isDarkTheme ? 'text-white' : 'text-[#1f2735]'}`}>{storeName}</p>
                  <p className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${isDarkTheme ? 'bg-[#f5c74d]/15 text-[#f5c74d]' : 'bg-[#e8faf5] text-[#2d9e89]'}`}>店长</p>
                </div>
              </div>
              <ArrowUpRight size={16} className={isDarkTheme ? 'text-white/40' : 'text-[#9ea6b3]'} />
            </div>
          </div>
        </aside>

        <div className="relative z-10 grid min-w-0 grid-rows-[auto_auto_minmax(0,1fr)] gap-4 overflow-hidden">
          <header className="flex items-start justify-between gap-5">
            <div>
              <h1 className={`desktop-page-title desktop-readable-hero ${isDarkTheme ? 'bg-gradient-to-r from-white via-white to-white/75 bg-clip-text text-transparent' : 'text-[#171f2c]'}`}>客户购买记录</h1>
              <p className={`desktop-page-subtitle desktop-readable-subtle ${desktopSubtleTextClass}`}>{fullDateLabel}</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsDarkTheme(!isDarkTheme)}
                className={`desktop-toolbar-icon-btn border transition-all ${desktopControlClass}`}
                title={isDarkTheme ? '切换到浅色主题' : '切换到深色主题'}
              >
                {isDarkTheme ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              {isDarkTheme ? renderDesktopLightSwitch() : null}

              <div className={`desktop-toolbar-search border ${desktopControlClass} ${isDarkTheme ? 'text-white' : 'text-[#18202c]'}`}>
                <Search size={18} className={isDarkTheme ? 'text-white/45' : 'text-[#9ca5b3]'} />
                <input
                  type="text"
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  placeholder="搜索客户、手机号..."
                  className={`flex-1 bg-transparent text-[14px] outline-none ${isDarkTheme ? 'placeholder:text-white/35' : 'placeholder:text-[#a5acb8]'}`}
                />
              </div>

              <button
                onClick={exportData}
                className={`desktop-toolbar-icon-btn border ${desktopControlClass}`}
                title="导出数据备份"
              >
                <Download size={18} />
              </button>

              <label
                className={`desktop-toolbar-icon-btn cursor-pointer border ${desktopControlClass}`}
                title="导入数据备份"
              >
                <Upload size={18} />
                <input type="file" accept=".json" onChange={importData} className="hidden" />
              </label>

              <div className={`desktop-live-pill flex h-[46px] items-center gap-2 rounded-[18px] border px-5 ${desktopControlClass} ${isOfflineMode ? (isDarkTheme ? 'text-[#ff9f9f]' : 'text-[#e35b5b]') : (isDarkTheme ? 'text-[#6fe79b]' : 'text-[#18a851]')}`}>
                <span className={`relative flex h-3 w-3`}>
                  <span className={`absolute inline-flex h-full w-full rounded-full opacity-70 ${isOfflineMode ? 'bg-red-400' : 'bg-green-400'} ${!isOfflineMode ? 'desktop-online-dot' : ''}`}></span>
                  <span className={`relative inline-flex h-3 w-3 rounded-full ${isOfflineMode ? 'bg-red-500' : 'bg-green-500'}`}></span>
                </span>
                <span className="desktop-readable-text text-[14px] font-semibold">{isOfflineMode ? '离线' : '在线'}</span>
              </div>
            </div>
          </header>

          <section className={`relative overflow-hidden rounded-[28px] border px-5 py-5 ${desktopSurfaceClass}`}>
            <div
              className="desktop-lamp-glow"
              style={isDarkTheme ? {
                '--lamp-glow-strong': 'rgba(122,181,255,0.14)',
                '--lamp-glow-soft': 'rgba(99,218,141,0.08)'
              } : {
                '--lamp-glow-strong': 'rgba(122,181,255,0.1)',
                '--lamp-glow-soft': 'rgba(255,255,255,0.16)'
              }}
            />
            <div className="grid grid-cols-[1.14fr_0.7fr_0.7fr_0.7fr_0.7fr_0.78fr_auto] items-center gap-0">
              <div className="relative z-[1] flex items-center gap-4 border-r border-black/5 pr-6 dark:border-white/10">
                <div
                  className={`desktop-icon-shell flex h-16 w-16 items-center justify-center rounded-[22px] ${isDarkTheme ? 'text-[#8cc1ff]' : 'text-[#4b75e6]'}`}
                  style={isDarkTheme ? {
                    '--icon-glow': 'rgba(122, 181, 255, 0.22)',
                    '--icon-core': 'rgba(122, 181, 255, 0.18)',
                    '--icon-surface-start': 'rgba(29, 50, 77, 0.78)',
                    '--icon-surface-end': 'rgba(19, 36, 59, 0.42)',
                    '--icon-border': 'rgba(122, 181, 255, 0.18)'
                  } : {
                    '--icon-glow': 'rgba(67, 132, 255, 0.24)',
                    '--icon-core': 'rgba(215, 232, 255, 0.36)',
                    '--icon-surface-start': 'rgba(216, 231, 255, 0.34)',
                    '--icon-surface-end': 'rgba(147, 189, 255, 0.16)',
                    '--icon-border': 'rgba(128, 173, 255, 0.32)'
                  }}
                >
                  <Users size={28} />
                </div>
                <div>
                  <h2 className={`desktop-readable-title text-[25px] font-black tracking-[-0.03em] leading-none ${isDarkTheme ? 'text-white' : 'text-[#171f2c]'}`}>客户购买记录</h2>
                  <p className={`desktop-readable-subtle mt-1 text-[14px] ${desktopSubtleTextClass}`}>共 {totalCount} 笔 · 成交额 ¥{totalValue.toLocaleString()}</p>
                </div>
              </div>

              {summaryCards.map(({ label, value, unit, icon: Icon, iconClass, iconStyle, subline }, index) => (
                <div
                  key={label}
                  className={`relative z-[1] flex items-center gap-3 px-5 ${index !== summaryCards.length - 1 ? 'border-r border-black/5 dark:border-white/10' : ''}`}
                >
                  <div className={`desktop-icon-shell flex h-12 w-12 shrink-0 items-center justify-center rounded-[18px] ${iconClass}`} style={iconStyle}>
                    <Icon size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className={`desktop-readable-subtle truncate text-[13px] font-medium ${desktopSubtleTextClass}`}>{label}</p>
                    <p className={`desktop-readable-value mt-1 flex items-end gap-1 ${isDarkTheme ? 'text-white' : 'text-[#171f2c]'}`}>
                      <span className="text-[24px] font-black leading-none">{value}</span>
                      {unit ? <span className="pb-0.5 text-[13px] font-medium">{unit}</span> : null}
                    </p>
                    <p className={`desktop-readable-subtle mt-1 truncate text-[12px] ${label === '客单价' ? (isDarkTheme ? 'text-[#6fe79b]' : 'text-[#18a851]') : desktopSubtleTextClass}`}>{subline}</p>
                  </div>
                </div>
              ))}

              <div className="relative z-[1] ml-auto flex items-center justify-end pl-6">
                <button
                  type="button"
                  onClick={() => setShowSaleModal(true)}
                  className={`desktop-glass-control flex h-[48px] items-center gap-2 rounded-[16px] px-6 text-[15px] font-bold ${isDarkTheme ? 'border-[#3b82f6]/30 bg-[#4b75e6] text-white shadow-[0_0_24px_rgba(75,117,230,0.32)]' : 'border-[#82a9ff] bg-[#4b75e6] text-white shadow-[0_14px_24px_rgba(75,117,230,0.24)]'}`}
                >
                  <Plus size={18} />
                  登记购买
                </button>
              </div>
            </div>
          </section>

          <section className={`min-h-0 overflow-hidden rounded-[28px] border ${desktopSurfaceClass}`}>
            <div className="flex h-full min-h-0 flex-col">
              <div className={`desktop-table-head grid grid-cols-[0.92fr_1.08fr_0.96fr_0.9fr_1.08fr_0.68fr_0.8fr_0.88fr_0.72fr_0.72fr] items-center border-b ${isDarkTheme ? 'border-white/10 text-white/78' : 'border-[#ece4d7] text-[#465163]'}`}>
                <span>时间</span>
                <span>客户</span>
                <span>联系方式</span>
                <span>机型</span>
                <span>配置</span>
                <span>类型</span>
                <span>成交价</span>
                <span>跟进状态</span>
                <span>销售顾问</span>
                <span className="text-right">操作</span>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto">
                {allSales.length > 0 ? allSales.map((sale, index) => {
                  const avatarMeta = getAvatarMeta(sale);
                  const typeMeta = getTypeMeta(sale);
                  const followupMeta = getFollowupMeta(sale);
                  const configText = [sale.color, sale.capacity].filter(Boolean).join(' ');
                  return (
                    <div
                      key={sale.id}
                      className={`desktop-table-row grid grid-cols-[0.92fr_1.08fr_0.96fr_0.9fr_1.08fr_0.68fr_0.8fr_0.88fr_0.72fr_0.72fr] items-center border-b transition-colors ${isDarkTheme ? 'border-white/6 text-white hover:bg-white/6' : 'border-[#efe8dc] text-[#233044] hover:bg-white/35'} ${index % 2 === 1 ? (isDarkTheme ? 'bg-white/[0.02]' : 'bg-white/28') : ''}`}
                    >
                      <span className={`text-[14px] ${isDarkTheme ? 'text-white/68' : 'text-[#5d6778]'}`}>
                        {new Date(sale.created_at || sale.timestamp).toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}
                      </span>

                      <div className="flex min-w-0 items-center gap-3">
                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${avatarMeta.bg} ${avatarMeta.text}`}>
                          {(sale.customer_name || '客').slice(0, 1)}
                        </span>
                        <div className="min-w-0">
                          <p className={`truncate text-[14px] font-bold ${isDarkTheme ? 'text-white' : 'text-[#1d2634]'}`}>{sale.customer_name}</p>
                          <p className={`truncate text-[13px] ${isDarkTheme ? 'text-white/52' : 'text-[#7c8696]'}`}>{sale.phone}</p>
                        </div>
                      </div>

                      <span className={`truncate text-[14px] ${isDarkTheme ? 'text-white/76' : 'text-[#556173]'}`}>{sale.phone}</span>

                      <span className={`truncate text-[14px] font-semibold ${isDarkTheme ? 'text-white' : 'text-[#1d2634]'}`}>{sale.model.replace('iPhone ', '')}</span>

                      <div className="flex min-w-0 items-center gap-2">
                        <span className={`truncate text-[14px] ${isDarkTheme ? 'text-white/76' : 'text-[#556173]'}`}>{configText || '-'}</span>
                        {sale.capacity ? (
                          <span className={`shrink-0 rounded-lg px-2 py-0.5 text-[12px] font-semibold ${isDarkTheme ? 'bg-[#7ab5ff]/16 text-[#8cc1ff]' : 'bg-[#e8efff] text-[#4b75e6]'}`}>{sale.capacity}</span>
                        ) : null}
                      </div>

                      <span className={`inline-flex w-fit rounded-xl px-3 py-1 text-[12px] font-bold ${typeMeta.className}`}>{typeMeta.label}</span>

                      <span className={`text-[14px] font-black ${isDarkTheme ? 'text-[#8cc1ff]' : 'text-[#4b75e6]'}`}>{sale.price ? `¥${sale.price.toLocaleString()}` : '-'}</span>

                      <span className={`inline-flex w-fit rounded-xl px-3 py-1 text-[12px] font-bold ${followupMeta.className}`}>{followupMeta.label}</span>

                      <span className={`text-[14px] font-semibold ${isDarkTheme ? 'text-white/78' : 'text-[#566171]'}`}>{getAdvisorName(sale)}</span>

                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedSaleDetail(sale)}
                          className={`desktop-row-action flex h-8 w-8 items-center justify-center rounded-[11px] border ${desktopControlClass} ${isDarkTheme ? 'bg-white/[0.06]' : 'bg-white/55'}`}
                          title="查看详情"
                        >
                          <MessageSquare size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedSaleDetail(sale)}
                          className={`desktop-row-action flex h-8 w-8 items-center justify-center rounded-[11px] border ${desktopControlClass} ${isDarkTheme ? 'bg-white/[0.06]' : 'bg-white/55'}`}
                          title="更多操作"
                        >
                          <MoreHorizontal size={15} />
                        </button>
                      </div>
                    </div>
                  );
                }) : (
                  <div className="flex h-full min-h-[420px] items-center justify-center">
                    <div className="text-center">
                      <div
                        className={`desktop-icon-shell mx-auto flex h-16 w-16 items-center justify-center rounded-[22px] ${isDarkTheme ? 'text-[#8cc1ff]' : 'text-[#4b75e6]'}`}
                        style={isDarkTheme ? {
                          '--icon-glow': 'rgba(122, 181, 255, 0.22)',
                          '--icon-core': 'rgba(122, 181, 255, 0.18)',
                          '--icon-surface-start': 'rgba(29, 50, 77, 0.78)',
                          '--icon-surface-end': 'rgba(19, 36, 59, 0.42)',
                          '--icon-border': 'rgba(122, 181, 255, 0.18)'
                        } : {
                          '--icon-glow': 'rgba(67, 132, 255, 0.24)',
                          '--icon-core': 'rgba(215, 232, 255, 0.36)',
                          '--icon-surface-start': 'rgba(216, 231, 255, 0.34)',
                          '--icon-surface-end': 'rgba(147, 189, 255, 0.16)',
                          '--icon-border': 'rgba(128, 173, 255, 0.32)'
                        }}
                      >
                        <Users size={26} />
                      </div>
                      <p className={`desktop-readable-title mt-5 text-[18px] font-bold ${isDarkTheme ? 'text-white' : 'text-[#1e2837]'}`}>还没有客户购买记录</p>
                      <p className={`desktop-readable-subtle mt-2 text-[14px] ${desktopSubtleTextClass}`}>点击右上角按钮登记第一笔购买记录。</p>
                    </div>
                  </div>
                )}
              </div>

              <div className={`flex items-center justify-between border-t px-6 py-4 ${isDarkTheme ? 'border-white/8 text-white/60' : 'border-[#ece4d7] text-[#6a7381]'}`}>
                <span className="text-[14px]">共 {allSales.length} 条记录</span>
                <div className="flex items-center gap-3">
                  <button className={`desktop-pagination-btn border ${desktopControlClass}`} disabled>
                    <ChevronLeft size={15} className="opacity-45" />
                  </button>
                  <button className={`desktop-pagination-current border ${isDarkTheme ? 'border-[#7ab5ff]/30 bg-[#7ab5ff]/16 text-[#8cc1ff]' : 'border-[#9dbdff]/60 bg-[#edf3ff] text-[#4b75e6]'}`}>1</button>
                  <button className={`desktop-pagination-btn border ${desktopControlClass}`} disabled>
                    <ChevronRight size={15} className="opacity-45" />
                  </button>
                  <button className={`flex h-9 items-center gap-2 rounded-[12px] border px-4 text-[14px] font-semibold ${desktopControlClass}`}>
                    20 条/页
                    <ChevronDown size={15} />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  };

  const renderCustomers = (searchTerm = '') => {
    // 按型号分组统计
    let displaySales = salesList;
    
    // 应用搜索过滤
    if (searchTerm) {
      displaySales = salesList.filter(s => 
        s.phone?.toLowerCase().includes(searchTerm.toLowerCase()) || 
        s.customer_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.model?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // 按型号分组（用于详情页查找）
    const salesByModel = displaySales.reduce((acc, sale) => {
      const model = sale.model || '未知机型';
      if (!acc[model]) {
        acc[model] = [];
      }
      acc[model].push(sale);
      return acc;
    }, {});
    
    // 按类型和型号分组（用于主页显示）
    const newSales = displaySales.filter(s => s.type === '全新机');
    const demoSales = displaySales.filter(s => s.type === '体验机');
    
    const groupByModel = (sales) => {
      return sales.reduce((acc, sale) => {
        const model = sale.model || '未知机型';
        if (!acc[model]) {
          acc[model] = [];
        }
        acc[model].push(sale);
        return acc;
      }, {});
    };
    
    const newSalesByModel = groupByModel(newSales);
    const demoSalesByModel = groupByModel(demoSales);
    
    // 用于弹窗的过滤列表
    const filteredSales = displaySales;

    // 打开编辑弹窗
    const openEditSale = (sale) => {
      setEditingSaleId(sale.id);
      setSaleCustomerName(sale.customer_name);
      setSalePhone(sale.phone);
      setSaleType(sale.type === '全新机' ? 'new' : 'demo');
      setSaleModel(sale.model || DEFAULT_MODELS[0]);
      setSaleColor(sale.color || '');
      setSaleCapacity(sale.capacity || '');
      setSalePrice(sale.price || '');
      setSaleNote(sale.note || '');
      // 设置日期时间为本地格式 yyyy-MM-ddThh:mm
      const date = new Date(sale.created_at || sale.timestamp);
      const localDateStr = new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
      setSaleDate(localDateStr);
      setShowSaleModal(true);
    };
    
    // 第三级：如果选中了具体型号，显示该型号的详情列表
    if (selectedSaleModelView) {
      let modelSales = salesByModel[selectedSaleModelView] || [];
      
      // 应用搜索过滤
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        modelSales = modelSales.filter(sale => 
          sale.customer_name?.toLowerCase().includes(term) ||
          sale.phone?.toLowerCase().includes(term) ||
          sale.color?.toLowerCase().includes(term) ||
          sale.capacity?.toLowerCase().includes(term) ||
          sale.note?.toLowerCase().includes(term)
        );
      }
      
      const totalSales = modelSales.length;
      const totalValue = modelSales.reduce((sum, s) => sum + (s.price || 0), 0);
      
      // 统一使用蓝色主题（客户页面主题色）
      
      return (
        <div className={`flex-1 flex flex-col gap-3 md:gap-4 animate-in fade-in duration-500 ${isDarkTheme ? 'bg-[#121921]' : 'bg-[#EBE9E0]'}`}>
          {/* 标题栏 */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => {
                setSelectedSaleModelView('');
                // 保留 selectedSaleTypeView，返回到第二级
              }}
              className={`p-2 rounded-full shadow-sm transition-all touch-target hover:scale-105 ${isDarkTheme ? 'bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]' : 'bg-white hover:bg-gray-50 text-gray-600'}`}
            >
              <ArrowLeft size={20} className={`md:w-6 md:h-6 ${isDarkTheme ? 'text-blue-400' : 'text-gray-600'}`} />
            </button>
            <div className="flex-1">
              <h2 className={`text-xl md:text-2xl font-bold flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
                <Users className={`${isDarkTheme ? 'text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'text-blue-500'}`} size={24} />
                <span className={`${isDarkTheme ? 'text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'text-blue-500'}`}>
                  {selectedSaleModelView}
                </span>
              </h2>
              <p className={`text-xs mt-1 ${isDarkTheme ? 'text-white/50' : 'text-gray-500'}`}>
                共 <span className={`font-semibold ${isDarkTheme ? 'text-blue-400' : 'text-blue-600'}`}>{totalSales}</span> 笔购买 · 总成交额 <span className={`font-semibold ${isDarkTheme ? 'text-blue-400' : 'text-blue-600'}`}>¥{totalValue.toLocaleString()}</span>
              </p>
            </div>
          </div>

          {/* 购买记录详情列表 */}
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <div className="grid grid-cols-2 gap-2 md:gap-3">
              {modelSales.map((sale, index) => (
                <div 
                  key={sale.id} 
                  onClick={() => setSelectedSaleDetail(sale)}
                  className={`rounded-xl p-3 shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer group ${isDarkTheme ? 'bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-blue-500/30 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]' : 'bg-white border border-gray-100 hover:shadow-md'}`}
                >
                  {/* 头部：序号和时间 */}
                  <div className="flex justify-between items-center mb-2">
                    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${isDarkTheme ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>#{index + 1}</span>
                    <span className={`text-[10px] ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>
                      {new Date(sale.created_at || sale.timestamp).toLocaleString('zh-CN', {month:'numeric', day:'numeric', hour:'2-digit', minute:'2-digit'})}
                    </span>
                  </div>
                  
                  {/* 主体信息 */}
                  <div className="space-y-1.5">
                    {/* 客户信息 */}
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>客户</span>
                      <div className="text-right">
                        <span className={`font-semibold text-xs block truncate max-w-[80px] ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>{sale.customer_name}</span>
                        <span className={`text-[10px] font-mono ${isDarkTheme ? 'text-white/50' : 'text-gray-500'}`}>{sale.phone}</span>
                      </div>
                    </div>
                    
                    {/* 配置 */}
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>配置</span>
                      <div className="flex items-center gap-1">
                        <span className={`text-xs ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>{sale.color || '-'}</span>
                        {sale.capacity && (
                          <span className={`px-1 py-0.5 rounded text-[10px] ${isDarkTheme ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>{sale.capacity}</span>
                        )}
                      </div>
                    </div>
                    
                    {/* 类型 */}
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>类型</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded ${sale.type === '全新机' ? (isDarkTheme ? 'bg-green-500/20 text-green-400' : 'bg-green-100 text-green-700') : (isDarkTheme ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-700')}`}>
                        {sale.type === '全新机' ? '全新' : '体验'}
                      </span>
                    </div>
                    
                    {/* 售价 */}
                    <div className={`flex items-center justify-between pt-1.5 border-t ${isDarkTheme ? 'border-white/10' : 'border-gray-100'}`}>
                      <span className={`text-[10px] ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>成交价格</span>
                      <span className={`text-sm font-bold ${isDarkTheme ? 'text-blue-400' : 'text-blue-600'}`}>
                        {sale.price ? `¥${sale.price.toLocaleString()}` : '-'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {modelSales.length === 0 && (
              <div className={`py-12 text-center rounded-2xl ${isDarkTheme ? 'text-white/40 bg-white/5 border border-white/10' : 'text-gray-400 bg-gray-50'}`}>
                <Users size={48} className={`mx-auto mb-3 opacity-30 ${isDarkTheme ? 'text-blue-400' : 'text-blue-500'}`} />
                <p>该机型暂无购买记录</p>
              </div>
            )}
          </div>
        </div>
      );
    }

    // 第二级：如果选中了销售类型，显示该类型下的各型号卡片
    if (selectedSaleTypeView) {
      const salesByModelToShow = selectedSaleTypeView === '全新机' ? newSalesByModel : demoSalesByModel;
      const isNewType = selectedSaleTypeView === '全新机';
      // 统一使用蓝色主题（客户页面主题色）
      const Icon = isNewType ? Users : MonitorSmartphone;
      
      return (
        <div className={`flex-1 flex flex-col gap-3 md:gap-4 animate-in fade-in duration-500 ${isDarkTheme ? 'bg-[#121921]' : 'bg-[#EBE9E0]'}`}>
          {/* 标题栏 */}
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setSelectedSaleTypeView('')}
                className={`p-2 rounded-full shadow-sm transition-all touch-target hover:scale-105 ${isDarkTheme ? 'bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]' : 'bg-white hover:bg-gray-50 text-gray-600'}`}
              >
                <ArrowLeft size={20} className={`md:w-6 md:h-6 ${isDarkTheme ? 'text-blue-400' : 'text-gray-600'}`} />
              </button>
              <h2 className={`text-lg md:text-xl font-bold flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
                <Icon className={`${isDarkTheme ? 'text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'text-blue-500'}`} size={24} />
                {selectedSaleTypeView}
              </h2>
            </div>
            {/* 二级页面不显示+按钮，回到第一级再录入 */}
          </div>

          {/* 该类型下的各型号卡片 */}
          <div className="flex-1 overflow-y-auto custom-scrollbar -mx-2 px-2">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {Object.entries(salesByModelToShow).map(([model, sales]) => {
                const totalValue = sales.reduce((sum, s) => sum + (s.price || 0), 0);
                return (
                  <div 
                    key={model}
                    onClick={() => setSelectedSaleModelView(model)}
                    className={`rounded-2xl md:rounded-3xl p-5 md:p-6 shadow-md hover:shadow-2xl hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer group min-h-[160px] md:min-h-[180px] border ${isDarkTheme ? 'bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10 hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]' : 'bg-white border-gray-100 hover:shadow-xl'}`}
                  >
                    {/* 内容 */}
                    <div className="flex flex-col items-center justify-center h-full">
                      {/* 手机图标 + 型号 */}
                      <div className="flex flex-col items-center mb-3 md:mb-4">
                        <Icon size={32} className={`mb-2 md:w-9 md:h-9 ${isDarkTheme ? 'text-blue-400 drop-shadow-[0_0_12px_rgba(59,130,246,0.6)]' : 'text-blue-500'}`} />
                        <span className={`text-base md:text-lg font-bold text-center leading-tight transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
                          {model.replace('iPhone ', '')}
                        </span>
                      </div>
                      
                      {/* 购买数量 */}
                      <div className="flex items-baseline gap-1.5">
                        <span className={`text-4xl md:text-5xl font-black transition-colors ${isDarkTheme ? 'text-blue-400 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'text-blue-600'}`}>
                          {sales.length}
                        </span>
                        <span className={`text-sm md:text-base font-medium ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>笔</span>
                      </div>
                      
                      {/* 总成交额 */}
                      <div className={`mt-2 text-xs font-medium ${isDarkTheme ? 'text-blue-400' : 'text-blue-500'}`}>
                        成交额 ¥{totalValue.toLocaleString()}
                      </div>
                    </div>
                    
                    {/* 悬停指示器 */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className={`w-8 h-1 rounded-full transition-all group-hover:w-12 ${isDarkTheme ? 'bg-blue-400/50 shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 'bg-blue-200'}`}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    // 桌面端：直接表格展示所有销售记录
    if (isDesktop) {
      const allSales = [...displaySales].sort((a, b) => {
        return new Date(b.created_at || b.timestamp) - new Date(a.created_at || a.timestamp);
      });
      
      const totalCount = allSales.length;
      const totalValue = allSales.reduce((sum, s) => sum + (s.price || 0), 0);
      
      return (
        <div className={`flex-1 flex flex-col gap-4 animate-in fade-in duration-500 ${isDarkTheme ? 'bg-[#121921]' : 'bg-[#EBE9E0]'}`}>
          {/* 标题栏 */}
          <div className="flex justify-between items-center">
            <h2 className={`text-xl font-bold flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
              <Users className={`${isDarkTheme ? 'text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'text-blue-500'}`} size={24} />
              客户购买记录
              <span className={`text-sm font-normal ml-2 ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>
                共 {totalCount} 笔 · 成交额 ¥{totalValue.toLocaleString()}
              </span>
            </h2>
            <button 
              onClick={() => setShowSaleModal(true)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105 ${isDarkTheme ? 'bg-blue-500 text-black shadow-blue-500/40 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]' : 'bg-blue-500 text-white hover:bg-blue-600 shadow-blue-500/30'}`}
            >
              <Plus size={18} />
              <span>登记购买</span>
            </button>
          </div>

          {/* 桌面端销售记录表格 */}
          <div className={`flex-1 overflow-auto rounded-2xl border ${isDarkTheme ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'}`}>
            <table className="w-full">
              <thead className={`sticky top-0 ${isDarkTheme ? 'bg-[#1e293b]' : 'bg-gray-50'}`}>
                <tr className={`border-b ${isDarkTheme ? 'border-white/10' : 'border-gray-200'}`}>
                  <th className={`px-4 py-3 text-left text-sm font-semibold ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>时间</th>
                  <th className={`px-4 py-3 text-left text-sm font-semibold ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>客户</th>
                  <th className={`px-4 py-3 text-left text-sm font-semibold ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>型号</th>
                  <th className={`px-4 py-3 text-left text-sm font-semibold ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>配置</th>
                  <th className={`px-4 py-3 text-center text-sm font-semibold ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>类型</th>
                  <th className={`px-4 py-3 text-right text-sm font-semibold ${isDarkTheme ? 'text-white/80' : 'text-gray-700'}`}>成交价</th>
                </tr>
              </thead>
              <tbody>
                {allSales.map((sale, index) => (
                  <tr 
                    key={sale.id}
                    onClick={() => setSelectedSaleDetail(sale)}
                    className={`cursor-pointer transition-colors ${index % 2 === 0 ? (isDarkTheme ? 'bg-transparent' : 'bg-white') : (isDarkTheme ? 'bg-white/5' : 'bg-gray-50/50')} hover:${isDarkTheme ? 'bg-white/10' : 'bg-gray-100'} border-b ${isDarkTheme ? 'border-white/5' : 'border-gray-100'} last:border-b-0`}
                  >
                    <td className={`px-4 py-3 text-sm ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>
                      {new Date(sale.created_at || sale.timestamp).toLocaleString('zh-CN', {month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit'})}
                    </td>
                    <td className="px-4 py-3">
                      <div>
                        <span className={`text-sm font-medium block ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>{sale.customer_name}</span>
                        <span className={`text-xs font-mono ${isDarkTheme ? 'text-white/50' : 'text-gray-500'}`}>{sale.phone}</span>
                      </div>
                    </td>
                    <td className={`px-4 py-3 text-sm font-medium ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>
                      {sale.model?.replace('iPhone ', '')}
                    </td>
                    <td className={`px-4 py-3 text-sm ${isDarkTheme ? 'text-white/70' : 'text-gray-600'}`}>
                      <span>{sale.color}</span>
                      {sale.capacity && (
                        <span className={`ml-1 px-1.5 py-0.5 rounded text-xs ${isDarkTheme ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>{sale.capacity}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`text-xs px-2 py-1 rounded ${sale.type === '全新机' ? (isDarkTheme ? 'bg-green-500/20 text-green-400' : 'bg-green-100 text-green-700') : (isDarkTheme ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-700')}`}>
                        {sale.type === '全新机' ? '全新' : '体验'}
                      </span>
                    </td>
                    <td className={`px-4 py-3 text-right text-sm font-bold ${isDarkTheme ? 'text-blue-400' : 'text-blue-600'}`}>
                      {sale.price ? `¥${sale.price.toLocaleString()}` : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {allSales.length === 0 && (
              <div className={`py-16 text-center ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>
                <Users size={48} className={`mx-auto mb-3 opacity-30 ${isDarkTheme ? 'text-blue-400' : 'text-blue-500'}`} />
                <p>还没有客户购买记录</p>
                <p className={`text-sm mt-1 ${isDarkTheme ? 'text-white/30' : 'text-gray-400'}`}>点击右上角按钮登记购买</p>
              </div>
            )}
          </div>
        </div>
      );
    }

    // 移动端：显示全新机和体验机两大分类卡片
    const newTotalCount = newSales.length;
    const newTotalValue = newSales.reduce((sum, s) => sum + (s.price || 0), 0);
    const demoTotalCount = demoSales.length;
    const demoTotalValue = demoSales.reduce((sum, s) => sum + (s.price || 0), 0);
    
    return (
      <div className={`flex-1 flex flex-col gap-3 animate-in fade-in duration-500 ${isDarkTheme ? 'bg-[#121921]' : 'bg-[#EBE9E0]'}`}>
        {/* 标题栏 - 录入按钮在右上角 */}
        <div className="flex justify-between items-center">
          <h2 className={`text-lg font-bold flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
            <Users className={`${isDarkTheme ? 'text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'text-blue-500'}`} size={24} />
            客户购买记录
          </h2>
          <button 
            onClick={() => setShowSaleModal(true)}
            className={`w-10 h-10 flex items-center justify-center rounded-full text-sm font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105 ${isDarkTheme ? 'bg-blue-500 text-black shadow-blue-500/40 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]' : 'bg-blue-500 text-white hover:bg-blue-600 shadow-blue-500/30'}`}
            title="登记购买"
          >
            <Plus size={20} className="flex-shrink-0" />
          </button>
        </div>

        {/* 两大分类卡片 */}
        <div className="flex-1 overflow-y-auto custom-scrollbar -mx-2 px-2">
          <div className="grid grid-cols-2 gap-4">
            
            {/* 全新机销售卡片 */}
            <div 
              onClick={() => setSelectedSaleTypeView('全新机')}
              className={`rounded-3xl p-6 shadow-md hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer group min-h-[200px] flex flex-col justify-between border ${isDarkTheme ? 'bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10 hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]' : 'bg-white border-gray-100 hover:shadow-xl'}`}
            >
              <div>
                {/* 图标和标签 */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isDarkTheme ? 'bg-blue-500/20' : 'bg-blue-50'}`}>
                    <Users size={28} className={`${isDarkTheme ? 'text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'text-blue-500'}`} />
                  </div>
                  <span className={`text-lg font-bold transition-colors ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>全新机销售</span>
                </div>
                
                {/* 总数量 */}
                <div className="flex items-baseline gap-2 mb-2">
                  <span className={`text-5xl font-black transition-colors ${isDarkTheme ? 'text-blue-400 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'text-blue-600'}`}>
                    {newTotalCount}
                  </span>
                  <span className={`text-base font-medium ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>台</span>
                </div>
              </div>
              
              {/* 成交额 */}
              <div className={`pt-4 border-t ${isDarkTheme ? 'border-white/10' : 'border-gray-100'}`}>
                <p className={`text-sm mb-1 ${isDarkTheme ? 'text-white/50' : 'text-gray-500'}`}>总成交额</p>
                <p className={`text-xl font-bold ${isDarkTheme ? 'text-blue-400' : 'text-blue-500'}`}>
                  ¥{newTotalValue.toLocaleString()}
                </p>
              </div>
              
              {/* 悬停指示器 */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className={`w-10 h-1 rounded-full transition-all group-hover:w-14 ${isDarkTheme ? 'bg-blue-400/50 shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 'bg-blue-200'}`}></div>
              </div>
            </div>

            {/* 体验机销售卡片 */}
            <div 
              onClick={() => setSelectedSaleTypeView('体验机')}
              className={`rounded-3xl p-6 shadow-md hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer group min-h-[200px] flex flex-col justify-between border ${isDarkTheme ? 'bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10 hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]' : 'bg-white border-gray-100 hover:shadow-xl'}`}
            >
              <div>
                {/* 图标和标签 */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isDarkTheme ? 'bg-blue-500/20' : 'bg-blue-50'}`}>
                    <MonitorSmartphone size={28} className={`${isDarkTheme ? 'text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'text-blue-500'}`} />
                  </div>
                  <span className={`text-lg font-bold transition-colors ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>体验机销售</span>
                </div>
                
                {/* 总数量 */}
                <div className="flex items-baseline gap-2 mb-2">
                  <span className={`text-5xl font-black transition-colors ${isDarkTheme ? 'text-blue-400 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'text-blue-600'}`}>
                    {demoTotalCount}
                  </span>
                  <span className={`text-base font-medium ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>台</span>
                </div>
              </div>
              
              {/* 成交额 */}
              <div className={`pt-4 border-t ${isDarkTheme ? 'border-white/10' : 'border-gray-100'}`}>
                <p className={`text-sm mb-1 ${isDarkTheme ? 'text-white/50' : 'text-gray-500'}`}>总成交额</p>
                <p className={`text-xl font-bold ${isDarkTheme ? 'text-blue-400' : 'text-blue-500'}`}>
                  ¥{demoTotalValue.toLocaleString()}
                </p>
              </div>
              
              {/* 悬停指示器 */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className={`w-10 h-1 rounded-full transition-all group-hover:w-14 ${isDarkTheme ? 'bg-blue-400/50 shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 'bg-blue-200'}`}></div>
              </div>
            </div>
          </div>
          
          {/* 空状态 */}
          {newTotalCount === 0 && demoTotalCount === 0 && (
            <div className="py-12 md:py-16 text-center text-gray-400 bg-gray-50 rounded-2xl mt-4">
              <Users size={48} className="mx-auto mb-3 opacity-30 text-blue-500" />
              <p>还没有客户购买记录</p>
              <p className="text-sm mt-1">点击右上角 + 按钮登记购买</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  // 动态添加/移除深色主题类 - 必须在所有early returns之前
  useEffect(() => {
    if (isDarkTheme) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [isDarkTheme]);

  if (loading) return <div className="min-h-screen bg-[#F5F4F0] flex items-center justify-center text-gray-500">加载本地数据中...</div>;

  // 未登录时显示登录页面
  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  const isDesktopDashboard = isDesktop && currentTab === 'dashboard';
  const isDesktopInventory = isDesktop && currentTab === 'inventory';
  const isDesktopDemophones = isDesktop && currentTab === 'demophones';
  const isDesktopCustomers = isDesktop && currentTab === 'customers';
  const isDesktopExperience = isDesktopDashboard || isDesktopInventory || isDesktopDemophones || isDesktopCustomers;

  return (
    <div
      data-desktop-light-tone={isDesktopExperience && isDarkTheme ? desktopLightTone : undefined}
      className={`min-h-screen font-sans transition-all duration-500 ${isDesktopExperience && isDarkTheme ? 'desktop-dark-experience' : ''} ${isDesktopExperience ? (isDarkTheme ? 'h-screen overflow-hidden bg-[#121921] p-4 text-white' : 'h-screen overflow-hidden bg-[#f1fbf8] p-4 text-[#2D2D2D]') : `flex flex-col md:flex-row p-2 md:p-4 lg:p-6 gap-6 pb-20 md:pb-2 ${isDarkTheme ? 'bg-[#121921] text-white' : 'bg-[#EBE9E0] text-[#2D2D2D]'}`}`}
    >
      {toast && <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full shadow-xl flex items-center gap-2 animate-bounce transition-all ${isDarkTheme ? 'bg-white/10 backdrop-blur-md text-white border border-white/20' : 'bg-[#2D2D2D] text-white'}`}>{toast}</div>}
      {isDesktopExperience ? (
        isDesktopDashboard ? renderDesktopDashboard() : isDesktopInventory ? renderDesktopInventory(globalSearch) : isDesktopDemophones ? renderDesktopDemos(globalSearch) : renderDesktopCustomers(globalSearch)
      ) : (
        <>
          {/* 侧边导航 - 移动端固定在底部 */}
          <nav className={`w-full md:w-20 rounded-t-2xl md:rounded-[2rem] flex flex-row md:flex-col items-center justify-around md:justify-start py-2 md:py-8 px-2 md:px-0 md:gap-6 z-50 shrink-0 fixed bottom-0 left-0 right-0 md:relative md:bottom-auto md:left-auto md:right-auto md:order-none order-last transition-all ${isDarkTheme ? 'bg-white/5 backdrop-blur-md border border-white/10 shadow-[0_-4px_20px_rgba(0,0,0,0.3)]' : 'bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.1)] md:shadow-sm'}`}>
            <NavItem id="dashboard" icon={Home} label="首页" />
            <NavItem id="inventory" icon={Package} label="库存" />
            <NavItem id="demophones" icon={MonitorSmartphone} label="体验机" />
            <NavItem id="customers" icon={Users} label="客户" />
          </nav>

          {/* 主内容区 & 右侧操作面板 */}
          <div className="flex-1 flex flex-col lg:flex-row gap-6 min-w-0">
            <main className="flex-1 flex flex-col gap-6 min-w-0">
              <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0">
                <div>
                  <h1 className={`text-2xl md:text-3xl font-bold tracking-tight transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
                    {currentTab === 'dashboard' ? '库存销售管理（金汇路店）' : currentTab === 'inventory' ? '新机库存' : currentTab === 'demophones' ? '体验机库存' : '客户购买记录'}
                  </h1>
                  <p className={`mt-1 text-sm transition-colors ${isDarkTheme ? 'text-white/50' : 'text-gray-500'}`}>{new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}</p>
                </div>
                <div className="flex items-center gap-2">
                  {/* 主题切换按钮 */}
                  <button
                    onClick={() => setIsDarkTheme(!isDarkTheme)}
                    className={`w-10 h-10 md:w-11 md:h-11 flex items-center justify-center rounded-full shadow-sm transition-all flex-shrink-0 touch-target ${isDarkTheme ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-cyan-500/50 shadow-lg' : 'bg-white hover:bg-gray-50 text-gray-600'}`}
                    title={isDarkTheme ? '切换到浅色主题' : '切换到深色霓虹主题'}
                  >
                    {isDarkTheme ? <Sun size={18} /> : <Moon size={18} />}
                  </button>
                  <div className={`w-full sm:w-[280px] rounded-full px-4 py-2 flex items-center shadow-sm transition-all ${isDarkTheme ? 'bg-white/10 backdrop-blur-md border border-white/20 focus-within:ring-2 focus-within:ring-cyan-400' : 'bg-white focus-within:ring-2 focus-within:ring-[#F6D048]'}`}>
                    <Search size={18} className={`shrink-0 mr-2 transition-colors ${isDarkTheme ? 'text-white/50' : 'text-gray-400'}`} />
                    <input 
                      type="text" 
                      placeholder={
                        currentTab === 'dashboard' ? '搜索全部...' :
                        currentTab === 'inventory' ? '搜索型号、颜色...' :
                        currentTab === 'demophones' ? '搜索型号、SN码...' :
                        '搜索客户、手机号...'
                      } 
                      className={`flex-1 bg-transparent border-none outline-none text-xs md:text-sm w-full transition-colors ${isDarkTheme ? 'placeholder-white/40 text-white' : 'placeholder-gray-400 text-[#2D2D2D]'}`}
                      value={globalSearch} 
                      onChange={(e) => setGlobalSearch(e.target.value)} 
                    />
                  </div>
                  {/* 数据备份按钮 */}
                  <button 
                    onClick={exportData} 
                    className={`w-10 h-10 md:w-11 md:h-11 flex items-center justify-center rounded-full shadow-sm transition-colors flex-shrink-0 touch-target ${isDarkTheme ? 'bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/20 text-white/70' : 'bg-white hover:bg-gray-50 text-gray-600'}`}
                    title="导出数据备份"
                  >
                    <Download size={18} className="md:w-5 md:h-5" />
                  </button>
                  <label 
                    className={`w-10 h-10 md:w-11 md:h-11 flex items-center justify-center rounded-full shadow-sm transition-colors cursor-pointer flex-shrink-0 touch-target ${isDarkTheme ? 'bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/20 text-white/70' : 'bg-white hover:bg-gray-50 text-gray-600'}`}
                    title="导入数据备份"
                  >
                    <Upload size={18} className="md:w-5 md:h-5" />
                    <input type="file" accept=".json" onChange={importData} className="hidden" />
                  </label>
                  
                  {/* 数据库连接状态指示器 */}
                  <div 
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${isOfflineMode 
                      ? (isDarkTheme 
                        ? 'bg-red-500/20 text-red-400 border border-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.3)]' 
                        : 'bg-red-50 text-red-600 border border-red-200') 
                      : (isDarkTheme 
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30 shadow-[0_0_10px_rgba(34,197,94,0.3)]' 
                        : 'bg-green-50 text-green-600 border border-green-200')
                    }`}
                    title={isOfflineMode ? '离线模式 - 数据仅保存在本地' : '已连接到云端数据库'}
                  >
                    <span className={`relative flex h-2 w-2 ${isOfflineMode ? 'animate-pulse' : ''}`}>
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isOfflineMode ? 'bg-red-400' : 'bg-green-400'}`}></span>
                      <span className={`relative inline-flex rounded-full h-2 w-2 ${isOfflineMode ? 'bg-red-500' : 'bg-green-500'} ${!isOfflineMode && isDarkTheme ? 'shadow-[0_0_6px_rgba(34,197,94,0.8)]' : ''}`}></span>
                    </span>
                    <span className="hidden sm:inline">{isOfflineMode ? '离线' : '在线'}</span>
                  </div>
                </div>
              </header>

              <div className="flex-1 flex flex-col min-h-0">
                {currentTab === 'dashboard' && renderDashboard(globalSearch)}
                {currentTab === 'inventory' && renderInventory(globalSearch)}
                {currentTab === 'demophones' && renderDemoPhones(globalSearch)}
                {currentTab === 'customers' && renderCustomers(globalSearch)}
              </div>
            </main>
          </div>
        </>
      )}
      
      {/* 配置面板弹窗 */}
      {showConfigPanel && (
        <div className={`fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4 ${isDarkTheme ? 'bg-black/80 backdrop-blur-sm' : 'bg-black/50'}`}>
          <div className={`rounded-t-[2rem] md:rounded-[2rem] p-6 md:p-8 max-w-2xl w-full max-h-[90vh] md:max-h-[85vh] overflow-y-auto shadow-2xl transition-all ${isDarkTheme ? 'bg-[#1e293b] border border-white/10' : 'bg-white'}`}>
            <div className={`flex justify-between items-center mb-6 border-b pb-4 ${isDarkTheme ? 'border-white/10' : 'border-gray-100'}`}>
              <h2 className={`text-2xl font-bold transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>管理全新机配置</h2>
              <button onClick={() => setShowConfigPanel(false)} className={`p-2 rounded-full transition-colors ${isDarkTheme ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}>
                <X size={24} className={isDarkTheme ? 'text-white/70' : 'text-gray-500'} />
              </button>
            </div>
            
            {/* 型号管理 */}
            <div className="mb-8">
              <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>
                <Smartphone size={20} className={isDarkTheme ? 'text-cyan-400' : 'text-[#F6D048]'} /> 型号管理
              </h3>
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  placeholder="输入新型号，如：iPhone 17 Air"
                  value={newModelName}
                  onChange={(e) => setNewModelName(e.target.value)}
                  className={`flex-1 rounded-xl px-4 py-3 text-sm outline-none border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 text-white placeholder-white/40 focus:border-cyan-400' : 'bg-[#F8F7F4] border-gray-200 focus:border-[#F6D048]'}`}
                  onKeyDown={(e) => e.key === 'Enter' && addModel()}
                />
                <button onClick={addModel} className={`px-6 py-3 font-bold rounded-xl transition-all ${isDarkTheme ? 'bg-cyan-500 text-black hover:bg-cyan-400 shadow-lg shadow-cyan-500/30' : 'bg-[#F6D048] text-black hover:bg-[#e0bb37]'}`}>
                  添加
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {iphoneModels.map(model => (
                  <div key={model} className={`flex items-center gap-1 rounded-full px-4 py-2 transition-all ${isDarkTheme ? 'bg-white/10 border border-white/20' : 'bg-gray-100'}`}>
                    <span className={`text-sm font-medium transition-colors ${isDarkTheme ? 'text-white' : ''}`}>{model}</span>
                    <button onClick={() => deleteModel(model)} className="text-red-400 hover:text-red-500 p-1">
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            {/* 颜色管理 */}
            <div className="mb-8">
              <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>
                <div className="w-5 h-5 rounded-full bg-gradient-to-r from-gray-300 to-gray-500" /> 颜色管理
              </h3>
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  placeholder="输入新颜色，如：玫瑰金"
                  value={newColorName}
                  onChange={(e) => setNewColorName(e.target.value)}
                  className={`flex-1 rounded-xl px-4 py-3 text-sm outline-none border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 text-white placeholder-white/40 focus:border-cyan-400' : 'bg-[#F8F7F4] border-gray-200 focus:border-[#F6D048]'}`}
                  onKeyDown={(e) => e.key === 'Enter' && addColor()}
                />
                <button onClick={addColor} className={`px-6 py-3 font-bold rounded-xl transition-all ${isDarkTheme ? 'bg-cyan-500 text-black hover:bg-cyan-400 shadow-lg shadow-cyan-500/30' : 'bg-[#F6D048] text-black hover:bg-[#e0bb37]'}`}>
                  添加
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {iphoneColors.map(color => (
                  <div key={color} className={`flex items-center gap-1 rounded-full px-4 py-2 transition-all ${isDarkTheme ? 'bg-white/10 border border-white/20' : 'bg-gray-100'}`}>
                    <div className={`w-3 h-3 rounded-full border ${isDarkTheme ? 'border-white/30' : 'border-gray-200'} ${color.includes('黑色') ? 'bg-[#3b3b3b]' : color.includes('白色') ? 'bg-[#f4f4f4]' : color.includes('原色') ? 'bg-[#b6b3ab]' : color.includes('沙漠') ? 'bg-[#e5d0ba]' : color.includes('蓝') ? 'bg-blue-400' : color.includes('金') ? 'bg-yellow-400' : color.includes('银') ? 'bg-gray-300' : 'bg-gray-400'}`}></div>
                    <span className={`text-sm font-medium ml-1 transition-colors ${isDarkTheme ? 'text-white' : ''}`}>{color}</span>
                    <button onClick={() => deleteColor(color)} className="text-red-400 hover:text-red-500 p-1">
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            {/* 容量管理 */}
            <div className="mb-8">
              <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>
                <Battery size={20} className={isDarkTheme ? 'text-green-400' : 'text-green-500'} /> 容量管理
              </h3>
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  placeholder="输入新容量，如：2TB"
                  value={newCapacityName}
                  onChange={(e) => setNewCapacityName(e.target.value)}
                  className={`flex-1 rounded-xl px-4 py-3 text-sm outline-none border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 text-white placeholder-white/40 focus:border-cyan-400' : 'bg-[#F8F7F4] border-gray-200 focus:border-[#F6D048]'}`}
                  onKeyDown={(e) => e.key === 'Enter' && addCapacity()}
                />
                <button onClick={addCapacity} className={`px-6 py-3 font-bold rounded-xl transition-all ${isDarkTheme ? 'bg-cyan-500 text-black hover:bg-cyan-400 shadow-lg shadow-cyan-500/30' : 'bg-[#F6D048] text-black hover:bg-[#e0bb37]'}`}>
                  添加
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {iphoneCapacities.map(capacity => (
                  <div key={capacity} className={`flex items-center gap-1 rounded-full px-4 py-2 transition-all ${isDarkTheme ? 'bg-white/10 border border-white/20' : 'bg-gray-100'}`}>
                    <span className={`text-sm font-medium transition-colors ${isDarkTheme ? 'text-white' : ''}`}>{capacity}</span>
                    <button onClick={() => deleteCapacity(capacity)} className="text-red-400 hover:text-red-500 p-1">
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            <div className={`flex justify-end gap-3 pt-4 border-t ${isDarkTheme ? 'border-white/10' : 'border-gray-100'}`}>
              <button onClick={() => setShowConfigPanel(false)} className={`px-6 py-3 font-bold rounded-xl transition-colors ${isDarkTheme ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* 体验机配置管理弹窗 */}
      {showDemoConfigPanel && (
        <div className={`fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4 ${isDarkTheme ? 'bg-black/80 backdrop-blur-sm' : 'bg-black/50'}`}>
          <div className={`rounded-t-[2rem] md:rounded-[2rem] p-6 md:p-8 max-w-2xl w-full max-h-[90vh] md:max-h-[85vh] overflow-y-auto shadow-2xl transition-all ${isDarkTheme ? 'bg-[#1e293b] border border-white/10' : 'bg-white'}`}>
            <div className={`flex justify-between items-center mb-6 border-b pb-4 ${isDarkTheme ? 'border-white/10' : 'border-gray-100'}`}>
              <h2 className={`text-2xl font-bold flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
                <MonitorSmartphone className={isDarkTheme ? 'text-green-400' : 'text-green-500'} size={24} /> 管理体验机配置
              </h2>
              <button onClick={() => setShowDemoConfigPanel(false)} className={`p-2 rounded-full transition-colors ${isDarkTheme ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}>
                <X size={24} className={isDarkTheme ? 'text-white/70' : 'text-gray-500'} />
              </button>
            </div>
            
            {/* 型号管理 */}
            <div className="mb-8">
              <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>
                <Smartphone size={20} className={isDarkTheme ? 'text-green-400' : 'text-green-500'} /> 型号管理
              </h3>
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  placeholder="输入新型号，如：iPhone 17 Air"
                  value={newDemoModel}
                  onChange={(e) => setNewDemoModel(e.target.value)}
                  className={`flex-1 rounded-xl px-4 py-3 text-sm outline-none border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 text-white placeholder-white/40 focus:border-green-400' : 'bg-[#F8F7F4] border-gray-200 focus:border-green-500'}`}
                  onKeyDown={(e) => e.key === 'Enter' && addDemoModel()}
                />
                <button onClick={addDemoModel} className={`px-6 py-3 font-bold rounded-xl transition-all ${isDarkTheme ? 'bg-green-500 text-black hover:bg-green-400 shadow-lg shadow-green-500/30' : 'bg-green-500 text-white hover:bg-green-600'}`}>
                  添加
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {sortedDemoModels.map(model => (
                  <div key={model} className={`flex items-center gap-1 rounded-full px-4 py-2 transition-all ${isDarkTheme ? 'bg-green-500/20 border border-green-500/30' : 'bg-green-50 border border-green-100'}`}>
                    <span className={`text-sm font-medium transition-colors ${isDarkTheme ? 'text-green-400' : 'text-green-700'}`}>{model}</span>
                    <button onClick={() => deleteDemoModel(model)} className="text-red-400 hover:text-red-500 p-1">
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            {/* 颜色管理 */}
            <div className="mb-8">
              <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>
                <div className="w-5 h-5 rounded-full bg-gradient-to-r from-green-300 to-green-500" /> 颜色管理
              </h3>
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  placeholder="输入新颜色，如：玫瑰金"
                  value={newDemoColor}
                  onChange={(e) => setNewDemoColor(e.target.value)}
                  className={`flex-1 rounded-xl px-4 py-3 text-sm outline-none border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 text-white placeholder-white/40 focus:border-green-400' : 'bg-[#F8F7F4] border-gray-200 focus:border-green-500'}`}
                  onKeyDown={(e) => e.key === 'Enter' && addDemoColor()}
                />
                <button onClick={addDemoColor} className={`px-6 py-3 font-bold rounded-xl transition-all ${isDarkTheme ? 'bg-green-500 text-black hover:bg-green-400 shadow-lg shadow-green-500/30' : 'bg-green-500 text-white hover:bg-green-600'}`}>
                  添加
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {demoColors.map(color => (
                  <div key={color} className={`flex items-center gap-1 rounded-full px-4 py-2 transition-all ${isDarkTheme ? 'bg-green-500/20 border border-green-500/30' : 'bg-green-50 border border-green-100'}`}>
                    <span className={`text-sm font-medium transition-colors ${isDarkTheme ? 'text-green-400' : 'text-green-700'}`}>{color}</span>
                    <button onClick={() => deleteDemoColor(color)} className="text-red-400 hover:text-red-500 p-1">
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            {/* 容量管理 */}
            <div className="mb-8">
              <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>
                <Battery size={20} className={isDarkTheme ? 'text-green-400' : 'text-green-500'} /> 容量管理
              </h3>
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  placeholder="输入新容量，如：2TB"
                  value={newDemoCapacity}
                  onChange={(e) => setNewDemoCapacity(e.target.value)}
                  className={`flex-1 rounded-xl px-4 py-3 text-sm outline-none border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 text-white placeholder-white/40 focus:border-green-400' : 'bg-[#F8F7F4] border-gray-200 focus:border-green-500'}`}
                  onKeyDown={(e) => e.key === 'Enter' && addDemoCapacity()}
                />
                <button onClick={addDemoCapacity} className={`px-6 py-3 font-bold rounded-xl transition-all ${isDarkTheme ? 'bg-green-500 text-black hover:bg-green-400 shadow-lg shadow-green-500/30' : 'bg-green-500 text-white hover:bg-green-600'}`}>
                  添加
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {demoCapacities.map(capacity => (
                  <div key={capacity} className={`flex items-center gap-1 rounded-full px-4 py-2 transition-all ${isDarkTheme ? 'bg-green-500/20 border border-green-500/30' : 'bg-green-50 border border-green-100'}`}>
                    <span className={`text-sm font-medium transition-colors ${isDarkTheme ? 'text-green-400' : 'text-green-700'}`}>{capacity}</span>
                    <button onClick={() => deleteDemoCapacity(capacity)} className="text-red-400 hover:text-red-500 p-1">
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            <div className={`flex justify-end gap-3 pt-4 border-t ${isDarkTheme ? 'border-white/10' : 'border-gray-100'}`}>
              <button onClick={() => setShowDemoConfigPanel(false)} className={`px-6 py-3 font-bold rounded-xl transition-colors ${isDarkTheme ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* 体验机详情弹窗 - 全局覆盖层 */}
      {selectedDemoDetail && (
        <DemoDetailModal 
          demo={selectedDemoDetail} 
          onClose={() => setSelectedDemoDetail(null)}
          onDelete={(id) => {
            deleteDemoPhone(id);
            setSelectedDemoDetail(null);
          }}
          onUpdate={updateDemoPhone}
        />
      )}
      
      {/* 客户购买详情弹窗 - 全局覆盖层 */}
      {selectedSaleDetail && (
        <SaleDetailModal 
          sale={selectedSaleDetail} 
          onClose={() => setSelectedSaleDetail(null)}
        />
      )}
      
      {/* 体验机录入弹窗 - 全局覆盖层 */}
      {showDemoInputModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setShowDemoInputModal(false)}
        >
          <div 
            className="w-full max-w-md animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <DemoInputPanel 
              onClose={() => setShowDemoInputModal(false)}
              onSubmit={handleDemoSubmit}
              demoModel={demoModel}
              setDemoModel={setDemoModel}
              demoColor={demoColor}
              setDemoColor={setDemoColor}
              demoCapacity={demoCapacity}
              setDemoCapacity={setDemoCapacity}
              demoSN={demoSN}
              setDemoSN={setDemoSN}
              demoBattery={demoBattery}
              setDemoBattery={setDemoBattery}
              demoWarranty={demoWarranty}
              setDemoWarranty={setDemoWarranty}
              demoPrice={demoPrice}
              setDemoPrice={setDemoPrice}
              demoModels={demoModels}
              demoColors={demoColors}
              demoCapacities={demoCapacities}
              sortedDemoModels={sortedDemoModels}
              onOpenConfig={() => setShowDemoConfigPanel(true)}
              isDarkTheme={isDarkTheme}
            />
          </div>
        </div>
      )}

      {/* 销售登记弹窗 - 全局覆盖层 */}
      {showSaleModal && (
        <div className={`fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4 ${isDarkTheme ? 'bg-black/80 backdrop-blur-sm' : 'bg-black/50'}`}>
          <div className={`rounded-t-[2rem] md:rounded-[2rem] p-6 md:p-8 max-w-lg w-full max-h-[90vh] md:max-h-[85vh] overflow-y-auto shadow-2xl transition-all ${isDarkTheme ? 'bg-[#1e293b] border border-white/10' : 'bg-white'}`}>
            <div className={`flex justify-between items-center mb-6 border-b pb-4 ${isDarkTheme ? 'border-white/10' : 'border-gray-100'}`}>
              <h3 className={`text-xl font-bold transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>{editingSaleId ? '编辑客户购买' : '登记客户购买'}</h3>
              <button onClick={closeSaleModal} className={`p-2 rounded-full transition-colors ${isDarkTheme ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}>
                <X size={24} className={isDarkTheme ? 'text-white/70' : 'text-gray-500'} />
              </button>
            </div>

            {/* 销售类型选择 - 编辑模式下禁用 */}
            <div className={`flex gap-2 mb-6 ${editingSaleId ? 'opacity-50 pointer-events-none' : ''}`}>
              <button
                onClick={() => setSaleType('new')}
                className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${saleType === 'new' ? (isDarkTheme ? 'bg-blue-500 text-black shadow-lg shadow-blue-500/30' : 'bg-blue-500 text-white') : (isDarkTheme ? 'bg-white/10 text-white/70 border border-white/20 hover:bg-white/20' : 'bg-gray-100 text-gray-600')}`}
              >
                全新机销售
              </button>
              <button
                onClick={() => setSaleType('demo')}
                className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${saleType === 'demo' ? (isDarkTheme ? 'bg-blue-500 text-black shadow-lg shadow-blue-500/30' : 'bg-blue-500 text-white') : (isDarkTheme ? 'bg-white/10 text-white/70 border border-white/20 hover:bg-white/20' : 'bg-gray-100 text-gray-600')}`}
              >
                体验机销售
              </button>
            </div>
            {editingSaleId && (
              <p className={`text-xs mb-4 -mt-2 ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>⚠️ 编辑模式下不能修改销售类型</p>
            )}

            {/* 客户信息 */}
            <div className="space-y-4 mb-6">
              <div>
                <label className={`text-xs mb-1 block ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>客户姓名</label>
                <input
                  type="text"
                  value={saleCustomerName}
                  onChange={e => setSaleCustomerName(e.target.value)}
                  className={`w-full rounded-xl px-4 py-3 text-sm outline-none border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 text-white placeholder-white/40 focus:border-blue-400' : 'bg-[#F8F7F4] border-gray-200 focus:border-blue-500'}`}
                />
              </div>
              <div>
                <label className={`text-xs mb-1 block ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>手机号码</label>
                <input
                  type="tel"
                  value={salePhone}
                  onChange={e => setSalePhone(e.target.value)}
                  className={`w-full rounded-xl px-4 py-3 text-sm outline-none border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 text-white placeholder-white/40 focus:border-blue-400' : 'bg-[#F8F7F4] border-gray-200 focus:border-blue-500'}`}
                />
              </div>
              {/* 销售价格 */}
              <div>
                <label className={`text-xs mb-1 block ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>
                  销售价格 {saleType === 'demo' && '(可修改优惠价)'}
                </label>
                <div className={`flex items-center rounded-xl px-4 border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-400/50' : 'bg-[#F8F7F4] border-gray-200 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500'}`}>
                  <span className={`font-bold mr-2 ${isDarkTheme ? 'text-blue-400' : 'text-blue-500'}`}>¥</span>
                  <input
                    type="number"
                    value={salePrice}
                    onChange={e => setSalePrice(e.target.value)}
                    className={`flex-1 bg-transparent py-3 text-sm outline-none font-medium ${isDarkTheme ? 'text-white placeholder-white/40' : 'text-gray-800 placeholder-gray-400'}`}
                  />
                </div>
              </div>
              {/* 购买时间 - 仅编辑模式显示 */}
              {editingSaleId && (
                <div>
                  <label className={`text-xs mb-1 block ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>购买时间</label>
                  <input
                    type="datetime-local"
                    value={saleDate}
                    onChange={e => setSaleDate(e.target.value)}
                    className={`w-full rounded-xl px-4 py-3 text-sm outline-none border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:border-blue-400' : 'bg-[#F8F7F4] border-gray-200 focus:border-blue-500'}`}
                  />
                </div>
              )}
            </div>

            {/* 新机销售 - 选择库存 */}
            {saleType === 'new' && (
              <div className="space-y-4 mb-6">
                <label className={`text-xs block ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>选择机型</label>
                <select
                  value={saleModel}
                  onChange={e => { setSaleModel(e.target.value); setSaleColor(''); setSaleCapacity(''); }}
                  className={`w-full rounded-xl px-4 py-3 text-sm outline-none border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:border-blue-400' : 'bg-[#F8F7F4] border-gray-200'}`}
                >
                  {iphoneModels.map(m => <option key={m} className={isDarkTheme ? 'bg-[#1e293b] text-white' : ''}>{m}</option>)}
                </select>

                {saleModel && (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      <select
                        value={saleColor}
                        onChange={e => setSaleColor(e.target.value)}
                        className={`w-full rounded-xl px-4 py-3 text-sm outline-none border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:border-blue-400' : 'bg-[#F8F7F4] border-gray-200'}`}
                      >
                        <option value="" className={isDarkTheme ? 'bg-[#1e293b]' : ''}>选择颜色</option>
                        {getModelConfig(saleModel).colors.map(c => (
                          <option key={c} value={c} className={isDarkTheme ? 'bg-[#1e293b]' : ''}>{c}</option>
                        ))}
                      </select>
                      <select
                        value={saleCapacity}
                        onChange={e => setSaleCapacity(e.target.value)}
                        className={`w-full rounded-xl px-4 py-3 text-sm outline-none border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:border-blue-400' : 'bg-[#F8F7F4] border-gray-200'}`}
                      >
                        <option value="" className={isDarkTheme ? 'bg-[#1e293b]' : ''}>选择容量</option>
                        {getModelConfig(saleModel).capacities.map(c => (
                          <option key={c} value={c} className={isDarkTheme ? 'bg-[#1e293b]' : ''}>{c}</option>
                        ))}
                      </select>
                    </div>

                    {saleColor && saleCapacity && (
                      <div className={`text-sm ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>
                        当前库存: <span className={`font-bold ${getStockQty(saleModel, saleColor, saleCapacity) > 0 ? (isDarkTheme ? 'text-green-400' : 'text-green-600') : (isDarkTheme ? 'text-red-400' : 'text-red-500')}`}>
                          {getStockQty(saleModel, saleColor, saleCapacity)}
                        </span> 台
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {/* 体验机销售 - 简化选择按钮 */}
            {saleType === 'demo' && !editingSaleId && (
              <div className="space-y-4 mb-6">
                <label className={`text-xs block ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>选择体验机</label>
                {(() => {
                  const selectedDemo = demoList.find(d => d.id === selectedDemoId);
                  return selectedDemo ? (
                    <div
                      onClick={() => setShowDemoSelector(true)}
                      className={`rounded-xl p-4 text-sm border cursor-pointer transition-all ${isDarkTheme ? 'bg-blue-500/10 border-blue-500/30 hover:bg-blue-500/20' : 'bg-blue-50 border-blue-200 hover:bg-blue-100'}`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className={isDarkTheme ? 'text-white/60' : 'text-gray-500'}>已选体验机</span>
                        <span className={`text-xs ${isDarkTheme ? 'text-blue-400' : 'text-blue-500'}`}>点击更换</span>
                      </div>
                      <div className="flex justify-between mb-1">
                        <span className={`font-semibold ${isDarkTheme ? 'text-blue-400' : 'text-blue-700'}`}>{selectedDemo.model}</span>
                      </div>
                      <div className="flex justify-between mb-1">
                        <span className={isDarkTheme ? 'text-white/70' : 'text-gray-600'}>{selectedDemo.color} {selectedDemo.capacity}</span>
                        <span className={`font-bold ${isDarkTheme ? 'text-blue-400' : 'text-blue-600'}`}>¥{selectedDemo.price.toLocaleString()}</span>
                      </div>
                      <div className={`text-xs font-mono ${isDarkTheme ? 'text-white/50' : 'text-gray-500'}`}>序列号: {selectedDemo.sn}</div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setShowDemoSelector(true)}
                      className={`w-full py-4 border-2 border-dashed rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${isDarkTheme ? 'bg-white/5 border-blue-400/50 text-blue-400 hover:bg-blue-500/10 hover:border-blue-400' : 'bg-gray-50 border-blue-300 text-blue-500 hover:bg-blue-50 hover:border-blue-400'}`}
                    >
                      <MonitorSmartphone size={20} />
                      点击选择体验机
                    </button>
                  );
                })()}
              </div>
            )}

            {/* 编辑模式下显示体验机信息（只读） */}
            {saleType === 'demo' && editingSaleId && (
              <div className="space-y-4 mb-6">
                <label className={`text-xs block ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>体验机信息</label>
                <div className={`rounded-xl p-4 text-sm border ${isDarkTheme ? 'bg-white/5 border-white/10' : 'bg-gray-50 border-gray-200'}`}>
                  <div className="flex justify-between mb-2">
                    <span className={isDarkTheme ? 'text-white/50' : 'text-gray-500'}>型号</span>
                    <span className={`font-medium ${isDarkTheme ? 'text-white' : ''}`}>{saleModel}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className={isDarkTheme ? 'text-white/50' : 'text-gray-500'}>颜色</span>
                    <span className={`font-medium ${isDarkTheme ? 'text-white' : ''}`}>{saleColor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={isDarkTheme ? 'text-white/50' : 'text-gray-500'}>容量</span>
                    <span className={`font-medium ${isDarkTheme ? 'text-white' : ''}`}>{saleCapacity}</span>
                  </div>
                </div>
                <p className={`text-xs ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>⚠️ 编辑模式下不能修改体验机信息</p>
              </div>
            )}

            {/* 备注 - 移到最后 */}
            <div className="space-y-4 mb-6">
              <div>
                <label className={`text-xs mb-1 block ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>备注</label>
                <textarea
                  value={saleNote}
                  onChange={e => setSaleNote(e.target.value)}
                  rows={2}
                  className={`w-full rounded-xl px-4 py-3 text-sm outline-none border resize-none transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 text-white placeholder-white/40 focus:border-blue-400' : 'bg-[#F8F7F4] border-gray-200 focus:border-blue-500'}`}
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={closeSaleModal}
                className={`flex-1 py-3 font-bold rounded-xl transition-colors ${isDarkTheme ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                取消
              </button>
              <button
                onClick={submitSale}
                disabled={!saleCustomerName || !salePhone || (saleType === 'new' ? (!saleColor || !saleCapacity) : (!editingSaleId && !selectedDemoId))}
                className={`flex-1 py-3 font-bold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed ${isDarkTheme ? 'bg-blue-500 text-black hover:bg-blue-400 shadow-lg shadow-blue-500/30' : 'bg-blue-500 text-white hover:bg-blue-600'}`}
              >
                {editingSaleId ? '保存修改' : '确认登记'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 体验机选择弹窗 - 全局覆盖层 */}
      {showDemoSelector && (
        <div
          className={`fixed inset-0 z-[60] flex items-center justify-center p-4 ${isDarkTheme ? 'bg-black/80 backdrop-blur-sm' : 'bg-black/70 backdrop-blur-md'}`}
          onClick={() => setShowDemoSelector(false)}
        >
          <div
            className={`rounded-[1.5rem] p-6 md:p-8 w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl transition-all ${isDarkTheme ? 'bg-[#1e293b] border border-white/10' : 'bg-white'}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* 弹窗头部 */}
            <div className={`flex justify-between items-center mb-6 border-b pb-4 ${isDarkTheme ? 'border-white/10' : 'border-gray-100'}`}>
              <div>
                <h3 className={`text-xl md:text-2xl font-bold flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
                  <MonitorSmartphone className={`${isDarkTheme ? 'text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'text-blue-500'}`} size={24} />
                  选择体验机
                </h3>
                <p className={`text-sm mt-1 ${isDarkTheme ? 'text-white/50' : 'text-gray-400'}`}>点击选择要销售的体验机</p>
              </div>
              <button
                onClick={() => setShowDemoSelector(false)}
                className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${isDarkTheme ? 'bg-white/10 text-white/70 hover:bg-white/20' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                <X size={18} />
              </button>
            </div>

            {/* 按型号分组的体验机列表 */}
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1 custom-scrollbar">
              {(() => {
                // 按型号分组体验机
                const groupedDemos = demoList.reduce((acc, demo) => {
                  if (!acc[demo.model]) {
                    acc[demo.model] = [];
                  }
                  acc[demo.model].push(demo);
                  return acc;
                }, {});

                // 按型号排序
                const sortedModels = Object.keys(groupedDemos).sort((a, b) => {
                  const weightA = getModelWeight(a);
                  const weightB = getModelWeight(b);
                  return weightB - weightA;
                });

                return sortedModels.map(model => (
                  <div key={model} className={`rounded-xl overflow-hidden ${isDarkTheme ? 'bg-white/5' : 'bg-gray-50'}`}>
                    {/* 型号标题 */}
                    <div className={`px-4 py-2 text-sm font-semibold flex items-center gap-2 ${isDarkTheme ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-700'}`}>
                      <MonitorSmartphone size={16} />
                      {model}
                      <span className={`text-xs font-normal ml-1 ${isDarkTheme ? 'text-blue-300' : 'text-blue-500'}`}>({groupedDemos[model].length}台)</span>
                    </div>
                    {/* 该型号下的体验机列表 */}
                    <div className="p-2 space-y-1">
                      {groupedDemos[model].map(demo => (
                        <div
                          key={demo.id}
                          onClick={() => {
                            setSelectedDemoId(demo.id);
                            setShowDemoSelector(false);
                          }}
                          className={`p-3 rounded-lg cursor-pointer transition-all border ${
                            selectedDemoId === demo.id
                              ? (isDarkTheme ? 'bg-blue-500/20 border-blue-400/50 shadow-[0_0_15px_rgba(59,130,246,0.2)]' : 'bg-blue-50 border-blue-300 shadow-sm')
                              : (isDarkTheme ? 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-blue-500/30' : 'bg-white border-gray-100 hover:bg-gray-50')
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className={`text-sm font-medium ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>{demo.color} {demo.capacity}</span>
                                <span className={`text-xs px-1.5 py-0.5 rounded ${isDarkTheme ? 'bg-white/10 text-white/60' : 'bg-gray-100 text-gray-600'}`}>电池{demo.battery}%</span>
                              </div>
                              <div className={`text-xs font-mono ${isDarkTheme ? 'text-white/50' : 'text-gray-500'}`}>序列号: {demo.sn}</div>
                            </div>
                            <div className="text-right">
                              <div className={`text-sm font-bold ${isDarkTheme ? 'text-blue-400' : 'text-blue-600'}`}>¥{demo.price.toLocaleString()}</div>
                              <div className={`text-[10px] ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>{demo.warranty}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ));
              })()}
            </div>

            {/* 底部操作 */}
            <div className={`flex justify-end gap-3 mt-6 pt-4 border-t ${isDarkTheme ? 'border-white/10' : 'border-gray-100'}`}>
              <button
                onClick={() => setShowDemoSelector(false)}
                className={`px-6 py-2 text-sm font-medium rounded-xl transition-colors ${isDarkTheme ? 'text-white/70 hover:text-white hover:bg-white/10' : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'}`}
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 库存录入弹窗 - 桌面端全局覆盖层 */}
      {showStockInputModal && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${isDarkTheme ? 'bg-black/80 backdrop-blur-sm' : 'bg-black/70 backdrop-blur-md'}`}
          onClick={closeStockInputModal}
        >
          <div
            className={`rounded-[1.5rem] p-6 md:p-8 w-full max-w-md shadow-2xl transition-all ${isDarkTheme ? 'bg-[#1e293b] border border-white/10' : 'bg-white'}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* 弹窗头部 */}
            <div className={`flex justify-between items-center mb-6 border-b pb-4 ${isDarkTheme ? 'border-white/10' : 'border-gray-100'}`}>
              <h3 className={`text-xl font-bold flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
                <Smartphone className={`${isDarkTheme ? 'text-cyan-400' : 'text-[#F6D048]'}`} size={24} />
                添加库存
              </h3>
              <button
                onClick={closeStockInputModal}
                className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${isDarkTheme ? 'bg-white/10 text-white/70 hover:bg-white/20' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                <X size={18} />
              </button>
            </div>

            {/* 表单内容 */}
            <div className="space-y-4 mb-6">
              {/* 型号选择 */}
              <div>
                <label className={`text-xs mb-1 block ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>型号</label>
                <select
                  value={stockInputModel}
                  onChange={e => {
                    setStockInputModel(e.target.value);
                    setStockInputColor('');
                    setStockInputCapacity('');
                  }}
                  className={`w-full rounded-xl px-4 py-3 text-sm outline-none border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:border-cyan-400' : 'bg-[#F8F7F4] border-gray-200 focus:border-[#F6D048]'}`}
                >
                  {iphoneModels.map(m => (
                    <option key={m} value={m} className={isDarkTheme ? 'bg-[#1e293b] text-white' : ''}>{m}</option>
                  ))}
                </select>
              </div>

              {/* 颜色和容量 */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`text-xs mb-1 block ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>颜色</label>
                  <select
                    value={stockInputColor}
                    onChange={e => setStockInputColor(e.target.value)}
                    className={`w-full rounded-xl px-4 py-3 text-sm outline-none border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:border-cyan-400' : 'bg-[#F8F7F4] border-gray-200 focus:border-[#F6D048]'}`}
                  >
                    <option value="" className={isDarkTheme ? 'bg-[#1e293b]' : ''}>选择颜色</option>
                    {getModelConfig(stockInputModel).colors.map(c => (
                      <option key={c} value={c} className={isDarkTheme ? 'bg-[#1e293b]' : ''}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={`text-xs mb-1 block ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>容量</label>
                  <select
                    value={stockInputCapacity}
                    onChange={e => setStockInputCapacity(e.target.value)}
                    className={`w-full rounded-xl px-4 py-3 text-sm outline-none border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 text-white focus:border-cyan-400' : 'bg-[#F8F7F4] border-gray-200 focus:border-[#F6D048]'}`}
                  >
                    <option value="" className={isDarkTheme ? 'bg-[#1e293b]' : ''}>选择容量</option>
                    {getModelConfig(stockInputModel).capacities.map(c => (
                      <option key={c} value={c} className={isDarkTheme ? 'bg-[#1e293b]' : ''}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 数量 */}
              <div>
                <label className={`text-xs mb-1 block ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>数量</label>
                <div className={`flex items-center rounded-xl px-4 border transition-all ${isDarkTheme ? 'bg-white/10 border-white/20 focus-within:border-cyan-400 focus-within:ring-1 focus-within:ring-cyan-400/50' : 'bg-[#F8F7F4] border-gray-200 focus-within:border-[#F6D048] focus-within:ring-1 focus-within:ring-[#F6D048]/50'}`}>
                  <input
                    type="number"
                    min="1"
                    value={stockInputQuantity}
                    onChange={e => setStockInputQuantity(e.target.value)}
                    className={`flex-1 bg-transparent py-3 text-sm outline-none font-medium ${isDarkTheme ? 'text-white placeholder-white/40' : 'text-gray-800 placeholder-gray-400'}`}
                  />
                  <span className={`text-sm font-medium ${isDarkTheme ? 'text-white/60' : 'text-gray-500'}`}>台</span>
                </div>
              </div>
            </div>

            {/* 底部操作按钮 */}
            <div className="flex gap-3">
              <button
                onClick={closeStockInputModal}
                className={`flex-1 py-3 font-bold rounded-xl transition-colors ${isDarkTheme ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                取消
              </button>
              <button
                onClick={submitStockInput}
                disabled={!stockInputModel || !stockInputColor || !stockInputCapacity || !stockInputQuantity || parseInt(stockInputQuantity, 10) < 1}
                className={`flex-1 py-3 font-bold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed ${isDarkTheme ? 'bg-cyan-500 text-black hover:bg-cyan-400 shadow-lg shadow-cyan-500/30' : 'bg-[#F6D048] text-black hover:bg-[#e0bb37] shadow-yellow-500/30'}`}
              >
                确认添加
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 今日售出编辑弹窗 */}
      {showTodaySalesEdit && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setShowTodaySalesEdit(false)}
        >
          <div 
            className="bg-white rounded-2xl p-6 w-full max-w-sm animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-gray-800 mb-4">编辑今日售出</h3>
            <div className="mb-4">
              <label className="text-sm text-gray-500 mb-2 block">数量（台）</label>
              <input
                type="number"
                min="0"
                value={manualTodaySales !== null ? manualTodaySales : dashboardStats.todaySales}
                onChange={(e) => setManualTodaySales(parseInt(e.target.value) || 0)}
                className="w-full bg-gray-50 rounded-xl px-4 py-3 text-2xl font-bold text-center outline-none border border-gray-200 focus:border-green-500"
              />
              <p className="text-xs text-gray-400 mt-2">
                自动统计: {dashboardStats.autoTodaySales} 台
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setManualTodaySales(null);
                  setShowTodaySalesEdit(false);
                }}
                className="flex-1 py-3 bg-gray-100 text-gray-600 font-medium rounded-xl hover:bg-gray-200 transition-colors"
              >
                恢复自动
              </button>
              <button
                onClick={() => setShowTodaySalesEdit(false)}
                className="flex-1 py-3 bg-green-500 text-white font-medium rounded-xl hover:bg-green-600 transition-colors"
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
