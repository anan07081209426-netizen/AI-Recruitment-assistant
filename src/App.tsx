/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Home, 
  UserRound, 
  Users, 
  Settings, 
  SortAsc, 
  MessageSquare, 
  HelpCircle, 
  ChevronDown, 
  FileText, 
  MessageCircle, 
  Phone, 
  Trash2, 
  Plus, 
  CheckCircle2,
  Search,
  UserCheck,
  Info,
  RotateCcw,
  X,
  Minus
} from 'lucide-react';
import { motion, AnimatePresence, Reorder } from 'motion/react';

const SidebarIcon = ({ icon: Icon, active = false }: { icon: any, active?: boolean }) => (
  <div className={`p-2 cursor-pointer transition-all duration-200 ${active ? 'bg-black/10 rounded-lg' : 'hover:bg-black/5 rounded-lg'}`}>
    <Icon className="w-6 h-6 text-gray-700" />
  </div>
);

export default function App() {
  const [searchTarget, setSearchTarget] = useState<'resume' | 'wechat' | 'mobile'>('resume');
  const [enabledSecondaryTargets, setEnabledSecondaryTargets] = useState<string[]>(['mobile', 'wechat']);
  const [timeMode, setTimeMode] = useState<'duration' | 'custom'>('custom');
  const [runDuration, setRunDuration] = useState<number>(60);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [isTargetedDrawerOpen, setIsTargetedDrawerOpen] = useState(false);
  const [secondaryTargets, setSecondaryTargets] = useState({
    resume: [
      { id: 'wechat', label: '交换微信号', icon: MessageCircle, color: 'text-emerald-500', bg: 'bg-emerald-50' },
      { id: 'mobile', label: '交换手机号', icon: Phone, color: 'text-blue-500', bg: 'bg-blue-50' }
    ],
    wechat: [
      { id: 'resume', label: '交换简历', icon: FileText, color: 'text-blue-500', bg: 'bg-blue-50' },
      { id: 'mobile', label: '交换手机号', icon: Phone, color: 'text-blue-500', bg: 'bg-blue-50' }
    ],
    mobile: [
      { id: 'resume', label: '交换简历', icon: FileText, color: 'text-blue-500', bg: 'bg-blue-50' },
      { id: 'wechat', label: '交换微信号', icon: MessageCircle, color: 'text-emerald-500', bg: 'bg-emerald-50' }
    ]
  });
  
  type ReplyMode = 'ai' | 'none' | 'template';
  
  const [autoReplyRules, setAutoReplyRules] = useState([
    { 
      id: 'resume', 
      label: '简历寻访', 
      icon: FileText, 
      color: 'text-[#f9d86c]', 
      bg: 'bg-amber-50',
      scenarios: [
        { id: 'received', label: '收到简历', mode: 'none' as ReplyMode, text: '您好，您的简历已收到，我会尽快查看并给您回复。' },
        { id: 'not_received', label: '未收到简历', mode: 'none' as ReplyMode, text: '很抱歉，目前由于职位匹配度原因，暂时无法推进。' }
      ]
    },
    { 
      id: 'wechat', 
      label: '交换微信', 
      icon: MessageCircle, 
      color: 'text-emerald-500', 
      bg: 'bg-emerald-50',
      scenarios: [
        { id: 'success', label: '交换成功', mode: 'ai' as ReplyMode, text: '很高兴能交换微信，我们可以进一步沟通职位详情。' },
        { id: 'failed', label: '未交换成功', mode: 'none' as ReplyMode, text: '没关系，如果您之后感兴趣可以随时联系我。' }
      ]
    },
    { 
      id: 'mobile', 
      label: '交换手机', 
      icon: Phone, 
      color: 'text-blue-500', 
      bg: 'bg-blue-50',
      scenarios: [
        { id: 'success', label: '交换成功', mode: 'ai' as ReplyMode, text: '手机号已收到，我会稍后给您致电，请保持通话畅通。' },
        { id: 'failed', label: '未交换成功', mode: 'none' as ReplyMode, text: '好的，那我们先通过平台进行沟通。' }
      ]
    }
  ]);

  const updateScenarioMode = (ruleId: string, scenarioId: string, mode: ReplyMode) => {
    setAutoReplyRules(prev => prev.map(rule => 
      rule.id === ruleId 
        ? { 
            ...rule, 
            scenarios: rule.scenarios.map(s => s.id === scenarioId ? { ...s, mode } : s) 
          } 
        : rule
    ));
  };

  const updateScenarioText = (ruleId: string, scenarioId: string, text: string) => {
    setAutoReplyRules(prev => prev.map(rule => 
      rule.id === ruleId 
        ? { 
            ...rule, 
            scenarios: rule.scenarios.map(s => s.id === scenarioId ? { ...s, text } : s) 
          } 
        : rule
    ));
  };

  const toggleSecondaryTarget = (id: string) => {
    setEnabledSecondaryTargets(prev => 
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  const updateSecondaryTargetsOrder = (target: 'resume' | 'wechat' | 'mobile', newOrder: any[]) => {
    setSecondaryTargets(prev => ({
      ...prev,
      [target]: newOrder
    }));
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#f5f7fa] font-sans text-gray-800">
      <AnimatePresence>
        {isFilterDrawerOpen && (
          <FilterDrawer onClose={() => setIsFilterDrawerOpen(false)} />
        )}
        {isTargetedDrawerOpen && (
          <TargetedDrawer onClose={() => setIsTargetedDrawerOpen(false)} />
        )}
      </AnimatePresence>
      {/* Left Navigation Bar */}
      <aside className="w-16 bg-[#f9d86c] flex flex-col items-center py-6 flex-shrink-0 shadow-lg z-20">
        <div className="mb-10">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
            <Home className="w-6 h-6 text-[#f9d86c]" />
          </div>
        </div>
        <nav className="flex flex-col gap-8 w-full items-center">
          <SidebarIcon icon={UserRound} active />
          <SidebarIcon icon={Users} />
        </nav>
        <div className="mt-auto">
          <SidebarIcon icon={Settings} />
        </div>
      </aside>

      {/* Sidebar History */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col overflow-hidden shadow-sm z-10">
        <div className="p-4 flex items-center justify-between border-b border-gray-100">
          <span className="text-sm font-semibold text-gray-600">历史任务</span>
          <SortAsc className="w-4 h-4 text-gray-400 cursor-pointer hover:text-gray-600" />
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-8 opacity-60">
          <div className="w-32 h-32 mb-4 bg-gray-50 rounded-full flex items-center justify-center">
            <Search className="w-16 h-16 text-gray-200" />
          </div>
          <p className="text-xs text-gray-400 font-medium">暂无任务</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-14 bg-white flex items-center justify-end px-8 gap-6 border-b border-gray-100 shadow-sm z-10">
          <div className="flex items-center gap-6">
            <button className="text-xs font-medium text-gray-500 hover:text-gray-800 transition-colors">联系客服</button>
            <button className="text-xs font-medium text-gray-500 hover:text-gray-800 transition-colors">帮助中心</button>
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="w-8 h-8 bg-[#f9d86c] rounded-full flex items-center justify-center text-white shadow-sm group-hover:shadow-md transition-all">
                <UserRound className="w-4 h-4" />
              </div>
              <span className="text-sm font-semibold text-gray-700">天途打工人</span>
              <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 bg-[#f0f2f5]">
          <div className="max-w-5xl mx-auto bg-white rounded-2xl min-h-full p-10 shadow-xl border border-gray-100">
            <h1 className="text-2xl font-bold text-gray-900 mb-10">开启AI招聘助手</h1>

            {/* Steps */}
            <div className="bg-gray-50 rounded-2xl p-6 flex items-center justify-center gap-16 mb-10 border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center text-xs font-bold">1</div>
                <span className="text-sm font-medium text-gray-500">账号授权</span>
              </div>
              <div className="w-24 h-[2px] bg-gray-200"></div>
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-[#f9d86c] text-white flex items-center justify-center text-xs font-bold shadow-sm">2</div>
                <span className="text-sm font-bold text-gray-800">设置寻访规则</span>
              </div>
            </div>

            {/* User Stats Info */}
            <div className="bg-gray-50 rounded-2xl p-8 mb-8 flex flex-wrap gap-y-8 border border-gray-100">
              <div className="w-full md:w-1/3 flex items-center gap-5">
                <div className="relative">
                  <img 
                    alt="Avatar" 
                    className="w-16 h-16 rounded-full border-4 border-white shadow-md object-cover" 
                    src="https://picsum.photos/seed/recruiter/200/200"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-gray-900">李女士</span>
                    <span className="text-[10px] font-bold bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full uppercase tracking-wider">招聘专员</span>
                  </div>
                  <p className="text-xs font-medium text-gray-400 mt-1">上海能良科技有限公司</p>
                </div>
              </div>
              <div className="w-1/2 md:w-1/3 flex flex-col items-center justify-center border-x border-gray-200">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">今日打招呼权益</span>
                <span className="text-2xl font-black text-gray-800">62/138</span>
                <span className="text-[10px] font-medium text-gray-400 mt-1">已消耗 / 剩余</span>
              </div>
              <div className="w-1/2 md:w-1/3 flex flex-col items-center justify-center">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">今日设置权益</span>
                <span className="text-2xl font-black text-gray-800">62/138</span>
                <span className="text-[10px] font-medium text-gray-400 mt-1">已消耗 / 剩余</span>
              </div>
            </div>

            {/* Basic Settings */}
            <div className="bg-gray-50 rounded-2xl p-8 mb-10 space-y-6 border border-gray-100">
              <div className="flex items-center gap-10">
                <label className="text-xs font-bold text-gray-500 w-24 uppercase tracking-wider">寻访时间：</label>
                <div className="flex items-center gap-6">
                  <label className="flex items-center gap-2.5 cursor-pointer group">
                    <input 
                      className="w-4 h-4 text-[#f9d86c] focus:ring-[#f9d86c] border-gray-300 transition-all" 
                      name="time_mode" 
                      type="radio" 
                      checked={timeMode === 'duration'}
                      onChange={() => setTimeMode('duration')}
                    />
                    <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900">按运行时长</span>
                  </label>
                  <label className="flex items-center gap-2.5 cursor-pointer group">
                    <input 
                      className="w-4 h-4 text-[#f9d86c] focus:ring-[#f9d86c] border-gray-300 transition-all" 
                      name="time_mode" 
                      type="radio" 
                      checked={timeMode === 'custom'}
                      onChange={() => setTimeMode('custom')}
                    />
                    <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900">自定义时间</span>
                  </label>

                  {timeMode === 'duration' && (
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-2 ml-4"
                    >
                      <input 
                        type="number" 
                        min="1" 
                        max="180"
                        value={runDuration}
                        onChange={(e) => {
                          const val = parseInt(e.target.value);
                          if (isNaN(val)) setRunDuration(0);
                          else setRunDuration(Math.min(180, Math.max(0, val)));
                        }}
                        className="w-20 text-sm font-bold border-gray-200 rounded-xl px-3 py-1.5 focus:ring-2 focus:ring-[#f9d86c] focus:border-transparent"
                      />
                      <span className="text-xs font-bold text-gray-400">分钟</span>
                      <span className="text-[10px] text-gray-300 ml-2">(最长180分钟)</span>
                    </motion.div>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-10">
                <label className="text-xs font-bold text-gray-500 w-24 uppercase tracking-wider">起止时间：</label>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <select className="text-sm font-medium border-gray-200 rounded-xl px-4 py-2 bg-white shadow-sm focus:ring-2 focus:ring-[#f9d86c] focus:border-transparent appearance-none pr-10">
                      <option>每日</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                  <div className="relative">
                    <select className="text-sm font-medium border-gray-200 rounded-xl px-4 py-2 bg-white shadow-sm focus:ring-2 focus:ring-[#f9d86c] focus:border-transparent appearance-none pr-10">
                      <option>开始时间</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                  <span className="text-gray-300 font-bold">~</span>
                  <div className="relative">
                    <select className="text-sm font-medium border-gray-200 rounded-xl px-4 py-2 bg-white shadow-sm focus:ring-2 focus:ring-[#f9d86c] focus:border-transparent appearance-none pr-10">
                      <option>结束时间</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                <div className="flex flex-col gap-3">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">消耗打招呼次数：</label>
                  <div className="flex items-center gap-4">
                    <input 
                      className="text-sm font-medium border-gray-200 rounded-xl px-4 py-2.5 w-full bg-white shadow-sm focus:ring-2 focus:ring-[#f9d86c] focus:border-transparent placeholder:text-gray-300" 
                      placeholder="请输入打招呼上限次数" 
                      type="text" 
                    />
                    <label className="flex items-center gap-2 cursor-pointer group flex-shrink-0">
                      <input className="w-4 h-4 text-[#f9d86c] focus:ring-[#f9d86c] border-gray-300" name="limit_hello" type="radio" />
                      <span className="text-sm font-medium text-gray-500 group-hover:text-gray-900">不限</span>
                    </label>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">消耗设置简历次数：</label>
                  <div className="flex items-center gap-4">
                    <input 
                      className="text-sm font-medium border-gray-200 rounded-xl px-4 py-2.5 w-full bg-white shadow-sm focus:ring-2 focus:ring-[#f9d86c] focus:border-transparent placeholder:text-gray-300" 
                      placeholder="请输入设置简历上限次数" 
                      type="text" 
                    />
                    <label className="flex items-center gap-2 cursor-pointer group flex-shrink-0">
                      <input className="w-4 h-4 text-[#f9d86c] focus:ring-[#f9d86c] border-gray-300" name="limit_view" type="radio" />
                      <span className="text-sm font-medium text-gray-500 group-hover:text-gray-900">不限</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>



            {/* Search Purpose Section */}
            <div className="space-y-8">
              <div className="flex flex-col gap-5">
                <h2 className="text-xl font-black text-gray-900">寻访目的</h2>
                <div className="flex flex-col gap-4">
                  <p className="text-xs font-medium text-gray-400 leading-relaxed">AI将根据您选择的首要寻访目标，优先分配寻访资源并优化执行路径</p>
                  <div className="flex p-1.5 bg-gray-100 rounded-2xl w-fit shadow-inner">
                    <button 
                      onClick={() => setSearchTarget('resume')}
                      className={`px-6 py-2.5 text-xs font-bold rounded-xl transition-all flex items-center gap-2.5 ${searchTarget === 'resume' ? 'bg-white text-gray-900 shadow-md scale-[1.02]' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                      <FileText className={`w-4 h-4 ${searchTarget === 'resume' ? 'text-[#f9d86c]' : ''}`} />
                      以收到简历为主
                    </button>
                    <button 
                      onClick={() => setSearchTarget('wechat')}
                      className={`px-6 py-2.5 text-xs font-bold rounded-xl transition-all flex items-center gap-2.5 ${searchTarget === 'wechat' ? 'bg-white text-gray-900 shadow-md scale-[1.02]' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                      <MessageCircle className={`w-4 h-4 ${searchTarget === 'wechat' ? 'text-emerald-500' : ''}`} />
                      以收到微信为主
                    </button>
                    <button 
                      onClick={() => setSearchTarget('mobile')}
                      className={`px-6 py-2.5 text-xs font-bold rounded-xl transition-all flex items-center gap-2.5 ${searchTarget === 'mobile' ? 'bg-white text-gray-900 shadow-md scale-[1.02]' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                      <Phone className={`w-4 h-4 ${searchTarget === 'mobile' ? 'text-blue-500' : ''}`} />
                      以收到手机号为主
                    </button>
                  </div>
                </div>
              </div>

              {/* Search Items Cards - Conditional Display */}
              <div className="min-h-[300px] relative">
                <AnimatePresence mode="wait">
                  {searchTarget === 'resume' && (
                    <motion.div 
                      key="resume-card"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.2 }}
                      className="bg-white border-2 border-[#f9d86c] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all relative group"
                    >
                      <div className="absolute top-0 right-0 bg-[#f9d86c] text-white text-[10px] px-4 py-1.5 font-black rounded-bl-2xl uppercase tracking-widest shadow-sm z-10">
                        当前首要目标
                      </div>
                      <div className="px-6 py-4 border-b bg-[#fffbeb] border-[#fef08a] flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-blue-500" />
                          <span className="text-sm font-black text-gray-800 tracking-wider">寻访简历</span>
                          <span className="text-red-500 font-bold ml-1">*</span>
                        </div>
                        <button className="text-gray-300 hover:text-red-500 transition-colors p-1.5 hover:bg-red-50 rounded-lg">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="p-8 space-y-8">
                        <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                          <div className="relative w-full max-w-md">
                            <select className="w-full text-sm font-bold border-gray-200 rounded-2xl py-3.5 pl-5 pr-12 appearance-none bg-white shadow-sm focus:ring-2 focus:ring-[#f9d86c] focus:border-transparent">
                              <option>校招管培生</option>
                            </select>
                            <ChevronDown className="absolute right-4 top-4 w-5 h-5 text-gray-400 pointer-events-none" />
                          </div>
                          <div className="flex flex-wrap gap-3">
                            {['设置筛选条件', '设置定向要求', '职位其他说明'].map((text) => (
                              <button 
                                key={text} 
                                onClick={() => {
                                  if (text === '设置筛选条件') setIsFilterDrawerOpen(true);
                                  if (text === '设置定向要求') setIsTargetedDrawerOpen(true);
                                }}
                                className="flex items-center gap-2 px-4 py-2.5 bg-[#fffbeb] border border-[#fef08a] text-[#a16207] rounded-xl text-xs font-bold hover:bg-[#fef9c3] transition-all shadow-sm hover:shadow-md"
                              >
                                <UserCheck className="w-3.5 h-3.5" />
                                {text}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Secondary Targets */}
                        <div className="pt-8 border-t border-gray-100">
                          <div className="flex items-center justify-between mb-6">
                            <label className="block text-xs font-black text-gray-500 uppercase tracking-widest">
                              次要目标
                            </label>
                            <span className="text-[10px] text-gray-400 font-medium bg-gray-50 px-2 py-1 rounded-md">拖动可排序</span>
                          </div>
                          <Reorder.Group 
                            axis="y" 
                            values={secondaryTargets.resume} 
                            onReorder={(newOrder) => updateSecondaryTargetsOrder('resume', newOrder)}
                            className="space-y-3"
                          >
                            {secondaryTargets.resume.map((item) => {
                              const isEnabled = enabledSecondaryTargets.includes(item.id);
                              return (
                                <Reorder.Item 
                                  key={item.id} 
                                  value={item}
                                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${isEnabled ? 'bg-gray-50 border-gray-100 group hover:border-[#f9d86c]' : 'bg-gray-50/50 border-gray-100 opacity-60'}`}
                                >
                                  <div className="flex items-center gap-3">
                                    <input 
                                      type="checkbox" 
                                      checked={isEnabled}
                                      onChange={() => toggleSecondaryTarget(item.id)}
                                      className="w-4 h-4 text-[#f9d86c] focus:ring-[#f9d86c] border-gray-300 rounded cursor-pointer"
                                    />
                                    <div className={`cursor-grab active:cursor-grabbing p-1 text-gray-300 hover:text-gray-500 ${!isEnabled && 'pointer-events-none'}`}>
                                      <div className="flex flex-col gap-0.5">
                                        <div className="w-4 h-0.5 bg-current rounded-full"></div>
                                        <div className="w-4 h-0.5 bg-current rounded-full"></div>
                                        <div className="w-4 h-0.5 bg-current rounded-full"></div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className={`w-10 h-10 ${item.bg} rounded-xl flex items-center justify-center ${item.color}`}>
                                    <item.icon className="w-5 h-5" />
                                  </div>
                                  <div className="flex-1 flex items-center gap-4">
                                    <span className={`text-sm font-bold ${isEnabled ? 'text-gray-700' : 'text-gray-400'}`}>{item.label}</span>
                                  </div>
                                  <div className={`flex items-center gap-6 ${!isEnabled && 'pointer-events-none opacity-0'}`}>
                                    {/* Right side space reserved for alignment or future actions */}
                                  </div>
                                </Reorder.Item>
                              );
                            })}
                          </Reorder.Group>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {searchTarget === 'wechat' && (
                    <motion.div 
                      key="wechat-card"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.2 }}
                      className="bg-white border-2 border-[#f9d86c] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all relative group"
                    >
                      <div className="absolute top-0 right-0 bg-[#f9d86c] text-white text-[10px] px-4 py-1.5 font-black rounded-bl-2xl uppercase tracking-widest shadow-sm z-10">
                        当前首要目标
                      </div>
                      <div className="px-6 py-4 border-b bg-[#fffbeb] border-[#fef08a] flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <MessageCircle className="w-5 h-5 text-emerald-500" />
                          <span className="text-sm font-black text-gray-800 tracking-wider">寻访微信</span>
                          <span className="text-red-500 font-bold ml-1">*</span>
                        </div>
                        <button className="text-gray-300 hover:text-red-500 transition-colors p-1.5 hover:bg-red-50 rounded-lg">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="p-8 space-y-8">
                        <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                          <div className="relative w-full max-w-md">
                            <select className="w-full text-sm font-bold border-gray-200 rounded-2xl py-3.5 pl-5 pr-12 appearance-none bg-white shadow-sm focus:ring-2 focus:ring-[#f9d86c] focus:border-transparent">
                              <option>请选择职位</option>
                            </select>
                            <ChevronDown className="absolute right-4 top-4 w-5 h-5 text-gray-400 pointer-events-none" />
                          </div>
                          <div className="flex flex-wrap gap-3">
                            {['设置筛选条件', '设置定向要求', '职位其他说明'].map((text) => (
                              <button 
                                key={text} 
                                onClick={() => {
                                  if (text === '设置筛选条件') setIsFilterDrawerOpen(true);
                                  if (text === '设置定向要求') setIsTargetedDrawerOpen(true);
                                }}
                                className="flex items-center gap-2 px-4 py-2.5 bg-[#fffbeb] border border-[#fef08a] text-[#a16207] rounded-xl text-xs font-bold hover:bg-[#fef9c3] transition-all shadow-sm hover:shadow-md"
                              >
                                <UserCheck className="w-3.5 h-3.5" />
                                {text}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Secondary Targets */}
                        <div className="pt-8 border-t border-gray-100">
                          <div className="flex items-center justify-between mb-6">
                            <label className="block text-xs font-black text-gray-500 uppercase tracking-widest">
                              次要目标
                            </label>
                            <span className="text-[10px] text-gray-400 font-medium bg-gray-50 px-2 py-1 rounded-md">拖动可排序</span>
                          </div>
                          <Reorder.Group 
                            axis="y" 
                            values={secondaryTargets.wechat} 
                            onReorder={(newOrder) => updateSecondaryTargetsOrder('wechat', newOrder)}
                            className="space-y-3"
                          >
                            {secondaryTargets.wechat.map((item) => {
                              const isEnabled = enabledSecondaryTargets.includes(item.id);
                              return (
                                <Reorder.Item 
                                  key={item.id} 
                                  value={item}
                                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${isEnabled ? 'bg-gray-50 border-gray-100 group hover:border-[#f9d86c]' : 'bg-gray-50/50 border-gray-100 opacity-60'}`}
                                >
                                  <div className="flex items-center gap-3">
                                    <input 
                                      type="checkbox" 
                                      checked={isEnabled}
                                      onChange={() => toggleSecondaryTarget(item.id)}
                                      className="w-4 h-4 text-[#f9d86c] focus:ring-[#f9d86c] border-gray-300 rounded cursor-pointer"
                                    />
                                    <div className={`cursor-grab active:cursor-grabbing p-1 text-gray-300 hover:text-gray-500 ${!isEnabled && 'pointer-events-none'}`}>
                                      <div className="flex flex-col gap-0.5">
                                        <div className="w-4 h-0.5 bg-current rounded-full"></div>
                                        <div className="w-4 h-0.5 bg-current rounded-full"></div>
                                        <div className="w-4 h-0.5 bg-current rounded-full"></div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className={`w-10 h-10 ${item.bg} rounded-xl flex items-center justify-center ${item.color}`}>
                                    <item.icon className="w-5 h-5" />
                                  </div>
                                  <div className="flex-1 flex items-center gap-4">
                                    <span className={`text-sm font-bold ${isEnabled ? 'text-gray-700' : 'text-gray-400'}`}>{item.label}</span>
                                  </div>
                                  <div className={`flex items-center gap-6 ${!isEnabled && 'pointer-events-none opacity-0'}`}>
                                  </div>
                                </Reorder.Item>
                              );
                            })}
                          </Reorder.Group>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {searchTarget === 'mobile' && (
                    <motion.div 
                      key="mobile-card"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.2 }}
                      className="bg-white border-2 border-[#f9d86c] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all relative group"
                    >
                      <div className="absolute top-0 right-0 bg-[#f9d86c] text-white text-[10px] px-4 py-1.5 font-black rounded-bl-2xl uppercase tracking-widest shadow-sm z-10">
                        当前首要目标
                      </div>
                      <div className="px-6 py-4 border-b bg-[#fffbeb] border-[#fef08a] flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Phone className="w-5 h-5 text-blue-500" />
                          <span className="text-sm font-black text-gray-800 tracking-wider">寻访手机号</span>
                          <span className="text-red-500 font-bold ml-1">*</span>
                        </div>
                        <button className="text-gray-300 hover:text-red-500 transition-colors p-1.5 hover:bg-red-50 rounded-lg">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="p-8 space-y-8">
                        <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                          <div className="relative w-full max-w-md">
                            <select className="w-full text-sm font-bold border-gray-200 rounded-2xl py-3.5 pl-5 pr-12 appearance-none bg-white shadow-sm focus:ring-2 focus:ring-[#f9d86c] focus:border-transparent">
                              <option>请选择职位</option>
                            </select>
                            <ChevronDown className="absolute right-4 top-4 w-5 h-5 text-gray-400 pointer-events-none" />
                          </div>
                          <div className="flex flex-wrap gap-3">
                            {['设置筛选条件', '设置定向要求', '职位其他说明'].map((text) => (
                              <button 
                                key={text} 
                                onClick={() => {
                                  if (text === '设置筛选条件') setIsFilterDrawerOpen(true);
                                  if (text === '设置定向要求') setIsTargetedDrawerOpen(true);
                                }}
                                className="flex items-center gap-2 px-4 py-2.5 bg-[#fffbeb] border border-[#fef08a] text-[#a16207] rounded-xl text-xs font-bold hover:bg-[#fef9c3] transition-all shadow-sm hover:shadow-md"
                              >
                                <UserCheck className="w-3.5 h-3.5" />
                                {text}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Secondary Targets */}
                        <div className="pt-8 border-t border-gray-100">
                          <div className="flex items-center justify-between mb-6">
                            <label className="block text-xs font-black text-gray-500 uppercase tracking-widest">
                              次要目标
                            </label>
                            <span className="text-[10px] text-gray-400 font-medium bg-gray-50 px-2 py-1 rounded-md">拖动可排序</span>
                          </div>
                          <Reorder.Group 
                            axis="y" 
                            values={secondaryTargets.mobile} 
                            onReorder={(newOrder) => updateSecondaryTargetsOrder('mobile', newOrder)}
                            className="space-y-3"
                          >
                            {secondaryTargets.mobile.map((item) => {
                              const isEnabled = enabledSecondaryTargets.includes(item.id);
                              return (
                                <Reorder.Item 
                                  key={item.id} 
                                  value={item}
                                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${isEnabled ? 'bg-gray-50 border-gray-100 group hover:border-[#f9d86c]' : 'bg-gray-50/50 border-gray-100 opacity-60'}`}
                                >
                                  <div className="flex items-center gap-3">
                                    <input 
                                      type="checkbox" 
                                      checked={isEnabled}
                                      onChange={() => toggleSecondaryTarget(item.id)}
                                      className="w-4 h-4 text-[#f9d86c] focus:ring-[#f9d86c] border-gray-300 rounded cursor-pointer"
                                    />
                                    <div className={`cursor-grab active:cursor-grabbing p-1 text-gray-300 hover:text-gray-500 ${!isEnabled && 'pointer-events-none'}`}>
                                      <div className="flex flex-col gap-0.5">
                                        <div className="w-4 h-0.5 bg-current rounded-full"></div>
                                        <div className="w-4 h-0.5 bg-current rounded-full"></div>
                                        <div className="w-4 h-0.5 bg-current rounded-full"></div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className={`w-10 h-10 ${item.bg} rounded-xl flex items-center justify-center ${item.color}`}>
                                    <item.icon className="w-5 h-5" />
                                  </div>
                                  <div className="flex-1 flex items-center gap-4">
                                    <span className={`text-sm font-bold ${isEnabled ? 'text-gray-700' : 'text-gray-400'}`}>{item.label}</span>
                                  </div>
                                  <div className={`flex items-center gap-6 ${!isEnabled && 'pointer-events-none opacity-0'}`}>
                                  </div>
                                </Reorder.Item>
                              );
                            })}
                          </Reorder.Group>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Add Button */}
              <div className="flex justify-start pt-6">
                <button className="px-12 py-4 bg-[#f9d86c] text-white rounded-2xl text-sm font-black hover:bg-[#f7ce4a] transition-all flex items-center gap-3 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  <Plus className="w-5 h-5 stroke-[3]" />
                  新增寻访职位
                </button>
              </div>

              {/* Auto-Reply Rules Section */}
              <div className="mt-12 space-y-8">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <h2 className="text-xl font-black text-gray-900">自动回复规则</h2>
                    <p className="text-[10px] font-medium text-gray-400">设置不同场景下的自动回复策略，提升候选人体验</p>
                  </div>
                  <button className="text-xs font-bold text-[#a16207] bg-[#fffbeb] px-4 py-2 rounded-xl border border-[#fef08a] hover:bg-[#fef9c3] transition-all shadow-sm">
                    管理回复话术模板
                  </button>
                </div>
                
                <div className="grid grid-cols-1 gap-8">
                  {autoReplyRules.map((rule) => (
                    <div key={rule.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                      <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex items-center gap-4">
                        <div className={`w-10 h-10 ${rule.bg} rounded-xl flex items-center justify-center ${rule.color}`}>
                          <rule.icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-base font-black text-gray-800">{rule.label}</h3>
                      </div>
                      
                      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                        {rule.scenarios.map((scenario) => (
                          <div key={scenario.id} className="space-y-4">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-black text-gray-700 flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#f9d86c]"></div>
                                {scenario.label}
                              </span>
                            </div>
                            
                            <div className="flex flex-wrap gap-4">
                              {[
                                { id: 'ai', label: 'AI自动回复' },
                                { id: 'none', label: '不回复' },
                                { id: 'template', label: '常用语回复' }
                              ].map((mode) => (
                                <label
                                  key={mode.id}
                                  className="flex items-center gap-2 cursor-pointer group"
                                >
                                  <div className="relative flex items-center justify-center">
                                    <input
                                      type="radio"
                                      name={`${rule.id}-${scenario.id}-mode`}
                                      checked={scenario.mode === mode.id}
                                      onChange={() => updateScenarioMode(rule.id, scenario.id, mode.id as ReplyMode)}
                                      className="sr-only"
                                    />
                                    <div className={`w-4 h-4 rounded-full border-2 transition-all ${scenario.mode === mode.id ? 'border-[#f9d86c] bg-white' : 'border-gray-200 group-hover:border-gray-300'}`}>
                                      {scenario.mode === mode.id && (
                                        <div className="w-2 h-2 rounded-full bg-[#f9d86c] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                                      )}
                                    </div>
                                  </div>
                                  <span className={`text-[11px] font-bold transition-colors ${scenario.mode === mode.id ? 'text-gray-900' : 'text-gray-400 group-hover:text-gray-600'}`}>
                                    {mode.label}
                                  </span>
                                </label>
                              ))}
                            </div>

                            <AnimatePresence mode="wait">
                              {scenario.mode === 'template' && (
                                <motion.div
                                  key={`${rule.id}-${scenario.id}-text`}
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -10 }}
                                  transition={{ duration: 0.2 }}
                                  className="space-y-2"
                                >
                                  <textarea
                                    value={scenario.text}
                                    onChange={(e) => updateScenarioText(rule.id, scenario.id, e.target.value)}
                                    className="w-full text-xs font-medium border-gray-100 bg-gray-50 rounded-xl p-3 focus:ring-2 focus:ring-[#f9d86c] focus:border-transparent transition-all min-h-[80px] resize-none"
                                    placeholder="请输入常用语回复内容..."
                                  />
                                  <div className="flex justify-between items-center">
                                    <div className="flex gap-2">
                                      <button className="text-[9px] font-bold text-gray-400 hover:text-gray-600">#候选人姓名</button>
                                      <button className="text-[9px] font-bold text-gray-400 hover:text-gray-600">#职位名称</button>
                                    </div>
                                    <span className="text-[9px] text-gray-300 font-medium">{scenario.text.length}/200</span>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Buttons */}
            <div className="mt-16 flex justify-center gap-6">
              <button className="px-12 py-3 border-2 border-gray-200 text-gray-500 rounded-xl text-sm font-bold hover:bg-gray-50 transition-all">重置</button>
              <button className="px-12 py-3 border-2 border-gray-200 text-gray-500 rounded-xl text-sm font-bold hover:bg-gray-50 transition-all">取消</button>
              <button className="px-12 py-3 border-2 border-gray-200 text-gray-500 rounded-xl text-sm font-bold hover:bg-gray-50 transition-all">上一步</button>
              <button className="px-12 py-3 bg-[#f9d86c] text-white rounded-xl text-sm font-black hover:bg-[#f7ce4a] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">下一步</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

const FilterDrawer = ({ onClose }: { onClose: () => void }) => {
  const FilterRow = ({ label, children, isLong = false }: { label: string, children: React.ReactNode, isLong?: boolean }) => (
    <div className={`flex ${isLong ? 'flex-col gap-3' : 'items-start gap-4'} py-4 border-b border-gray-50 last:border-0`}>
      <div className={`text-xs font-bold text-gray-400 uppercase tracking-wider ${isLong ? 'w-full' : 'w-24 pt-2'}`}>
        {label}
      </div>
      <div className="flex-1 flex flex-wrap gap-2">
        {children}
      </div>
    </div>
  );

  const FilterTag = ({ label, active = false }: { label: string, active?: boolean }) => (
    <button className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${active ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'bg-white text-gray-600 border border-gray-100 hover:border-gray-200'}`}>
      {label}
    </button>
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative w-full max-w-2xl bg-white shadow-2xl flex flex-col h-full"
      >
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-black text-gray-800">编辑简历筛选条件</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Banner */}
          <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Info className="w-5 h-5 text-emerald-500" />
              <span className="text-sm font-bold text-emerald-700">是否应用上一次简历筛选条件</span>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-4 py-1.5 text-sm font-bold text-emerald-600 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors">取消</button>
              <button className="px-4 py-1.5 text-sm font-bold text-white bg-emerald-500 rounded-lg hover:bg-emerald-600 transition-colors">应用</button>
            </div>
          </div>

          <div className="space-y-2">
            <FilterRow label="年龄">
              <FilterTag label="不限" active />
              <div className="flex items-center gap-2 ml-2">
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                  <button className="px-2 py-1 hover:bg-gray-50 text-gray-400 border-r border-gray-200">-</button>
                  <input type="text" className="w-12 text-center text-sm font-bold py-1 focus:outline-none" defaultValue="18" />
                  <button className="px-2 py-1 hover:bg-gray-50 text-gray-400 border-l border-gray-200">+</button>
                </div>
                <span className="text-sm text-gray-400 font-bold">至</span>
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                  <button className="px-2 py-1 hover:bg-gray-50 text-gray-400 border-r border-gray-200">-</button>
                  <input type="text" className="w-12 text-center text-sm font-bold py-1 focus:outline-none" defaultValue="100" />
                  <button className="px-2 py-1 hover:bg-gray-50 text-gray-400 border-l border-gray-200">+</button>
                </div>
              </div>
            </FilterRow>

            <FilterRow label="性别">
              <FilterTag label="不限" active />
              <FilterTag label="男" />
              <FilterTag label="女" />
            </FilterRow>

            <FilterRow label="院校">
              <FilterTag label="不限" active />
              <FilterTag label="985" />
              <FilterTag label="211" />
              <FilterTag label="双一流院校" />
              <FilterTag label="留学" />
              <FilterTag label="国内外名校" />
              <FilterTag label="公办本科" />
            </FilterRow>

            <FilterRow label="近期没有看过">
              <FilterTag label="不限" active />
              <FilterTag label="近14天没有" />
            </FilterRow>

            <FilterRow label="是否与同事交换简历">
              <FilterTag label="不限" active />
              <FilterTag label="近一个月没有" />
            </FilterRow>

            <FilterRow label="专业">
              <FilterTag label="不限" active />
              <button className="w-8 h-8 flex items-center justify-center border border-dashed border-gray-300 rounded-lg text-gray-400 hover:border-gray-400 hover:text-gray-600 transition-all">
                <Plus className="w-4 h-4" />
              </button>
            </FilterRow>

            <FilterRow label="活跃度">
              <FilterTag label="不限" active />
              <FilterTag label="刚刚活跃" />
              <FilterTag label="今日活跃" />
              <FilterTag label="3日内活跃" />
              <FilterTag label="本周活跃" />
              <FilterTag label="本月活跃" />
            </FilterRow>

            <FilterRow label="跳槽频率">
              <FilterTag label="不限" active />
              <FilterTag label="5年少于3份" />
              <FilterTag label="平均每份工作大于1年" />
            </FilterRow>

            <FilterRow label="学历">
              <FilterTag label="不限" active />
              <FilterTag label="初中及以下" />
              <FilterTag label="中专/中技" />
              <FilterTag label="高中" />
              <FilterTag label="大专" />
              <FilterTag label="本科" />
              <FilterTag label="硕士" />
              <FilterTag label="博士" />
            </FilterRow>

            <FilterRow label="经验要求">
              <FilterTag label="不限" active />
              <FilterTag label="在校/应届" />
              <FilterTag label="25年毕业" />
              <FilterTag label="26年毕业" />
              <FilterTag label="26年后毕业" />
              <FilterTag label="1年以内" />
              <FilterTag label="1-3年" />
              <FilterTag label="3-5年" />
              <FilterTag label="5-10年" />
              <FilterTag label="10年以上" />
            </FilterRow>

            <FilterRow label="薪资待遇">
              <FilterTag label="不限" active />
              <FilterTag label="3K以下" />
              <FilterTag label="3-5K" />
              <FilterTag label="5-10K" />
              <FilterTag label="10-20K" />
              <FilterTag label="20-50K" />
              <FilterTag label="50K以上" />
            </FilterRow>

            <FilterRow label="求职意向">
              <FilterTag label="不限" active />
              <FilterTag label="离职-随时到岗" />
              <FilterTag label="在职-暂不考虑" />
              <FilterTag label="在职-考虑机会" />
              <FilterTag label="在职-月内到岗" />
            </FilterRow>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 flex items-center gap-4">
          <button className="flex-1 py-3 bg-gray-50 text-gray-600 font-black rounded-xl hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
            重置
          </button>
          <button onClick={onClose} className="flex-1 py-3 bg-gray-50 text-gray-600 font-black rounded-xl hover:bg-gray-100 transition-colors">
            取消
          </button>
          <button onClick={onClose} className="flex-[2] py-3 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
            确定
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const TargetedDrawer = ({ onClose }: { onClose: () => void }) => {
  const SectionTitle = ({ title }: { title: string }) => (
    <div className="bg-gray-50 px-4 py-2 rounded-lg mb-4">
      <span className="text-sm font-black text-gray-800 tracking-wider">{title}</span>
    </div>
  );

  const InputRow = ({ label, placeholder }: { label: string, placeholder: string }) => (
    <div className="flex items-center gap-4 py-3 border-b border-dashed border-gray-100 last:border-0">
      <div className="w-20 px-2 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-black text-center">
        {label}
      </div>
      <div className="flex-1 flex items-center gap-2">
        <input 
          type="text" 
          placeholder={placeholder}
          className="flex-1 text-sm font-bold border-gray-100 rounded-xl py-2.5 px-4 focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all"
        />
        <div className="flex items-center gap-1">
          <button className="p-2 hover:bg-gray-50 rounded-lg border border-gray-100 text-gray-400 transition-colors">
            <Plus className="w-4 h-4" />
          </button>
          <button className="p-2 hover:bg-gray-50 rounded-lg border border-gray-100 text-gray-400 transition-colors">
            <Minus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  const SelectRow = ({ label, value = "不限" }: { label: string, value?: string }) => (
    <div className="flex items-center gap-4 py-3 border-b border-dashed border-gray-100 last:border-0">
      <div className="w-20 px-2 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-black text-center">
        {label}
      </div>
      <div className="flex-1 relative">
        <select className="w-full text-sm font-bold border-gray-100 rounded-xl py-2.5 px-4 appearance-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all">
          <option>{value}</option>
        </select>
        <ChevronDown className="absolute right-4 top-3 w-4 h-4 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative w-full max-w-2xl bg-white shadow-2xl flex flex-col h-full"
      >
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-black text-gray-800">编辑简历定向要求</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Banner */}
          <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Info className="w-5 h-5 text-emerald-500" />
              <span className="text-sm font-bold text-emerald-700">是否应用上一次定向要求</span>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-4 py-1.5 text-sm font-bold text-emerald-600 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors">取消</button>
              <button className="px-4 py-1.5 text-sm font-bold text-white bg-emerald-500 rounded-lg hover:bg-emerald-600 transition-colors">应用</button>
            </div>
          </div>

          {/* Company Section */}
          <div>
            <SectionTitle title="公司定向要求" />
            <div className="space-y-2">
              <div className="flex items-center gap-4 py-3 border-b border-dashed border-gray-100">
                <div className="w-20 px-2 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-black text-center">
                  工作经历
                </div>
                <div className="flex gap-2">
                  <button className="px-6 py-1.5 bg-white border border-blue-500 text-blue-600 rounded-lg text-sm font-bold shadow-sm">不限</button>
                  <button className="px-6 py-1.5 bg-white border border-gray-100 text-gray-400 rounded-lg text-sm font-bold">最近一份</button>
                </div>
              </div>
              <InputRow label="公司名称" placeholder="请输入定向公司名称" />
              <InputRow label="岗位名称" placeholder="请输入定向岗位名称" />
              <SelectRow label="工作时长" />
            </div>
          </div>

          {/* School Section */}
          <div>
            <SectionTitle title="学校定向要求" />
            <div className="space-y-2">
              <SelectRow label="学校经历" />
              <SelectRow label="毕业年限" />
              <InputRow label="学校名称" placeholder="请输入定向学校名称" />
              <InputRow label="专业名称" placeholder="请输入定向专业名称" />
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 flex items-center gap-4">
          <button className="flex-1 py-3 bg-gray-50 text-gray-600 font-black rounded-xl hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
            重置
          </button>
          <button onClick={onClose} className="flex-1 py-3 bg-gray-50 text-gray-600 font-black rounded-xl hover:bg-gray-100 transition-colors">
            取消
          </button>
          <button onClick={onClose} className="flex-[2] py-3 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
            确定
          </button>
        </div>
      </motion.div>
    </div>
  );
};
