import { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';

interface CounterState {
  count: number;
}

interface CounterActions {
  increment: () => void;
}

type CounterStore = CounterState & CounterActions;

const CounterContext = createContext<CounterStore | null>(null);

function counterReducer(state: CounterState, action: { type: string }): CounterState {
  switch (action.type) {
    case 'INCREMENT':
      return {
        count: state.count + 1,
      };
    default:
      return state;
  }
}

interface CounterProviderProps {
  children: ReactNode;
}

export function CounterProvider({ children }: CounterProviderProps) {
  const [state, dispatch] = useReducer(counterReducer, {
    count: 0,
  });

  const increment = () => dispatch({ type: 'INCREMENT' });

  const store: CounterStore = {
    count: state.count,
    increment
  };

  return (
    <CounterContext.Provider value={store}>
      {children}
    </CounterContext.Provider>
  );
}

export function useCounterStore(): CounterStore {
  const context = useContext(CounterContext);
  if (!context) {
    throw new Error('useCounterStore must be used within a CounterProvider');
  }
  return context;
}
