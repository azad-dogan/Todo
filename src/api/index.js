import axios from "axios";

// .create yeni bir axios örneği oluşturuyoruz
// bu örneği oluştururken bütün ayarları istediğimiz gibi değiştirebiliriz
const api = axios.create({
    baseURL: "http://localhost:5000", // temel api isteği
    // params: { lang: "tr" },// varsayılan parametre
    //  headers: { Authorization: "api-anahtarı" }, // varsayılan headerler
    timeout: 3000, // zaman aşımı 
});

// istekleri kontrol etme amacıyla api ye giden her isteği console logla
api.interceptors.request.use((config) => {
    console.log("apiye istek atıldı: ", config.method, config.url);
    return config;
});

// api den gelen her cevapta eğer hata gelrse ekrana bildirim gönder
api.interceptors.response.use(
    (response) =>response,
     (error) => {
        alert("Hata oluştu: ")
        return URLSearchParams.reject(error)
      })

export default api;