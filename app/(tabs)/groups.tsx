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
  Users2, 
  FileText, 
  Play, 
  Pause, 
  Search, 
  CheckCircle2, 
  Image as ImageIcon,
  RefreshCw,
  Globe,
  Sliders,
  Lock,
  Filter,
  Share2,
  Save,
  FileSpreadsheet,
  FolderOpen,
  UploadCloud,
  DownloadCloud,
  Code,
  Clock,
  Calendar,
  UserCheck,
  CheckSquare,
  Square,
  PlusCircle,
  X,
  Trash2,
  Tag,
  UserPlus,
  HelpCircle
} from 'lucide-react-native';

const initialJoinedGroups = [
  { id: 'j1', name: 'جروب عقارات التجمع الخامس والرحاب', members: '145K', selected: true, isBlacklisted: false, category: 'عقارات' },
  { id: 'j2', name: 'تجار ملابس الجملة في مصر (العتبة والموسكي)', members: '92K', selected: true, isBlacklisted: false, category: 'ملابس' },
  { id: 'j3', name: 'جروب عقارات التجمع الخامس والرحاب', members: '145K', selected: false, isBlacklisted: false, category: 'عقارات' },
  { id: 'j4', name: 'جروب العائلة الشخصي (سرّي للغاية)', members: '18', selected: false, isBlacklisted: true, category: 'عام' },
];

const initialSavedFiles = [
  { id: 'f1', name: 'داتا_جروبات_العقارات_المفتوحة.xlsx', date: '2026-07-18', size: '24 KB', type: 'excel' },
  { id: 'f2', name: 'منشور_عرض_الجمعة_البيضاء.txt', date: '2026-07-15', size: '2 KB', type: 'post' },
];

export default function GroupsScreen() {
  const [joinedGroups, setJoinedGroups] = useState(initialJoinedGroups);
  const [joinedSearch, setJoinedSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('الكل');
  
  const [postText, setPostText] = useState('');
  const [postType, setPostType] = useState<'text' | 'image'>('text');
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  
  // حالات حملة النشر
  const [isCampaignActive, setIsCampaignActive] = useState(false);
  const [postedCount, setPostedCount] = useState(14);
  const [totalTarget, setTotalTarget] = useState(45);

  // حالات محرك البحث العالمي
  const [globalKeyword, setGlobalKeyword] = useState('');
  const [privacyMode, setPrivacyMode] = useState<'all' | 'public' | 'private'>('all');
  const [isAutoApproveOnly, setIsAutoApproveOnly] = useState(false);
  const [minMembersCount, setMinMembersCount] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isAutoJoining, setIsAutoJoining] = useState(false);
  const [globalSearchResults, setGlobalSearchResults] = useState<any[]>([]);

  // حالات مدير الملفات والإشعارات
  const [savedFiles, setSavedFiles] = useState(initialSavedFiles);
  const [fileMessage, setFileMessage] = useState('');

  // حالة نافذة شرح الأدوات (Tool Info Modal)
  const [activeToolInfo, setActiveToolInfo] = useState<{ title: string; desc: string } | null>(null);

  const availableCategories = ['الكل', 'عقارات', 'ملابس', 'تجارة', 'عام'];

  const insertSpintaxTag = (tag: string) => {
    setPostText(prev => prev + " " + tag);
  };

  // أداة مسح وإزالة المجموعات المكررة
  const handleDeduplicateGroups = () => {
    const seenNames = new Set<string>();
    const uniqueGroups: typeof joinedGroups = [];
    let removedCount = 0;

    joinedGroups.forEach(group => {
      const cleanName = group.name.trim().toLowerCase();
      if (seenNames.has(cleanName)) {
        removedCount++;
      } else {
        seenNames.add(cleanName);
        uniqueGroups.push(group);
      }
    });

    setJoinedGroups(uniqueGroups);
    setFileMessage(
      removedCount > 0
        ? `🧹 تم تنظيف وإزالة ${removedCount} مجموعة مكررة بنجاح!`
        : '👍 القائمة ناصعة ونظيفة، لا توجد مجموعات مكررة.'
    );
    setTimeout(() => setFileMessage(''), 4000);
  };

  const toggleBlacklistGroup = (id: string) => {
    setJoinedGroups(prev => prev.map(g => {
      if (g.id === id) {
        return { 
          ...g, 
          isBlacklisted: !g.isBlacklisted, 
          selected: g.isBlacklisted ? g.selected : false 
        };
      }
      return g;
    }));
  };

  const toggleGroupSelect = (id: string) => {
    setJoinedGroups(prev => prev.map(g => g.id === id ? { ...g, selected: !g.selected } : g));
  };

  const handleSelectAllGroups = (select: boolean) => {
    setJoinedGroups(prev => prev.map(g => g.isBlacklisted ? g : { ...g, selected: select }));
  };

  const handleGlobalSearch = () => {
    if (!globalKeyword.trim()) return;
    setIsSearching(true);
    
    setTimeout(() => {
      const mockResults = [
        { id: 'g1', name: `عقارات ومقاولات كبرى - ${globalKeyword}`, members: '250,400', privacy: 'public', autoApprove: true, category: 'عقارات' },
        { id: 'g2', name: `رابطة تجار ومصانع [${globalKeyword}] مصر`, members: '84,120', privacy: 'public', autoApprove: true, category: 'تجارة' },
        { id: 'g3', name: `كل ما يخص ${globalKeyword} شوبينج واستثمار`, members: '12,500', privacy: 'private', autoApprove: false, category: 'عام' },
        { id: 'g4', name: `جروب البيع والشراء لخدمات ${globalKeyword}`, members: '198,000', privacy: 'public', autoApprove: false, category: 'عقارات' },
      ];

      let filtered = mockResults;
      if (privacyMode !== 'all') {
        filtered = filtered.filter(g => g.privacy === privacyMode);
      }
      if (isAutoApproveOnly) {
        filtered = filtered.filter(g => g.autoApprove === true);
      }
      if (minMembersCount) {
        const minNum = parseInt(minMembersCount) || 0;
        filtered = filtered.filter(g => parseInt(g.members.replace(/,/g, '')) >= minNum);
      }

      setGlobalSearchResults(filtered);
      setIsSearching(false);
    }, 1200);
  };

  const handleBulkAutoJoin = () => {
    if (globalSearchResults.length === 0) return;
    setIsAutoJoining(true);
    setFileMessage('🤝 جاري إرسال طلبات الانضمام المباشرة وتجاوز أسئلة الأدمن تلقائياً...');

    setTimeout(() => {
      setIsAutoJoining(false);
      setFileMessage(`✅ تم إرسال طلبات الانضمام بنجاح لـ ${globalSearchResults.length} مجموعة!`);
      setTimeout(() => setFileMessage(''), 5000);
    }, 2000);
  };

  const handleAddResultsToTargetGroups = () => {
    if (globalSearchResults.length === 0) return;
    const newItems = globalSearchResults.map((g, idx) => ({
      id: `scraped_${Date.now()}_${idx}`,
      name: g.name,
      members: g.members,
      selected: true,
      isBlacklisted: false,
      category: g.category || 'عام'
    }));

    setJoinedGroups(prev => [...newItems, ...prev]);
    setFileMessage(`🎯 تم إضافة ${globalSearchResults.length} مجموعة بنجاح إلى قائمة النشر المستهدفة!`);
    setTimeout(() => setFileMessage(''), 4000);
  };

  const handleExportToExcel = () => {
    if (globalSearchResults.length === 0) return;
    const fileName = `داتا_${globalKeyword || 'جروبات'}_${Date.now().toString().slice(-4)}.xlsx`;
    
    const newFile = {
      id: Date.now().toString(),
      name: fileName,
      date: new Date().toISOString().split('T')[0],
      size: `${globalSearchResults.length * 6} KB`,
      type: 'excel'
    };

    setSavedFiles([newFile, ...savedFiles]);
    setFileMessage(`📊 تم تصدير ${globalSearchResults.length} جروب بنجاح داخل فولدر الموبايل: /3M Poster FB/${fileName}`);
    setTimeout(() => setFileMessage(''), 5000);
  };

  const handleSavePost = () => {
    if (!postText.trim()) return;
    const fileName = `منشور_${postText.slice(0, 10).replace(/\s/g, '_')}.txt`;
    
    const newFile = {
      id: Date.now().toString(),
      name: fileName,
      date: new Date().toISOString().split('T')[0],
      size: '1 KB',
      type: 'post'
    };

    setSavedFiles([newFile, ...savedFiles]);
    setFileMessage(`💾 تم حفظ قالب المنشور بنجاح داخل فولدر الموبايل: /3M Poster FB/${fileName}`);
    setTimeout(() => setFileMessage(''), 5000);
  };

  const handlePickImage = () => {
    setAttachedImage('🔥_صورة_العرض_التسويقي_المطهر.jpg');
  };

  const filteredJoinedGroups = joinedGroups.filter(g => {
    const matchesSearch = g.name.toLowerCase().includes(joinedSearch.toLowerCase());
    const matchesCategory = selectedCategory === 'الكل' || g.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* الهيدر العلوي */}
      <View style={styles.header}>
        <Text style={styles.headerTitle} numberOfLines={1}>النشر والبحث المتقدم في الجروبات</Text>
        <Text style={styles.headerSubtitle} numberOfLines={2}>إدارة النشر وسحب المجموعات المستهدفة بفلاتر أمان ذكية</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {fileMessage ? (
          <View style={styles.floatingNotification}>
            <Text style={styles.notificationText}>{fileMessage}</Text>
          </View>
        ) : null}

        {/* ================= 1. لوحة النشر والجدولة التلقائية (الأهم للمستخدم) ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '🚀 لوحة النشر والجدولة التلقائية',
              desc: 'المركز الرئيسي لتشغيل وإيقاف حملات النشر الآلي، ويُظهر مؤشر التقدم الحي للجروبات المنشورة ونسبة الإنجاز الفعلية.'
            })}
          >
            <HelpCircle size={16} color="#10b981" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>لوحة النشر والجدولة التلقائية بالجروبات</Text>
          <Share2 size={18} color="#10b981" style={{ marginLeft: 6 }} />
        </View>

        <View style={[styles.campaignControlCard, isCampaignActive && { borderColor: '#10b981' }]}>
          <View style={styles.campaignHeaderRow}>
            <View style={styles.statusBadgeContainer}>
              <View style={[styles.statusDot, { backgroundColor: isCampaignActive ? '#10b981' : '#64748b' }]} />
              <Text style={styles.statusBadgeText}>
                {isCampaignActive ? 'حملة النشر تعمل حالياً...' : 'الحملة متوقفة'}
              </Text>
            </View>
            <TouchableOpacity 
              style={[styles.controlBtn, { backgroundColor: isCampaignActive ? '#fef2f2' : '#f0fdf4' }]}
              onPress={() => setIsCampaignActive(!isCampaignActive)}
            >
              {isCampaignActive ? <Pause size={16} color="#ef4444" /> : <Play size={16} color="#10b981" />}
            </TouchableOpacity>
          </View>

          <View style={styles.progressSection}>
            <View style={styles.progressLabelRow}>
              <Text style={styles.progressPercentage}>
                {`${Math.round((postedCount / totalTarget) * 100)}%`}
              </Text>
              <Text style={styles.progressCountText}>
                {`تم النشر في ${postedCount} من أصل ${totalTarget} جروب`}
              </Text>
            </View>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: `${(postedCount / totalTarget) * 100}%` }]} />
            </View>
          </View>
        </View>

        {/* ================= 2. الجروبات المربوطة بالحساب ================= */}
        <View style={styles.groupsHeaderContainer}>
          <View style={styles.sectionHeaderRow}>
            <TouchableOpacity 
              style={styles.infoHelpIconBtn}
              onPress={() => setActiveToolInfo({
                title: '🎯 مجموعاتك المربوطة للنشر',
                desc: 'تضم كافة المجموعات المحفوظة بحسابك؛ يمكنك التحديد الجماعي، الفرز بالتصنيفات (عقارات، ملابس...)، أو تفعيل زر الاستبعاد (القائمة السوداء) لمنع النشر في جروبات شخصية أو غير مرغوبة.'
              })}
            >
              <HelpCircle size={16} color="#2563eb" />
            </TouchableOpacity>
            <Text style={styles.sectionTitleMain} numberOfLines={1}>🎯 مجموعاتك المربوطة للنشر</Text>
          </View>

          <View style={styles.selectionQuickActionsRow}>
            <TouchableOpacity style={styles.selectAllBtn} onPress={() => handleSelectAllGroups(true)}>
              <CheckSquare size={11} color="#2563eb" style={{ marginLeft: 3 }} />
              <Text style={styles.selectAllBtnText}>تحديد الكل</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.selectAllBtn, { backgroundColor: '#f1f5f9' }]} onPress={() => handleSelectAllGroups(false)}>
              <Square size={11} color="#64748b" style={{ marginLeft: 3 }} />
              <Text style={[styles.selectAllBtnText, { color: '#64748b' }]}>إلغاء الكل</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.deduplicateBtn} onPress={() => handleDeduplicateGroups}>
              <Trash2 size={11} color="#dc2626" style={{ marginLeft: 3 }} />
              <Text style={styles.deduplicateBtnText}>تنظيف المكرر 🧹</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.categoryFilterContainer}>
            <Text style={styles.categoryFilterLabel}>🏷️ الفرز حسب التصنيف:</Text>
            <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} contentContainerStyle={{ flexDirection: 'row-reverse' }}>
              {availableCategories.map(cat => (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.categoryChipBtn,
                    selectedCategory === cat && styles.categoryChipActiveBtn
                  ]}
                  onPress={() => setSelectedCategory(cat)}
                >
                  <Tag size={10} color={selectedCategory === cat ? '#fff' : '#64748b'} style={{ marginLeft: 4 }} />
                  <Text style={[styles.categoryChipText, selectedCategory === cat && { color: '#fff' }]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.searchBarContainer}>
            <TextInput 
              style={styles.searchInput}
              placeholder="ابحث في جروبات الحساب المربوطة..."
              placeholderTextColor="#94a3b8"
              value={joinedSearch}
              onChangeText={setJoinedSearch}
            />
            <Search size={16} color="#94a3b8" style={styles.searchIcon} />
          </View>
        </View>

        {filteredJoinedGroups.length > 0 ? (
          filteredJoinedGroups.map(group => (
            <View key={group.id} style={[styles.groupItemCard, group.isBlacklisted && styles.groupBlacklistedCard]}>
              <View style={styles.groupInfoSide}>
                <View style={[styles.groupIconPlaceholder, group.isBlacklisted && { backgroundColor: '#fef2f2' }]}>
                  <Users2 size={17} color={group.isBlacklisted ? '#ef4444' : '#2563eb'} />
                </View>

                <View style={{ alignItems: 'flex-end', marginRight: 8, flex: 1 }}>
                  <Text style={[styles.groupName, group.isBlacklisted && { color: '#94a3b8', textDecorationLine: 'line-through' }]} numberOfLines={1}>
                    {group.name}
                  </Text>

                  <View style={styles.groupMetaBadgeRow}>
                    {group.category ? (
                      <View style={styles.categoryBadge}>
                        <Text style={styles.categoryBadgeText}>{group.category}</Text>
                      </View>
                    ) : null}

                    <Text style={styles.groupMembers}>
                      {group.isBlacklisted ? '🚫 مُستبعد نهائياً' : `👥 ${group.members}`}
                    </Text>
                  </View>
                </View>
              </View>
              
              <View style={{ flexDirection: 'row-reverse', alignItems: 'center' }}>
                <Switch
                  trackColor={{ false: '#cbd5e1', true: '#bfdbfe' }}
                  thumbColor={group.selected ? '#2563eb' : '#f1f5f9'}
                  onValueChange={() => toggleGroupSelect(group.id)}
                  value={group.selected}
                  disabled={group.isBlacklisted}
                />
                
                <TouchableOpacity 
                  style={[styles.blacklistToggleBtn, group.isBlacklisted ? styles.blacklistActiveBtn : styles.blacklistInactiveBtn]} 
                  onPress={() => toggleBlacklistGroup(group.id)}
                >
                  <Text style={[styles.blacklistToggleBtnText, group.isBlacklisted ? { color: '#fff' } : { color: '#ef4444' }]}>
                    {group.isBlacklisted ? 'إلغاء' : 'استبعاد 🚫'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyStateCard}>
            <Text style={styles.emptyStateText}>لا توجد مجموعات مطابقة للتصنيف أو كلمة البحث الحالية</Text>
          </View>
        )}

        {/* ================= 3. محرك البحث والسحب العميق للمجموعات ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '🔍 محرك البحث والسحب المتقدم (Global Scanner)',
              desc: 'تتيح لك هذه الأداة البحث عن أي مجموعات على فيسبوك بكلمات مفتاحية، مع فرز تلقائي حسب الجروبات العامة/المغلقة، عدد الأعضاء، والجروبات التي تسمح بالنشر الفوري بدون موافقة الأدمن.'
            })}
          >
            <HelpCircle size={16} color="#d97706" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>🔍 محرك البحث والسحب المتقدم للمجموعات</Text>
          <Sliders size={18} color="#f59e0b" style={{ marginLeft: 6 }} />
        </View>

        <View style={styles.globalSearchCard}>
          <Text style={styles.fieldLabelText}>اكتب الكلمة المفتاحية (يدعم أي لغة):</Text>
          <View style={styles.searchBarContainer}>
            <TextInput 
              style={styles.searchInput}
              placeholder="مثال: عقارات، ملابس جملة..."
              placeholderTextColor="#94a3b8"
              value={globalKeyword}
              onChangeText={setGlobalKeyword}
            />
            <Search size={16} color="#f59e0b" style={styles.searchIcon} />
          </View>

          <Text style={styles.fieldLabelText}>⚙️ تخصيص فلاتر الفرز العميقة:</Text>
          
          <View style={styles.filterSwitchRow}>
            <TouchableOpacity style={[styles.filterSwitchBtn, privacyMode === 'private' && styles.filterSwitchActivePrivate]} onPress={() => setPrivacyMode('private')}>
              <Lock size={11} color={privacyMode === 'private' ? '#fff' : '#64748b'} style={{marginLeft: 3}} />
              <Text style={[styles.filterSwitchText, privacyMode === 'private' && {color: '#fff'}]} numberOfLines={1}>مغلقة فقط</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.filterSwitchBtn, privacyMode === 'public' && styles.filterSwitchActivePublic]} onPress={() => setPrivacyMode('public')}>
              <Globe size={11} color={privacyMode === 'public' ? '#fff' : '#64748b'} style={{marginLeft: 3}} />
              <Text style={[styles.filterSwitchText, privacyMode === 'public' && {color: '#fff'}]} numberOfLines={1}>عامة فقط</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.filterSwitchBtn, privacyMode === 'all' && styles.filterSwitchActiveAll]} onPress={() => setPrivacyMode('all')}>
              <Filter size={11} color={privacyMode === 'all' ? '#fff' : '#64748b'} style={{marginLeft: 3}} />
              <Text style={[styles.filterSwitchText, privacyMode === 'all' && {color: '#fff'}]} numberOfLines={1}>عرض الكل</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.advancedOptionsRow}>
            <View style={styles.memberInputContainer}>
              <Text style={styles.miniLabelText}>الحد الأدنى للأعضاء:</Text>
              <TextInput 
                style={styles.miniInput}
                placeholder="مثال: 50000"
                placeholderTextColor="#cbd5e1"
                keyboardType="numeric"
                value={minMembersCount}
                onChangeText={setMinMembersCount}
              />
            </View>

            <View style={styles.toggleRowInline}>
              <Text style={styles.miniLabelText}>مفتوح بدون أدمن:</Text>
              <Switch
                trackColor={{ false: '#cbd5e1', true: '#fef08a' }}
                thumbColor={isAutoApproveOnly ? '#d97706' : '#f1f5f9'}
                onValueChange={setIsAutoApproveOnly}
                value={isAutoApproveOnly}
              />
            </View>
          </View>

          <TouchableOpacity style={styles.triggerSearchBtn} onPress={handleGlobalSearch} disabled={isSearching}>
            {isSearching ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <View style={{ flexDirection: 'row-reverse', alignItems: 'center' }}>
                <RefreshCw size={15} color="#fff" style={{marginLeft: 6}} />
                <Text style={styles.triggerSearchBtnText}>ابدأ السحب والبحث العميق 🚀</Text>
              </View>
            )}
          </TouchableOpacity>

          {globalSearchResults.length > 0 && (
            <View style={styles.resultsWrapper}>
              <View style={styles.resultsHeaderRowGrid}>
                <TouchableOpacity style={styles.bulkJoinBtn} onPress={handleBulkAutoJoin} disabled={isAutoJoining}>
                  {isAutoJoining ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <View style={{ flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'center' }}>
                      <UserPlus size={11} color="#fff" style={{ marginLeft: 3 }} />
                      <Text style={styles.actionBtnText} numberOfLines={1}>انضمام آلي 🤝</Text>
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity style={styles.addScrapedBtn} onPress={handleAddResultsToTargetGroups}>
                  <View style={{ flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'center' }}>
                    <PlusCircle size={11} color="#fff" style={{ marginLeft: 3 }} />
                    <Text style={styles.actionBtnText} numberOfLines={1}>إضافة ➕</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.exportExcelBtn} onPress={handleExportToExcel}>
                  <View style={{ flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'center' }}>
                    <FileSpreadsheet size={11} color="#fff" style={{ marginLeft: 3 }} />
                    <Text style={styles.actionBtnText} numberOfLines={1}>تصدير 📊</Text>
                  </View>
                </TouchableOpacity>
              </View>

              <Text style={styles.resultsCountTitle}>
                {`النتائج المستخرجة (${globalSearchResults.length}):`}
              </Text>

              {globalSearchResults.map((g) => (
                <View key={g.id} style={styles.scrapedGroupCard}>
                  <View style={styles.scrapedInfoSide}>
                    <Text style={styles.scrapedGroupName} numberOfLines={1}>{g.name}</Text>
                    <Text style={styles.scrapedGroupMeta}>
                      {`ID: ${g.id.replace('g', '482019')} • 👥 ${g.members} عضو • ${g.privacy === 'public' ? 'عامة' : 'مغلقة'}`}
                    </Text>
                  </View>
                  <View style={[styles.approvalBadge, g.autoApprove ? {backgroundColor: '#f0fdf4'} : {backgroundColor: '#fff7ed'}]}>
                    <Text style={[styles.approvalBadgeText, g.autoApprove ? {color: '#16a34a'} : {color: '#ea580c'}]}>
                      {g.autoApprove ? '🔓 تلقائي' : '🔒 أدمن'}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* ================= 4. صندوق كتابة وصناعة المنشور السريع ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '📝 صانع المنشور التسويقي السريع (Composer)',
              desc: 'يُستخدم لتجهيز الإعلان النصي أو المصور، مع توفير أزرار إضافة الأكواد العشوائية (SpinTax) لحماية الحساب وتخصيص الرسالة لكل جروب.'
            })}
          >
            <HelpCircle size={16} color="#2563eb" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>📝 اكتب منشورك التسويقي السريع</Text>
        </View>

        <View style={styles.postComposerCard}>
          <View style={styles.typeSelectorRow}>
            <TouchableOpacity style={[styles.typeBtn, postType === 'image' && styles.typeBtnActive]} onPress={() => setPostType('image')}>
              <ImageIcon size={13} color={postType === 'image' ? '#fff' : '#64748b'} style={{ marginLeft: 4 }} />
              <Text style={[styles.typeBtnText, postType === 'image' && { color: '#fff' }]}>بوست بصورة</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.typeBtn, postType === 'text' && styles.typeBtnActive]} onPress={() => setPostType('text')}>
              <FileText size={13} color={postType === 'text' ? '#fff' : '#64748b'} style={{ marginLeft: 4 }} />
              <Text style={[styles.typeBtnText, postType === 'text' && { color: '#fff' }]}>نص فقط</Text>
            </TouchableOpacity>
          </View>
          
          <TextInput
            style={styles.postInput}
            placeholder="اكتب تفاصيل الإعلان هنا..."
            placeholderTextColor="#94a3b8"
            multiline={true}
            numberOfLines={4}
            value={postText}
            onChangeText={setPostText}
          />

          {postType === 'image' && (
            <View style={styles.mediaUploadBox}>
              {attachedImage ? (
                <View style={styles.attachedImageBadge}>
                  <TouchableOpacity onPress={() => setAttachedImage(null)}>
                    <X size={14} color="#ef4444" />
                  </TouchableOpacity>
                  <Text style={styles.attachedImageName} numberOfLines={1}>{attachedImage}</Text>
                  <ImageIcon size={14} color="#16a34a" style={{ marginLeft: 6 }} />
                </View>
              ) : (
                <TouchableOpacity style={styles.uploadImageBtn} onPress={handlePickImage}>
                  <ImageIcon size={15} color="#2563eb" style={{ marginLeft: 6 }} />
                  <Text style={styles.uploadImageBtnText}>إدراج صورة من المعرض 🖼️</Text>
                </TouchableOpacity>
              )}
            </View>
          )}

          <Text style={styles.spintaxLabelText}>✨ اضغط لإضافة متغير ديناميكي (يمنع الحظر):</Text>
          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.spintaxScrollRow} contentContainerStyle={{flexDirection: 'row-reverse'}}>
            <TouchableOpacity style={styles.spintaxTagBtn} onPress={() => insertSpintaxTag('{rand_code}')}>
              <Code size={11} color="#2563eb" style={{ marginLeft: 3 }} />
              <Text style={styles.spintaxTagText}>كود عشوائي</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.spintaxTagBtn} onPress={() => insertSpintaxTag('{time}')}>
              <Clock size={11} color="#d946ef" style={{ marginLeft: 3 }} />
              <Text style={styles.spintaxTagText}>الوقت الحالي</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.spintaxTagBtn} onPress={() => insertSpintaxTag('{date}')}>
              <Calendar size={11} color="#10b981" style={{ marginLeft: 3 }} />
              <Text style={styles.spintaxTagText}>تاريخ اليوم</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.spintaxTagBtn} onPress={() => insertSpintaxTag('{group_name}')}>
              <UserCheck size={11} color="#f59e0b" style={{ marginLeft: 3 }} />
              <Text style={styles.spintaxTagText}>اسم الجروب</Text>
            </TouchableOpacity>
          </ScrollView>

          <TouchableOpacity style={styles.savePostBtn} onPress={handleSavePost}>
            <Save size={14} color="#1e3a8a" style={{ marginLeft: 4 }} />
            <Text style={styles.savePostBtnText}>حفظ المنشور الحالي في الفولدر 💾</Text>
          </TouchableOpacity>
        </View>

        {/* ================= 5. مستودع ملفات البرنامج ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '📁 مستودع الملفات المحلية (Storage Manager)',
              desc: 'يعمل كمدير ملفات محلي لتطبيقك؛ يحفظ قوائم الجروبات المسحوبة وقوالب المنشورات بصيغ Excel وTXT لاستعادتها أو مشاركتها في أي وقت.'
            })}
          >
            <HelpCircle size={16} color="#2563eb" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>📁 مستودع ملفات البرنامج (Storage)</Text>
          <FolderOpen size={18} color="#2563eb" style={{ marginLeft: 6 }} />
        </View>

        <View style={styles.fileManagerCard}>
          <Text style={styles.fileCardDescription}>الملفات المحفوظة محلياً داخل فولدر التطبيق بالموبايل للفتح والاستيراد السريع:</Text>
          
          <View style={styles.fileActionTopButtons}>
            <TouchableOpacity style={styles.fileUtilBtn}>
              <UploadCloud size={13} color="#2563eb" style={{ marginLeft: 4 }} />
              <Text style={styles.fileUtilBtnText}>استيراد داتا خارجة</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={[styles.fileUtilBtn, { backgroundColor: '#f1f5f9', borderColor: '#e2e8f0' }]}>
              <DownloadCloud size={13} color="#475569" style={{ marginLeft: 4 }} />
              <Text style={[styles.fileUtilBtnText, { color: '#475569' }]}>تصدير الكل احتياطي</Text>
            </TouchableOpacity>
          </View>

          {savedFiles.map(file => (
            <View key={file.id} style={styles.fileRowItem}>
              <View style={styles.fileLeftActions}>
                <TouchableOpacity style={styles.openFileBtn}>
                  <Text style={styles.openFileBtnText}>فتح واستيراد</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.fileRightInfo}>
                <View style={styles.fileIconIndicator}>
                  {file.type === 'excel' ? <FileSpreadsheet size={15} color="#16a34a" /> : <FileText size={15} color="#2563eb" />}
                </View>
                <View style={{ alignItems: 'flex-end', marginRight: 8, flex: 1 }}>
                  <Text style={styles.fileNameText} numberOfLines={1}>{file.name}</Text>
                  <Text style={styles.fileMetaText}>
                    {`التاريخ: ${file.date} • الحجم: ${file.size}`}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* ================= 6. سجل العمليات والتقارير الحية ================= */}
        <View style={styles.sectionHeaderRow}>
          <TouchableOpacity 
            style={styles.infoHelpIconBtn}
            onPress={() => setActiveToolInfo({
              title: '📊 تقرير العمليات السريعة',
              desc: 'يُظهر سجل لحظي لكل عمليات النشر الناجحة والفاشلة مع إمكانية الوصول المباشر لرابط المنشور فور نزوله.'
            })}
          >
            <HelpCircle size={16} color="#10b981" />
          </TouchableOpacity>
          <Text style={styles.sectionTitleMain} numberOfLines={1}>📊 تقرير النشر والعمليات اللحظية</Text>
        </View>

        <View style={styles.logBox}>
          <View style={styles.logItemRow}>
            <CheckCircle2 size={14} color="#10b981" style={{ marginLeft: 8, marginTop: 2 }} />
            <View style={styles.logTexts}>
              <Text style={styles.logMainText}>تم النشر بنجاح في: جروب عقارات التجمع الخامس والرحاب</Text>
              <Text style={styles.logTimeText}>منذ دقيقة • رابط المنشور جاهز 🔗</Text>
            </View>
          </View>
        </View>

      </ScrollView>

      {/* ================= نافذة الشرح والاستعلام المنبثقة (Info Modal) ================= */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={!!activeToolInfo}
        onRequestClose={() => setActiveToolInfo(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContentBox}>
            <View style={styles.modalHeaderRow}>
              <TouchableOpacity onPress={() => setActiveToolInfo(null)} style={styles.closeModalBtn}>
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
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    // تم التنظيف والاعتماد التام على المسافة السفلية للحماية
    paddingBottom: 120,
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
  globalSearchCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#fde68a',
    padding: 14,
    marginBottom: 16,
  },
  fieldLabelText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#475569',
    textAlign: 'right',
    marginBottom: 6,
    marginTop: 4,
  },
  filterSwitchRow: {
    flexDirection: 'row-reverse',
    backgroundColor: '#f1f5f9',
    borderRadius: 10,
    padding: 3,
    marginBottom: 10,
  },
  filterSwitchBtn: {
    flex: 1,
    flexDirection: 'row-reverse',
    paddingVertical: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  filterSwitchActiveAll: { backgroundColor: '#475569' },
  filterSwitchActivePublic: { backgroundColor: '#2563eb' },
  filterSwitchActivePrivate: { backgroundColor: '#dc2626' },
  filterSwitchText: {
    fontSize: 10.5,
    color: '#64748b',
    fontWeight: '600',
  },
  advancedOptionsRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  memberInputContainer: {
    width: '45%',
    alignItems: 'flex-end',
  },
  miniLabelText: {
    fontSize: 10.5,
    color: '#64748b',
    marginBottom: 3,
    textAlign: 'right',
  },
  miniInput: {
    width: '100%',
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 5,
    fontSize: 11.5,
    color: '#0f172a',
    textAlign: 'center',
  },
  toggleRowInline: {
    width: '52%',
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  triggerSearchBtn: {
    backgroundColor: '#d97706',
    paddingVertical: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  triggerSearchBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12.5,
  },
  resultsWrapper: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 10,
  },
  resultsHeaderRowGrid: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  bulkJoinBtn: {
    flex: 1,
    backgroundColor: '#7c3aed',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 8,
    marginHorizontal: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addScrapedBtn: {
    flex: 1,
    backgroundColor: '#2563eb',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 8,
    marginHorizontal: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  exportExcelBtn: {
    flex: 1,
    backgroundColor: '#16a34a',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 8,
    marginHorizontal: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionBtnText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  resultsCountTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#b45309',
    textAlign: 'right',
    marginBottom: 6,
  },
  scrapedGroupCard: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff9db',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#fef08a',
    padding: 10,
    marginBottom: 8,
  },
  scrapedInfoSide: {
    flex: 1,
    alignItems: 'flex-end',
    paddingLeft: 8,
  },
  scrapedGroupName: {
    fontSize: 11.5,
    fontWeight: 'bold',
    color: '#0f172a',
    textAlign: 'right',
  },
  scrapedGroupMeta: {
    fontSize: 10,
    color: '#64748b',
    marginTop: 2,
  },
  approvalBadge: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  approvalBadgeText: {
    fontSize: 9.5,
    fontWeight: '700',
  },
  fileManagerCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#bfdbfe',
    padding: 14,
    marginBottom: 16,
  },
  fileCardDescription: {
    fontSize: 11,
    color: '#475569',
    textAlign: 'right',
    lineHeight: 18,
    marginBottom: 10,
    writingDirection: 'rtl',
  },
  fileActionTopButtons: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  fileUtilBtn: {
    flex: 1,
    flexDirection: 'row-reverse',
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    borderRadius: 8,
    paddingVertical: 7,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 3,
  },
  fileUtilBtnText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#2563eb',
  },
  fileRowItem: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  fileLeftActions: {},
  fileRightInfo: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    flex: 1,
  },
  fileIconIndicator: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fileNameText: {
    fontSize: 11.5,
    fontWeight: 'bold',
    color: '#334155',
    textAlign: 'right',
  },
  fileMetaText: {
    fontSize: 9.5,
    color: '#94a3b8',
    marginTop: 1,
  },
  openFileBtn: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  openFileBtnText: {
    fontSize: 10.5,
    color: '#2563eb',
    fontWeight: '600',
  },
  campaignControlCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 14,
    marginBottom: 16,
  },
  campaignHeaderRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusBadgeContainer: {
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
  progressSection: {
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
    color: '#2563eb',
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
    backgroundColor: '#2563eb',
    borderRadius: 4,
    position: 'absolute',
    right: 0,
  },
  postComposerCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 14,
    marginBottom: 16,
  },
  typeSelectorRow: {
    flexDirection: 'row-reverse',
    backgroundColor: '#f1f5f9',
    borderRadius: 10,
    padding: 3,
    marginBottom: 10,
  },
  typeBtn: {
    flex: 1,
    flexDirection: 'row-reverse',
    paddingVertical: 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  typeBtnActive: {
    backgroundColor: '#2563eb',
  },
  typeBtnText: {
    fontSize: 11.5,
    color: '#64748b',
    fontWeight: '600',
  },
  postInput: {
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
  mediaUploadBox: {
    marginTop: 8,
  },
  uploadImageBtn: {
    flexDirection: 'row-reverse',
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    borderRadius: 8,
    paddingVertical: 7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadImageBtnText: {
    fontSize: 11.5,
    color: '#2563eb',
    fontWeight: '600',
  },
  attachedImageBadge: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
    borderWidth: 1,
    borderColor: '#bbf7d0',
    borderRadius: 8,
    padding: 7,
  },
  attachedImageName: {
    flex: 1,
    fontSize: 11,
    color: '#16a34a',
    textAlign: 'right',
    marginRight: 6,
    fontWeight: '500',
  },
  spintaxLabelText: {
    fontSize: 10.5,
    fontWeight: '500',
    color: '#475569',
    textAlign: 'right',
    marginTop: 8,
    marginBottom: 5,
  },
  spintaxScrollRow: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  spintaxTagBtn: {
    flexDirection: 'row-reverse',
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignItems: 'center',
    marginLeft: 6,
  },
  spintaxTagText: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#334155',
  },
  savePostBtn: {
    flexDirection: 'row-reverse',
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    borderRadius: 10,
    paddingVertical: 9,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  savePostBtnText: {
    fontSize: 11.5,
    color: '#1e3a8a',
    fontWeight: 'bold',
  },
  groupsHeaderContainer: {
    marginBottom: 10,
  },
  selectionQuickActionsRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    marginBottom: 8,
  },
  selectAllBtn: {
    flexDirection: 'row-reverse',
    backgroundColor: '#eff6ff',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
    alignItems: 'center',
    marginLeft: 5,
  },
  selectAllBtnText: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#2563eb',
  },
  deduplicateBtn: {
    flexDirection: 'row-reverse',
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fecaca',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
    alignItems: 'center',
    marginLeft: 5,
  },
  deduplicateBtnText: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#dc2626',
  },
  categoryFilterContainer: {
    marginTop: 6,
    marginBottom: 4,
  },
  categoryFilterLabel: {
    fontSize: 10.5,
    color: '#64748b',
    textAlign: 'right',
    marginBottom: 5,
    fontWeight: '500',
  },
  categoryChipBtn: {
    flexDirection: 'row-reverse',
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 5,
  },
  categoryChipActiveBtn: {
    backgroundColor: '#2563eb',
  },
  categoryChipText: {
    fontSize: 10.5,
    color: '#64748b',
    fontWeight: '600',
  },
  searchBarContainer: {
    flexDirection: 'row-reverse',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    paddingHorizontal: 10,
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 4,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 7,
    fontSize: 11.5,
    color: '#0f172a',
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  searchIcon: {
    marginLeft: 6,
  },
  groupItemCard: {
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
  groupBlacklistedCard: {
    borderColor: '#fecaca',
    backgroundColor: '#fef2f2',
  },
  blacklistToggleBtn: {
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 6,
    borderWidth: 1,
  },
  blacklistActiveBtn: {
    backgroundColor: '#ef4444',
    borderColor: '#ef4444',
  },
  blacklistInactiveBtn: {
    backgroundColor: '#fff',
    borderColor: '#fecaca',
  },
  blacklistToggleBtnText: {
    fontSize: 10,
    fontWeight: '600',
  },
  groupInfoSide: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    flex: 1,
    paddingLeft: 6,
  },
  groupIconPlaceholder: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  groupName: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#334155',
    textAlign: 'right',
  },
  groupMetaBadgeRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    marginTop: 2,
  },
  categoryBadge: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
    marginLeft: 5,
  },
  categoryBadgeText: {
    fontSize: 9,
    color: '#2563eb',
    fontWeight: 'bold',
  },
  groupMembers: {
    fontSize: 10,
    color: '#64748b',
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
  logBox: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  logItemRow: {
    flexDirection: 'row-reverse',
    alignItems: 'flex-start',
    paddingVertical: 8,
  },
  logTexts: {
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
  logTimeText: {
    fontSize: 9.5,
    color: '#94a3b8',
    marginTop: 3,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContentBox: {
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
  closeModalBtn: {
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