import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
 title: 'Anush Chinnasamy | Backend Engineering & AI',
 description: 'Java backend developer at Hexaware Technologies, pursuing backend software engineering opportunities with an AI focus. Explore Anush Chinnasamy’s experience, education, and recognition.',
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="en"><body>{children}</body></html>;
}
