'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Star, ThumbsUp, MessageSquare, Filter, SortAsc } from 'lucide-react'
import { Review, ReviewStats, CreateReviewRequest } from '@/types/reviews'
import { api } from '@/lib/api'
import { useAuth } from '@/contexts/AuthContext'
import toast from 'react-hot-toast'

interface ProductReviewsProps {
  productId: string
  productName: string
}

export default function ProductReviews({ productId, productName }: ProductReviewsProps) {
  const { user } = useAuth()
  const [reviews, setReviews] = useState<Review[]>([])
  const [stats, setStats] = useState<ReviewStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [sortBy, setSortBy] = useState('createdAt')
  const [sortOrder, setSortOrder] = useState('desc')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  // Review form state
  const [reviewForm, setReviewForm] = useState<CreateReviewRequest>({
    productId,
    rating: 5,
    title: '',
    comment: ''
  })

  useEffect(() => {
    fetchReviews()
  }, [productId, sortBy, sortOrder, currentPage])

  const fetchReviews = async () => {
    try {
      setLoading(true)
      const response = await api.get(`/reviews/product/${productId}?page=${currentPage}&sortBy=${sortBy}&sortOrder=${sortOrder}`)
      const data = response.data.data
      
      setReviews(data.reviews)
      setStats(data.stats)
      setTotalPages(data.pagination.totalPages)
    } catch (error) {
      console.error('Error fetching reviews:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!user) {
      toast.error('Please login to submit a review')
      return
    }

    try {
      await api.post('/reviews', reviewForm)
      toast.success('Review submitted successfully!')
      setShowReviewForm(false)
      setReviewForm({
        productId,
        rating: 5,
        title: '',
        comment: ''
      })
      fetchReviews() // Refresh reviews
    } catch (error: any) {
      console.error('Error submitting review:', error)
      toast.error(error.response?.data?.error || 'Failed to submit review')
    }
  }

  const handleMarkHelpful = async (reviewId: string) => {
    try {
      await api.post(`/reviews/${reviewId}/helpful`)
      fetchReviews() // Refresh reviews
    } catch (error) {
      console.error('Error marking review as helpful:', error)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const renderStars = (rating: number, size: number = 16) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={size}
            className={`${
              i < rating
                ? 'text-yellow-400 fill-current'
                : 'text-secondary-300'
            }`}
          />
        ))}
      </div>
    )
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-secondary-200 rounded w-1/3 mb-4"></div>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-10 h-10 bg-secondary-200 rounded-full"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-secondary-200 rounded w-32"></div>
                    <div className="h-3 bg-secondary-200 rounded w-20"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-4 bg-secondary-200 rounded w-3/4"></div>
                  <div className="h-4 bg-secondary-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Reviews Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-secondary-900">
          Customer Reviews
        </h3>
        {user && (
          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="btn btn-primary"
          >
            <MessageSquare size={16} className="mr-2" />
            Write a Review
          </button>
        )}
      </div>

      {/* Review Stats */}
      {stats && (
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Overall Rating */}
            <div>
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-4xl font-bold text-secondary-900">
                  {stats.averageRating}
                </div>
                <div>
                  {renderStars(Math.floor(stats.averageRating), 24)}
                  <p className="text-secondary-600 mt-1">
                    Based on {stats.totalReviews} reviews
                  </p>
                </div>
              </div>
            </div>

            {/* Rating Distribution */}
            <div>
              <h4 className="font-semibold text-secondary-900 mb-3">Rating Breakdown</h4>
              <div className="space-y-2">
                {[5, 4, 3, 2, 1].map((rating) => {
                  const count = stats.ratingDistribution[rating as keyof typeof stats.ratingDistribution]
                  const percentage = stats.totalReviews > 0 ? (count / stats.totalReviews) * 100 : 0
                  
                  return (
                    <div key={rating} className="flex items-center space-x-3">
                      <span className="text-sm font-medium text-secondary-600 w-4">
                        {rating}
                      </span>
                      <Star size={16} className="text-yellow-400 fill-current" />
                      <div className="flex-1 bg-secondary-200 rounded-full h-2">
                        <div
                          className="bg-yellow-400 h-2 rounded-full"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-secondary-600 w-8">
                        {count}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Review Form */}
      {showReviewForm && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-lg shadow-sm"
        >
          <h4 className="text-lg font-semibold text-secondary-900 mb-4">
            Write a Review for {productName}
          </h4>
          
          <form onSubmit={handleSubmitReview} className="space-y-4">
            {/* Rating */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Rating *
              </label>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    onClick={() => setReviewForm(prev => ({ ...prev, rating }))}
                    className="focus:outline-none"
                  >
                    <Star
                      size={32}
                      className={`${
                        rating <= reviewForm.rating
                          ? 'text-yellow-400 fill-current'
                          : 'text-secondary-300'
                      } hover:text-yellow-400 transition-colors`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Review Title *
              </label>
              <input
                type="text"
                value={reviewForm.title}
                onChange={(e) => setReviewForm(prev => ({ ...prev, title: e.target.value }))}
                className="input w-full"
                placeholder="Summarize your review"
                required
              />
            </div>

            {/* Comment */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Your Review *
              </label>
              <textarea
                value={reviewForm.comment}
                onChange={(e) => setReviewForm(prev => ({ ...prev, comment: e.target.value }))}
                className="input w-full h-32 resize-none"
                placeholder="Tell others about your experience with this product"
                required
              />
            </div>

            <div className="flex space-x-4">
              <button type="submit" className="btn btn-primary">
                Submit Review
              </button>
              <button
                type="button"
                onClick={() => setShowReviewForm(false)}
                className="btn btn-outline"
              >
                Cancel
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Sort Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <select
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [newSortBy, newSortOrder] = e.target.value.split('-')
              setSortBy(newSortBy)
              setSortOrder(newSortOrder)
            }}
            className="input py-2 text-sm"
          >
            <option value="createdAt-desc">Newest First</option>
            <option value="createdAt-asc">Oldest First</option>
            <option value="rating-desc">Highest Rated</option>
            <option value="rating-asc">Lowest Rated</option>
            <option value="helpful-desc">Most Helpful</option>
          </select>
        </div>
        
        <p className="text-sm text-secondary-600">
          Showing {reviews.length} of {stats?.totalReviews || 0} reviews
        </p>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.length > 0 ? (
          reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-lg shadow-sm"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 font-semibold">
                      {review.userName.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-semibold text-secondary-900">
                        {review.userName}
                      </h4>
                      {review.isVerified && (
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          Verified Purchase
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      {renderStars(review.rating)}
                      <span className="text-sm text-secondary-600">
                        {formatDate(review.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h5 className="font-semibold text-secondary-900">
                  {review.title}
                </h5>
                <p className="text-secondary-700 leading-relaxed">
                  {review.comment}
                </p>
              </div>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-secondary-200">
                <button
                  onClick={() => handleMarkHelpful(review.id)}
                  className="flex items-center space-x-2 text-secondary-600 hover:text-primary-600 transition-colors"
                >
                  <ThumbsUp size={16} />
                  <span>Helpful ({review.helpful})</span>
                </button>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-12">
            <MessageSquare size={48} className="mx-auto text-secondary-400 mb-4" />
            <h3 className="text-lg font-semibold text-secondary-900 mb-2">
              No reviews yet
            </h3>
            <p className="text-secondary-600">
              Be the first to review this product!
            </p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center space-x-2">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-2 rounded ${
                currentPage === i + 1
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-secondary-600 hover:bg-secondary-100'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
