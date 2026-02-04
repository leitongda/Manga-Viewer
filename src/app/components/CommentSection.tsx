'use client';

import { useState, useEffect } from 'react';

interface Comment {
  id: string;
  author: string;
  content: string;
  rating: number;
  createdAt: Date;
  likes: number;
  replies?: Comment[];
}

interface CommentSectionProps {
  seriesId: string;
}

export default function CommentSection({ seriesId }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [authorName, setAuthorName] = useState('');
  const [showCommentForm, setShowCommentForm] = useState(false);

  // 从localStorage加载评论
  useEffect(() => {
    const storedComments = localStorage.getItem(`comments-${seriesId}`);
    if (storedComments) {
      const parsed = JSON.parse(storedComments);
      setComments(parsed.map((c: any) => ({
        ...c,
        createdAt: new Date(c.createdAt)
      })));
    } else {
      // 添加一些示例评论
      const sampleComments: Comment[] = [
        {
          id: '1',
          author: '漫画爱好者',
          content: '这部漫画太精彩了！剧情引人入胜，画风也很棒。',
          rating: 5,
          createdAt: new Date(Date.now() - 86400000),
          likes: 12
        },
        {
          id: '2',
          author: '路人甲',
          content: '故事情节不错，但是更新太慢了，希望作者能加快更新速度。',
          rating: 4,
          createdAt: new Date(Date.now() - 172800000),
          likes: 8
        },
        {
          id: '3',
          author: '二次元粉丝',
          content: '画风很符合我的审美，人物塑造也很立体，推荐大家看看！',
          rating: 5,
          createdAt: new Date(Date.now() - 259200000),
          likes: 15
        }
      ];
      setComments(sampleComments);
    }
  }, [seriesId]);

  // 保存评论到localStorage
  const saveComments = (updatedComments: Comment[]) => {
    localStorage.setItem(`comments-${seriesId}`, JSON.stringify(updatedComments));
    setComments(updatedComments);
  };

  // 提交新评论
  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim() && authorName.trim()) {
      const comment: Comment = {
        id: Date.now().toString(),
        author: authorName,
        content: newComment,
        rating: newRating,
        createdAt: new Date(),
        likes: 0
      };
      saveComments([comment, ...comments]);
      setNewComment('');
      setAuthorName('');
      setNewRating(5);
      setShowCommentForm(false);
    }
  };

  // 点赞
  const handleLike = (commentId: string) => {
    const updatedComments = comments.map(comment => {
      if (comment.id === commentId) {
        return { ...comment, likes: comment.likes + 1 };
      }
      return comment;
    });
    saveComments(updatedComments);
  };

  // 计算平均评分
  const averageRating = comments.length > 0
    ? (comments.reduce((sum, c) => sum + c.rating, 0) / comments.length).toFixed(1)
    : '0.0';

  // 评分分布
  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: comments.filter(c => c.rating === rating).length,
    percentage: comments.length > 0 
      ? (comments.filter(c => c.rating === rating).length / comments.length) * 100
      : 0
  }));

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        评论区
      </h2>

      {/* 评分统计 */}
      <div className="mb-8 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <div className="flex items-start gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-gray-900 dark:text-white">
              {averageRating}
            </div>
            <div className="flex justify-center my-2">
              {[1, 2, 3, 4, 5].map(star => (
                <span
                  key={star}
                  className={`text-2xl ${
                    star <= Math.round(parseFloat(averageRating))
                      ? 'text-yellow-400'
                      : 'text-gray-300 dark:text-gray-600'
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {comments.length} 条评价
            </div>
          </div>

          <div className="flex-1">
            {ratingDistribution.map(({ rating, count, percentage }) => (
              <div key={rating} className="flex items-center gap-2 mb-1">
                <span className="text-sm text-gray-600 dark:text-gray-400 w-8">
                  {rating}★
                </span>
                <div className="flex-1 h-4 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-400 transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400 w-8 text-right">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 写评论按钮 */}
      {!showCommentForm && (
        <button
          onClick={() => setShowCommentForm(true)}
          className="mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          写评论
        </button>
      )}

      {/* 评论表单 */}
      {showCommentForm && (
        <form onSubmit={handleSubmitComment} className="mb-8 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <div className="mb-4">
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="您的昵称"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              评分
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setNewRating(star)}
                  className={`text-3xl transition-colors ${
                    star <= newRating
                      ? 'text-yellow-400'
                      : 'text-gray-300 dark:text-gray-600'
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="分享您的阅读感受..."
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              发表评论
            </button>
            <button
              type="button"
              onClick={() => {
                setShowCommentForm(false);
                setNewComment('');
                setAuthorName('');
                setNewRating(5);
              }}
              className="px-4 py-2 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors"
            >
              取消
            </button>
          </div>
        </form>
      )}

      {/* 评论列表 */}
      <div className="space-y-4">
        {comments.map(comment => (
          <div key={comment.id} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="font-medium text-gray-900 dark:text-white">
                  {comment.author}
                </span>
                <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
                  {new Date(comment.createdAt).toLocaleDateString('zh-CN')}
                </span>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map(star => (
                  <span
                    key={star}
                    className={`text-sm ${
                      star <= comment.rating
                        ? 'text-yellow-400'
                        : 'text-gray-300 dark:text-gray-600'
                    }`}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>
            
            <p className="text-gray-700 dark:text-gray-300 mb-3">
              {comment.content}
            </p>
            
            <button
              onClick={() => handleLike(comment.id)}
              className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
              </svg>
              {comment.likes > 0 && <span>{comment.likes}</span>}
              <span>赞</span>
            </button>
          </div>
        ))}
      </div>

      {comments.length === 0 && !showCommentForm && (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          还没有评论，快来发表第一条评论吧！
        </div>
      )}
    </div>
  );
}
