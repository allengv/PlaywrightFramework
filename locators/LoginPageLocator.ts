export class LoginPageLocator {
  static LOGIN_BUTTON = '.ico-login';
  static EMAIL_INPUT = '#Email';
  static PASSWORD_INPUT = '#Password';
  static LOGIN_SUBMIT = "[value='Log in']";
  static POLL_ANSWER = '#pollanswers-';
  static VOTE_BUTTON = '[value="Vote"]';
  static VOTE_ERROR_MESSAGE = '.poll-vote-error';

  static pollAnswer(id: number): string {
    return `#pollanswers-${id}`;
  }
}