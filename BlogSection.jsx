import { articles } from '../data/articles';
import BlogCard from './BlogCard';

export default function BlogSection() {
    return (
        <section id='blog' className='section'>
            <div className='section-title'>
                <h4>المدونة</h4>
                <h2>أحدث المقالات</h2>
                <p>بعض المقالات والخواطر حول البرمجة وتطوير الويب.</p>
            </div>
            <div className='section-cards'>
                {
                    articles.map((part) => (
                        <BlogCard
                            key={part.id}
                            title={part.title}
                            date={part.date}
                            summary={part.summary}
                            icon={part.icon}
                            link={part.link}
                        />
                    ))
                }
            </div>
        </section>
    )
}