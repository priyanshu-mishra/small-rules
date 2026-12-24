import { createRoot } from 'react-dom/client';
import './base.css';
import Room from './room/Room';

document.body.dataset.room = 'small-rules';
createRoot(document.getElementById('root')!).render(
  <main className="side-quest" data-slug="small-rules">
    <h1 className="sr-only">Small rules: Give thousands of dots a few likes and dislikes. They start to look alive.</h1>
    <nav className="room-nav" aria-label="About this page"><a href="https://github.com/priyanshu-mishra">By Priyanshu Mishra</a><a href="https://github.com/priyanshu-mishra/small-rules">Code</a></nav>
    <Room />
  </main>,
);
