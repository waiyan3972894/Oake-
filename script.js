import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

// ၁။ Firebase Configuration (သင်၏ Key များ အစားထိုးရန်)
const firebaseConfig = {
  apiKey: "AIzaSyD42ptVlFvfCyoyJN1cPjwA042pHFwjQQY",
  authDomain: "sar-yinn.firebaseapp.com",
  projectId: "sar-yinn",
  storageBucket: "sar-yinn.firebasestorage.app",
  messagingSenderId: "152081203424",
  appId: "1:152081203424:web:b93d2a215324dbd65a9085"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const colRef = collection(db, 'job_records');

// ၂။ HTML Elements
const jobForm = document.getElementById('jobForm');
const tbody = document.getElementById('tbody');

// ၃။ Data သိမ်းဆည်းခြင်း
jobForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    try {
        await addDoc(colRef, {
            date: document.getElementById('date').value,
            location: document.getElementById('location').value,
            detail1: document.getElementById('detail1').value,
            detail2: document.getElementById('detail2').value,
            createdAt: serverTimestamp()
        });
        jobForm.reset();
    } catch (err) {
        console.error("Error adding document: ", err);
    }
});

// ၄။ Data ပြန်ထုတ်ခြင်း
const q = query(colRef, orderBy('createdAt', 'desc'));
onSnapshot(q, (snapshot) => {
    let rows = '';
    snapshot.docs.forEach(doc => {
        const data = doc.data();
        rows += `
            <tr>
                <td>${data.date}</td>
                <td>${data.location}</td>
                <td>${data.detail1}</td>
                <td>${data.detail2}</td>
            </tr>
        `;
    });
    tbody.innerHTML = rows;
});