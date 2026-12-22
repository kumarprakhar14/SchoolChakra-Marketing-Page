import React from 'react';
import {
  LayoutDashboard,
  Users,
  Upload,
  Calendar,
  BookOpen,
  CalendarDays,
  IndianRupee,
  TrendingUp,
  X,
} from 'lucide-react';
import type { DemoSchool, DemoTheme, DemoTab, DemoTabId } from '../types';

interface MockupSidebarProps {
  school: DemoSchool;
  theme: DemoTheme;
  activeTab: DemoTabId;
  tabs: DemoTab[];
  onSelectTab: (tabId: DemoTabId) => void;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

export const MockupSidebar: React.FC<MockupSidebarProps> = ({
  school,
  activeTab,
  tabs,
  onSelectTab,
  isOpenMobile = false,
  onCloseMobile,
}) => {
  const getTabIcon = (iconName: DemoTab['icon']) => {
    switch (iconName) {
      case 'chart':
        return <LayoutDashboard className="w-5 h-5" />;
      case 'users':
        return <Users className="w-5 h-5" />;
      case 'upload':
        return <Upload className="w-5 h-5" />;
      case 'calendar':
        return <Calendar className="w-5 h-5" />;
      case 'book':
        return <BookOpen className="w-5 h-5" />;
      case 'timetable':
        return <CalendarDays className="w-5 h-5" />;
      case 'dollar':
        return <IndianRupee className="w-5 h-5" />;
      case 'reports':
        return <TrendingUp className="w-5 h-5" />;
      default:
        return <LayoutDashboard className="w-5 h-5" />;
    }
  };

  const handleTabClick = (tab: DemoTab) => {
    if (tab.disabled) return;
    onSelectTab(tab.id as DemoTabId);
    if (onCloseMobile) {
      onCloseMobile();
    }
  };

  const renderNavContent = (isMobile: boolean = false) => (
    <>
      {/* School Header */}
      <div
        className="h-14 flex items-center justify-between px-4 sm:px-5 border-b border-gray-100 demo-header-wash transition-colors shrink-0"
      >
        <div className="flex items-center min-w-0">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-md shrink-0 transition-all demo-bg-gradient"
          >
            {school.short}
          </div>
          <span className="ml-3 font-semibold text-gray-800 text-xs sm:text-sm tracking-tight truncate">
            {school.name}
          </span>
        </div>

        {/* Mobile Close Button */}
        {isMobile && onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-black/5 transition-colors cursor-pointer ml-2"
            aria-label="Close demo navigation"
            title="Close navigation"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Nav Items */}
      <div role="tablist" aria-label="Demo workspace modules" className="flex-1 px-3 py-4 space-y-1">
        {tabs.map((tab) => {
          const isDisabled = Boolean(tab.disabled);
          const active = !isDisabled && activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-disabled={isDisabled || undefined}
              disabled={isDisabled}
              tabIndex={isDisabled ? -1 : undefined}
              title={isDisabled ? 'Not available in interactive preview' : undefined}
              onClick={() => handleTabClick(tab)}
              className={`w-full flex items-center px-3 py-2.5 rounded-xl transition-all duration-200 group relative overflow-hidden text-left ${
                isDisabled
                  ? 'text-gray-400 opacity-55 cursor-not-allowed select-none'
                  : active
                    ? 'font-medium shadow-xs demo-text-dark demo-bg-soft cursor-pointer'
                    : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50 cursor-pointer'
              }`}
            >
              {/* Active Left Indicator Bar */}
              {active && (
                <div
                  className="absolute left-0 top-0 bottom-0 w-1 rounded-r-md demo-bg-primary"
                />
              )}

              {/* Icon */}
              <span
                className={`mr-3 transition-transform duration-300 ${
                  isDisabled
                    ? ''
                    : active
                      ? 'scale-110 demo-text-primary'
                      : 'group-hover:scale-110'
                }`}
              >
                {getTabIcon(tab.icon)}
              </span>

              {/* Label */}
              <span className="relative z-10 text-xs sm:text-sm truncate">{tab.label}</span>

              {/* Badges */}
              {tab.id === 'fees' && (
                <span
                  className="ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0 transition-colors demo-bg-soft demo-text-dark"
                >
                  94.2%
                </span>
              )}
            </button>
          );
        })}
      </div>
    </>
  );

  return (
    <>
      {/* ═══ DESKTOP PERMANENT SIDEBAR (md and up) ═══ */}
      <div className="hidden md:flex w-56 lg:w-60 bg-white/95 backdrop-blur-xl border-r border-gray-200/70 flex-col shrink-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
        {renderNavContent(false)}
      </div>

      {/* ═══ MOBILE DRAWER OVERLAY (under md) ═══ */}
      {isOpenMobile && (
        <div className="md:hidden absolute inset-0 z-50 flex">
          {/* Backdrop Blur Overlay */}
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs animate-fadeIn transition-opacity"
            onClick={onCloseMobile}
          />

          {/* Slide-out Drawer */}
          <div className="relative z-10 w-64 max-w-[80%] bg-white h-full shadow-2xl flex flex-col animate-slideIn border-r border-gray-200 overflow-y-auto">
            {renderNavContent(true)}
          </div>
        </div>
      )}
    </>
  );
};
