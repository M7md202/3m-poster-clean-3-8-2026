import AsyncStorage from '@react-native-async-storage/async-storage';

// 1. دي "المفاتيح" اللي هنسمي بيها الرفوف جوه الخزنة عشان البيانات ماتدخلش في بعض
export const DB_KEYS = {
  ACCOUNTS: '@my_accounts', // رف الحسابات
  GROUPS: '@my_groups',     // رف الجروبات
  CAMPAIGNS: '@my_campaigns'// رف الحملات
};

// ==========================================
// 2. دوال أساسية (عشان نكتب ونقرأ من الخزنة بسهولة)
// ==========================================

// دالة لحفظ أي بيانات (بتاخد البيانات، تحولها لنص، وتقفل عليها)
export const saveData = async (key: string, value: any) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
    return true; // تمت العملية بنجاح
  } catch (error) {
    console.error("❌ خطأ في حفظ البيانات:", error);
    return false;
  }
};

// دالة لجلب أي بيانات (تفتح الخزنة، تقرأ النص، وترجعه لشكله الأصلي)
export const getData = async (key: string) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error("❌ خطأ في قراءة البيانات:", error);
    return null;
  }
};

// ==========================================
// 3. دوال مخصصة وسريعة (عشان نستخدمها في الشاشات على طول)
// ==========================================

// حفظ مصفوفة الحسابات
export const saveAccountsToDB = async (accountsList: any[]) => {
  return await saveData(DB_KEYS.ACCOUNTS, accountsList);
};

// جلب مصفوفة الحسابات
export const getAccountsFromDB = async () => {
  const accounts = await getData(DB_KEYS.ACCOUNTS);
  return accounts || []; // لو مفيش حسابات محفوظة، رجع مصفوفة فاضية
};