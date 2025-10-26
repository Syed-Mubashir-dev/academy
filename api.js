const firebaseConfig = {
    apiKey: "AIzaSyAV8J5q3m6uNx1s2_HgdGG0pqu0_7d-Zlk",
    authDomain: "academy-8580f.firebaseapp.com",
    projectId: "academy-8580f",
    storageBucket: "academy-8580f.firebasestorage.app",
    messagingSenderId: "971490690427",
    appId: "1:971490690427:web:fd1236c62fa36b0f91a9de"
  };

  // Initialize Firebase
  firebase.initializeApp(firebaseConfig);

  let db = firebase.firestore()