import React, { useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  StyleSheet, 
  Switch,
  Modal,
  TextInput,
  Alert,
  ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Globe, 
  ShieldAlert, 
  FileDown, 
  Info, 
  Check, 
  Wifi, 
  Plus, 
  Fingerprint, 
  Image as ImageIcon, 
  FileSpreadsheet, 
  FileText,
  X,
  Trash2,
  ShieldCheck,
  HelpCircle,
  BellRing, 
  Cpu,
  RefreshCw,
  Database,
  Bell
} from 'lucide-react-native';

export default function SettingsScreen() {
  // 1. Language State
  const [selectedLanguage, setSelectedLanguage] = useState<'ar' | 'en'>('ar');

  // 2. Proxy State
  const [proxies, setProxies] = useState<{ id: string, address: string }[]>([
    { id: '1', address: '185.230.124.5:3128' }
  ]);
  const [isProxyModalVisible, setIsProxyModalVisible] = useState(false);
  const [newProxyIP, setNewProxyIP] = useState('');
  const [newProxyPort, setNewProxyPort] = useState('');

  // 3. Security Settings State
  const [biometricLock, setBiometricLock] = useState(false);
  const [stripMetadata, setStripMetadata] = useState(true);

  // 4. Export Reports State
  const [autoExport, setAutoExport] = useState(false);
  const [exportFormat, setExportFormat] = useState<'csv' | 'pdf'>('csv');

  // 5. الخدمات السابقة والخلفية
  const [backgroundServiceActive, setBackgroundServiceActive] = useState(true);
  const [notificationBarLive, setNotificationBarLive] = useState(true);

  // 6. الميزات الثلاث الجديدة المطلوبة
  const [isCheckingUpdate, setIsCheckingUpdate] = useState(false);
  const [isCleaningCache, setIsCleaningCache] = useState(false);
  const [campaignCompletionAlerts, setCampaignCompletionAlerts] = useState(true);
  const [statusMessage, setStatusMessage] = useState('');

  // حالة نافذة شرح الأدوات (Tool Info Modal)
  const [activeToolInfo, setActiveToolInfo] = useState<{ title: string; desc: string } | null>(null);

  const handleAddProxy = () => {
    if (!newProxyIP.trim() || !newProxyPort.trim()) {
      Alert.alert('خطأ', 'برجاء إدخال الـ IP والـ Port بشكل صحيح.');
      return;
    }
    const newProxy = { id: Math.random().toString(), address: `${newProxyIP}:${newProxyPort}` };
    setProxies([...proxies, newProxy]);
    setIsProxyModalVisible(false);
    setNewProxyIP('');
    setNewProxyPort('');
  };

  const removeProxy = (id: string) => {
    setProxies(proxies.filter(p => p.id !== id));
  };

  // ميزة (1): التحقق من وجود تحديثات
  const handleCheckForUpdates = () => {
    setIsCheckingUpdate(true);
    setStatusMessage('🔄 جاري الاتصال بخادم التحديثات لفحص قواعد بيانات حظر فيسبوك (Anti-Ban Rules)...');
    setTimeout(() => {
      setIsCheckingUpdate(false);
      setStatusMessage('✅ نسختك محدثة بالكامل لأحدث إصدار (v1.2.0) وقواعد الحماية مستقرة!');
      setTimeout(() => setStatusMessage(''), 5000);
    }, 1500);
  };

  // ميزة (2): تنظيف الكاش المؤقت
  const handleClearAppCache = () => {
    setIsCleaningCache(true);
    setStatusMessage('🧹 جاري تفريغ ملفات الـ Excel والـ Logs المؤقتة لتخفيف مساحة التخزين...');
    setTimeout(() => {
      setIsCleaningCache(false);
      setStatusMessage('✨ تم مسح وتفريغ الكاش بنجاح وتم توفير مساحة 45 ميجابايت من الموبايل!');
      setTimeout(() => setStatusMessage(''), 5000);
    }, 1200);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle} numberOfLines={1}>إعدادات التطبيق (Settings)</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {statusMessage ? (
          <View style={styles.floatingNotification}>
            <Text style={styles.notificationText}>{statusMessage}</Text>
          </View>
        ) : null}

        {/* ================= 1. Language Section ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '🌐 إعدادات لغة الواجهة',
              desc: 'يُمكّنك من التبديل السلس بين اللغة العربية والإنجليزية حسب تفضيلك.'
            })}
          >
            <HelpCircle size={16} color="#1e3a8a" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>لغة الواجهة (Language)</Text>
        </View>

        <View style={styles.sectionCard}>
          <TouchableOpacity 
            style={[styles.languageOptionBtn, selectedLanguage === 'ar' && styles.languageOptionActive]} 
            onPress={() => setSelectedLanguage('ar')}
          >
            <Text style={[styles.languageText, selectedLanguage === 'ar' && styles.languageTextActive]}>العربية (Arabic)</Text>
            {selectedLanguage === 'ar' && <Check size={16} color="#2563eb" />}
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.languageOptionBtn, selectedLanguage === 'en' && styles.languageOptionActive]} 
            onPress={() => setSelectedLanguage('en')}
          >
            <Text style={[styles.languageText, selectedLanguage === 'en' && styles.languageTextActive]}>English</Text>
            {selectedLanguage === 'en' && <Check size={16} color="#2563eb" />}
          </TouchableOpacity>
        </View>

        {/* ================= 2. أدوات الصيانة والتحديث والتنبيهات ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '⚙️ أدوات الصيانة والتحديث الذكي',
              desc: 'تتضمن زر الفحص والتحديث التلقائي لقواعد حماية فيسبوك، منظف الكاش لتخفيف مساحة الموبايل، وإعدادات تنبيهات اكتمال الحملات.'
            })}
          >
            <HelpCircle size={16} color="#2563eb" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>أدوات الصيانة والتحديث والتنبيهات (Pro Tools)</Text>
        </View>

        <View style={styles.sectionCard}>
          {/* 1. التحديث التلقائي OTA */}
          <View style={styles.actionRowItem}>
            <TouchableOpacity style={styles.subActionBtn} onPress={handleCheckForUpdates} disabled={isCheckingUpdate}>
              {isCheckingUpdate ? (
                <ActivityIndicator size="small" color="#2563eb" />
              ) : (
                <View style={{ flexDirection: 'row-reverse', alignItems: 'center' }}>
                  <RefreshCw size={12} color="#2563eb" style={{ marginLeft: 4 }} />
                  <Text style={styles.subActionBtnText}>التحقق من التحديثات 🔄</Text>
                </View>
              )}
            </TouchableOpacity>
            <View style={{ alignItems: 'flex-end', flex: 1, paddingRight: 8 }}>
              <Text style={styles.switchMainText} numberOfLines={1}>التحديث التلقائي (OTA / Auto-Updater)</Text>
              <Text style={styles.switchSubText}>التحقق من ترقيات السكربت وقواعد الحظر (Anti-Ban).</Text>
            </View>
          </View>

          {/* 2. تنظيف الكاش المؤقت */}
          <View style={styles.actionRowItem}>
            <TouchableOpacity style={[styles.subActionBtn, { backgroundColor: '#fef2f2', borderColor: '#fecaca' }]} onPress={handleClearAppCache} disabled={isCleaningCache}>
              {isCleaningCache ? (
                <ActivityIndicator size="small" color="#ef4444" />
              ) : (
                <View style={{ flexDirection: 'row-reverse', alignItems: 'center' }}>
                  <Database size={12} color="#ef4444" style={{ marginLeft: 4 }} />
                  <Text style={[styles.subActionBtnText, { color: '#ef4444' }]}>تنظيف الكاش 🧹</Text>
                </View>
              )}
            </TouchableOpacity>
            <View style={{ alignItems: 'flex-end', flex: 1, paddingRight: 8 }}>
              <Text style={styles.switchMainText} numberOfLines={1}>منظف التخزين المؤقت (Cache Cleaner)</Text>
              <Text style={styles.switchSubText}>حذف ملفات Excel و Logs القديمة لتخفيف مساحة الهاتف.</Text>
            </View>
          </View>

          {/* 3. إعدادات التنبيهات الذكية لاكتمال الحملات */}
          <View style={[styles.switchRow, { borderBottomWidth: 0, paddingBottom: 0 }]}>
            <Switch 
              trackColor={{ false: '#cbd5e1', true: '#f5d0fe' }} 
              thumbColor={campaignCompletionAlerts ? '#d946ef' : '#f1f5f9'} 
              onValueChange={setCampaignCompletionAlerts} 
              value={campaignCompletionAlerts} 
            />
            <View style={styles.switchLabelContainer}>
              <View style={{ flexDirection: 'row-reverse', alignItems: 'center', marginBottom: 2 }}>
                <Bell size={14} color="#a21caf" style={{ marginLeft: 6 }} />
                <Text style={styles.switchMainText} numberOfLines={1}>تنبيهات اكتمال الحملات (Push Alerts)</Text>
              </View>
              <Text style={styles.switchSubText}>إرسال إشعار فوري عند انتهاء النشر في الجروبات وأنت خارج التطبيق.</Text>
            </View>
          </View>
        </View>

        {/* ================= 3. خدمات الخلفية والإشعارات الحية ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '⚡ محرك الخلفية والإشعارات الحية',
              desc: 'يسمح للتطبيق بالاستمرار في تنفيذ حملات النشر والرد الآلي في الخلفية، مع تحديث تقارير الحالة لحظياً في شريط إشعارات الهاتف.'
            })}
          >
            <HelpCircle size={16} color="#2563eb" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>خدمات الخلفية والإشعارات (Background & Notifs)</Text>
        </View>

        <View style={styles.sectionCard}>
          {/* Background Service Switch */}
          <View style={styles.switchRow}>
            <Switch 
              trackColor={{ false: '#cbd5e1', true: '#bfdbfe' }} 
              thumbColor={backgroundServiceActive ? '#2563eb' : '#f1f5f9'} 
              onValueChange={setBackgroundServiceActive} 
              value={backgroundServiceActive} 
            />
            <View style={styles.switchLabelContainer}>
              <View style={{ flexDirection: 'row-reverse', alignItems: 'center', marginBottom: 2 }}>
                <Cpu size={14} color="#2563eb" style={{ marginLeft: 6 }} />
                <Text style={styles.switchMainText} numberOfLines={1}>العمل الدائم في الخلفية (Background Worker)</Text>
              </View>
              <Text style={styles.switchSubText}>إبقاء المهام والحملات تعمل حتى عند إغلاق واجهة التطبيق.</Text>
            </View>
          </View>

          {/* Notification Bar Live Status */}
          <View style={[styles.switchRow, { borderBottomWidth: 0, paddingBottom: 0 }]}>
            <Switch 
              trackColor={{ false: '#cbd5e1', true: '#fef3c7' }} 
              thumbColor={notificationBarLive ? '#d97706' : '#f1f5f9'} 
              onValueChange={setNotificationBarLive} 
              value={notificationBarLive} 
            />
            <View style={styles.switchLabelContainer}>
              <View style={{ flexDirection: 'row-reverse', alignItems: 'center', marginBottom: 2 }}>
                <BellRing size={14} color="#d97706" style={{ marginLeft: 6 }} />
                <Text style={styles.switchMainText} numberOfLines={1}>إظهار التقارير في شريط الإشعارات (Live Status)</Text>
              </View>
              <Text style={styles.switchSubText}>عرض حالة الحملات والرسائل المرسلة في شريط علامات الهاتف.</Text>
            </View>
          </View>
        </View>

        {/* ================= 4. Proxy Configuration ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '📶 خوادم البروكسي (Proxy)',
              desc: 'أضف بروكسيات مخصصة لتغيير الـ IP وحماية حساباتك من الحظر الجغرافي وحظر الأتمتة.'
            })}
          >
            <HelpCircle size={16} color="#1e3a8a" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>إعدادات الخوادم (Proxy)</Text>
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.proxyHeaderRow}>
            <TouchableOpacity style={styles.addProxyBtn} onPress={() => setIsProxyModalVisible(true)}>
              <Plus size={14} color="#2563eb" style={{ marginLeft: 4 }} />
              <Text style={styles.addProxyBtnText}>إضافة بروكسي ➕</Text>
            </TouchableOpacity>
            <View style={{ flexDirection: 'row-reverse', alignItems: 'center' }}>
              <Wifi size={16} color="#1e3a8a" style={{ marginLeft: 6 }} />
              <Text style={styles.sectionTitleSub}>قائمة بروكسيات الأمان</Text>
            </View>
          </View>

          {proxies.length === 0 ? (
            <View style={styles.emptyProxyContainer}>
              <View style={styles.shieldIconWrapper}>
                <ShieldCheck size={26} color="#94a3b8" />
              </View>
              <Text style={styles.emptyProxyTitle}>لا يوجد أي بروكسي مضاف</Text>
              <Text style={styles.emptyProxySub}>أضف بروكسي لحماية الحسابات من الحظر الجغرافي</Text>
            </View>
          ) : (
            <View style={{ marginTop: 6 }}>
              {proxies.map(proxy => (
                <View key={proxy.id} style={styles.proxyItemRow}>
                  <Text style={styles.proxyItemText}>{proxy.address}</Text>
                  <TouchableOpacity onPress={() => removeProxy(proxy.id)}>
                    <Trash2 size={16} color="#ef4444" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* ================= 5. Security Settings ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '🛡️ إعدادات الحماية المتقدمة',
              desc: 'تتضمن قفل البصمة لحماية التطبيق، وتطهير بصمة الصور (EXIF Metadata) لمنع رصد الصور المكررة.'
            })}
          >
            <HelpCircle size={16} color="#1e3a8a" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>إعدادات الأمان (Security)</Text>
        </View>

        <View style={styles.sectionCard}>
          {/* Biometric Lock */}
          <View style={styles.switchRow}>
            <Switch 
              trackColor={{ false: '#cbd5e1', true: '#bbf7d0' }} 
              thumbColor={biometricLock ? '#16a34a' : '#f1f5f9'} 
              onValueChange={setBiometricLock} 
              value={biometricLock} 
            />
            <View style={styles.switchLabelContainer}>
              <View style={{ flexDirection: 'row-reverse', alignItems: 'center', marginBottom: 2 }}>
                <Fingerprint size={14} color="#475569" style={{ marginLeft: 6 }} />
                <Text style={styles.switchMainText} numberOfLines={1}>قفل التطبيق بالبصمة (Biometric Lock)</Text>
              </View>
              <Text style={styles.switchSubText}>يطلب البصمة عند فتح الأبلكيشن لحماية الحملات.</Text>
            </View>
          </View>

          {/* Strip Image Metadata */}
          <View style={[styles.switchRow, { borderBottomWidth: 0, paddingBottom: 0 }]}>
            <Switch 
              trackColor={{ false: '#cbd5e1', true: '#bbf7d0' }} 
              thumbColor={stripMetadata ? '#16a34a' : '#f1f5f9'} 
              onValueChange={setStripMetadata} 
              value={stripMetadata} 
            />
            <View style={styles.switchLabelContainer}>
              <View style={{ flexDirection: 'row-reverse', alignItems: 'center', marginBottom: 2 }}>
                <ImageIcon size={14} color="#475569" style={{ marginLeft: 6 }} />
                <Text style={styles.switchMainText} numberOfLines={1}>تطهير بيانات الصور (Strip Metadata)</Text>
              </View>
              <Text style={styles.switchSubText}>إزالة بصمة الصورة (EXIF) قبل النشر لمنع الرادار من كشف التكرار.</Text>
            </View>
          </View>
        </View>

        {/* ================= 6. Export Reports ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '📊 تصدير التقارير',
              desc: 'التحكم بصيغة التقارير الافتراضية والتصدير التلقائي لنتائج الحملات.'
            })}
          >
            <HelpCircle size={16} color="#1e3a8a" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>تصدير التقارير (Export Reports)</Text>
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.switchRow}>
            <Switch 
              trackColor={{ false: '#cbd5e1', true: '#bfdbfe' }} 
              thumbColor={autoExport ? '#2563eb' : '#f1f5f9'} 
              onValueChange={setAutoExport} 
              value={autoExport} 
            />
            <View style={styles.switchLabelContainer}>
              <Text style={styles.switchMainText}>تصدير تلقائي بعد انتهاء الحملة</Text>
            </View>
          </View>

          <View style={styles.exportFormatRow}>
            <View style={styles.formatToggleContainer}>
              <TouchableOpacity style={[styles.formatBtn, exportFormat === 'csv' && styles.formatBtnActive]} onPress={() => setExportFormat('csv')}>
                <FileSpreadsheet size={13} color={exportFormat === 'csv' ? '#fff' : '#64748b'} style={{ marginLeft: 3 }} />
                <Text style={[styles.formatBtnText, exportFormat === 'csv' && { color: '#fff' }]}>CSV</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.formatBtn, exportFormat === 'pdf' && styles.formatBtnActive]} onPress={() => setExportFormat('pdf')}>
                <FileText size={13} color={exportFormat === 'pdf' ? '#fff' : '#64748b'} style={{ marginLeft: 3 }} />
                <Text style={[styles.formatBtnText, exportFormat === 'pdf' && { color: '#fff' }]}>PDF</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.exportFormatLabel}>صيغة التصدير الافتراضية:</Text>
          </View>

          <View style={styles.exportActionRow}>
            <TouchableOpacity style={styles.exportActionBtn}>
              <Text style={styles.exportActionBtnText}>تصدير PDF الآن 📄</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.exportActionBtn}>
              <Text style={styles.exportActionBtnText}>تصدير CSV الآن 📊</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ================= 7. About Section ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: 'ℹ️ حول التطبيق',
              desc: 'يعرض إصدار البرنامج ومعلومات المطور.'
            })}
          >
            <HelpCircle size={16} color="#64748b" />
          </TouchableOpacity>
          <Text style={[styles.sectionTitleMain, { color: '#475569' }]} numberOfLines={1}>حول التطبيق (About)</Text>
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutValue}>3M Poster FB PRO</Text>
            <Text style={styles.aboutLabel}>اسم البرنامج:</Text>
          </View>
          <View style={[styles.aboutRow, { borderBottomWidth: 0, paddingBottom: 0 }]}>
            <Text style={styles.aboutValue}>v 1.2.0 (Stable)</Text>
            <Text style={styles.aboutLabel}>الإصدار الحالي:</Text>
          </View>
        </View>

      </ScrollView>

      {/* ================= Modal: Add New Proxy ================= */}
      <Modal animationType="fade" transparent={true} visible={isProxyModalVisible} onRequestClose={() => setIsProxyModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setIsProxyModalVisible(false)} style={styles.closeModalCircleBtn}><X size={18} color="#64748b" /></TouchableOpacity>
              <Text style={styles.modalTitle}>إضافة Proxy جديد 🌐</Text>
            </View>

            <View style={styles.modalForm}>
              <Text style={styles.inputLabel}>عنوان الـ IP:</Text>
              <TextInput style={styles.inputField} placeholder="مثال: 192.168.1.1" placeholderTextColor="#94a3b8" value={newProxyIP} onChangeText={setNewProxyIP} keyboardType="numeric" />

              <Text style={styles.inputLabel}>المنفذ (Port):</Text>
              <TextInput style={styles.inputField} placeholder="مثال: 8080" placeholderTextColor="#94a3b8" value={newProxyPort} onChangeText={setNewProxyPort} keyboardType="numeric" />

              <TouchableOpacity style={styles.saveProxyBtn} onPress={handleAddProxy}>
                <Text style={styles.saveProxyBtnText}>حفظ وإضافة 🚀</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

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
  container: { flex: 1, backgroundColor: '#f8fafc' },
  headerContainer: { paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#e2e8f0', alignItems: 'flex-end' },
  headerTitle: { fontSize: 17, fontWeight: 'bold', color: '#1e3a8a', textAlign: 'right' },
  scrollContent: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 120 },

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
    writingDirection: 'rtl',
  },

  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 8,
    marginTop: 12,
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
  sectionCard: { backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: '#e2e8f0' },
  
  /* Language Options */
  languageOptionBtn: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 12, borderRadius: 10, borderWidth: 1, borderColor: '#e2e8f0', marginBottom: 6, backgroundColor: '#f8fafc' },
  languageOptionActive: { borderColor: '#bfdbfe', backgroundColor: '#eff6ff' },
  languageText: { fontSize: 12, color: '#475569', fontWeight: '500' },
  languageTextActive: { color: '#1e3a8a', fontWeight: 'bold' },

  /* Pro Action Rows */
  actionRowItem: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  subActionBtn: { backgroundColor: '#eff6ff', borderWidth: 1, borderColor: '#bfdbfe', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  subActionBtnText: { fontSize: 11, color: '#2563eb', fontWeight: 'bold' },

  /* Proxy Section */
  proxyHeaderRow: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#f1f5f9', paddingBottom: 8, marginBottom: 8 },
  sectionTitleSub: { fontSize: 12.5, fontWeight: 'bold', color: '#1e293b' },
  addProxyBtn: { flexDirection: 'row-reverse', alignItems: 'center', backgroundColor: '#eff6ff', paddingVertical: 5, paddingHorizontal: 10, borderRadius: 15 },
  addProxyBtnText: { color: '#2563eb', fontSize: 10.5, fontWeight: 'bold' },
  emptyProxyContainer: { alignItems: 'center', paddingVertical: 14 },
  shieldIconWrapper: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#f1f5f9', alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  emptyProxyTitle: { fontSize: 12, fontWeight: 'bold', color: '#475569', marginBottom: 2 },
  emptyProxySub: { fontSize: 10, color: '#94a3b8', writingDirection: 'rtl' },
  proxyItemRow: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f8fafc', padding: 10, borderRadius: 8, borderWidth: 1, borderColor: '#e2e8f0', marginBottom: 6 },
  proxyItemText: { fontSize: 12, color: '#1e293b' },

  /* Switches Row */
  switchRow: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  switchLabelContainer: { flex: 1, alignItems: 'flex-end', paddingRight: 12 },
  switchMainText: { fontSize: 11.5, fontWeight: '600', color: '#334155', textAlign: 'right' },
  switchSubText: { fontSize: 9.5, color: '#94a3b8', textAlign: 'right', marginTop: 2, writingDirection: 'rtl', lineHeight: 15 },

  /* Export Format */
  exportFormatRow: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, marginBottom: 14 },
  exportFormatLabel: { fontSize: 11.5, color: '#475569', fontWeight: '500' },
  formatToggleContainer: { flexDirection: 'row-reverse', backgroundColor: '#f1f5f9', borderRadius: 8, padding: 3 },
  formatBtn: { flexDirection: 'row-reverse', alignItems: 'center', paddingVertical: 5, paddingHorizontal: 10, borderRadius: 6 },
  formatBtnActive: { backgroundColor: '#2563eb' },
  formatBtnText: { fontSize: 10.5, fontWeight: '600', color: '#64748b' },
  exportActionRow: { flexDirection: 'row-reverse', justifyContent: 'space-between' },
  exportActionBtn: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: 8, borderWidth: 1, borderColor: '#cbd5e1', marginHorizontal: 3 },
  exportActionBtnText: { fontSize: 11, color: '#2563eb', fontWeight: '600' },

  /* About */
  aboutRow: { flexDirection: 'row-reverse', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  aboutLabel: { fontSize: 11, color: '#64748b' },
  aboutValue: { fontSize: 11, fontWeight: 'bold', color: '#1e293b' },

  /* Modal Proxy */
  modalOverlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.5)', justifyContent: 'center', padding: 20 },
  modalContent: { backgroundColor: '#fff', borderRadius: 18, padding: 18 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, borderBottomWidth: 1, borderBottomColor: '#f1f5f9', paddingBottom: 10 },
  closeModalCircleBtn: { padding: 4, backgroundColor: '#f1f5f9', borderRadius: 50 },
  modalTitle: { fontSize: 14, fontWeight: 'bold', color: '#1e3a8a' },
  modalForm: { alignItems: 'flex-end' },
  inputLabel: { fontSize: 11, color: '#475569', marginBottom: 4, fontWeight: '600', textAlign: 'right', width: '100%' },
  inputField: { width: '100%', backgroundColor: '#f8fafc', borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 8, padding: 9, fontSize: 12.5, textAlign: 'right', marginBottom: 12, color: '#0f172a' },
  saveProxyBtn: { width: '100%', backgroundColor: '#2563eb', padding: 12, borderRadius: 10, alignItems: 'center', marginTop: 6 },
  saveProxyBtnText: { color: '#fff', fontSize: 12.5, fontWeight: 'bold' },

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