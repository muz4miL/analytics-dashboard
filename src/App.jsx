import RootLayout from '@/layouts/RootLayout';
import GitHubWidget from './components/GitHubWidget';
import ClockWidget from './components/ClockWidget';

function App() {
  return (
    <RootLayout>
      <GitHubWidget username="muz4miL" />
      <ClockWidget />
    </RootLayout>
  );
}

export default App;
