import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, GraduationCap, CheckCircle2, XCircle, ArrowRight, RotateCcw, Network, TrendingUp, Lightbulb, Briefcase, Cpu, Target, AlertCircle } from 'lucide-react';
import { roles, roleGroups, quizQuestions, Role } from './data';

export default function App() {
  const [activeTab, setActiveTab] = useState<'learn' | 'quiz' | 'market'>('learn');
  const [selectedRole, setSelectedRole] = useState<Role>(roles[0]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <Network size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold leading-tight text-slate-900">IT Role Ecosystem</h1>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Lộ trình nghề nghiệp & Vai trò thực tế</p>
            </div>
          </div>
          
          <div className="flex bg-slate-100 p-1 rounded-lg overflow-x-auto">
            <button
              onClick={() => setActiveTab('learn')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === 'learn' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen size={18} />
              <span className="hidden sm:inline">Học tập</span>
            </button>
            <button
              onClick={() => setActiveTab('market')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === 'market' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <TrendingUp size={18} />
              <span className="hidden sm:inline">Thực tế thị trường</span>
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === 'quiz' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GraduationCap size={18} />
              <span className="hidden sm:inline">Trắc nghiệm</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'learn' && (
            <motion.div
              key="learn"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full"
            >
              {/* Left Sidebar - Role List */}
              <div className="lg:col-span-4 flex flex-col gap-6 lg:h-[calc(100vh-8rem)] lg:overflow-y-auto pr-2 custom-scrollbar pb-8">
                {roleGroups.map((group) => {
                  const groupRoles = roles.filter(r => r.groupId === group.id);
                  if (groupRoles.length === 0) return null;
                  
                  return (
                    <div key={group.id} className="flex flex-col mb-2">
                      <div className="sticky top-0 bg-slate-50/95 backdrop-blur-sm z-10 py-4 mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-800">
                            {group.name}
                          </h2>
                          <span className="bg-amber-100 text-amber-700 border border-amber-200/50 text-xs py-0.5 px-2 rounded-full font-bold">
                            {groupRoles.length}
                          </span>
                        </div>
                        <p className="text-xs font-medium text-slate-500 mb-3">{group.description}</p>
                        <div className="h-[2px] w-full bg-gradient-to-r from-amber-400 via-amber-200 to-transparent rounded-full"></div>
                      </div>
                      
                      <div className="relative pl-4 sm:pl-5 flex flex-col gap-3">
                        <div className="absolute left-0 top-0 bottom-6 w-[2px] bg-gradient-to-b from-amber-400 via-amber-300/50 to-transparent rounded-full"></div>
                        {groupRoles.map((role) => {
                          const Icon = role.icon;
                          const isSelected = selectedRole.id === role.id;
                          return (
                            <div key={role.id} className="relative">
                              <div className="absolute -left-4 sm:-left-5 top-1/2 w-4 sm:w-5 h-[2px] bg-amber-300/50 -translate-y-1/2"></div>
                              <button
                                onClick={() => setSelectedRole(role)}
                                className={`w-full flex items-start gap-4 p-4 rounded-xl text-left transition-all duration-200 border ${
                                  isSelected 
                                    ? `${role.lightColor} ${role.borderColor} shadow-sm ring-1 ring-inset ring-${role.color.split('-')[1]}-500/20` 
                                    : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                                }`}
                              >
                                <div className={`p-2 rounded-lg shrink-0 ${isSelected ? 'bg-white shadow-sm' : role.lightColor}`}>
                                  <Icon size={24} className={role.color} />
                                </div>
                                <div>
                                  <h3 className={`font-semibold ${isSelected ? 'text-slate-900' : 'text-slate-700'}`}>
                                    {role.nameEn}
                                  </h3>
                                  <p className="text-sm text-slate-500">{role.nameVn}</p>
                                </div>
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Content - Role Details */}
              <div className="lg:col-span-8">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden sticky top-24">
                  <div className={`h-2 w-full ${selectedRole.color.replace('text-', 'bg-')}`}></div>
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`p-4 rounded-2xl ${selectedRole.lightColor}`}>
                        <selectedRole.icon size={40} className={selectedRole.color} />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">{selectedRole.nameEn}</h2>
                        <p className="text-lg font-medium text-slate-500 mt-1">{selectedRole.nameVn}</p>
                      </div>
                    </div>

                    <div className="space-y-8">
                      <section>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">Định nghĩa</h3>
                        <p className="text-slate-700 leading-relaxed text-lg">
                          {selectedRole.definition}
                        </p>
                      </section>

                      <section>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">Trách nhiệm chính</h3>
                        <ul className="space-y-3">
                          {selectedRole.responsibilities.map((resp, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-slate-700">
                              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0"></div>
                              <span className="leading-relaxed">{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </section>

                      <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-600 mb-3 flex items-center gap-2">
                          <TrendingUp size={16} />
                          Lộ trình nghề nghiệp (Career Path)
                        </h3>
                        {Array.isArray(selectedRole.careerPath) ? (
                          <div className="space-y-4 mt-4">
                            {selectedRole.careerPath.map((step, idx) => (
                              <div key={idx} className="relative pl-6 border-l-2 border-emerald-100 last:border-transparent pb-4 last:pb-0">
                                <div className="absolute w-3 h-3 bg-emerald-400 rounded-full -left-[7px] top-1.5 ring-4 ring-white"></div>
                                <h4 className="font-bold text-slate-800">{step.title}</h4>
                                {step.description && (
                                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">{step.description}</p>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-slate-700 font-medium leading-relaxed">
                            {selectedRole.careerPath}
                          </p>
                        )}
                      </section>

                      <section className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-500 mb-3 flex items-center gap-2">
                          <Network size={16} />
                          Tương tác với Business Analyst
                        </h3>
                        <p className="text-slate-700 leading-relaxed italic">
                          "{selectedRole.interactionWithBA}"
                        </p>
                      </section>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'market' && (
            <motion.div
              key="market"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl mx-auto"
            >
              <MarketRealitySection />
            </motion.div>
          )}

          {activeTab === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-3xl mx-auto"
            >
              <QuizSection />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function MarketRealitySection() {
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute top-0 right-48 w-64 h-64 bg-rose-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-64 h-64 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-sm font-medium mb-6 backdrop-blur-sm">
            <AlertCircle size={16} className="text-amber-400" />
            <span className="text-amber-50">Góc nhìn thực tế 2024 - 2026</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-tight">
            Thực tế thị trường & <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-rose-300">Xu hướng nghề BA</span>
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed">
            Sự cạnh tranh khốc liệt, tối ưu hóa chi phí và sự lên ngôi của AI đang định hình lại hoàn toàn vai trò của một Business Analyst truyền thống.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center mb-6 text-rose-600">
            <Briefcase size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-4">BA "Đa nhiệm" (All-in-one BA)</h3>
          <p className="text-slate-600 mb-4 leading-relaxed">
            Trong bối cảnh các công ty thắt chặt chi phí (layoff, freeze hiring), ranh giới giữa các role đang mờ dần. Một BA hiện đại thường xuyên phải kiêm nhiệm:
          </p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0"></div>
              <p className="text-slate-700"><strong className="text-slate-900">UI/UX Design:</strong> Không chỉ vẽ wireframe thô, BA giờ đây thường phải dùng Figma thiết kế UI/UX gần như hoàn chỉnh, thậm chí làm prototype.</p>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0"></div>
              <p className="text-slate-700"><strong className="text-slate-900">Testing (QA/QC):</strong> Viết test case, thực hiện UAT, thậm chí manual test thay cho Tester trong các dự án vừa và nhỏ.</p>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0"></div>
              <p className="text-slate-700"><strong className="text-slate-900">Technical Writing:</strong> Viết User Manual, Release Notes, API documentation chi tiết để đào tạo người dùng.</p>
            </li>
          </ul>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center mb-6 text-violet-600">
            <Cpu size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-4">Sự hỗ trợ & Áp lực từ AI</h3>
          <p className="text-slate-600 mb-4 leading-relaxed">
            AI (ChatGPT, Claude, v.v.) đang thay đổi cách BA làm việc. Các task lặp đi lặp lại đang dần được tự động hóa.
          </p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0"></div>
              <p className="text-slate-700"><strong className="text-slate-900">Tăng tốc độ làm việc:</strong> AI giúp BA viết User Story, tạo Use Case, sinh dữ liệu mẫu (mock data), vẽ UML diagram nhanh gấp nhiều lần.</p>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0"></div>
              <p className="text-slate-700"><strong className="text-slate-900">Kỹ năng Prompting:</strong> Đòi hỏi BA phải biết cách sử dụng prompt hiệu quả (Prompt Engineering) thay vì chỉ làm thủ công như trước.</p>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0"></div>
              <p className="text-slate-700"><strong className="text-slate-900">Rủi ro đào thải:</strong> Những BA chỉ làm công việc "thợ viết" (chỉ ghi chép lại lời khách hàng) sẽ dễ dàng bị AI thay thế.</p>
            </li>
          </ul>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow md:col-span-2">
          <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 text-emerald-600">
            <Target size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-4">Làm sao để sinh tồn & Nổi bật?</h3>
          <p className="text-slate-600 mb-6 leading-relaxed">
            Số lượng người chuyển ngành (trái ngành) sang BA rất lớn, khiến thị trường Entry/Junior cực kỳ cạnh tranh. Để tồn tại và phát triển, BA cần trang bị:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-2">1. Domain Knowledge Sâu</h4>
              <p className="text-sm text-slate-600">Trở thành chuyên gia trong một lĩnh vực cụ thể (Tài chính, Ngân hàng, Y tế, Logistics, E-commerce). AI có thể viết code, nhưng khó hiểu được nghiệp vụ ngách phức tạp của doanh nghiệp.</p>
            </div>
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-2">2. Technical Skills Vững</h4>
              <p className="text-sm text-slate-600">Hiểu sâu về hệ thống, API, Database. Biết viết SQL phức tạp để tự truy vấn dữ liệu, phân tích Data (Data-driven BA) thay vì phụ thuộc hoàn toàn vào Dev/DA.</p>
            </div>
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-2">3. Kỹ năng Tư vấn (Consulting)</h4>
              <p className="text-sm text-slate-600">Không chỉ "nhận yêu cầu", mà phải biết "tư vấn giải pháp". Đặt câu hỏi đúng, tìm ra vấn đề cốt lõi (Root Cause) và đề xuất giải pháp mang lại ROI cao nhất cho khách hàng.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuizSection() {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const question = quizQuestions[currentQuestionIdx];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    
    if (index === question.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIdx < quizQuestions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center">
        <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <GraduationCap size={40} className="text-indigo-600" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Hoàn thành bài trắc nghiệm!</h2>
        <p className="text-lg text-slate-600 mb-8">
          Bạn đã trả lời đúng <span className="font-bold text-indigo-600 text-2xl">{score}</span> trên tổng số <span className="font-bold text-slate-900 text-2xl">{quizQuestions.length}</span> câu hỏi.
        </p>
        
        <div className="w-full bg-slate-100 rounded-full h-4 mb-8 overflow-hidden">
          <div 
            className="bg-indigo-600 h-4 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${(score / quizQuestions.length) * 100}%` }}
          ></div>
        </div>

        <button
          onClick={handleRestart}
          className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors"
        >
          <RotateCcw size={20} />
          Làm lại bài kiểm tra
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
        <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">
          Câu hỏi {currentQuestionIdx + 1} / {quizQuestions.length}
        </span>
        <span className="text-sm font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
          Điểm: {score}
        </span>
      </div>
      
      <div className="p-6 sm:p-8">
        <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-8 leading-relaxed">
          {question.question}
        </h2>

        <div className="space-y-3 mb-8">
          {question.options.map((option, idx) => {
            let buttonClass = "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ";
            let icon = null;

            if (!isAnswered) {
              buttonClass += selectedOption === idx 
                ? "border-indigo-600 bg-indigo-50" 
                : "border-slate-200 hover:border-indigo-300 hover:bg-slate-50";
            } else {
              if (idx === question.correctAnswer) {
                buttonClass += "border-emerald-500 bg-emerald-50 text-emerald-900";
                icon = <CheckCircle2 className="text-emerald-500 shrink-0" />;
              } else if (idx === selectedOption) {
                buttonClass += "border-rose-500 bg-rose-50 text-rose-900";
                icon = <XCircle className="text-rose-500 shrink-0" />;
              } else {
                buttonClass += "border-slate-200 opacity-50";
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelectOption(idx)}
                disabled={isAnswered}
                className={buttonClass + " flex items-center justify-between gap-4"}
              >
                <span className="font-medium text-lg">{option}</span>
                {icon}
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {isAnswered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-8"
            >
              <div className={`p-4 rounded-xl ${selectedOption === question.correctAnswer ? 'bg-emerald-50 border border-emerald-200' : 'bg-rose-50 border border-rose-200'}`}>
                <h4 className={`font-bold mb-1 ${selectedOption === question.correctAnswer ? 'text-emerald-800' : 'text-rose-800'}`}>
                  {selectedOption === question.correctAnswer ? 'Chính xác!' : 'Chưa chính xác!'}
                </h4>
                <p className="text-slate-700 leading-relaxed">
                  {question.explanation}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-end">
          <button
            onClick={handleNext}
            disabled={!isAnswered}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors ${
              isAnswered 
                ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            {currentQuestionIdx < quizQuestions.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả'}
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
