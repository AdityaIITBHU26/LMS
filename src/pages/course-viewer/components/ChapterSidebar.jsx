import React from 'react';
import Icon from '../../../components/AppIcon';

const ChapterSidebar = ({ chapters, currentChapterId, completedChapters, onChapterSelect, isOpen, onClose }) => {
  const getChapterStatus = (chapterId, chapterOrder) => {
    if (completedChapters?.includes(chapterId)) return 'completed';
    if (chapterId === currentChapterId) return 'current';
    
    const previousChapters = chapters?.filter(ch => ch?.order < chapterOrder);
    const allPreviousCompleted = previousChapters?.every(ch => completedChapters?.includes(ch?.id));
    
    return allPreviousCompleted ? 'available' : 'locked';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <Icon name="CheckCircle2" size={20} color="var(--color-success)" />;
      case 'current':
        return <Icon name="PlayCircle" size={20} color="var(--color-primary)" />;
      case 'locked':
        return <Icon name="Lock" size={20} color="var(--color-muted-foreground)" />;
      default:
        return <Icon name="Circle" size={20} color="var(--color-muted-foreground)" />;
    }
  };

  const completionPercentage = (completedChapters?.length / chapters?.length) * 100;

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-foreground/50 z-overlay lg:hidden animate-fade-in"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed top-0 right-0 h-full w-80 bg-card border-l border-border shadow-xl z-overlay transform transition-transform duration-standard lg:static lg:shadow-none lg:transform-none ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } lg:translate-x-0 overflow-hidden flex flex-col`}
        aria-label="Chapter navigation"
      >
        <div className="p-6 border-b border-border flex-shrink-0">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Course Chapters</h3>
            <button
              onClick={onClose}
              className="lg:hidden p-1 rounded hover:bg-muted transition-micro focus-ring"
              aria-label="Close chapter sidebar"
            >
              <Icon name="X" size={20} color="var(--color-foreground)" />
            </button>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-mono font-medium text-foreground">
                {completedChapters?.length}/{chapters?.length}
              </span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${completionPercentage}%` }}
                role="progressbar"
                aria-valuenow={completionPercentage}
                aria-valuemin="0"
                aria-valuemax="100"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              {completionPercentage === 100 ? 'Course completed!' : `${Math.round(completionPercentage)}% complete`}
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <ul className="p-4 space-y-2">
            {chapters?.map((chapter) => {
              const status = getChapterStatus(chapter?.id, chapter?.order);
              const isAccessible = status !== 'locked';
              const isCurrent = chapter?.id === currentChapterId;

              return (
                <li key={chapter?.id}>
                  <button
                    onClick={() => isAccessible && onChapterSelect(chapter?.id)}
                    disabled={!isAccessible}
                    className={`w-full flex items-start space-x-3 p-3 rounded-md text-left transition-micro focus-ring ${
                      isCurrent
                        ? 'bg-primary/10 border border-primary'
                        : isAccessible
                        ? 'hover:bg-muted hover-lift'
                        : 'opacity-50 cursor-not-allowed'
                    }`}
                    aria-current={isCurrent ? 'step' : undefined}
                    aria-disabled={!isAccessible}
                  >
                    <div className="flex-shrink-0 mt-0.5">
                      {getStatusIcon(status)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-xs font-mono text-muted-foreground">
                          {String(chapter?.order)?.padStart(2, '0')}
                        </span>
                        <h4 className={`text-sm font-medium truncate ${
                          isCurrent ? 'text-primary' : 'text-foreground'
                        }`}>
                          {chapter?.title}
                        </h4>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <Icon name="Clock" size={12} color="var(--color-muted-foreground)" />
                        <span>{chapter?.duration}</span>
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>
    </>
  );
};

export default ChapterSidebar;