import { BasePresenter } from '@/core/BasePresenter';
import { pollService } from '@/services/hook/feed/pollService';
import { isDateExpired } from '@/utils/dateUtils';

export class PollPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this._handleVote = null;
    this._data = null;
    this._error = null;
    this.state = {
      pollData: null,
      isLoading: true,
    };
  }

  onInit(props) {
    try {
      if (!props.pollData) throw new Error('pollData is undefined');
      const data = pollService(props.pollData, props.postId);
      this._handleVote = data.handleVote;
      this._data = data;

      const isPollDateExpired = props.pollData.dueDate === null ? true : isDateExpired(props.pollData.dueDate);

      this.setState({ pollData: props.pollData, isLoading: false, isPollDateExpired, parsedVoteCounts: data.parsedVoteCounts });
    } catch (error) {
      this.setState({ pollData: null, isLoading: false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setLoading(nextState.isLoading);
    this.view.setError(nextState.error);
    if (!nextState.isLoading && !nextState.error) {
      this.view.setPollData(nextState.pollData, nextState.isPollDateExpired, this._data);
    }
  }

  onVote(event, option) {
    if (this._handleVote) {
      this._handleVote(event, option);
    }
  }
}

export default PollPresenter;
