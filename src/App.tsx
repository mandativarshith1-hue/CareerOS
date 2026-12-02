import React from 'react';
import { AppShell } from './components/AppShell';
import { OrbitAI } from './components/OrbitAI';
import { CareerOSProvider, useCareerOS } from './context/CareerOSContext';
import { AuthPage } from './pages/AuthPage';
import { CareerDiscoveryPage } from './pages/CareerDiscoveryPage';
import { DashboardPage } from './pages/DashboardPage';
import { LandingPage } from './pages/LandingPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { RoadmapPage } from './pages/RoadmapPage';
import {
  IdentityPage,
  OpportunitiesPage,
  ProgressPage,
  ProjectsPage,
  SettingsPage,
  SkillsPage,
} from './pages/SecondaryPages';

const CareerOSRouter: React.FC = () => {
  const { route, authLoading, authUser } = useCareerOS();

  if (authLoading) {
    return (
      <div className="min-h-screen bg-cosmic-mesh flex items-center justify-center text-slate-300 text-sm">
        Initializing CareerOS...
      </div>
    );
  }

  if (route === 'landing') {
    return <LandingPage />;
  }

  if (route === 'auth' && !authUser) {
    return <AuthPage />;
  }

  // If user is on auth route while signed in, render dashboard inside shell
  const renderModule = () => {
    switch (route) {
      case 'onboarding':
        return <OnboardingPage />;
      case 'discovery':
        return <CareerDiscoveryPage />;
      case 'roadmap':
        return <RoadmapPage />;
      case 'skills':
        return <SkillsPage />;
      case 'projects':
        return <ProjectsPage />;
      case 'opportunities':
        return <OpportunitiesPage />;
      case 'identity':
        return <IdentityPage />;
      case 'progress':
        return <ProgressPage />;
      case 'settings':
        return <SettingsPage />;
      case 'dashboard':
      case 'auth':
      default:
        return <DashboardPage />;
    }
  };

  return (
    <>
      <AppShell>{renderModule()}</AppShell>
      <OrbitAI />
    </>
  );
};

export function App() {
  return (
    <CareerOSProvider>
      <CareerOSRouter />
    </CareerOSProvider>
  );
}

export default App;
