// src/components/ListeningGirl.jsx
// A girl in headphones working on her laptop, nodding along to music.
// The head is its own layer so it can nod; notes float up from the headphones.

const ListeningGirl = () => (
  <div className="lg">
    <img src="/girl-body.png" alt="" className="lg__body" />
    <img src="/girl-head.png" alt="" className="lg__head" />
    <svg className="lg__notes" viewBox="0 0 60 60" aria-hidden="true">
      <defs>
        <path
          id="lg-note1"
          d="M0,0 L0,-26 L14,-21 L14,-17 L3,-21 L3,2 C3,7 -2,10 -7,9 C-12,8 -13,3 -9,0 C-6,-2 -2,-2 0,0 Z"
        />
        <path
          id="lg-note2"
          d="M0,0 L0,-24 L20,-30 L20,-4 C20,1 15,4 10,3 C5,2 4,-3 8,-6 C11,-8 15,-8 17,-6 L17,-20 L3,-16 L3,2 C3,7 -2,10 -7,9 C-12,8 -13,3 -9,0 C-6,-2 -2,-2 0,0 Z"
        />
      </defs>
      <use href="#lg-note1" x="30" y="50" className="lg-note lg-note--1" />
      <use href="#lg-note2" x="30" y="50" className="lg-note lg-note--2" />
      <use href="#lg-note1" x="30" y="50" className="lg-note lg-note--3" />
    </svg>
  </div>
);

export default ListeningGirl;
