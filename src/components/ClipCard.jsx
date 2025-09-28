import React from 'react';
import { Play, Download, Share, DollarSign, Calendar, Eye } from 'lucide-react';
import { clsx } from 'clsx';

export default function ClipCard({ clip, variant = 'preview', onAction }) {
  const isDetail = variant === 'detail';

  return (
    <div className={clsx(
      'card transition-all duration-200 hover:shadow-lg hover:border-accent/30',
      isDetail && 'col-span-full'
    )}>
      {/* Thumbnail */}
      <div className="relative aspect-video bg-muted rounded-md mb-4 overflow-hidden group">
        {clip.thumbnailURL ? (
          <img 
            src={clip.thumbnailURL} 
            alt={clip.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <Play className="w-12 h-12 text-text-muted" />
          </div>
        )}
        
        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => onAction?.('play', clip)}
            className="p-3 bg-accent rounded-full hover:bg-accent/90 transition-colors"
          >
            <Play className="w-6 h-6 text-black fill-black" />
          </button>
        </div>

        {/* Duration Badge */}
        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
          {Math.floor((clip.endTime - clip.startTime) / 60)}:{((clip.endTime - clip.startTime) % 60).toString().padStart(2, '0')}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <div>
          <h3 className="text-heading text-text-primary mb-1 line-clamp-2">
            {clip.title || `Clip from ${new Date(clip.createdAt).toLocaleDateString()}`}
          </h3>
          <p className="text-sm text-text-secondary">
            @{clip.streamerUsername} • {new Date(clip.createdAt).toLocaleDateString()}
          </p>
        </div>

        {/* Metadata */}
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="bg-muted text-text-secondary px-2 py-1 rounded">
            {clip.category || 'Gaming'}
          </span>
          {clip.isLicensed && (
            <span className="bg-accent/20 text-accent px-2 py-1 rounded">
              Licensed
            </span>
          )}
          {clip.isInsured && (
            <span className="bg-primary/20 text-primary px-2 py-1 rounded">
              Insured
            </span>
          )}
        </div>

        {isDetail && (
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-muted">
            <div className="text-center">
              <Eye className="w-5 h-5 text-text-muted mx-auto mb-1" />
              <p className="text-sm text-text-secondary">Views</p>
              <p className="font-semibold">{clip.views?.toLocaleString() || '0'}</p>
            </div>
            <div className="text-center">
              <DollarSign className="w-5 h-5 text-text-muted mx-auto mb-1" />
              <p className="text-sm text-text-secondary">Revenue</p>
              <p className="font-semibold">${clip.revenue?.toFixed(2) || '0.00'}</p>
            </div>
            <div className="text-center">
              <Calendar className="w-5 h-5 text-text-muted mx-auto mb-1" />
              <p className="text-sm text-text-secondary">Created</p>
              <p className="font-semibold">{new Date(clip.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <button 
            onClick={() => onAction?.('download', clip)}
            className="btn-secondary flex-1 flex items-center justify-center gap-2 text-sm py-2"
          >
            <Download className="w-4 h-4" />
            Download
          </button>
          <button 
            onClick={() => onAction?.('share', clip)}
            className="btn-secondary flex-1 flex items-center justify-center gap-2 text-sm py-2"
          >
            <Share className="w-4 h-4" />
            Share
          </button>
          {clip.isLicensed && (
            <button 
              onClick={() => onAction?.('license', clip)}
              className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm py-2"
            >
              <DollarSign className="w-4 h-4" />
              License
            </button>
          )}
        </div>
      </div>
    </div>
  );
}