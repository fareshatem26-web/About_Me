export default function Contact() {
    return (
        <section id="contact" className="section">
            
            <div className="section-title">
                <h4>تواصل معي</h4>
                <h2>هل لديك مشروع؟</h2>
                <p>يسعدني التواصل معك لمناقشة أفكارك أو للإجابة على استفساراتك.</p>
            </div>

            <div className="contact-container">
                
                <form className="contact-form">
                    
                    <div className="form-group">
                        <label htmlFor="name">الاسم</label>
                        <input type="text" id="name" placeholder="اكتب اسمك هنا" />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">البريد الإلكتروني</label>
                        <input type="email" id="email" placeholder="example@email.com" />
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">الرسالة</label>
                        <textarea id="message" rows="5" placeholder="اكتب رسالتك هنا..."></textarea>
                    </div>

                    <button type="submit" className="submit-btn">إرسال الرسالة</button>

                </form>

            </div>
        </section>
    );
}