//#region imports
import React from 'react';
import App from './Components/App';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import GameProjects from './Pages/Game Projects/GameProjects';
import WVQuest from './Pages/Games/WVQuest';
import SeedAPult from './Pages/Games/SeedAPult';
import { createHashRouter } from 'react-router-dom';
import CartSmash from './Pages/Games/CartSmash';
import EscapeRoom from './Pages/Games/EscapeRoom';
import WeatheredHome from './Pages/Games/WeatheredHome';
import StepAhead from './Pages/Games/StepAhead';
// RerunTV hidden while its project page is reworked
// import RerunTV from './Pages/Games/RerunTV';
import ReactorLevelDesign from './Pages/Games/ReactorLevelDesign';
import BPQuestSystem from './Pages/Games/BPQuestSystem';
import ModelingDiorama from './Pages/Games/ModelingDiorama';
import MCDataTypesMod from './Pages/Games/MCDataTypesMod';
//#endregion

/* Handles website routing so multiple pages can be linked to on the site */
const router = createHashRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "game-projects",
    element: <GameProjects />,
  },
  {
    path: "WVQuest",
    element: <WVQuest />,
  },
  {
    path: "SeedAPult",
    element: <SeedAPult />,
  },
  {
    path: "CartSmash",
    element: <CartSmash />,
  },
  {
    path: "EscapeRoom",
    element: <EscapeRoom />,
  },
  {
    path: "WeatheredHome",
    element: <WeatheredHome />,
  },
  {
    path: "ReactorLevelDesign",
    element: <ReactorLevelDesign />,
  },
  {
    path: "BPQuestSystem",
    element: <BPQuestSystem />,
  },
  {
    path: "StepAhead",
    element: <StepAhead />,
  },
  // RerunTV hidden while its project page is reworked
  // {
  //   path: "RerunTV",
  //   element: <RerunTV />,
  // },
  {
    path: "ModelingDiorama",
    element: <ModelingDiorama />,
  },
  {
    path: "MCDataTypesMod",
    element: <MCDataTypesMod />,
  },
]);

const root = createRoot(document.getElementById('root'));
root.render(
  <RouterProvider router={router} />
);
