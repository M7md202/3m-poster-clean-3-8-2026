import React, { useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  StyleSheet, 
  TextInput, 
  Switch,
  ActivityIndicator,
  Modal
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  MessageSquare, 
  Play, 
  Pause, 
  Search, 
  CheckCircle2, 
  FileSpreadsheet, 
  User, 
  Clock, 
  Calendar, 
  Code, 
  Filter, 
  Sparkles, 
  MessageCircle,
  Zap,
  Image,
  Film,
  Paperclip,
  Save,
  Brain,
  Tag,
  HelpCircle,
  X
} from 'lucide-react-native';

const initialConversations = [
  { id: 'c1', name: 'أحمد محمود', lastActive: 'منذ ساعتين', totalMessages: 14, selected: true, lastIntent: 'السعر كام', crmTag: 'VIP' },
  { id: 'c2', name: 'منى علي', lastActive: 'منذ يوم', totalMessages: 8, selected: true, lastIntent: 'تفاصيل الشحن', crmTag: 'تم الطلب' },
  { id: 'c3', name: 'كريم حسن', lastActive: 'منذ 3 أيام', totalMessages: 3, selected: false, lastIntent: 'العنوان فين', crmTag: 'في الانتظار' },
];

const initialAutoResponses = [
  { id: 'r1', keyword: 'بكام', reply: 'أهلاً بك يا فندم! السعر حالياً داخل العرض هو 350 جنيهاً فقط لفترة محدودة لفترة الصيف 🌟' },
  { id: 'r2', keyword: 'تفاصيل', reply: 'مرحباً بك! تفاصيل المنتج تم إرسالها لك، ويمكنك تفعيل الطلب مباشرة بالرد بكلمة (تأكيد).' },
];

export default function InboxScreen() {
  const [conversations, setConversations] = useState(initialConversations);
  const [searchQuery, setSearchQuery] = useState('');
  const [messageText, setMessageText] = useState('');
  const [intentQuery, setIntentQuery] = useState(''); 
  const [safetyInterval, setSafetyInterval] = useState<'safe' | 'fast'>('safe');
  const [customDelay, setCustomDelay] = useState('30');

  // حالات نوع المحتوى والوسائط المرفقة
  const [contentType, setContentType] = useState<'text' | 'image' | 'video'>('text');
  const [attachedMediaName, setAttachedMediaName] = useState<string | null>(null);
  const [isSelectingMedia, setIsSelectingMedia] = useState(false);

  // ميزة جدولة الحملة (Scheduler)
  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduleDate, setScheduleDate] = useState('2026-07-19');
  const [scheduleTime, setScheduleTime] = useState('14:00');

  // ميزة المجيب الآلي الذكي (Auto-Responder)
  const [isAutoResponderActive, setIsAutoResponderActive] = useState(true);
  const [autoResponses, setAutoResponses] = useState(initialAutoResponses);
  const [newKeyword, setNewKeyword] = useState('');
  const [newReply, setNewReply] = useState('');

  // الذكاء الاصطناعي ومحاكاة الكتابة البشرية
  const [isAiClassifying, setIsAiClassifying] = useState(false);
  const [selectedTagFilter, setSelectedTagFilter] = useState('الكل');
  const [humanTypingSimulation, setHumanTypingSimulation] = useState(true);

  // حالات حملة المراسلة الجماعية
  const [isCampaignActive, setIsCampaignActive] = useState(false);
  const [sentCount, setSentCount] = useState(1950);
  const [totalTarget, setTotalTarget] = useState(3000);
  const [isExporting, setIsExporting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  // حالة نافذة الشرح والاستعلام المنبثقة (Info Modal)
  const [activeToolInfo, setActiveToolInfo] = useState<{ title: string; desc: string } | null>(null);

  const availableTags = ['الكل', 'VIP', 'تم الطلب', 'في الانتظار'];

  const insertMessageTag = (tag: string) => {
    setMessageText(prev => prev + " " + tag);
  };

  const handleSelectMedia = () => {
    setIsSelectingMedia(true);
    setTimeout(() => {
      if (contentType === 'image') {
        setAttachedMediaName('🔥_مخطط_العرض_الجديد_تصميم.png');
      } else if (contentType === 'video') {
        setAttachedMediaName('فيديو_شرح_المميزات_المشروع.mp4');
      }
      setIsSelectingMedia(false);
    }, 800);
  };

  const handleSaveMessageTemplate = () => {
    if (!messageText.trim()) return;
    const fileName = `قالب_رسالة_${messageText.slice(0, 10).replace(/\s/g, '_')}.txt`;
    setStatusMessage(`💾 تم حفظ قالب الرسالة بنجاح داخل فولدر الموبايل المستقل: /3M Poster FB/${fileName}`);
    setTimeout(() => setStatusMessage(''), 5000);
  };

  const handleExportInboxToExcel = () => {
    setIsExporting(true);
    setTimeout(() => {
      setStatusMessage(`📊 تم سحب وتصدير داتا 3,000 عميل من الـ Inbox في ملف: /3M Poster FB/Inbox_Customers.xlsx`);
      setIsExporting(false);
      setTimeout(() => setStatusMessage(''), 5000);
    }, 1200);
  };

  const handleAddAutoResponseRule = () => {
    if (!newKeyword.trim() || !newReply.trim()) return;
    const newRule = {
      id: Math.random().toString(),
      keyword: newKeyword,
      reply: newReply
    };
    setAutoResponses(prev => [newRule, ...prev]);
    setNewKeyword('');
    setNewReply('');
    setStatusMessage(`🤖 تم إضافة قاعدة الرد التلقائي للكلمة المفتاحية [${newKeyword}] بنجاح!`);
    setTimeout(() => setStatusMessage(''), 4000);
  };

  // تشغيل تصنيف الذكاء الاصطناعي لنوايا العملاء
  const handleAiIntentAnalysis = () => {
    setIsAiClassifying(true);
    setStatusMessage('🧠 جاري فحص وتحليل نية الشراء لجميع محادثات الـ Inbox عبر نموذج الـ AI...');
    setTimeout(() => {
      setIsAiClassifying(false);
      setStatusMessage('✨ تم تصنيف المحادثات بنجاح! (تم رصد 2 عملاء جاهزين للشراء الفوري VIP 🔥)');
      setTimeout(() => setStatusMessage(''), 5000);
    }, 1500);
  };

  const toggleSelectConversation = (id: string) => {
    setConversations(prev => prev.map(c => c.id === id ? { ...c, selected: !c.selected } : c));
  };

  const filteredConversations = conversations.filter(c => {
    const matchesSearch = c.name.includes(searchQuery) && c.lastIntent.includes(intentQuery);
    const matchesTag = selectedTagFilter === 'الكل' || c.crmTag === selectedTagFilter;
    return matchesSearch && matchesTag;
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* الهيدر العلوي المنسق */}
      <View style={styles.header}>
        <Text style={styles.headerTitle} numberOfLines={1}>إعادة استهداف عملاء الـ Inbox</Text>
        <Text style={styles.headerSubtitle} numberOfLines={2}>مراسلة جماعية مخصصة لكل من تواصل مع الصفحة التجارية سابقاً</Text>
        <Text style={styles.clientWelcomeText}>أهلاً (Mohamed) 👋</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {statusMessage ? (
          <View style={styles.notificationBanner}>
            <Text style={styles.notificationText}>{statusMessage}</Text>
          </View>
        ) : null}

        {/* ================= 1. لوحة تعقب ومراقبة حملة المراسلة الجماعية ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '🚀 لوحة مراقبة حملات الـ Inbox',
              desc: 'تعرض حالة إرسال الرسائل الجماعية للعملاء الحاليين، نسبة النجاح، مع إمكانية التشغيل والإيقاف الآمن للحملة.'
            })}
          >
            <HelpCircle size={16} color="#d946ef" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>متابعة الحملة الإعلانية النشطة</Text>
        </View>

        <View style={[styles.campaignCard, isCampaignActive && { borderColor: '#d946ef' }]}>
          <View style={styles.campaignHeader}>
            <View style={styles.statusBadge}>
              <View style={[styles.statusDot, { backgroundColor: isCampaignActive ? '#d946ef' : '#64748b' }]} />
              <Text style={styles.statusBadgeText}>
                {isCampaignActive ? 'حملة المراسلة الجماعية نشطة حالياً...' : 'الحملة متوقفة مؤقتاً'}
              </Text>
            </View>
            <TouchableOpacity 
              style={[styles.controlBtn, { backgroundColor: isCampaignActive ? '#fef2f2' : '#fdf4ff' }]}
              onPress={() => setIsCampaignActive(!isCampaignActive)}
            >
              {isCampaignActive ? <Pause size={16} color="#ef4444" /> : <Play size={16} color="#d946ef" />}
            </TouchableOpacity>
          </View>

          <View style={styles.progressContainer}>
            <View style={styles.progressLabelRow}>
              <Text style={styles.progressPercentage}>{`${Math.round((sentCount / totalTarget) * 100)}%`}</Text>
              <Text style={styles.progressCountText}>{`تم إرسال ${sentCount} رسالة من إجمالي ${totalTarget} عميل مستهدف`}</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: `${(sentCount / totalTarget) * 100}%` }]} />
            </View>
          </View>

          <View style={styles.campaignMiniStats}>
            <Text style={styles.miniStatText}>نجاح التسليم: <Text style={{color: '#16a34a', fontWeight: 'bold'}}>98.5%</Text></Text>
            <Text style={styles.miniStatText}>معدل الأمان الحركي: <Text style={{color: '#2563eb', fontWeight: 'bold'}}>مؤمن كلياً 🛡️</Text></Text>
          </View>
        </View>

        {/* ================= 2. صندوق كتابة وصناعة العرض التسويقي المطور ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '💬 صانع محتوى الرسائل التسويقية',
              desc: 'يُتيح لك إضافة صور أو فيديوهات مرفقة مع الرسالة، استخدام كبسولات التخصيص المتغيرة (مثل اسم العميل لمنع الحظر)، وحفظ القوالب للمستقبل.'
            })}
          >
            <HelpCircle size={16} color="#2563eb" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>تكوين الرسالة ونوع المحتوى الإعلاني</Text>
        </View>

        <View style={styles.messageComposerCard}>
          <View style={styles.contentTypeSelectorRow}>
            <TouchableOpacity 
              style={[styles.typeBtn, contentType === 'video' && styles.typeBtnActiveVideo]} 
              onPress={() => { setContentType('video'); setAttachedMediaName(null); }}
            >
              <Film size={13} color={contentType === 'video' ? '#fff' : '#64748b'} style={{ marginLeft: 4 }} />
              <Text style={[styles.typeBtnText, contentType === 'video' && { color: '#fff' }]}>نص + فيديو</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.typeBtn, contentType === 'image' && styles.typeBtnActiveImage]} 
              onPress={() => { setContentType('image'); setAttachedMediaName(null); }}
            >
              <Image size={13} color={contentType === 'image' ? '#fff' : '#64748b'} style={{ marginLeft: 4 }} />
              <Text style={[styles.typeBtnText, contentType === 'image' && { color: '#fff' }]}>نص + صورة</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.typeBtn, contentType === 'text' && styles.typeBtnActiveText]} 
              onPress={() => { setContentType('text'); setAttachedMediaName(null); }}
            >
              <MessageCircle size={13} color={contentType === 'text' ? '#fff' : '#64748b'} style={{ marginLeft: 4 }} />
              <Text style={[styles.typeBtnText, contentType === 'text' && { color: '#fff' }]}>نص فقط</Text>
            </TouchableOpacity>
          </View>

          {contentType !== 'text' && (
            <View style={styles.mediaAttachmentWrapper}>
              <TouchableOpacity style={styles.selectMediaUploadBtn} onPress={handleSelectMedia} disabled={isSelectingMedia}>
                {isSelectingMedia ? (
                  <ActivityIndicator size="small" color="#d946ef" />
                ) : (
                  <View style={{ flexDirection: 'row-reverse', alignItems: 'center' }}>
                    <Paperclip size={13} color="#d946ef" style={{ marginLeft: 5 }} />
                    <Text style={styles.selectMediaUploadBtnText} numberOfLines={1}>
                      {attachedMediaName ? 'تغيير الملف المرفق 🔄' : `اختر ملف الـ ${contentType === 'image' ? 'صورة' : 'فيديو'}`}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
              {attachedMediaName && (
                <View style={styles.mediaNameBadge}>
                  <Text style={styles.mediaNameBadgeText} numberOfLines={1}>{attachedMediaName} ✅</Text>
                </View>
              )}
            </View>
          )}

          <TextInput 
            style={styles.messageInput}
            placeholder="اكتب هنا نص العرض التسويقي المرفق مع الحملة..."
            placeholderTextColor="#94a3b8"
            multiline={true}
            numberOfLines={4}
            value={messageText}
            onChangeText={setMessageText}
          />

          <Text style={styles.spintaxTitle}>✨ كبسولات التخصيص ومنع الحظر الذكي (تدرج تلقائياً):</Text>
          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.spintaxScroll} contentContainerStyle={{flexDirection: 'row-reverse'}}>
            <TouchableOpacity style={styles.tagBadgeBtn} onPress={() => insertMessageTag('{customer_name}')}>
              <User size={11} color="#d946ef" style={{ marginLeft: 3 }} />
              <Text style={styles.tagBadgeText}>اسم العميل</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.tagBadgeBtn} onPress={() => insertMessageTag('{rand_code}')}>
              <Code size={11} color="#2563eb" style={{ marginLeft: 3 }} />
              <Text style={styles.tagBadgeText}>كود عشوائي</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.tagBadgeBtn} onPress={() => insertMessageTag('{time}')}>
              <Clock size={11} color="#10b981" style={{ marginLeft: 3 }} />
              <Text style={styles.tagBadgeText}>الوقت الحالي</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.tagBadgeBtn} onPress={() => insertMessageTag('{date}')}>
              <Calendar size={11} color="#f59e0b" style={{ marginLeft: 3 }} />
              <Text style={styles.tagBadgeText}>تاريخ اليوم</Text>
            </TouchableOpacity>
          </ScrollView>

          <TouchableOpacity style={styles.saveTemplateBtn} onPress={handleSaveMessageTemplate}>
            <Save size={13} color="#a21caf" style={{ marginLeft: 4 }} />
            <Text style={styles.saveTemplateBtnText}>حفظ قالب الرسالة الحالي في الفولدر 💾</Text>
          </TouchableOpacity>
        </View>

        {/* ================= 3. قائمة المحادثات والفلترة (CRM Tags) ================= */}
        <View style={styles.searchHeaderContainer}>
          <View style={styles.sectionHeaderRow}>
            <TouchableOpacity 
              style={styles.infoHelpIconBtn}
              onPress={() => setActiveToolInfo({
                title: '🏷️ نظام تصنيف العملاء (CRM Tags)',
                desc: 'يتيح لك فلترة المحادثات عبر تاجات مخصصة (VIP، تم الطلب، في الانتظار) لتسهيل استهداف فئات محددة بدقة عالية.'
              })}
            >
              <HelpCircle size={16} color="#2563eb" />
            </TouchableOpacity>
            <Text style={styles.sectionTitleMain} numberOfLines={1}>
              {`قائمة المحادثات المستهدفة (${filteredConversations.length})`}
            </Text>
          </View>

          {/* شريط فلاتر الـ CRM Tags */}
          <View style={styles.crmTagFilterBar}>
            <Text style={styles.categoryFilterLabel}>🏷️ الفرز بتاج الـ CRM:</Text>
            <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} contentContainerStyle={{ flexDirection: 'row-reverse' }}>
              {availableTags.map(tag => (
                <TouchableOpacity
                  key={tag}
                  style={[
                    styles.crmTagChipBtn,
                    selectedTagFilter === tag && styles.crmTagChipActiveBtn
                  ]}
                  onPress={() => setSelectedTagFilter(tag)}
                >
                  <Tag size={10} color={selectedTagFilter === tag ? '#fff' : '#64748b'} style={{ marginLeft: 4 }} />
                  <Text style={[styles.crmTagChipText, selectedTagFilter === tag && { color: '#fff' }]}>
                    {tag}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.searchBarBox}>
            <TextInput 
              style={styles.searchInput}
              placeholder="ابحث باسم عميل محدد..."
              placeholderTextColor="#94a3b8"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <Search size={16} color="#94a3b8" style={{ marginLeft: 6 }} />
          </View>
        </View>

        {filteredConversations.length > 0 ? (
          filteredConversations.map(convo => (
            <View key={convo.id} style={styles.convoCardItem}>
              <View style={styles.convoRightSide}>
                <View style={styles.avatarBox}>
                  <MessageSquare size={16} color="#d946ef" />
                </View>
                <View style={{ alignItems: 'flex-end', marginRight: 8, flex: 1 }}>
                  <View style={{ flexDirection: 'row-reverse', alignItems: 'center' }}>
                    <Text style={styles.convoNameText} numberOfLines={1}>{convo.name}</Text>
                    <View style={styles.crmBadgeItem}>
                      <Text style={styles.crmBadgeText}>{convo.crmTag}</Text>
                    </View>
                  </View>
                  <Text style={styles.convoMetaText} numberOfLines={1}>آخر شات: "{convo.lastIntent}" • {convo.lastActive}</Text>
                </View>
              </View>
              <Switch 
                trackColor={{ false: '#cbd5e1', true: '#f5d0fe' }}
                thumbColor={convo.selected ? '#d946ef' : '#f1f5f9'}
                onValueChange={() => toggleSelectConversation(convo.id)}
                value={convo.selected}
              />
            </View>
          ))
        ) : (
          <View style={styles.emptyStateCard}>
            <Text style={styles.emptyStateText}>لا توجد محادثات مطابقة للتاج أو البحث الحالي</Text>
          </View>
        )}

        {/* ================= 4. المجيب الآلي الذكي (Auto-Responder) ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '🤖 البوت الآلي للرد الفوري',
              desc: 'يراقب رسائل الوارد (Inbox) للعملاء، وعند رصد كلمات مفتاحية معينة (مثل "سعر" أو "تفاصيل")، يرد تلقائياً بالنيابة عن الصفحة.'
            })}
          >
            <HelpCircle size={16} color="#d946ef" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>الرد التلقائي الذكي على الكلمات المفتاحية</Text>
        </View>

        <View style={styles.autoResponderCard}>
          <View style={styles.schedulerSwitchRow}>
            <Text style={styles.schedulerLabel}>تشغيل البوت للرد التلقائي حالياً:</Text>
            <Switch 
              trackColor={{ false: '#cbd5e1', true: '#f5d0fe' }}
              thumbColor={isAutoResponderActive ? '#d946ef' : '#f1f5f9'}
              onValueChange={setIsAutoResponderActive}
              value={isAutoResponderActive}
            />
          </View>

          {isAutoResponderActive && (
            <View style={styles.autoResponderContainer}>
              <Text style={styles.filterLabelDescription}>➕ إضافة قاعدة رد ذكية جديدة:</Text>
              <View style={styles.addRuleBoxRow}>
                <TextInput 
                  style={[styles.ruleInput, { flex: 0.35 }]} 
                  placeholder="الكلمة المفتاحية" 
                  placeholderTextColor="#94a3b8"
                  value={newKeyword}
                  onChangeText={setNewKeyword}
                />
                <TextInput 
                  style={[styles.ruleInput, { flex: 0.65 }]} 
                  placeholder="نص الرد الفوري..." 
                  placeholderTextColor="#94a3b8"
                  value={newReply}
                  onChangeText={setNewReply}
                />
              </View>
              <TouchableOpacity style={styles.addRuleBtn} onPress={handleAddAutoResponseRule}>
                <Text style={styles.addRuleBtnText}>تثبيت قاعدة الرد التلقائي في النظام ⚡</Text>
              </TouchableOpacity>

              <Text style={styles.subSectionTitleInside}>📋 القواعد المفعلة حالياً في الذاكرة الحركية:</Text>
              {autoResponses.map((rule) => (
                <View key={rule.id} style={styles.ruleItemBadge}>
                  <Text style={styles.ruleKeywordText} numberOfLines={1}>إذا كتب العميل: "{rule.keyword}"</Text>
                  <Text style={styles.ruleReplyText} numberOfLines={2}>يرد السيستم بـ: {rule.reply}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* ================= 5. جدولة حملات المراسلة تلقائياً ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '⏰ مجدول حملات المراسلة',
              desc: 'يُمكّنك من ضبط وقت وتاريخ مستقبلي ليبدأ التطبيق بإرسال الـ Inbox تلقائياً دون الحاجة لتواجدك.'
            })}
          >
            <HelpCircle size={16} color="#f59e0b" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>جدولة الحملة تلقائياً (Campaign Scheduler)</Text>
        </View>

        <View style={styles.schedulerCard}>
          <View style={styles.schedulerSwitchRow}>
            <Text style={styles.schedulerLabel}>تفعيل إطلاق الحملة في وقت لاحق:</Text>
            <Switch 
              trackColor={{ false: '#cbd5e1', true: '#fef3c7' }}
              thumbColor={isScheduled ? '#f59e0b' : '#f1f5f9'}
              onValueChange={setIsScheduled}
              value={isScheduled}
            />
          </View>

          {isScheduled && (
            <View style={styles.schedulerInputsContainer}>
              <View style={styles.schedulerInputWrapper}>
                <Text style={styles.miniLabelText}>تاريخ الإرسال:</Text>
                <TextInput 
                  style={styles.schedulerInput}
                  value={scheduleDate}
                  onChangeText={setScheduleDate}
                  placeholder="YYYY-MM-DD"
                />
              </View>
              <View style={styles.schedulerInputWrapper}>
                <Text style={styles.miniLabelText}>وقت البدء (24h):</Text>
                <TextInput 
                  style={styles.schedulerInput}
                  value={scheduleTime}
                  onChangeText={setScheduleTime}
                  placeholder="HH:MM"
                />
              </View>
            </View>
          )}
        </View>

        {/* ================= 6. الرد الذكي بالذكاء الاصطناعي (AI Intent) ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '🧠 الرد الذكي بالذكاء الاصطناعي (AI Intent)',
              desc: 'يحلل نوايا العملاء في الـ Inbox صعوداً وهبوطاً ويصنفهم آلياً حسب رغبتهم الشرائية (جاهز للشراء، يسأل عن السعر، إلخ) لتوفير داتا مخصصة.'
            })}
          >
            <HelpCircle size={16} color="#7c3aed" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>🧠 تصنيف وتحليل نوايا العملاء بالـ AI</Text>
        </View>

        <View style={styles.aiCard}>
          <Text style={styles.filterLabelDescription}>تصنيف محادثات الصندوق الوارد واستخراج العملاء الأكثر اهتماماً بالشراء:</Text>
          <TouchableOpacity style={styles.aiActionBtn} onPress={handleAiIntentAnalysis} disabled={isAiClassifying}>
            {isAiClassifying ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <View style={{ flexDirection: 'row-reverse', alignItems: 'center' }}>
                <Brain size={15} color="#fff" style={{ marginLeft: 6 }} />
                <Text style={styles.aiActionBtnText}>تحليل نوايا العملاء بالـ AI 🧠</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* ================= 7. محاكاة سرعة وقفات الكتابة البشرية (Typing Delay) ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '⏱️ محاكاة سرعة الكتابة البشرية (Typing Delay)',
              desc: 'تمنع حظر فيسبوك للمراسلة عبر إظهار مؤشر "جاري الكتابة..." لعدة ثوانٍ قبل إرسال الرسالة تماماً كالاستخدام البشري الطبيعي.'
            })}
          >
            <HelpCircle size={16} color="#16a34a" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>⏱️ محاكاة سرعة وقفات الكتابة البشرية</Text>
        </View>

        <View style={styles.typingDelayCard}>
          <View style={styles.schedulerSwitchRow}>
            <View style={{ alignItems: 'flex-end', flex: 1 }}>
              <Text style={styles.schedulerLabel}>إظهار حالة "جاري الكتابة..." قبل الإرسال</Text>
              <Text style={styles.warmUpSubText}>محاكاة تردد وكتابة الشخص الحقيقي لتفادي الحظر</Text>
            </View>
            <Switch 
              trackColor={{ false: '#cbd5e1', true: '#bbf7d0' }}
              thumbColor={humanTypingSimulation ? '#16a34a' : '#f1f5f9'}
              onValueChange={setHumanTypingSimulation}
              value={humanTypingSimulation}
            />
          </View>
        </View>

        {/* ================= 8. فلاتر الفرز المتقدمة وإعدادات الأمان والتصدير ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '🎯 الفلاتر والأمان وتصدير الداتا',
              desc: 'تتيح لك تصفية العملاء حسب نية الشراء السابقة، ضبط فواصل الأمان الثابتة لتفادي حظر الـ Messenger، وتصدير داتا العملاء لملف Excel.'
            })}
          >
            <HelpCircle size={16} color="#2563eb" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>فلاتر الفرز المتقدمة وإعدادات الأمان والتصدير</Text>
        </View>

        <View style={styles.filterCard}>
          <Text style={styles.filterLabelDescription}>🎯 الفلترة الذكية بكلمة مفتاحية داخل المحادثات السابقة:</Text>
          <View style={styles.intentSearchBox}>
            <TextInput 
              style={styles.intentInput}
              placeholder="اكتب الكلمة المفتاحية للفرز (مثال: السعر)..."
              placeholderTextColor="#cbd5e1"
              value={intentQuery}
              onChangeText={setIntentQuery}
            />
            <Sparkles size={14} color="#d946ef" style={{ marginLeft: 6 }} />
          </View>

          <Text style={styles.filterLabelDescription}>🛡️ نظام حماية صندوق الوارد والـ Messenger:</Text>
          <View style={styles.safetyRowSwitch}>
            <TouchableOpacity 
              style={[styles.safetyBtn, safetyInterval === 'fast' && styles.safetyBtnFastActive]} 
              onPress={() => setSafetyInterval('fast')}
            >
              <Zap size={11} color={safetyInterval === 'fast' ? '#fff' : '#ef4444'} style={{ marginLeft: 3 }} />
              <Text style={[styles.safetyText, safetyInterval === 'fast' && { color: '#fff' }]}>سريع (مخاطرة)</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.safetyBtn, safetyInterval === 'safe' && styles.safetyBtnSafeActive]} 
              onPress={() => setSafetyInterval('safe')}
            >
              <MessageCircle size={11} color={safetyInterval === 'safe' ? '#fff' : '#16a34a'} style={{ marginLeft: 3 }} />
              <Text style={[styles.safetyText, safetyInterval === 'safe' && { color: '#fff' }]}>وضع آمن عشوائي</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.customDelayContainerRow}>
            <Text style={styles.miniLabelText}>الفاصل الزمني الثابت (بالثواني):</Text>
            <TextInput 
              style={styles.miniInput}
              placeholder="30"
              placeholderTextColor="#cbd5e1"
              keyboardType="numeric"
              value={customDelay}
              onChangeText={setCustomDelay}
            />
          </View>

          <TouchableOpacity style={styles.exportExcelBtn} onPress={handleExportInboxToExcel} disabled={isExporting}>
            {isExporting ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <View style={{ flexDirection: 'row-reverse', alignItems: 'center' }}>
                <FileSpreadsheet size={15} color="#fff" style={{ marginLeft: 5 }} />
                <Text style={styles.exportExcelBtnText}>سحب وتصدير عملاء الـ Inbox لشيت Excel 📊</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* ================= 9. سجل تقارير الإرسال اللحظي ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '📊 سجل تقارير الإرسال الحي',
              desc: 'يُظهر تأكيد وصول الرسائل للعملاء بالتوقيت الفعلي لضمان نجاح الحملة التسويقية.'
            })}
          >
            <HelpCircle size={16} color="#10b981" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>السجل الحي لرسائل العروض الآن</Text>
        </View>

        <View style={styles.logContainerBox}>
          <View style={styles.logRowDetail}>
            <CheckCircle2 size={14} color="#10b981" style={{ marginLeft: 8, marginTop: 2 }} />
            <View style={styles.logTextWrapper}>
              <Text style={styles.logMainText}>تم تسليم الرسالة بنجاح إلى العميل: [أحمد محمود] مخصصة باسمه ✅</Text>
              <Text style={styles.logSubText}>منذ ثانيتين • رمز الأمان المتغير: #3M_X9</Text>
            </View>
          </View>
        </View>

      </ScrollView>

      {/* ================= نافذة الشرح والاستعلام المنبثقة ================= */}
      <Modal animationType="fade" transparent={true} visible={!!activeToolInfo} onRequestClose={() => setActiveToolInfo(null)}>
        <View style={styles.modalOverlayCenter}>
          <View style={styles.modalInfoContentBox}>
            <View style={styles.modalHeaderRow}>
              <TouchableOpacity onPress={() => setActiveToolInfo(null)} style={styles.closeModalCircleBtn}>
                <X size={18} color="#64748b" />
              </TouchableOpacity>
              <Text style={styles.modalHeaderTitle}>{activeToolInfo?.title}</Text>
            </View>
            <Text style={styles.modalDescriptionText}>{activeToolInfo?.desc}</Text>
            <TouchableOpacity style={styles.dismissModalBtn} onPress={() => setActiveToolInfo(null)}>
              <Text style={styles.dismissModalBtnText}>فهمت ذلك 👍</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    alignItems: 'flex-end',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1e3a8a',
    textAlign: 'right',
  },
  headerSubtitle: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 3,
    textAlign: 'right',
  },
  clientWelcomeText: {
    fontSize: 11.5,
    color: '#2563eb',
    fontWeight: '600',
    textAlign: 'right',
    marginTop: 4,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    // تم ضبط المسافة السفلية بدقة لتفادي البار السفلي بالكامل
    paddingBottom: 120,
  },
  notificationBanner: {
    backgroundColor: '#1e3a8a',
    padding: 10,
    borderRadius: 10,
    marginBottom: 12,
  },
  notificationText: {
    color: '#fff',
    fontSize: 11.5,
    fontWeight: 'bold',
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 10,
    marginTop: 14,
  },
  sectionTitleMain: {
    fontSize: 13.5,
    fontWeight: 'bold',
    color: '#0f172a',
    textAlign: 'right',
    flexShrink: 1,
  },
  infoHelpIconBtn: {
    padding: 4,
    marginRight: 6,
  },
  campaignCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 14,
    marginBottom: 16,
  },
  campaignHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusBadge: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginLeft: 5,
  },
  statusBadgeText: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#475569',
  },
  controlBtn: {
    padding: 7,
    borderRadius: 50,
  },
  progressContainer: {
    width: '100%',
  },
  progressLabelRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  progressPercentage: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#d946ef',
  },
  progressCountText: {
    fontSize: 11,
    color: '#64748b',
  },
  progressBarBg: {
    height: 7,
    backgroundColor: '#e2e8f0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#d946ef',
    borderRadius: 4,
    position: 'absolute',
    right: 0,
  },
  campaignMiniStats: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 8,
  },
  miniStatText: {
    fontSize: 10.5,
    color: '#475569',
  },
  messageComposerCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 14,
    marginBottom: 16,
  },
  contentTypeSelectorRow: {
    flexDirection: 'row-reverse',
    backgroundColor: '#f1f5f9',
    borderRadius: 10,
    padding: 3,
    marginBottom: 10,
  },
  typeBtn: {
    flex: 1,
    flexDirection: 'row-reverse',
    paddingVertical: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  typeBtnText: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '600',
  },
  typeBtnActiveText: { backgroundColor: '#2563eb' },
  typeBtnActiveImage: { backgroundColor: '#10b981' },
  typeBtnActiveVideo: { backgroundColor: '#d946ef' },
  mediaAttachmentWrapper: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    padding: 8,
    marginBottom: 10,
  },
  selectMediaUploadBtn: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#f5d0fe',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  selectMediaUploadBtnText: {
    fontSize: 11,
    color: '#a21caf',
    fontWeight: '600',
  },
  mediaNameBadge: {
    backgroundColor: '#f0fdf4',
    borderWidth: 1,
    borderColor: '#bbf7d0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    maxWidth: '55%',
  },
  mediaNameBadgeText: {
    fontSize: 10,
    color: '#16a34a',
    fontWeight: '500',
  },
  messageInput: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    padding: 10,
    fontSize: 12.5,
    color: '#0f172a',
    textAlign: 'right',
    height: 75,
    textAlignVertical: 'top',
    writingDirection: 'rtl',
    lineHeight: 18,
  },
  spintaxTitle: {
    fontSize: 10.5,
    fontWeight: '500',
    color: '#475569',
    textAlign: 'right',
    marginTop: 10,
    marginBottom: 5,
  },
  spintaxScroll: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  tagBadgeBtn: {
    flexDirection: 'row-reverse',
    backgroundColor: '#fdf4ff',
    borderWidth: 1,
    borderColor: '#f5d0fe',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignItems: 'center',
    marginLeft: 6,
  },
  tagBadgeText: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#a21caf',
  },
  saveTemplateBtn: {
    flexDirection: 'row-reverse',
    backgroundColor: '#fdf4ff',
    borderWidth: 1,
    borderColor: '#f5d0fe',
    borderRadius: 10,
    paddingVertical: 9,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  saveTemplateBtnText: {
    fontSize: 11.5,
    color: '#a21caf',
    fontWeight: 'bold',
  },
  schedulerCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#fde68a',
    padding: 14,
    marginBottom: 16,
  },
  schedulerSwitchRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  schedulerLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },
  schedulerInputsContainer: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#fef3c7',
    paddingTop: 10,
  },
  schedulerInputWrapper: {
    width: '48%',
  },
  schedulerInput: {
    backgroundColor: '#fefbc3',
    borderWidth: 1,
    borderColor: '#fef08a',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 5,
    fontSize: 11.5,
    color: '#0f172a',
    textAlign: 'center',
    marginTop: 3,
  },
  autoResponderCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f5d0fe',
    padding: 14,
    marginBottom: 16,
  },
  autoResponderContainer: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#fdf4ff',
    paddingTop: 10,
  },
  addRuleBoxRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  ruleInput: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
    fontSize: 11,
    color: '#0f172a',
    textAlign: 'right',
    marginLeft: 5,
    writingDirection: 'rtl',
  },
  addRuleBtn: {
    backgroundColor: '#a21caf',
    paddingVertical: 7,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  addRuleBtnText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  subSectionTitleInside: {
    fontSize: 11,
    fontWeight: '700',
    color: '#475569',
    textAlign: 'right',
    marginBottom: 5,
  },
  ruleItemBadge: {
    backgroundColor: '#faf5ff',
    borderWidth: 1,
    borderColor: '#e9d5ff',
    borderRadius: 8,
    padding: 8,
    marginBottom: 6,
  },
  ruleKeywordText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#7e22ce',
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  ruleReplyText: {
    fontSize: 10.5,
    color: '#5b21b6',
    textAlign: 'right',
    marginTop: 2,
    writingDirection: 'rtl',
  },
  aiCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e9d5ff',
    padding: 14,
    marginBottom: 16,
  },
  aiActionBtn: {
    backgroundColor: '#7c3aed',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  aiActionBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  typingDelayCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#bbf7d0',
    padding: 14,
    marginBottom: 16,
  },
  warmUpSubText: {
    fontSize: 10,
    color: '#64748b',
    marginTop: 2,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  filterCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#bfdbfe',
    padding: 14,
    marginBottom: 16,
  },
  filterLabelDescription: {
    fontSize: 11.5,
    color: '#475569',
    textAlign: 'right',
    marginBottom: 6,
    marginTop: 2,
    writingDirection: 'rtl',
  },
  intentSearchBox: {
    flexDirection: 'row-reverse',
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    paddingHorizontal: 10,
    alignItems: 'center',
    marginBottom: 12,
  },
  intentInput: {
    flex: 1,
    paddingVertical: 7,
    fontSize: 12,
    color: '#0f172a',
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  safetyRowSwitch: {
    flexDirection: 'row-reverse',
    backgroundColor: '#f1f5f9',
    borderRadius: 10,
    padding: 3,
    marginBottom: 10,
  },
  safetyBtn: {
    flex: 1,
    flexDirection: 'row-reverse',
    paddingVertical: 7,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  safetyBtnSafeActive: { backgroundColor: '#16a34a' },
  safetyBtnFastActive: { backgroundColor: '#ef4444' },
  safetyText: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '600',
  },
  customDelayContainerRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
    marginBottom: 12,
    backgroundColor: '#f8fafc',
    padding: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  miniLabelText: {
    fontSize: 11.5,
    color: '#475569',
    fontWeight: '500',
    textAlign: 'right',
  },
  miniInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontSize: 12,
    color: '#0f172a',
    textAlign: 'center',
    width: 65,
  },
  exportExcelBtn: {
    backgroundColor: '#16a34a',
    paddingVertical: 11,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  exportExcelBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  searchHeaderContainer: {
    flexDirection: 'column',
    marginBottom: 10,
  },
  crmTagFilterBar: {
    marginTop: 6,
    marginBottom: 6,
  },
  categoryFilterLabel: {
    fontSize: 10.5,
    color: '#64748b',
    textAlign: 'right',
    marginBottom: 5,
    fontWeight: '500',
  },
  crmTagChipBtn: {
    flexDirection: 'row-reverse',
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 5,
  },
  crmTagChipActiveBtn: {
    backgroundColor: '#2563eb',
  },
  crmTagChipText: {
    fontSize: 10.5,
    color: '#64748b',
    fontWeight: '600',
  },
  searchBarBox: {
    flexDirection: 'row-reverse',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    paddingHorizontal: 10,
    alignItems: 'center',
    marginTop: 4,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 7,
    fontSize: 11.5,
    color: '#0f172a',
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  convoCardItem: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 10,
    marginBottom: 8,
  },
  convoRightSide: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    flex: 1,
    paddingLeft: 8,
  },
  avatarBox: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: '#fdf4ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  convoNameText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#334155',
    textAlign: 'right',
  },
  crmBadgeItem: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
    marginRight: 6,
  },
  crmBadgeText: {
    fontSize: 9,
    color: '#2563eb',
    fontWeight: 'bold',
  },
  convoMetaText: {
    fontSize: 10,
    color: '#64748b',
    marginTop: 2,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  emptyStateCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  emptyStateText: {
    fontSize: 11,
    color: '#94a3b8',
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  logContainerBox: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  logRowDetail: {
    flexDirection: 'row-reverse',
    alignItems: 'flex-start',
    paddingVertical: 8,
  },
  logTextWrapper: {
    flex: 1,
    alignItems: 'flex-end',
  },
  logMainText: {
    fontSize: 11.5,
    color: '#334155',
    textAlign: 'right',
    lineHeight: 18,
    writingDirection: 'rtl',
  },
  logSubText: {
    fontSize: 9.5,
    color: '#94a3b8',
    marginTop: 3,
  },
  modalOverlayCenter: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalInfoContentBox: {
    backgroundColor: '#fff',
    borderRadius: 16,
    width: '100%',
    padding: 18,
    elevation: 5,
  },
  modalHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    paddingBottom: 10,
    marginBottom: 12,
  },
  closeModalCircleBtn: {
    padding: 4,
    backgroundColor: '#f1f5f9',
    borderRadius: 50,
  },
  modalHeaderTitle: {
    fontSize: 13.5,
    fontWeight: 'bold',
    color: '#1e3a8a',
    textAlign: 'right',
    flex: 1,
    marginLeft: 8,
  },
  modalDescriptionText: {
    fontSize: 12,
    color: '#475569',
    textAlign: 'right',
    lineHeight: 20,
    backgroundColor: '#f8fafc',
    padding: 12,
    borderRadius: 10,
    marginBottom: 14,
    writingDirection: 'rtl',
  },
  dismissModalBtn: {
    backgroundColor: '#2563eb',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  dismissModalBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});