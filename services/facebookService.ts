// مسار الملف: services/facebookService.ts

import axios from 'axios';

const baseURL = 'https://graph.facebook.com/v18.0';

export const validateToken = async (accessToken: string) => {
  try {
    const response = await axios.get(`${baseURL}/me`, {
      params: {
        access_token: accessToken,
        fields: 'id,name'
      }
    });
    return response.data; // { id: "...", name: "..." }
  } catch (error: any) {
    const errorMsg = error.response?.data?.error?.message || 'فشل الاتصال بسيرفرات فيسبوك';
    throw new Error(`التوكن غير صالح: ${errorMsg}`);
  }
};

export const getGroupsCount = async (accessToken: string) => {
  try {
    const response = await axios.get(`${baseURL}/me/groups`, {
      params: {
        access_token: accessToken,
        limit: 100
      }
    });
    const groups = response.data.data;
    return groups ? groups.length : 0;
  } catch (error) {
    console.log("Groups fetch error:", error);
    return 0;
  }
};