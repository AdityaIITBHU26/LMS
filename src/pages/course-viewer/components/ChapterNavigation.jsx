import React from 'react';
import Icon from '../../../components/AppIcon';

const ChapterNavigation = ({ chapters, currentChapterId, completedChapters, onNavigate }) => {
  const currentIndex = chapters?.findIndex(ch => ch?.id === currentChapterId);
  const currentChapter = chapters?.[currentIndex];
  
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < chapters?.length - 1;
  
  const previousChapter = hasPrevious ? chapters?.[currentIndex - 1] : null;
  const nextChapter = hasNext ? chapters?.[currentIndex + 1] : null;
  
  const isNextUnlocked = nextChapter && (
    completedChapters?.includes(currentChapter?.id) ||
    currentIndex === 0
  );

  return (
    <div className="bg-card border-t border-border sticky bottom-0 z-navigation shadow-lg">
      <div className="px-4 lg:px-6 py-4">
        <div className="flex items-center justify-between space-x-4">
          <button
            onClick={() => hasPrevious && onNavigate(previousChapter?.id)}
            disabled={!hasPrevious}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-micro focus-ring ${
              hasPrevious
                ? 'bg-muted hover:bg-muted/80 text-foreground'
                : 'bg-muted/50 text-muted-foreground cursor-not-allowed'
            }`}
            aria-label="Previous chapter"
          >
            <Icon
              name="ChevronLeft"
              size={20}
              color={hasPrevious ? 'var(--color-foreground)' : 'var(--color-muted-foreground)'}
            />
            <span className="hidden sm:inline font-medium">Previous</span>
          </button>

          <div className="flex-1 text-center">
            <p className="text-sm text-muted-foreground">
              Chapter {currentChapter?.order} of {chapters?.length}
            </p>
          </div>

          <button
            onClick={() => hasNext && isNextUnlocked && onNavigate(nextChapter?.id)}
            disabled={!hasNext || !isNextUnlocked}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-micro focus-ring ${
              hasNext && isNextUnlocked
                ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                : 'bg-muted/50 text-muted-foreground cursor-not-allowed'
            }`}
            aria-label="Next chapter"
          >
            <span className="hidden sm:inline font-medium">Next</span>
            <Icon
              name="ChevronRight"
              size={20}
              color={hasNext && isNextUnlocked ? 'var(--color-primary-foreground)' : 'var(--color-muted-foreground)'}
            />
          </button>
        </div>

        {hasNext && !isNextUnlocked && (
          <div className="mt-3 flex items-center justify-center space-x-2 text-sm text-warning">
            <Icon name="Lock" size={16} color="var(--color-warning)" />
            <span>Complete current chapter to unlock next</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChapterNavigation;