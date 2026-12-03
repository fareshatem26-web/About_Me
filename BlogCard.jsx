export default function BlogCard({ title, date, summary, icon, link }) {
    return (
        <article className="blog-card">
            <div className="upper-blog">
                <img src={icon} alt={title} className="card-icons" />
            </div>
            
            <div className="body-blog">
                <h3 className="title">{title}</h3>
                    <p className="date">{date}</p>
                
                <p className="summary">{summary}</p>
                
                <div className="blog-links">
                
                    <a href={link} target="_blank" rel="noreferrer">
                        اقرأ المزيد
                    </a>
                </div>
            </div>
        </article>
    )
}