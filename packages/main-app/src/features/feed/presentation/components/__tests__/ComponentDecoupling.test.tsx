import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import LikeToggle from '../fragments/LikeToggle';
import DislikeToggle from '../fragments/DislikeToggle';
import CommentToggle from '../fragments/CommentToggle';
import ShareMenu from '../fragments/ShareMenu';
import PostStats from '../fragments/PostStats';
import ReactionGroup from '../fragments/ReactionGroup';
import InteractionActions from '../fragments/InteractionActions';
import PostInteractions from '../fragments/PostInteractions';
import { ReactionType } from '@/api/rest/models/native/reaction';

// Mock the shared components that might not be available
jest.mock('@/shared/FlexStyled', () => {
  return function MockFlexStyled({ children, className }: { children: React.ReactNode; className?: string }) {
    return <div className={className}>{children}</div>;
  };
});

jest.mock('@/shared/Clickable', () => {
  return function MockClickable({ children, handleClick }: { children: React.ReactNode; handleClick: () => void }) {
    return <div onClick={handleClick}>{children}</div>;
  };
});

jest.mock('@/shared/ListMenu', () => {
  return function MockListMenu({ children, menuIcon }: { children: React.ReactNode; menuIcon: React.ReactNode }) {
    return <div>{menuIcon}{children}</div>;
  };
});

describe('Component Decoupling Tests', () => {
  const mockReaction = {
    userId: 'user1',
    contentId: 'post1',
    reactionType: ReactionType.LIKE,
    contentType: 'post'
  };

  const mockPost = {
    id: 'post1',
    likeCount: 5,
    dislikeCount: 2,
    userReaction: mockReaction
  };

  describe('LikeToggle', () => {
    it('should render filled icon when user has liked', () => {
      const handleLike = jest.fn();
      render(<LikeToggle userReaction={mockReaction} handleLike={handleLike} />);
      
      const button = screen.getByRole('button', { name: /remove like/i });
      expect(button).toBeInTheDocument();
      
      fireEvent.click(button);
      expect(handleLike).toHaveBeenCalled();
    });

    it('should render outlined icon when user has not liked', () => {
      const handleLike = jest.fn();
      render(<LikeToggle userReaction={null} handleLike={handleLike} />);
      
      const button = screen.getByRole('button', { name: /like this post/i });
      expect(button).toBeInTheDocument();
      
      fireEvent.click(button);
      expect(handleLike).toHaveBeenCalled();
    });
  });

  describe('DislikeToggle', () => {
    it('should render filled icon when user has disliked', () => {
      const handleDislike = jest.fn();
      const dislikeReaction = { ...mockReaction, reactionType: ReactionType.DISLIKE };
      render(<DislikeToggle userReaction={dislikeReaction} handleDislike={handleDislike} />);
      
      const button = screen.getByRole('button', { name: /remove dislike/i });
      expect(button).toBeInTheDocument();
      
      fireEvent.click(button);
      expect(handleDislike).toHaveBeenCalled();
    });

    it('should render outlined icon when user has not disliked', () => {
      const handleDislike = jest.fn();
      render(<DislikeToggle userReaction={null} handleDislike={handleDislike} />);
      
      const button = screen.getByRole('button', { name: /dislike this post/i });
      expect(button).toBeInTheDocument();
      
      fireEvent.click(button);
      expect(handleDislike).toHaveBeenCalled();
    });
  });

  describe('CommentToggle', () => {
    it('should render filled icon when user has commented', () => {
      const toggleForm = jest.fn();
      render(<CommentToggle hasCommented={true} toggleForm={toggleForm} commentCount={3} />);
      
      const button = screen.getByRole('button', { name: /view comments \(3\)/i });
      expect(button).toBeInTheDocument();
      
      fireEvent.click(button);
      expect(toggleForm).toHaveBeenCalled();
    });

    it('should render outlined icon when user has not commented', () => {
      const toggleForm = jest.fn();
      render(<CommentToggle hasCommented={false} toggleForm={toggleForm} commentCount={5} />);
      
      const button = screen.getByRole('button', { name: /add comment \(5\)/i });
      expect(button).toBeInTheDocument();
      
      fireEvent.click(button);
      expect(toggleForm).toHaveBeenCalled();
    });
  });

  describe('PostStats', () => {
    it('should display formatted statistics', () => {
      render(<PostStats post={mockPost} commentCount={10} />);
      
      expect(screen.getByText('5 likes')).toBeInTheDocument();
      expect(screen.getByText('2 dislikes')).toBeInTheDocument();
      expect(screen.getByText('10 comments')).toBeInTheDocument();
    });

    it('should use custom format function', () => {
      const customFormat = (count: number) => `${count}k`;
      render(<PostStats post={mockPost} commentCount={1000} formatCount={customFormat} />);
      
      expect(screen.getByText('5k likes')).toBeInTheDocument();
      expect(screen.getByText('2k dislikes')).toBeInTheDocument();
      expect(screen.getByText('1000k comments')).toBeInTheDocument();
    });
  });

  describe('ReactionGroup', () => {
    it('should render both like and dislike toggles', () => {
      const handleLike = jest.fn();
      const handleDislike = jest.fn();
      
      render(
        <ReactionGroup 
          userReaction={mockReaction} 
          handleLike={handleLike} 
          handleDislike={handleDislike}
        />
      );
      
      expect(screen.getByRole('button', { name: /remove like/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /dislike this post/i })).toBeInTheDocument();
    });
  });

  describe('InteractionActions', () => {
    it('should render comment toggle and share menu', () => {
      const toggleCommentForm = jest.fn();
      const toggleShareForm = jest.fn();
      const toggleRepostForm = jest.fn();
      
      render(
        <InteractionActions 
          hasCommented={false}
          toggleCommentForm={toggleCommentForm}
          toggleShareForm={toggleShareForm}
          toggleRepostForm={toggleRepostForm}
        />
      );
      
      expect(screen.getByRole('button', { name: /add comment/i })).toBeInTheDocument();
      expect(screen.getByText(/share/i)).toBeInTheDocument();
    });
  });

  describe('PostInteractions', () => {
    it('should render all interaction components', () => {
      const handleLike = jest.fn();
      const handleDislike = jest.fn();
      const toggleShareForm = jest.fn();
      const toggleCommentForm = jest.fn();
      const toggleRepostForm = jest.fn();
      
      render(
        <PostInteractions
          post={mockPost}
          commentCount={10}
          hasCommented={false}
          handleLike={handleLike}
          handleDislike={handleDislike}
          toggleShareForm={toggleShareForm}
          toggleCommentForm={toggleCommentForm}
          toggleRepostForm={toggleRepostForm}
        />
      );
      
      // Check that all components are rendered
      expect(screen.getByRole('button', { name: /remove like/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /dislike this post/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /add comment/i })).toBeInTheDocument();
      expect(screen.getByText('5 likes')).toBeInTheDocument();
      expect(screen.getByText('2 dislikes')).toBeInTheDocument();
      expect(screen.getByText('10 comments')).toBeInTheDocument();
    });

    it('should pass layout and className props correctly', () => {
      const handleLike = jest.fn();
      const handleDislike = jest.fn();
      const toggleShareForm = jest.fn();
      const toggleCommentForm = jest.fn();
      const toggleRepostForm = jest.fn();
      
      render(
        <PostInteractions
          post={mockPost}
          commentCount={10}
          hasCommented={false}
          handleLike={handleLike}
          handleDislike={handleDislike}
          toggleShareForm={toggleShareForm}
          toggleCommentForm={toggleCommentForm}
          toggleRepostForm={toggleRepostForm}
          layout="stacked"
          className="custom-class"
        />
      );
      
      const container = screen.getByText('5 likes').closest('.custom-class');
      expect(container).toBeInTheDocument();
    });
  });
});
