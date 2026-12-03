import { skills } from "../data/projects"

const STATS = [
    { id: 1, value: "3+", label: "سنوات خبرة", icon: "📆" },
    { id: 2, value: "20+", label: "مشروع مكتمل", icon: "🚀" },
    { id: 3, value: "10+", label: "عميل/مستفيد", icon: "👥" }
]

export default function About() {
    return (
        <section className="about-section" id="about">
            {/* التعديل هنا: استخدام div بدل About */}
            <div className="about-header">
                <div className="aboutText">
                <h2>عني 👨‍💻</h2>
                <p>نبذة مختصرة</p>
                </div>
                <div className="stats">
                    {
                        STATS.map((ele) => (
                            <div key={ele.id} className="state">
                                <strong>{ele.icon}</strong>
                                <strong>{ele.value}</strong>
                                <span>{ele.label}</span>
                                
                            </div>
                        ))
                    }

                </div>

                <ul className="skills">
                    {
                        skills.map((ele) => (
                            <li key={ele.name}>
                                <div className="skills-head">
                                    <span>{ele.name}</span>
                                    <span>{ele.level}</span>
                                </div>
                                <div className="bar">
                                    <div className="fill" style={{ width:`${ele.level}%`}} ></div>
                                </div>
                            </li>
                            
                        ))
                    }
                </ul>
            </div>    

        </section>
    )
}