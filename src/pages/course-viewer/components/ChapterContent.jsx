import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const ChapterContent = ({ chapter, onMarkComplete, isCompleted }) => {
  if (!chapter) {
    return (
      <div className="flex items-center justify-center h-96 bg-muted/30 rounded-lg">
        <div className="text-center space-y-3">
          <Icon name="BookOpen" size={48} color="var(--color-muted-foreground)" />
          <p className="text-muted-foreground">Select a chapter to begin learning</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <span className="inline-flex items-center justify-center w-8 h-8 bg-primary/10 text-primary text-sm font-mono font-semibold rounded">
                {String(chapter?.order)?.padStart(2, '0')}
              </span>
              <h1 className="text-2xl font-semibold text-foreground">{chapter?.title}</h1>
            </div>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Icon name="Clock" size={16} color="var(--color-muted-foreground)" />
                <span>{chapter?.duration}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="BookOpen" size={16} color="var(--color-muted-foreground)" />
                <span>{chapter?.type}</span>
              </div>
            </div>
          </div>
          {isCompleted && (
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-success/10 text-success rounded-full text-sm font-medium">
              <Icon name="CheckCircle2" size={16} color="var(--color-success)" />
              <span>Completed</span>
            </div>
          )}
        </div>

        <p className="text-foreground leading-relaxed">{chapter?.description}</p>
      </div>
      {chapter?.image && (
        <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
          <div className="aspect-video overflow-hidden">
            <Image
              src={chapter?.image}
              alt={chapter?.imageAlt}
              className="w-full h-full object-cover hover:scale-105 transition-smooth"
            />
          </div>
        </div>
      )}
      {chapter?.videoUrl && (
        <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
          <div className="p-4 border-b border-border">
            <div className="flex items-center space-x-2">
              <Icon name="Video" size={20} color="var(--color-primary)" />
              <h3 className="font-semibold text-foreground">Video Lecture</h3>
            </div>
          </div>
          <div className="aspect-video bg-muted">
            <iframe
              src={chapter?.videoUrl}
              title={`${chapter?.title} - Video Lecture`}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
      <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-foreground mb-4">Learning Objectives</h3>
        <ul className="space-y-3">
          {chapter?.objectives?.map((objective, index) => (
            <li key={index} className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-1">
                <Icon name="CheckCircle2" size={18} color="var(--color-primary)" />
              </div>
              <span className="text-foreground">{objective}</span>
            </li>
          ))}
        </ul>
      </div>
      {chapter?.content && (
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-foreground mb-4">Chapter Content</h3>
          <div className="prose prose-slate max-w-none">
            <p className="text-foreground leading-relaxed whitespace-pre-line">{chapter?.content}</p>
          </div>
        </div>
      )}
      {!isCompleted && (
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="font-semibold text-foreground">Ready to continue?</h3>
              <p className="text-sm text-muted-foreground">Mark this chapter as complete to unlock the next one</p>
            </div>
            <button
              onClick={onMarkComplete}
              className="flex items-center space-x-2 px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-micro focus-ring font-medium"
            >
              <Icon name="CheckCircle2" size={20} color="var(--color-primary-foreground)" />
              <span>Mark Complete</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChapterContent;