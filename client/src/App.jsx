// src/App.jsx

import { useState, useEffect } from 'react';
import { ThemeContext, useTheme, THEME_ORDER, VALID_THEMES, THEME_STORAGE_KEY } from './lib/theme.js';
import { MOCK_USER_DATA, XP_REWARDS, TIMING } from './lib/constants.js';

// Main Components
import EventsHub from './components/EventsHub.jsx';
import CampusHub from './components/CampusHub.jsx';
import InterHub from './components/InterHub.jsx';
import BadgeCenter from './components/BadgeCenter.jsx';
import ProfilePage from './components/ProfilePage.jsx';
import Navigation from './components/Navigation.jsx';
import LoginFlow from './components/LoginFlow.jsx';

// Animation Components
import PageTransition from './components/animations/PageTransition.jsx';
import LoadingSpinner from './components/animations/LoadingSpinner.jsx';
import XPGainEffect from './components/animations/XPGainEffect.jsx';
import LevelUpEffect from './components/animations/LevelUpEffect.jsx';
import TransitionOverlay from './components/animations/TransitionOverlay.jsx';

// Background Components
import ThemeBackground from './components/backgrounds/ThemeBackground.jsx';

// UI Components
import FloatingThemeSwitcher from './components/ui/FloatingThemeSwitcher.jsx';
import XPDisplay from './components/ui/XPDisplay.jsx';

// Terminal Interface
import TerminalInterface from './components/terminal/TerminalInterface.jsx';

// ... THE REST OF YOUR App.jsx CODE STAYS THE SAME ...

export { useTheme };

export default function App() {
  const [currentView, setCurrentView] = useState('auth');
  const [user, setUser] = useState(null);
  const [campusInitialView, setCampusInitialView] = useState('overview');
  const [interInitialView, setInterInitialView] = useState('feed');
  const [theme, setThemeState] = useState('light');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showXPGain, setShowXPGain] = useState(null);
  const [showLevelUp, setShowLevelUp] = useState(null);
  
  // Full-screen collab states
  const [fullScreenCollab, setFullScreenCollab] = useState({
    isActive: false,
    type: null,
    title: '',
    returnTo: null
  });

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme && VALID_THEMES.includes(savedTheme)) {
      setThemeState(savedTheme);
    }
  }, []);

  // Apply theme to document and save to localStorage
  useEffect(() => {
    document.documentElement.className = theme;
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const setTheme = (newTheme) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setThemeState(newTheme);
      setIsTransitioning(false);
      triggerXPGain(XP_REWARDS.THEME_SWITCH);
    }, TIMING.THEME_TRANSITION);
  };

  const toggleTheme = () => {
    const currentIndex = THEME_ORDER.indexOf(theme);
    const nextIndex = (currentIndex + 1) % THEME_ORDER.length;
    setTheme(THEME_ORDER[nextIndex]);
  };

  const triggerXPGain = (amount) => {
    setShowXPGain(amount);
  };

  const triggerLevelUp = (level) => {
    setShowLevelUp(level);
  };

  const handleAuthComplete = (userData) => {
    setIsLoading(true);
    const userWithMockData = { ...userData, ...MOCK_USER_DATA };
    
    setTimeout(() => {
      setUser(userWithMockData);
      setCurrentView('campus');
      setIsLoading(false);
      setTimeout(() => triggerXPGain(XP_REWARDS.WELCOME), TIMING.WELCOME_XP_DELAY);
    }, TIMING.LOADING_SIMULATION);
  };

  const handleViewChange = (view) => {
    if (view === currentView) return;
    
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentView(view);
      if (view === 'campus') setCampusInitialView('overview');
      if (view === 'inter') setInterInitialView('feed');
      setIsTransitioning(false);
      if (view !== 'auth') triggerXPGain(XP_REWARDS.NAVIGATION);
    }, TIMING.VIEW_TRANSITION);
  };

  const handleBackToCampus = () => {
    handleViewChange('campus');
  };

  const handleNavigateToBeacon = (eventFilter) => {
    setCampusInitialView('beacon');
    handleViewChange('campus');
  };

  const handleCreateCollabPod = (postData) => {
    console.log('Creating collab pod:', postData);
    triggerXPGain(XP_REWARDS.CREATE_COLLAB_POD);
    if (user && user.xp + XP_REWARDS.CREATE_COLLAB_POD >= user.totalXP) {
      setTimeout(() => triggerLevelUp(user.level + 1), TIMING.LEVEL_UP_CHECK_DELAY);
    }
  };

  const handleCreateCollabRoom = (postData) => {
    console.log('Creating collab room:', postData);
    triggerXPGain(XP_REWARDS.CREATE_COLLAB_ROOM);
  };

  const handleNavigateToRoom = (roomId) => {
    setInterInitialView('rooms');
    handleViewChange('inter');
  };

  // Full-screen collab handlers
  const handleEnterCollabPod = (podTitle) => {
    setFullScreenCollab({
      isActive: true,
      type: 'pod',
      title: podTitle,
      returnTo: 'campus-pods'
    });
    triggerXPGain(10); // XP for entering collaboration
  };

  const handleEnterCollabRoom = (roomTitle) => {
    setFullScreenCollab({
      isActive: true,
      type: 'room',
      title: roomTitle,
      returnTo: 'inter-rooms'
    });
    triggerXPGain(10); // XP for entering collaboration
  };

  const handleExitCollabTerminal = () => {
    const returnDestination = fullScreenCollab.returnTo;
    
    setFullScreenCollab({
      isActive: false,
      type: null,
      title: '',
      returnTo: null
    });

    // Navigate back to the appropriate subsection
    if (returnDestination === 'campus-pods') {
      setCampusInitialView('pods');
      setCurrentView('campus');
    } else if (returnDestination === 'inter-rooms') {
      setInterInitialView('rooms');
      setCurrentView('inter');
    }
  };

  // Show login flow when not authenticated
  if (currentView === 'auth' || !user) {
    return (
      <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
        <div className={`${theme} transition-all duration-700 ease-out`}>
          {isLoading && <LoadingSpinner />}
          <PageTransition isVisible={!isTransitioning}>
            <LoginFlow onComplete={handleAuthComplete} />
          </PageTransition>
        </div>
      </ThemeContext.Provider>
    );
  }

  // Full-screen collab terminal view
  if (fullScreenCollab.isActive) {
    return (
      <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
        <div className={`${theme} transition-all duration-700 ease-out`}>
          <ThemeBackground theme={theme} />
          
          {/* Gamification overlays */}
          {showXPGain && (
            <XPGainEffect 
              amount={showXPGain} 
              onComplete={() => setShowXPGain(null)} 
            />
          )}
          {showLevelUp && (
            <LevelUpEffect 
              newLevel={showLevelUp} 
              onComplete={() => setShowLevelUp(null)} 
            />
          )}

          <TerminalInterface
            type={fullScreenCollab.type}
            title={fullScreenCollab.title}
            user={user}
            isFullScreen={true}
            onExit={handleExitCollabTerminal}
          />
        </div>
      </ThemeContext.Provider>
    );
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      <div className={`${theme} transition-all duration-700 ease-out`}>
        <div className="min-h-screen relative overflow-hidden">
          <ThemeBackground theme={theme} />

          {isLoading && <LoadingSpinner />}

          {/* Gamification overlays */}
          {showXPGain && (
            <XPGainEffect 
              amount={showXPGain} 
              onComplete={() => setShowXPGain(null)} 
            />
          )}
          {showLevelUp && (
            <LevelUpEffect 
              newLevel={showLevelUp} 
              onComplete={() => setShowLevelUp(null)} 
            />
          )}

          {/* Transition overlay */}
          {isTransitioning && <TransitionOverlay theme={theme} />}

          {/* Profile Page as Separate Full Screen View with Navigation */}
          {currentView === 'profile' && (
            <>
              <Navigation 
                currentView={currentView} 
                onViewChange={handleViewChange}
                user={user}
              />
              <PageTransition isVisible={!isTransitioning}>
                <div className="min-h-screen animate-in pt-20">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <ProfilePage user={user} onBackToCampus={handleBackToCampus} />
                  </div>
                </div>
              </PageTransition>
            </>
          )}

          {/* Normal UI - Hide when profile is active */}
          {currentView !== 'profile' && (
            <PageTransition isVisible={!isTransitioning}>
              <Navigation 
                currentView={currentView} 
                onViewChange={handleViewChange}
                user={user}
              />
              
              <main className="pt-20 pb-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  {currentView === 'events' && (
                    <div className="animate-in slide-up">
                      <EventsHub 
                        user={user}
                        onNavigateToBeacon={handleNavigateToBeacon} 
                      />
                    </div>
                  )}
                  {currentView === 'campus' && (
                    <div className="animate-in slide-up">
                      <CampusHub 
                        user={user} 
                        initialView={campusInitialView}
                        onCreateCollabPod={handleCreateCollabPod}
                        onEnterCollabPod={handleEnterCollabPod}
                      />
                    </div>
                  )}
                  {currentView === 'inter' && (
                    <div className="animate-in slide-up">
                      <InterHub 
                        user={user} 
                        initialView={interInitialView}
                        onNavigateToRoom={handleNavigateToRoom}
                        onCreateCollabRoom={handleCreateCollabRoom}
                        onEnterCollabRoom={handleEnterCollabRoom}
                      />
                    </div>
                  )}
                  {currentView === 'badges' && (
                    <div className="animate-in slide-up">
                      <BadgeCenter user={user} />
                    </div>
                  )}
                </div>
              </main>

              <FloatingThemeSwitcher theme={theme} onToggleTheme={toggleTheme} />
              <XPDisplay user={user} />
            </PageTransition>
          )}
        </div>
      </div>
    </ThemeContext.Provider>
  );
}