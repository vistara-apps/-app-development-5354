import React, { useState } from 'react';
import { Play, Scissors, Upload, Download, Share, Settings } from 'lucide-react';

export default function ClipTool() {
  const [currentStream, setCurrentStream] = useState(null);
  const [clipStart, setClipStart] = useState(0);
  const [clipEnd, setClipEnd] = useState(60);
  const [clipTitle, setClipTitle] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const mockStreamData = {
    title: "Live Gaming Session",
    duration: 7200, // 2 hours in seconds
    isLive: true,
    viewer_count: 1234
  };

  const handleCreateClip = async () => {
    setIsProcessing(true);
    // Simulate clip creation
    setTimeout(() => {
      setIsProcessing(false);
      alert('Clip created successfully!');
    }, 2000);
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-display text-text-primary mb-2">Stream Clipping Tool</h1>
        <p className="text-text-secondary">
          Select moments from your live stream or VODs and create shareable clips
        </p>
      </div>

      {/* Stream Selection */}
      <div className="card">
        <h2 className="text-heading text-text-primary mb-4">Current Stream</h2>
        {mockStreamData ? (
          <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-md">
            <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
            <div className="flex-1">
              <h3 className="font-semibold text-text-primary">{mockStreamData.title}</h3>
              <p className="text-sm text-text-secondary">
                {mockStreamData.isLive ? 'LIVE' : 'VOD'} • {mockStreamData.viewer_count} viewers
              </p>
            </div>
            <button className="btn-secondary">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="text-center py-8">
            <Upload className="w-12 h-12 text-text-muted mx-auto mb-4" />
            <p className="text-text-secondary mb-4">No active stream detected</p>
            <button className="btn-primary">Connect Stream Source</button>
          </div>
        )}
      </div>

      {/* Video Player & Timeline */}
      {mockStreamData && (
        <div className="card">
          <h2 className="text-heading text-text-primary mb-4">Clip Editor</h2>
          
          {/* Mock Video Player */}
          <div className="aspect-video bg-black rounded-md mb-4 flex items-center justify-center">
            <Play className="w-16 h-16 text-white/50" />
          </div>

          {/* Timeline Controls */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <label className="text-sm text-text-secondary min-w-[80px]">Start Time:</label>
              <input
                type="range"
                min="0"
                max={mockStreamData.duration}
                value={clipStart}
                onChange={(e) => setClipStart(parseInt(e.target.value))}
                className="flex-1"
              />
              <span className="text-sm text-text-primary min-w-[60px] text-right">
                {formatTime(clipStart)}
              </span>
            </div>
            
            <div className="flex items-center gap-4">
              <label className="text-sm text-text-secondary min-w-[80px]">End Time:</label>
              <input
                type="range"
                min={clipStart}
                max={mockStreamData.duration}
                value={clipEnd}
                onChange={(e) => setClipEnd(parseInt(e.target.value))}
                className="flex-1"
              />
              <span className="text-sm text-text-primary min-w-[60px] text-right">
                {formatTime(clipEnd)}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <label className="text-sm text-text-secondary min-w-[80px]">Duration:</label>
              <span className="text-accent font-semibold">{formatTime(clipEnd - clipStart)}</span>
            </div>
          </div>
        </div>
      )}

      {/* Clip Metadata */}
      {mockStreamData && (
        <div className="card">
          <h2 className="text-heading text-text-primary mb-4">Clip Details</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-text-secondary mb-2">Clip Title</label>
              <input
                type="text"
                value={clipTitle}
                onChange={(e) => setClipTitle(e.target.value)}
                placeholder="Enter a catchy title for your clip..."
                className="w-full p-3 bg-muted border border-muted rounded-md text-text-primary placeholder-text-muted focus:border-accent focus:outline-none"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-text-secondary mb-2">Category</label>
                <select className="w-full p-3 bg-muted border border-muted rounded-md text-text-primary focus:border-accent focus:outline-none">
                  <option>Gaming</option>
                  <option>Entertainment</option>
                  <option>Education</option>
                  <option>Music</option>
                  <option>Sports</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm text-text-secondary mb-2">Visibility</label>
                <select className="w-full p-3 bg-muted border border-muted rounded-md text-text-primary focus:border-accent focus:outline-none">
                  <option>Public</option>
                  <option>Unlisted</option>
                  <option>Private</option>
                </select>
              </div>
            </div>

            {/* Insurance Option */}
            <div className="p-4 bg-primary/10 border border-primary/20 rounded-md">
              <div className="flex items-center gap-3">
                <input type="checkbox" id="insurance" className="w-4 h-4 text-accent" />
                <label htmlFor="insurance" className="text-text-primary font-medium">
                  Insure this clip against copyright claims
                </label>
              </div>
              <p className="text-sm text-text-secondary mt-1 ml-7">
                Protect your content with community-backed insurance (0.01 ETH premium)
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      {mockStreamData && (
        <div className="card">
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={handleCreateClip}
              disabled={isProcessing || !clipTitle.trim()}
              className="btn-primary flex items-center justify-center gap-2 flex-1"
            >
              <Scissors className="w-5 h-5" />
              {isProcessing ? 'Creating Clip...' : 'Create Clip'}
            </button>
            
            <button className="btn-secondary flex items-center justify-center gap-2">
              <Download className="w-5 h-5" />
              Download
            </button>
            
            <button className="btn-secondary flex items-center justify-center gap-2">
              <Share className="w-5 h-5" />
              Share
            </button>
          </div>
        </div>
      )}
    </div>
  );
}