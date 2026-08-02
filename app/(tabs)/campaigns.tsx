import React, { useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  StyleSheet, 
  ActivityIndicator,
  Modal,
  TextInput,
  Switch,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Activity, 
  Play, 
  Pause, 
  XCircle, 
  CheckCircle2, 
  Terminal, 
  AlertCircle,
  RefreshCw,
  TrendingUp,
  Plus,
  X,
  Sliders,
  ShieldCheck,
  RotateCw,
  HelpCircle,
  Calendar,
  AlertOctagon,
  FileSpreadsheet,
  Clock
} from 'lucide-react-native';

const initialCampaigns = [
  {
    id: '1',
    name: 'حملة عقارات التجمع الخامس والرحاب',
    type: 'نشر تلقائي في الجروبات',
    account: 'Mohamed Mahmoud Ali + حساب إضافي',
    status: 'running',
    total: 60,
    success: 38,
    failed: 1,
    progress: 0.63,
    scheduledTime: 'مباشر',
    isRotationActive: true,
    smartPauseOnFail: true,
  },
  {
    id: '2',
    name: 'توزيع عرض الصيف - كورس التسويق',
    type: 'إرسال رسائل جماعية (إنبوكس)',
    account: '3M Sender Pro Acc',
    status: 'paused',
    total: 100,
    success: 45,
    failed: 3,
    progress: 0.45,
    scheduledTime: 'مباشر',
    isRotationActive: false,
    smartPauseOnFail: true,
  },
  {
    id: '3',
    name: 'جدولة - إعلان شقق الساحل الشرير',
    type: 'نشر مجدول في الجروبات',
    account: 'Mohamed Mahmoud Ali',
    status: 'scheduled',
    total: 50,
    success: 0,
    failed: 0,
    progress: 0.0,
    scheduledTime: '2026-07-24 10:00 PM',
    isRotationActive: false,
    smartPauseOnFail: true,
  }
];

export default function CampaignsScreen() {
  const [campaigns, setCampaigns] = useState(initialCampaigns);

  const [selectedFilter, setSelectedFilter] = useState('all');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isCreateModalVisible, setIsCreateModalVisible] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState('');

  // إعدادات بناء الحملة المتقدمة
  const [campaignName, setCampaignName] = useState('');
  const [campaignType, setCampaignType] = useState('نشر تلقائي في الجروبات');
  const [minInterval, setMinInterval] = useState('5');
  const [maxInterval, setMaxInterval] = useState('12');
  const [dailyLimit, setDailyLimit] = useState('20');
  const [simulateScrolling, setSimulateScrolling] = useState(true);
  const [randomDelays, setRandomDelays] = useState(true);

  // الميزات الجديدة: الجدولة، التدوير، والإيقاف الذكي
  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduledDate, setScheduledDate] = useState('2026-07-25');
  const [scheduledTime, setScheduledTime] = useState('09:00 PM');
  const [enableAccountRotation, setEnableAccountRotation] = useState(true);
  const [enableSmartAutoPause, setEnableSmartAutoPause] = useState(true);
  const [failThreshold, setFailThreshold] = useState('3');

  // حالة نافذة شرح الأدوات (Tool Info Modal)
  const [activeToolInfo, setActiveToolInfo] = useState<{ title: string; desc: string } | null>(null);

  const [logs, setLogs] = useState([
    { time: '14:52:10', msg: '🛡️ نظام الحماية نشط ومستعد لمراقبة الحملات الجديدة من الحظر.', type: 'secure' },
    { time: '14:52:15', msg: '🌐 تم تهيئة جدار الحماية ومطهر الميتاداتا بنجاح.', type: 'info' }
  ]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setLogs(prev => [
        { time: new Date().toLocaleTimeString(), msg: '🔄 تم مزامنة إعدادات الـ Anti-Ban وحماية البروفايلات.', type: 'wait' },
        ...prev
      ]);
    }, 700);
  };

  const toggleCampaignStatus = (id: string) => {
    setCampaigns(prev => prev.map(camp => {
      if (camp.id === id) {
        let newStatus = camp.status;
        if (camp.status === 'running') newStatus = 'paused';
        else if (camp.status === 'paused' || camp.status === 'scheduled') newStatus = 'running';
        
        return { ...camp, status: newStatus };
      }
      return camp;
    }));
  };

  // تصدير تقرير منفرد للحملة
  const handleExportCampaignReport = (campName: string) => {
    setNotificationMsg(`📊 تم تصدير تقرير تفصيلي للحملة "${campName}" بصيغة Excel بداخل فولدر /3M Poster FB!`);
    setTimeout(() => setNotificationMsg(''), 5000);
  };

  const handleCreateCampaign = () => {
    if (!campaignName.trim()) {
      Alert.alert('تنبيه', 'برجاء كتابة اسم الحملة التسويقية أولاً.');
      return;
    }

    const newCampaign = {
      id: Math.random().toString(),
      name: campaignName,
      type: isScheduled ? 'نشر مجدول في الجروبات' : campaignType,
      account: enableAccountRotation ? 'Mohamed Mahmoud Ali + حسابات تدوير' : 'Mohamed Mahmoud Ali',
      status: isScheduled ? 'scheduled' : 'running',
      total: parseInt(dailyLimit) || 50,
      success: 0,
      failed: 0,
      progress: 0.0,
      scheduledTime: isScheduled ? `${scheduledDate} ${scheduledTime}` : 'مباشر',
      isRotationActive: enableAccountRotation,
      smartPauseOnFail: enableSmartAutoPause,
    };

    setCampaigns([newCampaign, ...campaigns]);
    setIsCreateModalVisible(false);
    setCampaignName('');
    
    setNotificationMsg(
      isScheduled 
        ? `⏰ تم جدولة الحملة بنجاح لبدء التشغيل تلقائياً في ${scheduledDate} ${scheduledTime}`
        : `🚀 تم إطلاق الحملة بنجاح وبدء تنفيذ عمليات النشر!`
    );
    setTimeout(() => setNotificationMsg(''), 5000);
  };

  const filteredCampaigns = campaigns.filter(c => {
    if (selectedFilter === 'all') return true;
    return c.status === selectedFilter;
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* الهيدر العلوي */}
      <View style={styles.headerBlockContainer}>
        <View style={styles.headerTextWrapper}>
          <Text style={styles.headerTitle} numberOfLines={1}>لوحة التحكم وإدارة الحملات</Text>
          <Text style={styles.headerSubtitle} numberOfLines={2}>راقب حملاتك الإعلانية النشطة، وسجلات الحماية من الحظر فورياً</Text>
        </View>
        
        <View style={styles.headerActionsRow}>
          <TouchableOpacity style={styles.refreshBtn} onPress={handleRefresh}>
            {isRefreshing ? <ActivityIndicator size="small" color="#1e3a8a" /> : <RefreshCw size={14} color="#1e3a8a" />}
          </TouchableOpacity>
          <TouchableOpacity style={styles.createNewCampaignTriggerBtn} onPress={() => setIsCreateModalVisible(true)}>
            <Plus size={14} color="#fff" style={{ marginLeft: 3 }} />
            <Text style={styles.createNewCampaignTriggerText}>إطلاق حملة جديدة 🚀</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {notificationMsg ? (
          <View style={styles.floatingNotification}>
            <Text style={styles.notificationText}>{notificationMsg}</Text>
          </View>
        ) : null}

        {/* ================= 1. كروت الإحصائيات العامة ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '📊 إحصائيات الأداء والحماية',
              desc: 'تعرض ملخص لحجم العمليات التي تم تنفيذها اليوم، نسبة النجاح المباشرة، وعدد الحسابات المحجوبة (صفر بفضل تقنيات الحماية).'
            })}
          >
            <HelpCircle size={16} color="#2563eb" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>إحصائيات الأداء والأمان اللحظية</Text>
        </View>

        <View style={styles.statsGridContainer}>
          <View style={styles.statMiniCard}>
            <View style={[styles.iconDotWrapper, { backgroundColor: '#eff6ff' }]}>
              <TrendingUp size={15} color="#2563eb" />
            </View>
            <Text style={styles.statLabel}>إجمالي المرسل</Text>
            <Text style={[styles.statValue, { color: '#1e293b' }]}>83 عملية</Text>
          </View>

          <View style={styles.statMiniCard}>
            <View style={[styles.iconDotWrapper, { backgroundColor: '#f0fdf4' }]}>
              <CheckCircle2 size={15} color="#16a34a" />
            </View>
            <Text style={styles.statLabel}>العمليات الناجحة</Text>
            <Text style={[styles.statValue, { color: '#16a34a' }]}>83 / 83</Text>
          </View>

          <View style={styles.statMiniCard}>
            <View style={[styles.iconDotWrapper, { backgroundColor: '#fef2f2' }]}>
              <AlertCircle size={15} color="#ef4444" />
            </View>
            <Text style={styles.statLabel}>المحجوبة</Text>
            <Text style={[styles.statValue, { color: '#ef4444' }]}>0 حساب 🛡️</Text>
          </View>
        </View>

        {/* ================= 2. قائمة الحملات التشغيلية ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '📋 مدير الحملات التشغيلية المتقدم',
              desc: 'يُمكّنك من متابعة الحملات الجارية، الجدولة الزمنية المستقبلية، تدوير الحسابات، تصدير تقارير Excel لكل حملة منفردة، والإيقاف الذكي عند التعثر.'
            })}
          >
            <HelpCircle size={16} color="#2563eb" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>📋 قائمة الحملات التشغيلية الحالية</Text>
        </View>

        {/* فلاتر التصفية */}
        <View style={styles.filterTabContainer}>
          <TouchableOpacity style={[styles.filterTabBtn, selectedFilter === 'scheduled' && styles.filterTabBtnActive]} onPress={() => setSelectedFilter('scheduled')}>
            <Text style={[styles.filterTabText, selectedFilter === 'scheduled' && styles.filterTabTextActive]}>المجدولة</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.filterTabBtn, selectedFilter === 'paused' && styles.filterTabBtnActive]} onPress={() => setSelectedFilter('paused')}>
            <Text style={[styles.filterTabText, selectedFilter === 'paused' && styles.filterTabTextActive]}>الموقوفة</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.filterTabBtn, selectedFilter === 'running' && styles.filterTabBtnActive]} onPress={() => setSelectedFilter('running')}>
            <Text style={[styles.filterTabText, selectedFilter === 'running' && styles.filterTabTextActive]}>النشطة</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.filterTabBtn, selectedFilter === 'all' && styles.filterTabBtnActive]} onPress={() => setSelectedFilter('all')}>
            <Text style={[styles.filterTabText, selectedFilter === 'all' && styles.filterTabTextActive]}>الكل</Text>
          </TouchableOpacity>
        </View>

        {filteredCampaigns.map((camp) => (
          <View key={camp.id} style={styles.campaignMainCard}>
            <View style={styles.campHeaderRow}>
              <View style={[
                styles.statusBadge, 
                camp.status === 'running' ? { backgroundColor: '#f0fdf4' } : 
                camp.status === 'scheduled' ? { backgroundColor: '#fef3c7' } : { backgroundColor: '#fff7ed' }
              ]}>
                <Text style={[
                  styles.statusBadgeText, 
                  camp.status === 'running' ? { color: '#16a34a' } : 
                  camp.status === 'scheduled' ? { color: '#d97706' } : { color: '#ea580c' }
                ]}>
                  {camp.status === 'running' ? '● جاري العمل' : camp.status === 'scheduled' ? '⏰ مجدولة' : '● موقوف أمان'}
                </Text>
              </View>

              <View style={{ alignItems: 'flex-end', flex: 1, paddingRight: 8 }}>
                <Text style={styles.campNameText} numberOfLines={1}>{camp.name}</Text>
                <Text style={styles.campSubtitleText} numberOfLines={1}>
                  {`${camp.type} • بروفايل: ${camp.account}`}
                </Text>

                {/* باجات الميزات المتقدمة بداخل الكارت */}
                <View style={styles.campAdvBadgesRow}>
                  {camp.isRotationActive ? (
                    <View style={styles.miniAdvBadge}>
                      <RotateCw size={10} color="#7c3aed" style={{ marginLeft: 3 }} />
                      <Text style={styles.miniAdvBadgeText}>تدوير الحسابات</Text>
                    </View>
                  ) : null}

                  {camp.scheduledTime !== 'مباشر' ? (
                    <View style={[styles.miniAdvBadge, { backgroundColor: '#fef3c7' }]}>
                      <Clock size={10} color="#b45309" style={{ marginLeft: 3 }} />
                      <Text style={[styles.miniAdvBadgeText, { color: '#b45309' }]}>{camp.scheduledTime}</Text>
                    </View>
                  ) : null}

                  {camp.smartPauseOnFail ? (
                    <View style={[styles.miniAdvBadge, { backgroundColor: '#f0fdf4' }]}>
                      <ShieldCheck size={10} color="#16a34a" style={{ marginLeft: 3 }} />
                      <Text style={[styles.miniAdvBadgeText, { color: '#16a34a' }]}>إيقاف ذكي</Text>
                    </View>
                  ) : null}
                </View>
              </View>
            </View>

            <View style={styles.progressSectionWrapper}>
              <View style={styles.progressDataLabels}>
                <Text style={styles.progressPercentText}>{`${Math.round(camp.progress * 100)}%`}</Text>
                <Text style={styles.progressCountText}>{`تم إرسال ${camp.success} من أصل ${camp.total}`}</Text>
              </View>
              <View style={styles.progressBarOuterTrack}>
                <View style={[
                  styles.progressBarInnerFill, 
                  { width: `${camp.progress * 100}%` }, 
                  camp.status === 'paused' && { backgroundColor: '#f97316' },
                  camp.status === 'scheduled' && { backgroundColor: '#d97706' }
                ]} />
              </View>
            </View>

            <View style={styles.campActionsFooterRow}>
              {/* زر تصدير تقرير منفرد للحملة */}
              <TouchableOpacity style={styles.exportReportBtn} onPress={() => handleExportCampaignReport(camp.name)}>
                <FileSpreadsheet size={12} color="#16a34a" style={{ marginLeft: 4 }} />
                <Text style={styles.exportReportBtnText}>تقرير Excel 📊</Text>
              </TouchableOpacity>

              <View style={{ flexDirection: 'row-reverse', alignItems: 'center' }}>
                <TouchableOpacity style={styles.cancelCampBtn}>
                  <XCircle size={13} color="#ef4444" style={{ marginLeft: 3 }} />
                  <Text style={styles.cancelCampBtnText}>إلغاء</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.pauseResumeCampBtn} onPress={() => toggleCampaignStatus(camp.id)}>
                  <Text style={[styles.pauseResumeCampBtnText, { color: camp.status === 'running' ? '#ea580c' : '#16a34a' }]}>
                    {camp.status === 'running' ? '⏸️ إيقاف' : '▶️ تشغيل'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        {/* ================= 3. سجل الرادار الحي (Anti-Ban Terminal) ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '🛡️ سجل الرادار الحي (Anti-Ban Live Terminal)',
              desc: 'يعرض تسلسل خطوة بخطوة لكل عملية حماية متقدمة، بما في ذلك تغيير الـ IP المحاكي، تفكيك السبنتاكس، وتطهير بصمة الصور لتفادي مراقبة خوارزميات فيسبوك.'
            })}
          >
            <HelpCircle size={16} color="#475569" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>🛡️ سجل الرادار الحي ومراوغة الخوارزميات</Text>
          <Terminal size={15} color="#475569" style={{ marginLeft: 6 }} />
        </View>

        <View style={styles.terminalBlackBoxContainer}>
          <ScrollView nestedScrollEnabled style={{ maxHeight: 200 }}>
            {logs.map((log, index) => (
              <View key={index} style={styles.terminalLogRow}>
                <Text style={styles.terminalLogTime}>{`[${log.time}]`}</Text>
                <Text style={[styles.terminalLogMsg, log.type === 'secure' && { color: '#38bdf8' }, log.type === 'wait' && { color: '#fbbf24' }]}>
                  {log.msg}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>

      </ScrollView>

      {/* ================= نافذة إعداد وإطلاق حملة جديدة المنبثقة ================= */}
      <Modal animationType="slide" transparent={true} visible={isCreateModalVisible} onRequestClose={() => setIsCreateModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalFullContentContainer}>
            <View style={styles.modalCustomHeader}>
              <TouchableOpacity onPress={() => setIsCreateModalVisible(false)} style={styles.closeModalCircleBtn}>
                <X size={18} color="#64748b" />
              </TouchableOpacity>

              <Text style={styles.modalCustomHeaderTitle}>إعداد وإطلاق حملة ذكية جديدة 🚀</Text>
            </View>

            <ScrollView contentContainerStyle={styles.modalFormScrollContent} showsVerticalScrollIndicator={false}>
              <View style={styles.formSectionGroupCard}>
                <Text style={styles.formInputLabel}>📌 اسم الحملة التسويقية:</Text>
                <TextInput style={styles.formInputTextFiled} placeholder="مثال: حملة عملاء 7agati store" placeholderTextColor="#94a3b8" value={campaignName} onChangeText={setCampaignName} />
              </View>

              {/* 1. ميزة الجدولة الزمنية المستقبلية */}
              <View style={styles.formSectionGroupCard}>
                <View style={styles.sectionFormSubHeader}>
                  <Calendar size={13} color="#d97706" style={{ marginLeft: 5 }} />
                  <Text style={[styles.sectionFormSubHeaderTitle, { color: '#d97706' }]}>الجدولة الزمنية المستقبلية (Scheduled Launch)</Text>
                </View>

                <View style={styles.modalFormSwitchRow}>
                  <Text style={styles.switchMainHeading}>جدولة الحملة لبدء التشغيل في وقت لاحق</Text>
                  <Switch trackColor={{ false: '#cbd5e1', true: '#fef08a' }} thumbColor={isScheduled ? '#d97706' : '#f1f5f9'} onValueChange={setIsScheduled} value={isScheduled} />
                </View>

                {isScheduled && (
                  <View style={styles.inputsInlineFlexRow}>
                    <View style={styles.halfWidthInputWrapper}>
                      <Text style={styles.formSubInputLabel}>وقت البدء:</Text>
                      <TextInput style={styles.formInputTextFiledCenter} value={scheduledTime} onChangeText={setScheduledTime} />
                    </View>
                    <View style={styles.halfWidthInputWrapper}>
                      <Text style={styles.formSubInputLabel}>تاريخ البدء:</Text>
                      <TextInput style={styles.formInputTextFiledCenter} value={scheduledDate} onChangeText={setScheduledDate} />
                    </View>
                  </View>
                )}
              </View>

              {/* 2. ميزة التدوير الآلي بين الحسابات */}
              <View style={styles.formSectionGroupCard}>
                <View style={styles.sectionFormSubHeader}>
                  <RotateCw size={13} color="#7c3aed" style={{ marginLeft: 5 }} />
                  <Text style={[styles.sectionFormSubHeaderTitle, { color: '#7c3aed' }]}>التدوير الآلي بين الحسابات (Multi-Account Rotation)</Text>
                </View>

                <View style={styles.modalFormSwitchRow}>
                  <Text style={styles.switchMainHeading}>مداورة وتوزيع النشر بين أكثر من حساب آلياً</Text>
                  <Switch trackColor={{ false: '#cbd5e1', true: '#ddd6fe' }} thumbColor={enableAccountRotation ? '#7c3aed' : '#f1f5f9'} onValueChange={setEnableAccountRotation} value={enableAccountRotation} />
                </View>
              </View>

              {/* 3. ميزة الإيقاف الذكي عند التعثر */}
              <View style={styles.formSectionGroupCard}>
                <View style={styles.sectionFormSubHeader}>
                  <AlertOctagon size={13} color="#ef4444" style={{ marginLeft: 5 }} />
                  <Text style={[styles.sectionFormSubHeaderTitle, { color: '#ef4444' }]}>الإيقاف الذكي عند التعثر (Smart Auto-Pause)</Text>
                </View>

                <View style={styles.modalFormSwitchRow}>
                  <Text style={styles.switchMainHeading}>إيقاف مؤقت تلقائي عند تكرار الفشل</Text>
                  <Switch trackColor={{ false: '#cbd5e1', true: '#fecaca' }} thumbColor={enableSmartAutoPause ? '#ef4444' : '#f1f5f9'} onValueChange={setEnableSmartAutoPause} value={enableSmartAutoPause} />
                </View>

                {enableSmartAutoPause && (
                  <View style={{ marginTop: 6 }}>
                    <Text style={styles.formSubInputLabel}>إيقاف الحملة فوراً بعد عدد أخطاء متتالية:</Text>
                    <TextInput style={styles.formInputTextFiledCenter} value={failThreshold} onChangeText={setFailThreshold} keyboardType="numeric" />
                  </View>
                )}
              </View>

              <View style={styles.formSectionGroupCard}>
                <View style={styles.sectionFormSubHeader}>
                  <Sliders size={13} color="#1e3a8a" style={{ marginLeft: 5 }} />
                  <Text style={styles.sectionFormSubHeaderTitle}>الفواصل الزمنية والحد اليومي</Text>
                </View>
                <View style={styles.inputsInlineFlexRow}>
                  <View style={styles.halfWidthInputWrapper}>
                    <Text style={styles.formSubInputLabel}>أقصى انتظار (دقائق)</Text>
                    <TextInput style={styles.formInputTextFiledCenter} value={maxInterval} onChangeText={setMaxInterval} keyboardType="numeric" />
                  </View>
                  <View style={styles.halfWidthInputWrapper}>
                    <Text style={styles.formSubInputLabel}>أقل انتظار (دقائق)</Text>
                    <TextInput style={styles.formInputTextFiledCenter} value={minInterval} onChangeText={setMinInterval} keyboardType="numeric" />
                  </View>
                </View>
                <Text style={styles.formSubInputLabel}>الحد الأقصى اليومي لكل حساب:</Text>
                <TextInput style={styles.formInputTextFiled} value={dailyLimit} onChangeText={setDailyLimit} keyboardType="numeric" />
              </View>

              <View style={styles.formSectionGroupCard}>
                <View style={styles.sectionFormSubHeader}>
                  <ShieldCheck size={13} color="#16a34a" style={{ marginLeft: 5 }} />
                  <Text style={styles.sectionFormSubHeaderTitle}>حزمة تخطي الحظر (Anti-Ban Suite)</Text>
                </View>
                <View style={styles.modalFormSwitchRow}>
                  <Text style={styles.switchMainHeading}>محاكاة التصفح البشري الفعلي</Text>
                  <Switch trackColor={{ false: '#cbd5e1', true: '#bbf7d0' }} thumbColor={simulateScrolling ? '#16a34a' : '#f1f5f9'} onValueChange={setSimulateScrolling} value={simulateScrolling} />
                </View>
                <View style={styles.modalFormSwitchRow}>
                  <Text style={styles.switchMainHeading}>فترات انتظار عشوائية ومتغيرة</Text>
                  <Switch trackColor={{ false: '#cbd5e1', true: '#bbf7d0' }} thumbColor={randomDelays ? '#16a34a' : '#f1f5f9'} onValueChange={setRandomDelays} value={randomDelays} />
                </View>
              </View>

              <View style={styles.modalActionButtonsFooterRow}>
                <TouchableOpacity style={styles.modalCancelTriggerBtn} onPress={() => setIsCreateModalVisible(false)}>
                  <Text style={styles.modalCancelTriggerBtnText}>إلغاء</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalSaveTriggerBtn} onPress={handleCreateCampaign}>
                  <Text style={styles.modalSaveTriggerBtnText}>
                    {isScheduled ? 'حفظ وجدولة الحملة ⏰' : 'إطلاق الحملة فوراً 🚀'}
                  </Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* ================= نافذة الشرح والاستعلام المنبثقة (Info Modal) ================= */}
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
    backgroundColor: '#f8fafc' 
  },
  headerBlockContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  headerTextWrapper: {
    alignItems: 'flex-end',
    marginBottom: 10,
  },
  headerTitle: { 
    fontSize: 17, 
    fontWeight: 'bold', 
    color: '#1e3a8a', 
    textAlign: 'right',
    flexShrink: 1
  },
  headerSubtitle: { 
    fontSize: 11, 
    color: '#64748b', 
    marginTop: 2, 
    textAlign: 'right' 
  },
  headerActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  refreshBtn: { 
    padding: 8, 
    backgroundColor: '#f1f5f9', 
    borderRadius: 10, 
    borderWidth: 1, 
    borderColor: '#e2e8f0' 
  },
  createNewCampaignTriggerBtn: { 
    backgroundColor: '#2563eb', 
    paddingVertical: 8, 
    paddingHorizontal: 12, 
    borderRadius: 10, 
    flexDirection: 'row-reverse', 
    alignItems: 'center' 
  },
  createNewCampaignTriggerText: { 
    color: '#fff', 
    fontSize: 12, 
    fontWeight: 'bold' 
  },
  scrollContent: { 
    paddingHorizontal: 16,
    paddingTop: 12,
    // تم ضبط المسافة السفلية لتفادي مشكلة البار السفلي بالكامل
    paddingBottom: 120 
  },
  floatingNotification: {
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
  statsGridContainer: { 
    flexDirection: 'row-reverse', 
    justifyContent: 'space-between', 
    marginBottom: 15,
  },
  statMiniCard: { 
    flex: 1, // التوسيط الكامل والتوزيع المتساوي
    backgroundColor: '#fff', 
    borderRadius: 14, 
    borderWidth: 1, 
    borderColor: '#e2e8f0', 
    paddingVertical: 12, 
    paddingHorizontal: 4,
    marginHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconDotWrapper: { 
    padding: 6, 
    borderRadius: 8, 
    marginBottom: 6 
  },
  statLabel: { 
    fontSize: 10.5, 
    color: '#64748b',
    textAlign: 'center' // التوسيط
  },
  statValue: { 
    fontSize: 12, 
    fontWeight: 'bold', 
    marginTop: 4,
    textAlign: 'center' // التوسيط
  },
  filterTabContainer: { 
    flexDirection: 'row-reverse', 
    backgroundColor: '#edf2f7', 
    borderRadius: 12, 
    padding: 4, 
    marginBottom: 15 
  },
  filterTabBtn: { 
    flex: 1, 
    paddingVertical: 8, 
    alignItems: 'center', 
    borderRadius: 10 
  },
  filterTabBtnActive: { 
    backgroundColor: '#fff', 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.05, 
    shadowRadius: 4, 
    elevation: 2 
  },
  filterTabText: { 
    fontSize: 11.5, 
    color: '#64748b' 
  },
  filterTabTextActive: { 
    color: '#1e3a8a', 
    fontWeight: 'bold' 
  },
  campaignMainCard: { 
    backgroundColor: '#fff', 
    borderRadius: 16, 
    borderWidth: 1, 
    borderColor: '#e2e8f0', 
    padding: 14, 
    marginBottom: 12 
  },
  campHeaderRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'flex-start' 
  },
  statusBadge: { 
    paddingHorizontal: 10, 
    paddingVertical: 4, 
    borderRadius: 20 
  },
  statusBadgeText: { 
    fontSize: 9.5, 
    fontWeight: '600' 
  },
  campNameText: { 
    fontSize: 13, 
    fontWeight: 'bold', 
    color: '#1e293b', 
    textAlign: 'right',
    flexShrink: 1,
    marginBottom: 2
  },
  campSubtitleText: { 
    fontSize: 11, 
    color: '#64748b', 
    marginTop: 2, 
    textAlign: 'right',
    flexShrink: 1
  },
  campAdvBadgesRow: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    marginTop: 6,
  },
  miniAdvBadge: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: '#f3e8ff',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginLeft: 6,
    marginTop: 4,
  },
  miniAdvBadgeText: {
    fontSize: 9.5,
    color: '#7c3aed',
    fontWeight: 'bold',
  },
  progressSectionWrapper: { 
    marginTop: 12 
  },
  progressDataLabels: { 
    flexDirection: 'row-reverse', 
    justifyContent: 'space-between', 
    marginBottom: 6 
  },
  progressPercentText: { 
    fontSize: 12, 
    fontWeight: 'bold', 
    color: '#1e3a8a' 
  },
  progressCountText: { 
    fontSize: 11, 
    color: '#64748b' 
  },
  progressBarOuterTrack: { 
    height: 8, 
    backgroundColor: '#f1f5f9', 
    borderRadius: 10, 
    overflow: 'hidden' 
  },
  progressBarInnerFill: { 
    height: '100%', 
    backgroundColor: '#2563eb', 
    borderRadius: 10,
    position: 'absolute',
    right: 0
  },
  campActionsFooterRow: { 
    flexDirection: 'row-reverse', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginTop: 14, 
    borderTopWidth: 1, 
    borderTopColor: '#f1f5f9', 
    paddingTop: 10 
  },
  exportReportBtn: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
    borderWidth: 1,
    borderColor: '#bbf7d0',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  exportReportBtnText: {
    fontSize: 11,
    color: '#16a34a',
    fontWeight: 'bold',
  },
  cancelCampBtn: { 
    flexDirection: 'row-reverse', 
    alignItems: 'center', 
    paddingVertical: 5, 
    paddingHorizontal: 10, 
    borderWidth: 1, 
    borderColor: '#fca5a5', 
    borderRadius: 8,
    marginLeft: 8
  },
  cancelCampBtnText: { 
    fontSize: 11, 
    color: '#ef4444',
    fontWeight: '500'
  },
  pauseResumeCampBtn: { 
    paddingVertical: 5, 
    paddingHorizontal: 12, 
    borderWidth: 1, 
    borderColor: '#e2e8f0', 
    borderRadius: 8, 
    backgroundColor: '#f8fafc' 
  },
  pauseResumeCampBtnText: { 
    fontSize: 11, 
    fontWeight: '600' 
  },
  terminalBlackBoxContainer: { 
    backgroundColor: '#0f172a', 
    borderRadius: 14, 
    padding: 14 
  },
  terminalLogRow: { 
    flexDirection: 'row-reverse', 
    marginBottom: 8,
    alignItems: 'flex-start' // لضبط المحاذاة مع النصوص متعددة الأسطر
  },
  terminalLogTime: { 
    color: '#94a3b8', 
    fontSize: 11, 
    marginLeft: 8,
    marginTop: 2 // مسافة صغيرة لتتساوى مع السطر الأول من النص
  },
  terminalLogMsg: { 
    color: '#f8fafc', 
    fontSize: 11.5, 
    textAlign: 'right', 
    flex: 1,
    flexShrink: 1,
    lineHeight: 18, // مسافة مريحة بين السطور
    writingDirection: 'rtl', // حل مشكلة قص أو انعكاس النصوص العربية
  },
  modalOverlay: { 
    flex: 1, 
    backgroundColor: 'rgba(15, 23, 42, 0.6)', 
    justifyContent: 'flex-end' 
  },
  modalFullContentContainer: { 
    backgroundColor: '#fff', 
    borderTopLeftRadius: 24, 
    borderTopRightRadius: 24, 
    height: '88%' 
  },
  modalCustomHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 16, 
    paddingVertical: 14, 
    borderBottomWidth: 1, 
    borderBottomColor: '#f1f5f9' 
  },
  closeModalCircleBtn: { 
    padding: 6, 
    backgroundColor: '#f1f5f9', 
    borderRadius: 50 
  },
  modalCustomHeaderTitle: { 
    fontSize: 14, 
    fontWeight: 'bold', 
    color: '#1e3a8a' 
  },
  modalFormScrollContent: { 
    padding: 16 
  },
  formSectionGroupCard: { 
    backgroundColor: '#f8fafc', 
    borderRadius: 14, 
    borderWidth: 1, 
    borderColor: '#e2e8f0', 
    padding: 12, 
    marginBottom: 12 
  },
  formInputLabel: { 
    fontSize: 11.5, 
    fontWeight: 'bold', 
    color: '#334155', 
    textAlign: 'right', 
    marginBottom: 6 
  },
  formInputTextFiled: { 
    backgroundColor: '#fff', 
    borderWidth: 1, 
    borderColor: '#cbd5e1', 
    borderRadius: 8, 
    padding: 8, 
    fontSize: 12, 
    color: '#0f172a', 
    textAlign: 'right' 
  },
  formInputTextFiledCenter: { 
    backgroundColor: '#fff', 
    borderWidth: 1, 
    borderColor: '#cbd5e1', 
    borderRadius: 8, 
    padding: 8, 
    fontSize: 12, 
    textAlign: 'center' 
  },
  sectionFormSubHeader: { 
    flexDirection: 'row-reverse', 
    alignItems: 'center', 
    borderBottomWidth: 1, 
    borderBottomColor: '#cbd5e1', 
    paddingBottom: 6, 
    marginBottom: 10 
  },
  sectionFormSubHeaderTitle: { 
    fontSize: 11.5, 
    fontWeight: 'bold', 
    color: '#1e3a8a' 
  },
  inputsInlineFlexRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 10,
    marginTop: 6
  },
  halfWidthInputWrapper: { 
    width: '48%' 
  },
  formSubInputLabel: { 
    fontSize: 10.5, 
    color: '#475569', 
    textAlign: 'right', 
    marginBottom: 4 
  },
  modalFormSwitchRow: { 
    flexDirection: 'row-reverse', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingVertical: 8, 
    borderBottomWidth: 1, 
    borderBottomColor: '#e2e8f0' 
  },
  switchMainHeading: { 
    fontSize: 11, 
    fontWeight: '600', 
    color: '#334155' 
  },
  modalActionButtonsFooterRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginTop: 10 
  },
  modalCancelTriggerBtn: { 
    backgroundColor: '#f1f5f9', 
    borderRadius: 10, 
    paddingVertical: 12, 
    width: '30%', 
    alignItems: 'center', 
    borderWidth: 1, 
    borderColor: '#cbd5e1' 
  },
  modalCancelTriggerBtnText: { 
    color: '#64748b', 
    fontSize: 12 
  },
  modalSaveTriggerBtn: { 
    backgroundColor: '#2563eb', 
    borderRadius: 10, 
    paddingVertical: 12, 
    width: '66%', 
    alignItems: 'center' 
  },
  modalSaveTriggerBtnText: { 
    color: '#fff', 
    fontSize: 12, 
    fontWeight: 'bold' 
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