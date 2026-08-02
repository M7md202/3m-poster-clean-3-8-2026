import React, { createContext, useContext, useState } from 'react';
import { Tabs, useRouter, usePathname } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LayoutDashboard, Grid, MessageSquare, Edit3, Users, Settings, Activity } from 'lucide-react-native';

// ================= 1. نظام الترجمة المدمج (حل نهائي وبدون أخطاء موديول) =================
type Language = 'ar' | 'en';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  ar: {
    home: "الرئيسية",
    campaigns: "الحملات",
    accounts: "الحسابات",
    creator: "المحتوى",
    groups: "الجروبات",
    inbox: "الرسائل",
    settings: "الإعدادات",
  },
  en: {
    home: "Home",
    campaigns: "Campaigns",
    accounts: "Accounts",
    creator: "Creator",
    groups: "Groups",
    inbox: "Inbox",
    settings: "Settings",
  }
};

const LanguageContext = createContext<LanguageContextType>({
  lang: 'ar',
  setLang: () => {},
  t: (key) => key,
});

export const useLanguage = () => useContext(LanguageContext);

// ================= 2. شريط التبويبات السفلي المخصص =================
function CustomTabBar() {
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useLanguage(); // استدعاء نظام الترجمة الفوري

  const currentPath = pathname || '/';

  const isActive = (route: string) => {
    if (route === '/' && (currentPath === '/' || currentPath === '/index')) return true;
    if (route !== '/' && currentPath.includes(route)) return true;
    return false;
  };

  const handleTabPress = (route: string) => {
    try {
      if (route === '/') {
        router.replace('/');
      } else {
        router.replace(`/${route}` as any);
      }
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <View style={styles.premiumBottomTabBarContainer} pointerEvents="box-none">
      {/* 1. الرئيسية */}
      <TouchableOpacity style={[styles.tabBarItemBtn, isActive('/') && styles.tabBarItemBtnActive]} onPress={() => handleTabPress('/')}>
        <View style={isActive('/') ? styles.activeIconBubbleGlow : null}>
          <LayoutDashboard size={18} color={isActive('/') ? '#fff' : '#94a3b8'} />
        </View>
        <Text style={[styles.tabBarItemText, isActive('/') && styles.tabBarItemTextActive]}>{t('home')}</Text>
      </TouchableOpacity>

      {/* 2. الحملات */}
      <TouchableOpacity style={[styles.tabBarItemBtn, isActive('campaigns') && styles.tabBarItemBtnActive]} onPress={() => handleTabPress('campaigns')}>
        <View style={isActive('campaigns') ? styles.activeIconBubbleGlow : null}>
          <Activity size={18} color={isActive('campaigns') ? '#fff' : '#94a3b8'} />
        </View>
        <Text style={[styles.tabBarItemText, isActive('campaigns') && styles.tabBarItemTextActive]}>{t('campaigns')}</Text>
      </TouchableOpacity>

      {/* 3. الحسابات */}
      <TouchableOpacity style={[styles.tabBarItemBtn, isActive('accounts') && styles.tabBarItemBtnActive]} onPress={() => handleTabPress('accounts')}>
        <View style={isActive('accounts') ? styles.activeIconBubbleGlow : null}>
          <Users size={18} color={isActive('accounts') ? '#fff' : '#94a3b8'} />
        </View>
        <Text style={[styles.tabBarItemText, isActive('accounts') && styles.tabBarItemTextActive]}>{t('accounts')}</Text>
      </TouchableOpacity>

      {/* 4. المحتوى */}
      <TouchableOpacity style={[styles.tabBarItemBtn, isActive('creator') && styles.tabBarItemBtnActive]} onPress={() => handleTabPress('creator')}>
        <View style={isActive('creator') ? styles.activeIconBubbleGlow : null}>
          <Edit3 size={18} color={isActive('creator') ? '#fff' : '#94a3b8'} />
        </View>
        <Text style={[styles.tabBarItemText, isActive('creator') && styles.tabBarItemTextActive]}>{t('creator')}</Text>
      </TouchableOpacity>

      {/* 5. الجروبات */}
      <TouchableOpacity style={[styles.tabBarItemBtn, isActive('groups') && styles.tabBarItemBtnActive]} onPress={() => handleTabPress('groups')}>
        <View style={isActive('groups') ? styles.activeIconBubbleGlow : null}>
          <Grid size={18} color={isActive('groups') ? '#fff' : '#94a3b8'} />
        </View>
        <Text style={[styles.tabBarItemText, isActive('groups') && styles.tabBarItemTextActive]}>{t('groups')}</Text>
      </TouchableOpacity>

      {/* 6. الرسائل */}
      <TouchableOpacity style={[styles.tabBarItemBtn, isActive('inbox') && styles.tabBarItemBtnActive]} onPress={() => handleTabPress('inbox')}>
        <View style={styles.tabBadgeCounterFloating}><Text style={styles.tabBadgeCounterText}>3</Text></View>
        <View style={isActive('inbox') ? styles.activeIconBubbleGlow : null}>
          <MessageSquare size={18} color={isActive('inbox') ? '#fff' : '#94a3b8'} />
        </View>
        <Text style={[styles.tabBarItemText, isActive('inbox') && styles.tabBarItemTextActive]}>{t('inbox')}</Text>
      </TouchableOpacity>

      {/* 7. الإعدادات */}
      <TouchableOpacity style={[styles.tabBarItemBtn, isActive('settings') && styles.tabBarItemBtnActive]} onPress={() => handleTabPress('settings')}>
        <View style={isActive('settings') ? styles.activeIconBubbleGlow : null}>
          <Settings size={18} color={isActive('settings') ? '#fff' : '#94a3b8'} />
        </View>
        <Text style={[styles.tabBarItemText, isActive('settings') && styles.tabBarItemTextActive]}>{t('settings')}</Text>
      </TouchableOpacity>
    </View>
  );
}

// ================= 3. المكون الرئيسي وتغليف التطبيق (Provider) =================
export default function TabLayout() {
  const [lang, setLang] = useState<Language>('ar');

  const t = (key: string) => {
    return translations[lang][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <View style={styles.rootSafeContainer}>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              display: 'none',
              position: 'absolute',
              height: 0,
              opacity: 0,
              elevation: 0,
              shadowOpacity: 0,
            },
          }}
          tabBar={() => null}
        >
          <Tabs.Screen name="index" />
          <Tabs.Screen name="campaigns" />
          <Tabs.Screen name="accounts" />
          <Tabs.Screen name="creator" />
          <Tabs.Screen name="groups" />
          <Tabs.Screen name="inbox" />
          <Tabs.Screen name="settings" />
        </Tabs>

        <CustomTabBar />
      </View>
    </LanguageContext.Provider>
  );
}

const styles = StyleSheet.create({
  rootSafeContainer: { flex: 1, backgroundColor: '#f8fafc', position: 'relative' },
  premiumBottomTabBarContainer: {
    position: 'absolute', bottom: 15, left: 10, right: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.96)', flexDirection: 'row-reverse',
    justifyContent: 'space-around', alignItems: 'center', paddingVertical: 8,
    borderRadius: 24, borderWidth: 1, borderColor: 'rgba(226, 232, 240, 0.8)',
    shadowColor: '#1e3a8a', shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.15, shadowRadius: 16, elevation: 8,
  },
  tabBarItemBtn: { flex: 1, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  tabBarItemBtnActive: { transform: [{ translateY: -4 }] },
  activeIconBubbleGlow: {
    backgroundColor: '#1e3a8a', padding: 9, borderRadius: 16,
    shadowColor: '#2563eb', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 8, elevation: 4,
  },
  tabBarItemText: { fontSize: 9.5, fontWeight: '500', color: '#94a3b8', marginTop: 4 },
  tabBarItemTextActive: { color: '#1e3a8a', fontWeight: 'bold' },
  tabBadgeCounterFloating: {
    position: 'absolute', top: -4, right: 10, backgroundColor: '#d946ef', borderRadius: 10, minWidth: 15, height: 15, justifyContent: 'center', alignItems: 'center', zIndex: 10, paddingHorizontal: 3,
  },
  tabBadgeCounterText: { color: '#fff', fontSize: 9, fontWeight: 'bold' },
});