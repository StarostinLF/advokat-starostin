import HeroSection from './components/hero-section';
import ServicesSection from './components/services-section';
import AboutSection from './components/about-section';
import OffersSection from './components/offers-section';
import ContactsSection from './components/contacts-section';

export default function LandingPage() {
	return (
		<main className={'space-y-10 sm:space-y-20'}>
			<HeroSection />
			<ServicesSection />
			<AboutSection />
			<OffersSection />
			<ContactsSection />
		</main>
	);
}
