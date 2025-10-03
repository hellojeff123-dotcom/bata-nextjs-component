// pages/page.jsx
import Header from './components/Header';
import ProfileCard from './components/ProfileCard';
import SkillsList from './components/SkillsList';
import Footer from './components/Footer';

const Page = () => {
  return (
    <div>
      <Header />
      <ProfileCard />
      <SkillsList />
      <Footer />
    </div>
  );
};

export default Page;
