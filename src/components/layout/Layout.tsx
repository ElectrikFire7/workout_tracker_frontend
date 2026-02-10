import { ReactNode } from 'react';
import Header from './Header';

interface LayoutProps {
	children: ReactNode;
	title: string;
	showBack?: boolean;
	onBack?: () => void;
}

const Layout = ({ children, title, showBack = false, onBack }: LayoutProps) => {
	return (
		<div className='min-h-screen bg-gray-50'>
			<Header title={title} showBack={showBack} onBack={onBack} />
			<main className='pb-6'>{children}</main>
		</div>
	);
};

export default Layout;
