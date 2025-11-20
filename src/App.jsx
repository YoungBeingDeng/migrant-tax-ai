import React, { useState, useRef, useEffect } from 'react';
import { Send, Globe, User, Bot, Upload, FileText, Crown, LogOut, LogIn, X, Loader2 } from 'lucide-react';

const MigrantTaxAI = () => {
  // --- 狀態管理 ---
  const [userType, setUserType] = useState('guest'); // 'guest' | 'free' | 'premium'
  const [showLoginModal, setShowLoginModal] = useState(false);
  
  const [language, setLanguage] = useState('zh');
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showUploadMenu, setShowUploadMenu] = useState(false);
  
  // 訊息與輸入框
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // 計數器
  const [msgCount, setMsgCount] = useState(0);
  const [fileCount, setFileCount] = useState(0);
  
  // 後端 API 網址 (Render)
  const API_URL = "https://migrant-tax-backend.onrender.com/chat";

  // 額度限制
  const LIMITS = {
    guest: { files: 0, messages: 5 },
    free: { files: 3, messages: 50 },
    premium: { files: 100, messages: 1000 }
  };

  // 自動捲動
  const messagesEndRef = useRef(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // --- 多語系設定 ---
  const languages = {
    zh: '中文',
    en: 'English',
    vi: 'Tiếng Việt',
    id: 'Bahasa Indonesia',
    th: 'ภาษาไทย'
  };

  const translations = {
    zh: {
      appTitle: '移工稅務AI助手',
      guestName: '訪客 (未註冊)',
      userName: '會員用戶',
      loginBtn: '登入 / 註冊',
      logoutBtn: '登出',
      documents: '文件',
      messages: '訊息',
      quickQuestions: '常見問題：',
      uploadFile: '上傳文件',
      uploadFromComputer: '從電腦上傳',
      uploadFromCloud: '從雲端硬碟上傳',
      remainingTooltip: '本月剩餘額度：',
      remainingUploads: '剩餘次數：',
      unlimited: '無限制',
      emptyStateTitle: '歡迎使用移工稅務 AI',
      emptyStateSubtitle: '無需登入即可開始體驗，或登入解鎖更多功能',
      inputPlaceholder: '輸入您的稅務問題...',
      questions: ['我需要報稅嗎？', '如何申請退稅？', '稅率是多少？', '報稅期限？'],
      limitMsgGuest: '體驗次數已達上限！請登入以繼續使用。',
      limitMsgFree: '免費額度已達上限！請升級會員。',
      limitFileGuest: '訪客無法上傳文件，請登入以使用此功能。',
      limitFileFree: '文件上傳額度已達上限！請升級會員。',
      loginTitle: '選擇登入身分',
      loginSubtitle: '登入以保存紀錄並獲得更多額度',
      planFree: '免費會員',
      planFreeDesc: '3次上傳 / 50則訊息',
      planPremium: '付費會員',
      planPremiumDesc: '無限制上傳 / 專業諮詢',
      btnLoginFree: '以免費會員登入',
      btnLoginPremium: '以付費會員登入',
      errorMsg: '抱歉，連線發生錯誤，請稍後再試。'
    },
    en: {
      appTitle: 'Tax AI Assistant',
      guestName: 'Guest',
      userName: 'Member',
      loginBtn: 'Login / Register',
      logoutBtn: 'Log Out',
      documents: 'Documents',
      messages: 'Messages',
      quickQuestions: 'Quick Questions:',
      uploadFile: 'Upload File',
      uploadFromComputer: 'Upload from Computer',
      uploadFromCloud: 'Upload from Cloud',
      remainingTooltip: 'Remaining limit:',
      remainingUploads: 'Remaining:',
      unlimited: 'Unlimited',
      emptyStateTitle: 'Welcome to Tax AI',
      emptyStateSubtitle: 'Start chatting now, or login for more features',
      inputPlaceholder: 'Enter your tax question...',
      questions: ['Do I need to file taxes?', 'How to apply for refund?', 'What is the tax rate?', 'Tax deadline?'],
      limitMsgGuest: 'Trial limit reached! Please login to continue.',
      limitMsgFree: 'Free limit reached! Please upgrade.',
      limitFileGuest: 'Guests cannot upload files. Please login.',
      limitFileFree: 'Upload limit reached! Please upgrade.',
      loginTitle: 'Choose Login Type',
      loginSubtitle: 'Login to save history and get more limits',
      planFree: 'Free Plan',
      planFreeDesc: '3 uploads / 50 messages',
      planPremium: 'Premium Plan',
      planPremiumDesc: 'Unlimited access',
      btnLoginFree: 'Login as Free User',
      btnLoginPremium: 'Login as Premium User',
      errorMsg: 'Sorry, an error occurred. Please try again.'
    },
    vi: {
      appTitle: 'Trợ Lý Thuế AI',
      guestName: 'Khách',
      userName: 'Thành viên',
      loginBtn: 'Đăng nhập',
      logoutBtn: 'Đăng xuất',
      documents: 'Tài liệu',
      messages: 'Tin nhắn',
      quickQuestions: 'Câu hỏi thường gặp:',
      uploadFile: 'Tải lên',
      uploadFromComputer: 'Tải lên từ máy tính',
      uploadFromCloud: 'Tải lên từ đám mây',
      remainingTooltip: 'Giới hạn còn lại:',
      remainingUploads: 'Còn lại:',
      unlimited: 'Không giới hạn',
      emptyStateTitle: 'Chào mừng bạn đến với AI Thuế',
      emptyStateSubtitle: 'Bắt đầu ngay, hoặc đăng nhập để có thêm tính năng',
      inputPlaceholder: 'Nhập câu hỏi về thuế...',
      questions: ['Tôi có cần nộp thuế không?', 'Làm thế nào để xin hoàn thuế?', 'Thuế suất là bao nhiêu?', 'Hạn nộp thuế?'],
      limitMsgGuest: 'Đã hết lượt dùng thử! Vui lòng đăng nhập.',
      limitMsgFree: 'Đã hết hạn mức miễn phí! Vui lòng nâng cấp.',
      limitFileGuest: 'Khách không thể tải lên. Vui lòng đăng nhập.',
      limitFileFree: 'Đã hết hạn mức tải lên! Vui lòng nâng cấp.',
      loginTitle: 'Đăng nhập',
      loginSubtitle: 'Chọn gói thành viên',
      planFree: 'Miễn phí',
      planFreeDesc: '3 tải lên / 50 tin nhắn',
      planPremium: 'Cao cấp',
      planPremiumDesc: 'Không giới hạn',
      btnLoginFree: 'Đăng nhập Miễn phí',
      btnLoginPremium: 'Đăng nhập Cao cấp',
      errorMsg: 'Xin lỗi, đã xảy ra lỗi. Vui lòng thử lại.'
    },
    id: {
      appTitle: 'Asisten Pajak AI',
      guestName: 'Tamu',
      userName: 'Anggota',
      loginBtn: 'Masuk / Daftar',
      logoutBtn: 'Keluar',
      documents: 'Dokumen',
      messages: 'Pesan',
      quickQuestions: 'Pertanyaan Cepat:',
      uploadFile: 'Unggah',
      uploadFromComputer: 'Unggah dari Komputer',
      uploadFromCloud: 'Unggah dari Cloud',
      remainingTooltip: 'Sisa batas:',
      remainingUploads: 'Tersisa:',
      unlimited: 'Tidak terbatas',
      emptyStateTitle: 'Selamat Datang di AI Pajak',
      emptyStateSubtitle: 'Mulai mengobrol, atau masuk untuk fitur lebih banyak',
      inputPlaceholder: 'Masukkan pertanyaan pajak...',
      questions: ['Apakah saya perlu mengajukan pajak?', 'Bagaimana cara mengajukan pengembalian?', 'Berapa tarif pajaknya?', 'Batas waktu pajak?'],
      limitMsgGuest: 'Batas percobaan tercapai! Silakan masuk.',
      limitMsgFree: 'Batas gratis tercapai! Silakan upgrade.',
      limitFileGuest: 'Tamu tidak dapat mengunggah. Silakan masuk.',
      limitFileFree: 'Batas unggahan tercapai! Silakan upgrade.',
      loginTitle: 'Masuk',
      loginSubtitle: 'Pilih tipe akun',
      planFree: 'Gratis',
      planFreeDesc: '3 unggahan / 50 pesan',
      planPremium: 'Premium',
      planPremiumDesc: 'Akses tak terbatas',
      btnLoginFree: 'Masuk Gratis',
      btnLoginPremium: 'Masuk Premium',
      errorMsg: 'Maaf, terjadi kesalahan. Silakan coba lagi.'
    },
    th: {
      appTitle: 'ผู้ช่วยภาษี AI',
      guestName: 'ผู้เยี่ยมชม',
      userName: 'สมาชิก',
      loginBtn: 'เข้าสู่ระบบ',
      logoutBtn: 'ออกจากระบบ',
      documents: 'เอกสาร',
      messages: 'ข้อความ',
      quickQuestions: 'คำถามด่วน:',
      uploadFile: 'อัปโหลด',
      uploadFromComputer: 'อัปโหลดจากคอมพิวเตอร์',
      uploadFromCloud: 'อัปโหลดจากคลาวด์',
      remainingTooltip: 'ขีดจำกัดที่เหลือ:',
      remainingUploads: 'เหลือ:',
      unlimited: 'ไม่จำกัด',
      emptyStateTitle: 'ยินดีต้อนรับสู่ Tax AI',
      emptyStateSubtitle: 'เริ่มแชทได้เลย หรือเข้าสู่ระบบเพื่อใช้ฟีเจอร์เพิ่มเติม',
      inputPlaceholder: 'ป้อนคำถามภาษีของคุณ...',
      questions: ['ฉันต้องยื่นภาษีหรือไม่?', 'จะขอคืนภาษีได้อย่างไร?', 'อัตราภาษีคือเท่าไร?', 'กำหนดเวลายื่นภาษี?'],
      limitMsgGuest: 'ครบกำหนดทดลองใช้แล้ว! กรุณาเข้าสู่ระบบ',
      limitMsgFree: 'ครบกำหนดฟรีแล้ว! กรุณาอัปเกรด',
      limitFileGuest: 'ผู้เยี่ยมชมไม่สามารถอัปโหลดไฟล์ได้ กรุณาเข้าสู่ระบบ',
      limitFileFree: 'ครบกำหนดอัปโหลดแล้ว! กรุณาอัปเกรด',
      loginTitle: 'เข้าสู่ระบบ',
      loginSubtitle: 'เลือกประเภทบัญชี',
      planFree: 'ฟรี',
      planFreeDesc: '3 การอัปโหลด / 50 ข้อความ',
      planPremium: 'พรีเมียม',
      planPremiumDesc: 'ไม่จำกัด',
      btnLoginFree: 'เข้าสู่ระบบฟรี',
      btnLoginPremium: 'เข้าสู่ระบบพรีเมียม',
      errorMsg: 'ขออภัย เกิดข้อผิดพลาด โปรดลองอีกครั้ง'
    }
  };

  const t = translations[language];
  const quickQuestions = t.questions;

  // --- 核心邏輯區 (串接後端) ---

  // 發送訊息
  const handleSend = async (text) => {
    if (!text || !text.trim()) return;

    // 1. 檢查訊息額度
    const limit = LIMITS[userType].messages;
    if (msgCount >= limit) {
      if (userType === 'guest') {
        alert(t.limitMsgGuest);
        setShowLoginModal(true);
      } else {
        alert(t.limitMsgFree);
      }
      return;
    }

    // 2. 顯示使用者訊息
    setMsgCount(prev => prev + 1);
    const userMsg = { type: 'user', text: text };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    
    // 3. 顯示載入中狀態
    setIsLoading(true);

    // 4. 呼叫後端 API
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // --- 這裡傳送語言代碼給後端 ---
        body: JSON.stringify({ 
          message: text,
          language: language 
        }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      
      // 5. 顯示 AI 回答
      const botMsg = { type: 'bot', text: data.reply };
      setMessages(prev => [...prev, botMsg]);

    } catch (error) {
      console.error("API Error:", error);
      const errorBotMsg = { type: 'bot', text: t.errorMsg };
      setMessages(prev => [...prev, errorBotMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // 檔案上傳
  const handleFileUpload = () => {
    const limit = LIMITS[userType].files;
    
    if (limit === 0) {
      alert(t.limitFileGuest);
      setShowUploadMenu(false);
      setShowLoginModal(true);
      return;
    }

    if (fileCount >= limit) {
      alert(t.limitFileFree);
      setShowUploadMenu(false);
      return;
    }

    setFileCount(prev => prev + 1);
    alert("模擬上傳成功！文件計數 +1");
    setShowUploadMenu(false);
  };

  // 處理登入
  const handleLogin = (type) => {
    setUserType(type);
    setShowLoginModal(false);
    setMsgCount(0);
    setFileCount(0);
    setMessages([]); 
  };

  // 處理登出
  const handleLogout = () => {
    setUserType('guest');
    setMsgCount(0);
    setFileCount(0);
    setMessages([]);
  };

  // --- 畫面渲染 ---
  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 to-indigo-100 relative">
      
      {/* 登入彈窗 */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative animate-fade-in">
            <button 
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">{t.loginTitle}</h2>
              <p className="text-gray-500 text-sm mt-1">{t.loginSubtitle}</p>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => handleLogin('free')}
                className="w-full p-4 border-2 border-blue-100 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all flex items-center justify-between group"
              >
                <div className="text-left">
                  <p className="font-bold text-gray-800">{t.planFree}</p>
                  <p className="text-xs text-gray-500">{t.planFreeDesc}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-blue-500 transition-colors">
                  <User className="w-5 h-5 text-blue-600 group-hover:text-white" />
                </div>
              </button>

              <button
                onClick={() => handleLogin('premium')}
                className="w-full p-4 border-2 border-yellow-100 rounded-xl hover:border-yellow-500 hover:bg-yellow-50 transition-all flex items-center justify-between group"
              >
                <div className="text-left">
                  <p className="font-bold text-gray-800">{t.planPremium}</p>
                  <p className="text-xs text-gray-500">{t.planPremiumDesc}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center group-hover:bg-yellow-500 transition-colors">
                  <Crown className="w-5 h-5 text-yellow-600 group-hover:text-white" />
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 頂部導航 */}
      <div className="bg-white shadow-md">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                userType === 'guest' ? 'bg-gray-400' : 'bg-gradient-to-br from-blue-500 to-indigo-600'
              }`}>
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">{t.appTitle}</h1>
                <div className="flex items-center gap-2 text-xs">
                  {userType === 'guest' && (
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full font-medium">
                      {t.guestName}
                    </span>
                  )}
                  {userType === 'free' && (
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full font-medium flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {t.userName} (Free)
                    </span>
                  )}
                  {userType === 'premium' && (
                    <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full font-medium flex items-center gap-1">
                      <Crown className="w-3 h-3" />
                      {t.userName} (Premium)
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="relative">
                <button
                  onClick={() => setShowLangMenu(!showLangMenu)}
                  className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <Globe className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700 hidden sm:inline">{languages[language]}</span>
                </button>
                
                {showLangMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-40">
                    {Object.entries(languages).map(([code, name]) => (
                      <button
                        key={code}
                        onClick={() => {
                          setLanguage(code);
                          setShowLangMenu(false);
                        }}
                        className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors ${
                          language === code ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700'
                        } first:rounded-t-lg last:rounded-b-lg`}
                      >
                        {name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {userType === 'guest' ? (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md"
                >
                  <LogIn className="w-4 h-4" />
                  <span className="text-sm font-medium hidden sm:inline">{t.loginBtn}</span>
                </button>
              ) : (
                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  title={t.logoutBtn}
                >
                  <LogOut className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex gap-4 text-xs">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-500" />
              <span className="text-gray-600">
                {t.documents}: {userType === 'premium' ? t.unlimited : `${fileCount}/${LIMITS[userType].files}`}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Send className="w-4 h-4 text-green-500" />
              <span className="text-gray-600">
                {t.messages}: {userType === 'premium' ? t.unlimited : `${msgCount}/${LIMITS[userType].messages}`}
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 px-4 py-3">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-gray-500">{t.quickQuestions}</p>
              <button 
                onClick={() => setShowUploadMenu(true)}
                className="flex items-center gap-1 px-3 py-1 bg-blue-500 text-white text-xs rounded-full hover:bg-blue-600 transition-colors"
              >
                <Upload className="w-3 h-3" />
                <span>{t.uploadFile}</span>
              </button>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  disabled={isLoading}
                  className="px-3 py-2 bg-blue-50 text-blue-600 rounded-full text-sm whitespace-nowrap hover:bg-blue-100 transition-colors border border-blue-200 disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 訊息區域 */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center animate-fade-in">
                <Bot className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg font-medium mb-2">{t.emptyStateTitle}</p>
                <p className="text-gray-400 text-sm">{t.emptyStateSubtitle}</p>
              </div>
            </div>
          ) : (
            messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.type === 'user' ? 'bg-indigo-500' : 'bg-blue-500'
                }`}>
                  {msg.type === 'user' ? (
                    <User className="w-5 h-5 text-white" />
                  ) : (
                    <Bot className="w-5 h-5 text-white" />
                  )}
                </div>
                <div
                  className={`max-w-[70%] px-4 py-3 rounded-2xl ${
                    msg.type === 'user'
                      ? 'bg-indigo-500 text-white'
                      : 'bg-white text-gray-800 shadow-sm border border-gray-200'
                  }`}
                >
                  {/* 這裡可以支援 Markdown，目前先用 whitespace-pre-wrap 保持換行 */}
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))
          )}
          
          {/* 載入中動畫 */}
          {isLoading && (
            <div className="flex gap-3 flex-row">
               <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-blue-500">
                  <Bot className="w-5 h-5 text-white" />
               </div>
               <div className="px-4 py-3 bg-white rounded-2xl shadow-sm border border-gray-200">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                  </div>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* 輸入區域 */}
      <div className="bg-white border-t border-gray-200 px-4 py-4">
        <div className="max-w-4xl mx-auto flex gap-3 items-end relative">
          <div className="relative group">
            <button 
              onClick={() => setShowUploadMenu(!showUploadMenu)}
              className="w-12 h-12 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center hover:bg-gray-200 transition-all"
            >
              <Upload className="w-5 h-5" />
            </button>
            
            <div className="absolute bottom-14 left-1/2 transform -translate-x-1/2 px-3 py-2 bg-gray-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              {t.remainingTooltip} {userType === 'premium' ? t.unlimited : `${LIMITS[userType].files - fileCount}`}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 bg-gray-800"></div>
            </div>
            
            {showUploadMenu && (
              <div className="absolute bottom-14 left-0 w-64 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-40">
                <button 
                  onClick={handleFileUpload}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 border-b border-gray-100"
                >
                  <Upload className="w-5 h-5 text-blue-500" />
                  <span className="text-sm font-medium text-gray-700">{t.uploadFromComputer}</span>
                </button>
                
                <button 
                  onClick={handleFileUpload}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 border-b border-gray-100"
                >
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                  </svg>
                  <span className="text-sm font-medium text-gray-700">{t.uploadFromCloud}</span>
                </button>
                
                <div className="px-4 py-3 bg-gray-50">
                  <p className="text-xs text-gray-500">{t.remainingUploads}</p>
                  <p className="text-lg font-bold text-blue-600">
                    {userType === 'premium' ? t.unlimited : (LIMITS[userType].files - fileCount)}
                  </p>
                </div>
              </div>
            )}
          </div>
          
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={t.inputPlaceholder}
            disabled={isLoading}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSend(inputValue);
              }
            }}
          />
          
          <button 
            onClick={() => handleSend(inputValue)}
            disabled={isLoading || !inputValue.trim()}
            className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-full flex items-center justify-center hover:from-blue-600 hover:to-indigo-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MigrantTaxAI;