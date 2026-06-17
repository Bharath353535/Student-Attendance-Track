// src/config/firebase.js
// Mock Firebase Configuration for React Native Frontend
import axios from 'axios';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "tuition-center-app.firebaseapp.com",
  projectId: "tuition-center-app",
  storageBucket: "tuition-center-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

// Mock Firebase Push Notification Handlers
export const requestPushNotificationPermission = async () => {
  console.log('[Firebase Mock] Requesting Push Notification Permissions...');
  return 'mock-device-token-1234';
};

export const onNotificationReceived = (callback) => {
  console.log('[Firebase Mock] Listening for incoming push notifications...');
  // Simulating an incoming notification event after 10s for demonstration
  setTimeout(() => {
    callback({
      title: 'Mock Firebase Notification',
      body: 'This is a test notification generated locally.'
    });
  }, 10000);
};

export default firebaseConfig;
