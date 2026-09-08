import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
 metadataBase: new URL('https://anush-chinnasamy.anushchinnasamy.chatgpt.site'),
 title: 'Anush Chinnasamy | Java Backend Developer & GenAI Engineer',
 description: 'Explore Anush Chinnasamy’s backend and AI engineering work: Spring Boot microservices, distributed systems, RAG applications, five projects, technical skills, and professional experience.',
 openGraph: {title:'Anush Chinnasamy | Backend & AI Engineering',description:'Java, Spring Boot, distributed systems, and GenAI. Explore five engineering projects, technical skills, experience, and résumé.',type:'website'},
 twitter: {card:'summary',title:'Anush Chinnasamy | Backend & AI Engineering',description:'Java backend development, distributed systems, and GenAI applications.'},
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="en"><body>{children}</body></html>;
}
