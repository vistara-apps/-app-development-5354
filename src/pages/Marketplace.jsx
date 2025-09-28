import React, { useState } from 'react';
import { Search, Filter, DollarSign, Download, Heart, Eye } from 'lucide-react';
import ClipCard from '../components/ClipCard';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function Marketplace() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [paymentPending, setPaymentPending] = useState(null);
  
  const { createSession, isConnected } = usePaymentContext();

  const mockListings = [
    {
      id: 1,
      title: "Epic Boss Fight Moment",
      streamerUsername: "progamer123",
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      thumbnailURL: null,
      startTime: 120,
      endTime: 200,
      isLicensed: true,
      isInsured: true,
      category: "Gaming",
      views: 15420,
      revenue: 234.50,
      price: 0.05,
      downloads: 89,
      likes: 156
    },
    {
      id: 2,
      title: "Hilarious Stream Fail",
      streamerUsername: "funnyguy99",
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      thumbnailURL: null,
      startTime: 60,
      endTime: 90,
      isLicensed: true,
      isInsured: false,
      category: "Entertainment",
      views: 8230,
      revenue: 123.75,
      price: 0.02,
      downloads: 156,
      likes: 289
    },
    {
      id: 3,
      title: "Pro Strategy Breakdown",
      streamerUsername: "esportspro",
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      thumbnailURL: null,
      startTime: 300,
      endTime: 480,
      isLicensed: true,
      isInsured: true,
      category: "Education",
      views: 12100,
      revenue: 187.25,
      price: 0.08,
      downloads: 67,
      likes: 203
    }
  ];

  const categories = [
    'all', 'Gaming', 'Entertainment', 'Education', 'Music', 'Sports'
  ];

  const handlePurchaseLicense = async (clip) => {
    if (!isConnected) {
      alert('Please connect your wallet to purchase');
      return;
    }

    setPaymentPending(clip.id);
    try {
      await createSession(`$${clip.price.toFixed(3)}`);
      alert(`License purchased for "${clip.title}"!`);
    } catch (error) {
      console.error('Purchase failed:', error);
      alert('Purchase failed. Please try again.');
    } finally {
      setPaymentPending(null);
    }
  };

  const handleClipAction = (action, clip) => {
    switch (action) {
      case 'license':
        handlePurchaseLicense(clip);
        break;
      case 'download':
        if (clip.price > 0) {
          alert('Purchase license first to download');
        } else {
          console.log('Downloading free clip:', clip.id);
        }
        break;
      case 'share':
        console.log('Sharing clip:', clip.id);
        break;
      default:
        console.log(`${action} action for clip:`, clip.id);
    }
  };

  const filteredListings = mockListings.filter(clip => {
    const matchesSearch = clip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         clip.streamerUsername.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || clip.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedListings = [...filteredListings].sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return new Date(b.createdAt) - new Date(a.createdAt);
      case 'popular':
        return b.views - a.views;
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      default:
        return 0;
    }
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-display text-text-primary mb-2">Clip Marketplace</h1>
        <p className="text-text-secondary">
          Discover and license premium gaming clips from top streamers
        </p>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search clips, streamers, or categories..."
              className="w-full pl-10 pr-4 py-3 bg-muted border border-muted rounded-md text-text-primary placeholder-text-muted focus:border-accent focus:outline-none"
            />
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-3 bg-muted border border-muted rounded-md text-text-primary focus:border-accent focus:outline-none"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 bg-muted border border-muted rounded-md text-text-primary focus:border-accent focus:outline-none"
          >
            <option value="recent">Most Recent</option>
            <option value="popular">Most Popular</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Marketplace Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card text-center">
          <DollarSign className="w-8 h-8 text-accent mx-auto mb-2" />
          <p className="text-2xl font-bold text-text-primary">1,247</p>
          <p className="text-sm text-text-secondary">Total Listings</p>
        </div>
        <div className="card text-center">
          <Download className="w-8 h-8 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-text-primary">5,893</p>
          <p className="text-sm text-text-secondary">Licenses Sold</p>
        </div>
        <div className="card text-center">
          <Eye className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-text-primary">2.1M</p>
          <p className="text-sm text-text-secondary">Total Views</p>
        </div>
        <div className="card text-center">
          <Heart className="w-8 h-8 text-red-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-text-primary">18.5K</p>
          <p className="text-sm text-text-secondary">Favorites</p>
        </div>
      </div>

      {/* Featured Clips */}
      <div>
        <h2 className="text-heading text-text-primary mb-6">Featured Clips</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedListings.map((clip) => (
            <div key={clip.id} className="space-y-4">
              <ClipCard clip={clip} onAction={handleClipAction} />
              
              {/* Marketplace-specific info */}
              <div className="bg-surface/50 rounded-md p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">License Price</span>
                  <span className="text-lg font-bold text-accent">
                    {clip.price > 0 ? `$${clip.price.toFixed(3)} ETH` : 'Free'}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Download className="w-4 h-4 text-text-muted" />
                    <span className="text-text-secondary">{clip.downloads} downloads</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-text-muted" />
                    <span className="text-text-secondary">{clip.likes} likes</span>
                  </div>
                </div>

                {clip.price > 0 && (
                  <button 
                    onClick={() => handlePurchaseLicense(clip)}
                    disabled={paymentPending === clip.id || !isConnected}
                    className="w-full btn-primary flex items-center justify-center gap-2 text-sm"
                  >
                    <DollarSign className="w-4 h-4" />
                    {paymentPending === clip.id ? 'Processing...' : 'Purchase License'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {sortedListings.length === 0 && (
        <div className="text-center py-12">
          <Filter className="w-16 h-16 text-text-muted mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text-primary mb-2">No clips found</h3>
          <p className="text-text-secondary">
            Try adjusting your search terms or filters to find more clips.
          </p>
        </div>
      )}
    </div>
  );
}