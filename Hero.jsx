import profileImg from '../image/profile.png';
export default function Hero() {
    return (
        <section id="home" className="hero">
                        <div className="hero-content">
                <p className="hello">مرحباً، أنا ✋</p>
                <h1>فارس حاتم</h1>
                <h2 className="role">React Developer</h2>
                <p className="lead">
                    مطور واجهات مستخدم متخصص في بناء تطبيقات ويب حديثة باستخدام React وأدوات الويب الحديثة. أركز على تجربة المستخدم والأداء وجودة الكود.
                </p>
                <div className="hero-actions">
                    <button className="btn primary">تواصل معي</button>
                    <button className="btn outline">تحميل السيرة الذاتية 📥</button>
                </div>
            </div>

            <div className="hero-visual">
                <div className="placeholder-icon">
                    <img src={profileImg} alt="my photo" className="hero-image" />
                </div>
            </div>

        </section>
    )
}