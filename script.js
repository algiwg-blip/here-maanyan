// Kamus Statis Bahasa Indonesia ke Dayak Ngaju
// Catatan: Pastikan Dayak Ngaju yang digunakan sesuai dengan dialek yang Anda inginkan.
const dictionary = {
    "kamu": "hanyu",
    "makan": "kuman",
    "minum": "nguut",
    "apa kabar": "inun habar",
    "pergi": "tulak",
    "rumah": "lewu",
    "datang": "hawi"
    ,"saya": "aku",
    "makan": "kuman",
    "minum": "nguut",
    "apa kabar": "inun habar", 
    "kenapa" : "dainun"
    ,"gila" : "rapuy" // <-- Tambahkan koma di sini

    // --- Penambahan Baru Dimulai di sini ---
    
    // --- Penambahan Baru Dimulai di sini ---
    ,"tidur": "mandre", // Tambahkan kata baru
    "lapar": "kalauan", // Tambahkan kata baru
    "terima kasih": "tarime kasih", // Tambahkan frasa baru
    "sungai": "hungei", // Tambahkan kata baru
    "duduk": "maharung" // Ini adalah pasangan terakhir, jadi TIDAK perlu koma
};
    

/**
 * Fungsi utama untuk menerjemahkan teks dari Bahasa Indonesia ke Dayak Ngaju.
 */
function terjemahkanTeks() {
    // 1. Ambil teks input dari elemen textarea
    const inputText = document.getElementById('inputText').value;
    
    // 2. Ubah teks input menjadi huruf kecil (case-insensitive comparison)
    // dan bagi menjadi array kata/token
    let words = inputText.toLowerCase().split(/\s+/); // Membagi berdasarkan spasi atau karakter whitespace lainnya
    
    let translatedWords = [];
    
    // 3. Iterasi (Loop) setiap kata dalam array
    for (let i = 0; i < words.length; i++) {
        let word = words[i].trim(); // Hilangkan spasi di awal/akhir kata
        
        // Cek apakah kata tersebut ada dalam kamus
        if (dictionary[word]) {
            // Jika ada, gunakan terjemahan dari kamus
            translatedWords.push(dictionary[word]);
        } else {
            // Jika tidak ada, gunakan kata aslinya (atau Anda bisa menandainya)
            translatedWords.push(word);
        }
    }
    
    // 4. Gabungkan kembali array kata menjadi satu string teks
    const translatedText = translatedWords.join(' ');
    
    // 5. Tampilkan hasilnya di area output
    document.getElementById('outputText').value = translatedText;
    
    // Peringatan: Metode ini sangat sederhana dan hanya menerjemahkan kata per kata. 
    // Struktur kalimat dan tata bahasa (grammar) Dayak Ngaju tidak dipertimbangkan.
}