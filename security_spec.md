# Security Specification — Bismillah PPG dan PNS (Tahap 2)

## 1. Data Invariants
1. Profil pengguna `/users/{userId}` hanya boleh dibaca dan ditulis oleh pemilik sah (`request.auth.uid == userId` dengan `email_verified == true`), kecuali admin terverifikasi.
2. Pengguna tidak dapat menetapkan peran (`role: "admin"`) sendiri saat pendaftaran atau mengubahnya saat pembaruan profil.
3. Field `uid` dan `createdAt` bersifat imutabel setelah pembuatan profil.
4. Catatan penilaian `/users/{userId}/assessments/{assessmentId}` dan kategori `/users/{userId}/categories/{categoryId}` wajib memiliki dokumen induk `/users/{userId}` yang sah serta `ownerId == userId == request.auth.uid`.
5. Jumlah jawaban benar (`correctCount`) tidak boleh melebihi jumlah soal (`questionsCount`).
6. Seluruh field string memiliki batas panjang eksplisit (`.size()`), seluruh ID path divalidasi dengan regex `^[a-zA-Z0-9_\-]+$`, dan seluruh timestamp wajib bernilai `request.time`.
7. Tidak ada pembacaan massal (`allow list`) tanpa pembatasan `resource.data.ownerId == request.auth.uid` / `resource.data.uid == request.auth.uid`.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated Read:** GET `/users/userA` tanpa `request.auth`.
2. **Cross-User PII Read:** GET `/users/userB` oleh `userA`.
3. **Self-Assigned Admin Role:** CREATE `/users/userA` dengan `role: "admin"`.
4. **Role Escalation Update:** UPDATE `/users/userA` mengubah `role` dari `"peserta"` menjadi `"admin"`.
5. **Shadow Field Injection:** CREATE `/users/userA` dengan field tambahan tersembunyi `isPro: true`.
6. **Spoofed Owner on Assessment:** CREATE `/users/userA/assessments/rec1` dengan `ownerId: "userB"`.
7. **Orphan Assessment Write:** CREATE `/users/userA/assessments/rec1` sebelum `/users/userA` dibuat.
8. **Score Tampering / Logic Violation:** CREATE `/users/userA/assessments/rec1` dengan `correctCount: 25` padahal `questionsCount: 10`.
9. **Client-Forged Timestamp:** CREATE `/users/userA/assessments/rec1` dengan `createdAt` waktu masa lalu.
10. **ID Poisoning:** CREATE `/users/userA/assessments/` dengan ID sepanjang 500 karakter atau karakter `../`.
11. **Oversized Notes Payload:** CREATE `/users/userA/assessments/rec1` dengan `notes` sepanjang 2000 karakter.
12. **Unverified Email Write:** Operasi tulis oleh token dengan `email_verified: false`.
