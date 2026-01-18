
import React, { useState, useEffect } from 'react';
import { InspirationItem, Category } from './types.ts';
import { INITIAL_DATA } from './constants.tsx';
import { Container } from './components/Layout.tsx';

const App: React.FC = () => {
  const [items, setItems] = useState<InspirationItem[]>(() => {
    const saved = localStorage.getItem('museboard_items_v3');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });
  
  const [showTitles, setShowTitles] = useState<boolean>(() => {
    return localStorage.getItem('museboard_show_titles') === 'true';
  });
  
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('全部');
  const [selectedItem, setSelectedItem] = useState<InspirationItem | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

  useEffect(() => {
    localStorage.setItem('museboard_items_v3', JSON.stringify(items));
    localStorage.setItem('museboard_show_titles', String(showTitles));
  }, [items, showTitles]);

  const filteredItems = items.filter(item => 
    activeCategory === '全部' || item.category === activeCategory
  );

  const deleteItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('确定删除这张灵感图片吗？')) {
      setItems(prev => prev.filter(item => item.id !== id));
    }
  };

  const addNewItem = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newItem: InspirationItem = {
      id: Date.now().toString(),
      url: (formData.get('url') as string) || `https://picsum.photos/seed/${Date.now()}/800/1000`,
      title: (formData.get('title') as string) || '灵感图片',
      category: formData.get('category') as Category,
      description: (formData.get('description') as string) || '',
      likes: 0,
      isLiked: false,
      isSaved: false,
      colors: []
    };
    setItems([newItem, ...items]);
    setShowUploadModal(false);
  };

  const exportConfig = () => {
    const dataStr = JSON.stringify(items, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'constants_update.json';
    link.click();
    alert('配置已下载。您可以将其内容更新到 GitHub 的 constants.tsx 中，这样所有客户都能看到更新。');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* 极简导航 */}
      <header className="px-4 py-6 flex justify-between items-center sticky top-0 bg-white/90 backdrop-blur-md z-40">
        <div>
          <h1 className="text-xl font-bold font-serif tracking-tight">MuseBoard</h1>
          <p className="text-[10px] text-gray-400 font-medium">EST. 2024</p>
        </div>
        <div className="flex space-x-2">
          <button 
            onClick={() => setIsAdmin(!isAdmin)}
            className={`p-2 rounded-full transition-colors ${isAdmin ? 'bg-black text-white' : 'bg-gray-100 text-gray-500'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          </button>
        </div>
      </header>

      {/* 分类切换器 */}
      <div className="px-4 mb-4 overflow-x-auto hide-scrollbar flex space-x-6 border-b border-gray-50 pb-4">
        {['全部', ...Object.values(Category)].map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-shrink-0 text-sm transition-all relative ${activeCategory === cat ? 'text-black font-bold' : 'text-gray-400'}`}
          >
            {cat}
            {activeCategory === cat && <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1 h-1 bg-black rounded-full" />}
          </button>
        ))}
      </div>

      {/* 管理面板 - 仅管理员可见 */}
      {isAdmin && (
        <div className="px-4 py-4 bg-gray-50 flex items-center justify-between sticky top-[72px] z-30 animate-in slide-in-from-top-2">
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2 text-xs font-bold text-gray-600">
              <input 
                type="checkbox" 
                checked={showTitles} 
                onChange={() => setShowTitles(!showTitles)} 
                className="rounded border-gray-300 text-black focus:ring-black"
              />
              <span>显示图片名称</span>
            </label>
            <button onClick={exportConfig} className="text-xs text-blue-600 font-bold underline">同步到全站</button>
          </div>
          <button 
            onClick={() => setShowUploadModal(true)}
            className="bg-black text-white text-xs px-4 py-2 rounded-full font-bold"
          >
            + 上传新灵感
          </button>
        </div>
      )}

      {/* 纯净瀑布流 */}
      <div className="masonry">
        {filteredItems.map(item => (
          <div 
            key={item.id} 
            className="masonry-item group relative bg-gray-50 img-fade-in"
            onClick={() => setSelectedItem(item)}
          >
            <img 
              src={item.url} 
              alt={item.title} 
              className="w-full block transition-opacity group-active:opacity-80" 
              loading="lazy" 
            />
            {showTitles && (
              <div className="py-2 px-1">
                <h4 className="text-[11px] font-bold text-gray-900 truncate">{item.title}</h4>
              </div>
            )}
            {isAdmin && (
              <button 
                onClick={(e) => deleteItem(item.id, e)}
                className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            )}
          </div>
        ))}
      </div>

      {/* 空状态 */}
      {filteredItems.length === 0 && (
        <div className="text-center py-40">
          <p className="text-gray-300 font-serif italic">还没有找到相关的灵感</p>
        </div>
      )}

      {/* 上传弹窗 */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 animate-in slide-in-from-bottom-4">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold">上传灵感</h3>
              <button onClick={() => setShowUploadModal(false)} className="text-gray-400">取消</button>
            </div>
            <form onSubmit={addNewItem} className="space-y-4">
              <input name="url" required placeholder="图片直链 (URL)" className="w-full p-4 bg-gray-100 rounded-xl text-sm outline-none" />
              <input name="title" placeholder="图片名称 (可选)" className="w-full p-4 bg-gray-100 rounded-xl text-sm outline-none" />
              <select name="category" className="w-full p-4 bg-gray-100 rounded-xl text-sm outline-none appearance-none">
                {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <textarea name="description" rows={2} placeholder="备注说明" className="w-full p-4 bg-gray-100 rounded-xl text-sm outline-none"></textarea>
              <button type="submit" className="w-full py-4 bg-black text-white rounded-xl font-bold">保存到本地</button>
            </form>
          </div>
        </div>
      )}

      {/* 详情页 */}
      {selectedItem && (
        <div className="fixed inset-0 z-[60] bg-white flex flex-col animate-in slide-in-from-right duration-300">
          <div className="h-16 flex items-center px-4 justify-between sticky top-0 bg-white">
            <button onClick={() => setSelectedItem(null)} className="flex items-center space-x-1 text-black">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
              <span className="font-bold text-sm">灵感详情</span>
            </button>
            <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{selectedItem.category}</span>
          </div>
          <div className="flex-1 overflow-y-auto pb-20">
            <img src={selectedItem.url} alt={selectedItem.title} className="w-full object-contain bg-gray-50" />
            <div className="p-6">
              <h2 className="text-2xl font-bold font-serif mb-4">{selectedItem.title}</h2>
              <p className="text-gray-500 leading-relaxed italic">“{selectedItem.description || '这张图充满了无限的可能性。'}”</p>
              
              <div className="mt-12 pt-8 border-t border-gray-100">
                <button className="w-full py-4 bg-gray-100 rounded-2xl text-sm font-bold active:scale-95 transition-transform">
                  保存到手机
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="py-12 text-center text-gray-200 text-[10px] tracking-widest uppercase">
        End of Inspirations
      </footer>
    </div>
  );
};

export default App;
