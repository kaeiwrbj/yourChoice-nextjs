import Hero from '@/components/Hero';
import Location from '@/components/Location';
import App from '@/components/App';

/** The Home page. */
const Home = () => (
  <App>
    <Hero />
    <Location name="Onoya Ramen" address="123 Main Street" phone="(555) 123-4567" hasMenu={true} />
  </App>
);

export default Home;
