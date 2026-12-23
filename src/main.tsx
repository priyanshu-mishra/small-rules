import { createRoot } from 'react-dom/client';
import './base.css';
import Room from './room/Room';

document.body.dataset.room = 'small-rules';
createRoot(document.getElementById('root')!).render(
  <main className="side-quest" data-slug="small-rules">
    <h1 className="sr-only">Small rules</h1>
    <Room />
  </main>,
);
