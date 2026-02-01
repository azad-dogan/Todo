import api from "../api";

const Form = ({ createTodo }) => {
    // form gönderilince çalışır
    const handleSubmit = (e) => {
        //sayfa yenilenmesini engeller
        e.preventDefault();

        // başlık ve kategori inputlarındeki verileri al
        const title = e.target[0].value.trim();
        const category = e.target[1].value;

        // başlık değeri boş ise fonksiyonu durdur ve bildirim göder
        if (!title) return alert("İçerik boş olamaz");


        // api ye gönderilecek yeni todo nesnesi
        const newTodo = {
            title,
            category,
            date: new Date().getTime(),
        };

        // api e yeni todoyu oluşturmak için istek at
        api.post("/todos", newTodo)
            // istek başarılı olursa stateyi güncelle
            .then(res => createTodo(res.data))

        // formu sıfırla
        e.target.reset();

    };


    return (
        <form onSubmit={handleSubmit} className="form-container">
            <h2>Yeni Oge Ekle</h2>

            <div className="form-group">
                <label>Baslik</label>
                <input type="text" />
            </div>

            <div className="form-group">
                <label>Kategori</label>
                <select>
                    <option value="iş">İş</option>
                    <option value="spor">Spor</option>
                    <option value="sosyal">Sosyal</option>
                    <option value="finans">Finans</option>
                    <option value="alışveriş">Alışveriş</option>
                    <option value="kişisel gelişim">Kişisel Gelişim</option>
                </select>
            </div>

            <div className="btn-group">
                <button type="submit">Gonder</button>
            </div>
        </form>
    )
}

export default Form