import { useState } from 'react';
import './App.css';
import MainPage from './components/mainpage';
import Gallery from './components/gallery';
import Music from './components/music';
import Assets from './components/assets';
import Navbar from './components/navbar';

const pages = [
  { title: 'Bio', component: MainPage },
  { title: 'Gallery', component: Gallery },
  { title: 'Discography', component: Music },
  // { title: 'Upcoming Shows', component: Placeholder },
  // { title: 'Accolades and Press', component: Placeholder },
  { title: 'Assets', component: Assets },
];

function App() {
  const [cPageIndex, setCPageIndex] = useState(0);
  const CurrentPage = pages[cPageIndex].component;

  return (
    <div className="App">
      <main className="page">
        <CurrentPage/>
      </main>
      <Navbar titles={pages.map(({ title }) => title)} currentIndex={cPageIndex} onSelect={setCPageIndex}/>
    </div>
  );
}

export default App;
