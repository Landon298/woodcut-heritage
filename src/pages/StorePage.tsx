import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useDatabase } from '../contexts/DatabaseContext';
import { ShoppingCart, Filter, Star } from 'lucide-react';

const StorePage: React.FC = () => {
  const { works } = useDatabase();
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [priceRange, setPriceRange] = useState<string>('全部');
  const [sortBy, setSortBy] = useState<string>('默认');

  const worksWithPrices = useMemo(() => {
    return works.map((work, index) => ({
      ...work,
      price: Math.floor(Math.random() * 500 + 100) + 99,
      originalPrice: Math.floor(Math.random() * 800 + 200) + 199
    }));
  }, [works]);

  const categories = ['全部', '传统木版年画', '山海经异兽', '历史人物场景', '原创热门IP'];

  const priceRanges = [
    { label: '全部', value: 'all', min: 0, max: Infinity },
    { label: '¥100-¥300', value: '1', min: 100, max: 300 },
    { label: '¥300-¥500', value: '2', min: 300, max: 500 },
    { label: '¥500-¥800', value: '3', min: 500, max: 800 },
    { label: '¥800以上', value: '4', min: 800, max: Infinity }
  ];

  const filteredWorks = useMemo(() => {
    let result = [...worksWithPrices];

    if (selectedCategory !== '全部') {
      result = result.filter(
        work => work.category === selectedCategory || work.series === selectedCategory
      );
    }

    const range = priceRanges.find(r => r.value === priceRange);
    if (range) {
      result = result.filter(
        work => work.price >= range.min && work.price < range.max
      );
    }

    if (sortBy === '价格升序') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === '价格降序') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === '评分最高') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === '评论最多') {
      result.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return result;
  }, [worksWithPrices, selectedCategory, priceRange, sortBy]);

  const handleAddToCart = (e: React.MouseEvent, workId: string) => {
    e.preventDefault();
    e.stopPropagation();
    alert(`已将商品加入购物车！商品ID: ${workId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
      {/* 页面头部 */}
      <div className="bg-gradient-to-r from-amber-800 to-orange-700 text-white py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-4">木刻艺术商城</h1>
          <p className="text-xl opacity-90">精选传统木版年画，传承千年文化之美</p>
        </div>
      </div>

      <div className="container mx-auto py-8 px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* 筛选侧边栏 */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <div className="flex items-center mb-6">
                <Filter className="w-5 h-5 text-amber-600 mr-2" />
                <h2 className="text-xl font-bold text-gray-800">筛选</h2>
              </div>

              {/* 分类筛选 */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-700 mb-3">分类</h3>
                <div className="space-y-2">
                  {categories.map(category => (
                    <label key={category} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === category}
                        onChange={() => setSelectedCategory(category)}
                        className="w-4 h-4 text-amber-600 focus:ring-amber-500"
                      />
                      <span className="ml-2 text-gray-600 hover:text-amber-600 transition-colors">
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 价格筛选 */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-700 mb-3">价格区间</h3>
                <div className="space-y-2">
                  {priceRanges.map(range => (
                    <label key={range.value} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="price"
                        checked={priceRange === range.value}
                        onChange={() => setPriceRange(range.value)}
                        className="w-4 h-4 text-amber-600 focus:ring-amber-500"
                      />
                      <span className="ml-2 text-gray-600 hover:text-amber-600 transition-colors">
                        {range.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 排序 */}
              <div>
                <h3 className="font-semibold text-gray-700 mb-3">排序方式</h3>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="默认">默认排序</option>
                  <option value="价格升序">价格升序</option>
                  <option value="价格降序">价格降序</option>
                  <option value="评分最高">评分最高</option>
                  <option value="评论最多">评论最多</option>
                </select>
              </div>
            </div>
          </div>

          {/* 商品列表 */}
          <div className="lg:w-3/4">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-gray-600">
                共找到 <span className="font-bold text-amber-600">{filteredWorks.length}</span> 件商品
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredWorks.map(work => (
                <Link
                  key={work.id}
                  to={`/work/${work.id}`}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
                >
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    <img
                      src={work.image}
                      alt={work.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 right-2">
                      <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                        限时优惠
                      </span>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center mb-2">
                      <span className="text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded">
                        {work.series || work.category}
                      </span>
                      <div className="flex items-center ml-auto">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="text-sm text-gray-600 ml-1">{work.rating}</span>
                      </div>
                    </div>

                    <h3 className="font-bold text-gray-800 mb-1">{work.title}</h3>
                    <p className="text-sm text-gray-500 mb-2">{work.titleEn}</p>
                    <p className="text-xs text-gray-400 mb-3">
                      {work.dynasty} · {work.origin}
                    </p>

                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-red-500">¥{work.price}</span>
                        <span className="text-sm text-gray-400 line-through ml-2">
                          ¥{work.originalPrice}
                        </span>
                      </div>
                      <button
                        onClick={(e) => handleAddToCart(e, work.id)}
                        className="flex items-center bg-amber-500 hover:bg-amber-600 text-white px-3 py-2 rounded-lg transition-colors"
                      >
                        <ShoppingCart className="w-4 h-4 mr-1" />
                        <span className="text-sm">加购</span>
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {filteredWorks.length === 0 && (
              <div className="text-center py-16">
                <p className="text-gray-500 text-lg">没有找到符合条件的商品</p>
                <button
                  onClick={() => {
                    setSelectedCategory('全部');
                    setPriceRange('全部');
                    setSortBy('默认');
                  }}
                  className="mt-4 text-amber-600 hover:text-amber-700 font-medium"
                >
                  清除筛选条件
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 底部CTA */}
      <div className="bg-amber-800 text-white py-8 px-4 mt-12">
        <div className="container mx-auto text-center">
          <p className="text-lg">
            所有商品均为纯手工制作，每件作品都是独一无二的艺术品
          </p>
        </div>
      </div>
    </div>
  );
};

export default StorePage;