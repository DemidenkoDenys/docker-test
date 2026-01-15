import { LogState } from '../enums/log.enums';

export const log = (message: string, state = LogState.Info, lineBreakBoth = false) => {
  try {
    const breakLine = lineBreakBoth ? '\n' : '';
    console.log(state, '\n' + message + breakLine, LogState.Reset);
  } catch (e) {
    console.log(e);
  }
};
