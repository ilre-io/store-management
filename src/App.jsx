import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Home, Package, Users, Sparkles, Plus, CheckCircle2, Smartphone, Search, TrendingUp, AlertCircle, Phone, ArrowDownToLine, ArrowUpRight, ArrowLeft, MonitorSmartphone, Battery, ShieldCheck, Tag, Trash2, Download, Upload, Settings, X, Edit, Moon, Sun } from 'lucide-react';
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
  const deleteModel = (model) => {
    if (confirm(`确定要删除型号 "${model}" 吗？\n\n注意：该型号的所有库存数据也会被删除！`)) {
      // 删除该型号的所有库存
      const stocks = LocalDB.get(DB_KEYS.STOCK).filter(s => s.model !== model);
      LocalDB.set(DB_KEYS.STOCK, stocks);
      setStockList(stocks);
      
      // 删除型号
      const newModels = iphoneModels.filter(m => m !== model);
      setIphoneModels(newModels);
      saveConfig(newModels, null, null);
      
      if (inventoryFilter === model) setInventoryFilter('全部');
      showToast('🗑️ 型号已删除');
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
  const deleteColor = (color) => {
    if (confirm(`确定要删除颜色 "${color}" 吗？\n\n注意：该颜色的所有库存数据也会被删除！`)) {
      // 删除该颜色的所有库存
      const stocks = LocalDB.get(DB_KEYS.STOCK).filter(s => s.color !== color);
      LocalDB.set(DB_KEYS.STOCK, stocks);
      setStockList(stocks);
      
      const newColors = iphoneColors.filter(c => c !== color);
      setIphoneColors(newColors);
      saveConfig(null, newColors, null);
      showToast('🗑️ 颜色已删除');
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
  const deleteCapacity = (capacity) => {
    if (confirm(`确定要删除容量 "${capacity}" 吗？\n\n注意：该容量的所有库存数据也会被删除！`)) {
      // 删除该容量的所有库存
      const stocks = LocalDB.get(DB_KEYS.STOCK).filter(s => s.capacity !== capacity);
      LocalDB.set(DB_KEYS.STOCK, stocks);
      setStockList(stocks);
      
      const newCapacities = iphoneCapacities.filter(c => c !== capacity);
      setIphoneCapacities(newCapacities);
      saveConfig(null, null, newCapacities);
      showToast('🗑️ 容量已删除');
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
            model: editingStock.model,
            color: editingStock.color,
            capacity: editingStock.capacity,
            quantity: addedQty,
            note: '库存调整入库'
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
    
    // 全部页面 - 型号卡片网格，点击跳转详情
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
          
          {/* 型号卡片网格 - 手机端2列，电脑端4列 */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {displayModels.map((model) => {
              const totalQty = stockList
                .filter(s => s.model === model)
                .reduce((sum, s) => sum + s.quantity, 0);
              
              return (
                <div 
                  key={model} 
                  onClick={() => setInventoryFilter(model)}
                  className={`rounded-2xl md:rounded-3xl p-5 md:p-6 shadow-md hover:shadow-xl hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer group min-h-[160px] md:min-h-[180px] border ${isDarkTheme ? 'bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10' : 'bg-white border-gray-100'}`}
                >
                  {/* 内容 */}
                  <div className="flex flex-col items-center justify-center h-full">
                    {/* 手机图标 + 型号 */}
                    <div className="flex flex-col items-center mb-3 md:mb-4">
                      <Smartphone size={32} className={`mb-2 md:w-9 md:h-9 transition-colors ${isDarkTheme ? 'text-cyan-400' : 'text-[#F6D048]'}`} />
                      <span className={`text-base md:text-lg font-bold text-center leading-tight transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
                        {model.replace('iPhone ', '')}
                      </span>
                    </div>
                    
                    {/* 库存数量 */}
                    <div className="flex items-baseline gap-1.5">
                      <span className={`text-4xl md:text-5xl font-black transition-colors ${isDarkTheme ? 'text-cyan-400' : 'text-[#F6D048]'}`}>
                        {totalQty}
                      </span>
                      <span className={`text-sm md:text-base font-medium transition-colors ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>台</span>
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

    // 第一级：按型号分类的卡片视图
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

    // 获取选中体验机的信息
    const selectedDemo = demoList.find(d => d.id === selectedDemoId);
    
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
    
    // 关闭弹窗时重置状态
    const closeSaleModal = () => {
      setShowSaleModal(false);
      setEditingSaleId(null);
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
    
    // 提交销售登记
    const submitSale = () => {
      const success = handleSaleSubmit({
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

    // 第一级：显示全新机和体验机两大分类卡片
    const newTotalCount = newSales.length;
    const newTotalValue = newSales.reduce((sum, s) => sum + (s.price || 0), 0);
    const demoTotalCount = demoSales.length;
    const demoTotalValue = demoSales.reduce((sum, s) => sum + (s.price || 0), 0);
    
    return (
      <div className={`flex-1 flex flex-col gap-3 md:gap-4 animate-in fade-in duration-500 ${isDarkTheme ? 'bg-[#121921]' : 'bg-[#EBE9E0]'}`}>
        {/* 标题栏 - 录入按钮在右上角 */}
        <div className="flex justify-between items-center">
          <h2 className={`text-lg md:text-xl font-bold flex items-center gap-2 transition-colors ${isDarkTheme ? 'text-white' : 'text-[#1A1A1A]'}`}>
            <Users className={`${isDarkTheme ? 'text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'text-blue-500'}`} size={24} />
            客户购买记录
          </h2>
          <button 
            onClick={() => setShowSaleModal(true)}
            className={`w-10 h-10 md:w-11 md:h-11 flex items-center justify-center rounded-full text-sm font-medium transition-all mobile-btn shadow-lg hover:shadow-xl hover:scale-105 ${isDarkTheme ? 'bg-blue-500 text-black shadow-blue-500/40 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]' : 'bg-blue-500 text-white hover:bg-blue-600 shadow-blue-500/30'}`}
            title="登记购买"
          >
            <Plus size={20} className="flex-shrink-0" />
          </button>
        </div>

        {/* 两大分类卡片 */}
        <div className="flex-1 overflow-y-auto custom-scrollbar -mx-2 px-2">
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            
            {/* 全新机销售卡片 */}
            <div 
              onClick={() => setSelectedSaleTypeView('全新机')}
              className={`rounded-3xl p-6 md:p-8 shadow-md hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer group min-h-[200px] md:min-h-[260px] flex flex-col justify-between border ${isDarkTheme ? 'bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10 hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]' : 'bg-white border-gray-100 hover:shadow-xl'}`}
            >
              <div>
                {/* 图标和标签 */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center ${isDarkTheme ? 'bg-blue-500/20' : 'bg-blue-50'}`}>
                    <Users size={28} className={`md:w-8 md:h-8 ${isDarkTheme ? 'text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'text-blue-500'}`} />
                  </div>
                  <span className={`text-lg md:text-xl font-bold transition-colors ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>全新机销售</span>
                </div>
                
                {/* 总数量 */}
                <div className="flex items-baseline gap-2 mb-2">
                  <span className={`text-5xl md:text-6xl font-black transition-colors ${isDarkTheme ? 'text-blue-400 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'text-blue-600'}`}>
                    {newTotalCount}
                  </span>
                  <span className={`text-base md:text-lg font-medium ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>台</span>
                </div>
              </div>
              
              {/* 成交额 */}
              <div className={`pt-4 border-t ${isDarkTheme ? 'border-white/10' : 'border-gray-100'}`}>
                <p className={`text-sm mb-1 ${isDarkTheme ? 'text-white/50' : 'text-gray-500'}`}>总成交额</p>
                <p className={`text-xl md:text-2xl font-bold ${isDarkTheme ? 'text-blue-400' : 'text-blue-500'}`}>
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
              className={`rounded-3xl p-6 md:p-8 shadow-md hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer group min-h-[200px] md:min-h-[260px] flex flex-col justify-between border ${isDarkTheme ? 'bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10 hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]' : 'bg-white border-gray-100 hover:shadow-xl'}`}
            >
              <div>
                {/* 图标和标签 */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center ${isDarkTheme ? 'bg-blue-500/20' : 'bg-blue-50'}`}>
                    <MonitorSmartphone size={28} className={`md:w-8 md:h-8 ${isDarkTheme ? 'text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'text-blue-500'}`} />
                  </div>
                  <span className={`text-lg md:text-xl font-bold transition-colors ${isDarkTheme ? 'text-white' : 'text-gray-800'}`}>体验机销售</span>
                </div>
                
                {/* 总数量 */}
                <div className="flex items-baseline gap-2 mb-2">
                  <span className={`text-5xl md:text-6xl font-black transition-colors ${isDarkTheme ? 'text-blue-400 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'text-blue-600'}`}>
                    {demoTotalCount}
                  </span>
                  <span className={`text-base md:text-lg font-medium ${isDarkTheme ? 'text-white/40' : 'text-gray-400'}`}>台</span>
                </div>
              </div>
              
              {/* 成交额 */}
              <div className={`pt-4 border-t ${isDarkTheme ? 'border-white/10' : 'border-gray-100'}`}>
                <p className={`text-sm mb-1 ${isDarkTheme ? 'text-white/50' : 'text-gray-500'}`}>总成交额</p>
                <p className={`text-xl md:text-2xl font-bold ${isDarkTheme ? 'text-blue-400' : 'text-blue-500'}`}>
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
        
        {/* 销售登记弹窗 */}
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
                    onChange={e => {setSaleModel(e.target.value); setSaleColor(''); setSaleCapacity('');}}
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
                  
                  {selectedDemo ? (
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
                  )}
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
        
        {/* 体验机选择弹窗 */}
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

  return (
    <div className={`min-h-screen font-sans flex flex-col md:flex-row p-2 md:p-4 lg:p-6 gap-6 pb-20 md:pb-2 transition-all duration-500 ${isDarkTheme ? 'bg-[#121921] text-white' : 'bg-[#EBE9E0] text-[#2D2D2D]'}`}>
      {toast && <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full shadow-xl flex items-center gap-2 animate-bounce transition-all ${isDarkTheme ? 'bg-white/10 backdrop-blur-md text-white border border-white/20' : 'bg-[#2D2D2D] text-white'}`}>{toast}</div>}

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
