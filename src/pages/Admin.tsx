import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, FileText, Calendar, Trash2, ShieldCheck, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Submission {
  id: number;
  name: string;
  email: string;
  requirements: string;
  created_at: string;
}

const Admin: React.FC = () => {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      const response = await fetch('/api/admin/submissions');
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      setSubmissions(data);
    } catch (err) {
      setError('无法获取提交记录，请稍后再试。');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 text-blue-600 font-bold mb-4 hover:gap-3 transition-all">
              <ArrowLeft className="w-4 h-4" />
              返回首页
            </Link>
            <h1 className="text-4xl font-display font-bold text-slate-900 flex items-center gap-4">
              <ShieldCheck className="w-10 h-10 text-blue-600" />
              管理后台 - 咨询记录
            </h1>
          </div>
          <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-100">
            <span className="text-slate-500 text-sm">总计提交: </span>
            <span className="text-2xl font-bold text-blue-600">{submissions.length}</span>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-600 p-8 rounded-3xl border border-red-100 text-center">
            {error}
          </div>
        ) : submissions.length === 0 ? (
          <div className="bg-white p-20 rounded-[3rem] shadow-sm border border-slate-100 text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <FileText className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">暂无咨询记录</h3>
            <p className="text-slate-500">目前还没有用户提交联系方式。</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {submissions.map((sub) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                key={sub.id}
                className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-md transition-all group"
              >
                <div className="flex flex-col md:flex-row justify-between gap-8">
                  <div className="flex-grow space-y-6">
                    <div className="flex flex-wrap gap-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                          <User className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">姓名</div>
                          <div className="font-bold text-slate-900">{sub.name}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                          <Mail className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">邮箱</div>
                          <div className="font-bold text-slate-900">{sub.email}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-slate-400" />
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">提交时间</div>
                          <div className="font-bold text-slate-900">
                            {new Date(sub.created_at).toLocaleString('zh-CN')}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">咨询需求</div>
                      <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{sub.requirements}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
