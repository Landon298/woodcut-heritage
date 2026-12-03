import React, { useState } from 'react';
import { getAssetUrl } from '../lib/image';
import { Calendar, Clock, MapPin, Users, CheckCircle, Phone, MessageCircle } from 'lucide-react';

const ProductExperiencePage: React.FC = () => {
  const [selectedExperience, setSelectedExperience] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    people: '1',
    note: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const experiences = [
    {
      id: 1,
      title: '木刻版画基础体验',
      price: '¥198',
      duration: '2小时',
      maxPeople: 12,
      description: '适合初学者，了解木刻版画的基本工具和制作流程，亲手完成一幅简单的木刻作品。',
      image: '/uploads/tiyan-1.jpg',
      includes: ['专业导师指导', '全套工具使用', '材料包', '作品带走']
    },
    {
      id: 2,
      title: '传统年画印制体验',
      price: '¥298',
      duration: '3小时',
      maxPeople: 8,
      description: '学习传统年画的印制技术，体验传统工艺的魅力，完成一幅属于自己的年画作品。',
      image: '/uploads/tiyan-2.jpg',
      includes: ['专业导师指导', '传统印制工具', '宣纸材料', '装裱服务']
    },
    {
      id: 3,
      title: '山海经异兽刻绘之旅',
      price: '¥398',
      duration: '4小时',
      maxPeople: 6,
      description: '深入学习山海经中的神兽形象，创作独特的异兽木刻作品，感受上古神话的魅力。',
      image: '/uploads/tiyan-3.jpg',
      includes: ['资深导师指导', '高端木刻工具', '优质木材', '专属装裱', '作品收藏证书']
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', phone: '', date: '', time: '', people: '1', note: '' });
      setSelectedExperience(null);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
      {/* 页面头部 */}
      <div className="bg-gradient-to-r from-amber-800 to-orange-700 text-white py-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">木刻艺术体验工坊</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            亲手体验传统木刻版画的魅力，传承千年文化之美
          </p>
          <div className="flex justify-center gap-6 mt-8">
            <div className="flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              <span>需提前预约</span>
            </div>
            <div className="flex items-center">
              <Users className="w-5 h-5 mr-2" />
              <span>小班教学</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              <span>作品可带走</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto py-12 px-4">
        {/* 体验项目列表 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {experiences.map(exp => (
            <div
              key={exp.id}
              className={`bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transition-all duration-300 ${selectedExperience === exp.id ? 'ring-4 ring-amber-500 transform scale-105' : 'hover:shadow-xl'}`}
              onClick={() => setSelectedExperience(exp.id)}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={getAssetUrl(exp.image)}
                  alt={exp.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-amber-600 text-white px-4 py-2 rounded-full font-bold">
                  {exp.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{exp.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{exp.description}</p>
                <div className="flex items-center text-gray-500 text-sm mb-4">
                  <Clock className="w-4 h-4 mr-1" />
                  <span className="mr-4">{exp.duration}</span>
                  <Users className="w-4 h-4 mr-1" />
                  <span>最多{exp.maxPeople}人</span>
                </div>
                <div className="border-t pt-4">
                  <p className="text-xs text-gray-500 mb-2">包含内容：</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.includes.map((item, idx) => (
                      <span key={idx} className="text-xs bg-amber-50 text-amber-700 px-2 py-1 rounded">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 预约表单 */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">在线预约体验</h2>
              <p className="text-gray-600">选择您感兴趣的体验项目，填写预约信息</p>
            </div>

            {isSubmitted ? (
              <div className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-800 mb-2">预约成功！</h3>
                <p className="text-gray-600">我们已收到您的预约信息，稍后会通过电话与您确认。</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">体验项目</label>
                    <select
                      required
                      value={selectedExperience || ''}
                      onChange={(e) => setSelectedExperience(Number(e.target.value))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <option value="">请选择体验项目</option>
                      {experiences.map(exp => (
                        <option key={exp.id} value={exp.id}>
                          {exp.title} - {exp.price}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">您的姓名</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="请输入您的姓名"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">联系电话</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="请输入您的手机号"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">预约日期</label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleInputChange}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">预约时间</label>
                    <select
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <option value="">请选择时间</option>
                      <option value="09:00">09:00 上午</option>
                      <option value="10:00">10:00 上午</option>
                      <option value="14:00">14:00 下午</option>
                      <option value="15:00">15:00 下午</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">体验人数</label>
                    <select
                      name="people"
                      required
                      value={formData.people}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      {[1, 2, 3, 4, 5, 6].map(num => (
                        <option key={num} value={num}>{num}人</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">备注信息</label>
                  <textarea
                    name="note"
                    value={formData.note}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="如有特殊需求请在此说明..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white py-4 rounded-lg font-bold text-lg hover:from-amber-700 hover:to-orange-700 transition-colors"
                >
                  提交预约
                </button>
              </form>
            )}
          </div>

          {/* 联系方式 */}
          <div className="mt-8 bg-amber-100 rounded-xl p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">联系我们</h3>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="flex items-center text-gray-700">
                <Phone className="w-5 h-5 mr-2 text-amber-600" />
                <span>电话：400-888-9999</span>
              </div>
              <div className="flex items-center text-gray-700">
                <MessageCircle className="w-5 h-5 mr-2 text-amber-600" />
                <span>微信：承印千年</span>
              </div>
              <div className="flex items-center text-gray-700">
                <MapPin className="w-5 h-5 mr-2 text-amber-600" />
                <span>地址：北京市朝阳区木刻艺术工坊</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 底部 */}
      <div className="bg-amber-800 text-white py-8 px-4 mt-16">
        <div className="container mx-auto text-center">
          <p className="text-lg mb-2">传承千年木刻文化，体验传统工艺魅力</p>
          <p className="text-amber-200 text-sm">所有体验项目均需提前一天预约，让我们为您准备最好的体验</p>
        </div>
      </div>
    </div>
  );
};

export default ProductExperiencePage;