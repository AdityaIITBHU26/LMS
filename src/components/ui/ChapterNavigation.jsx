import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const ChapterNavigation = ({ courseId, currentChapter, onChapterSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [chapters, setChapters] = useState([]);
  const [completedChapters, setCompletedChapters] = useState([]);

  useEffect(() => {
    const mockChapters = [
      { id: 1, title: 'Introduction to the Course', duration: '15 min', locked: false },
      { id: 2, title: 'Core Concepts', duration: '30 min', locked: false },
      { id: 3, title: 'Practical Applications', duration: '45 min', locked: true },
      { id: 4, title: 'Advanced Techniques', duration: '60 min', locked: true },
      { id: 5, title: 'Final Assessment', duration: '30 min', locked: true },
    ];

    const mockCompleted = [1];

    setChapters(mockChapters);
    setCompletedChapters(mockCompleted);
  }, [courseId]);

  const isChapterAccessible = (chapterId) => {
    const chapterIndex = chapters?.findIndex(ch => ch?.id === chapterId);
    if (chapterIndex === 0) return true;
    const previousChapter = chapters?.[chapterIndex - 1];
    return completedChapters?.includes(previousChapter?.id);
  };

  const getChapterStatus = (chapterId) => {
    if (completedChapters?.includes(chapterId)) return 'completed';
    if (chapterId === currentChapter) return 'current';
    if (isChapterAccessible(chapterId)) return 'available';
    return 'locked';
  };

  const handleChapterClick = (chapter) => {
    if (isChapterAccessible(chapter?.id)) {
      onChapterSelect(chapter?.id);
      setIsOpen(false);
    }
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
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 z-50 lg:hidden p-3 rounded-full bg-primary text-primary-foreground shadow-lg hover:scale-105 transition-micro focus-ring"
        aria-label="Toggle chapter navigation"
        aria-expanded={isOpen}
      >
        <Icon name="List" size={24} color="var(--color-primary-foreground)" />
      </button>
      {isOpen && (
        <div
          className="fixed inset-0 bg-foreground/50 z-overlay lg:hidden animate-fade-in"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-xl z-overlay transform transition-transform duration-standard lg:static lg:w-80 lg:border-t-0 lg:border-r lg:shadow-none lg:transform-none ${
          isOpen ? 'translate-y-0' : 'translate-y-full'
        } lg:translate-y-0 max-h-[70vh] lg:max-h-full overflow-hidden`}
        aria-label="Chapter navigation"
      >
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Course Progress</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="lg:hidden p-1 rounded hover:bg-muted transition-micro"
              aria-label="Close chapter navigation"
            >
              <Icon name="X" size={20} color="var(--color-foreground)" />
            </button>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Completed</span>
              <span className="font-mono font-medium text-foreground">{completedChapters?.length}/{chapters?.length}</span>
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
          </div>
        </div>

        <div className="overflow-y-auto custom-scrollbar" style={{ maxHeight: 'calc(70vh - 140px)' }}>
          <ul className="p-4 space-y-2">
            {chapters?.map((chapter, index) => {
              const status = getChapterStatus(chapter?.id);
              const isAccessible = isChapterAccessible(chapter?.id);
              const isCurrent = chapter?.id === currentChapter;

              return (
                <li key={chapter?.id}>
                  <button
                    onClick={() => handleChapterClick(chapter)}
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
                          {String(index + 1)?.padStart(2, '0')}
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

export default ChapterNavigation;