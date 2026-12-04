import { MotionConfig } from 'framer-motion';
import { useAppRoute } from './utils/router';
import { WomenEntrepreneurshipPage } from './pages/WomenEntrepreneurshipPage';
import { CakeCompetitionPage } from './pages/CakeCompetitionPage';

export function App() {
  const { isCakePage, navigate } = useAppRoute();

  return (
    <MotionConfig reducedMotion="user">
      {isCakePage ? (
        <CakeCompetitionPage onNavigate={navigate} />
      ) : (
        <WomenEntrepreneurshipPage onNavigate={navigate} />
      )}
    </MotionConfig>
  );
}

export default App;
