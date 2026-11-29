import { useState } from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import Carousel from './Carousel';
import Pager from './Pager';

// NumberFlow is a custom element with a shadow root; jsdom can't read its digits.
vi.mock('@number-flow/react', () => ({
  default: ({ value }) => <span data-testid="number-flow">{value}</span>,
}));

const ITEMS = ['Alpha', 'Beta', 'Gamma'];

function Harness({ items = ITEMS, start = 0, onChange, renderItem = (item) => <h3>{item}</h3> }) {
  const [index, setIndex] = useState(start);
  return (
    <Carousel
      label="Things"
      items={items}
      index={index}
      onIndexChange={(i) => {
        onChange?.(i);
        setIndex(i);
      }}
      getKey={(item) => item}
      renderItem={renderItem}
    />
  );
}

const current = () => screen.getByRole('heading', { level: 3 }).textContent;

test('shows one item and the pager label', () => {
  render(<Harness />);
  expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(1);
  expect(current()).toBe('Alpha');
  expect(screen.getByLabelText('1 of 3')).toBeInTheDocument();
});

test('Next and Previous loop at the ends', () => {
  render(<Harness />);
  fireEvent.click(screen.getByRole('button', { name: 'Previous' }));
  expect(screen.getByLabelText('3 of 3')).toBeInTheDocument();
  expect(current()).toBe('Gamma');
  fireEvent.click(screen.getByRole('button', { name: 'Next' }));
  expect(screen.getByLabelText('1 of 3')).toBeInTheDocument();
  expect(current()).toBe('Alpha');
});

test('ArrowLeft and ArrowRight move when the carousel has focus', () => {
  render(<Harness />);
  const region = screen.getByRole('region', { name: 'Things' });
  region.focus();
  expect(region).toHaveFocus();
  fireEvent.keyDown(region, { key: 'ArrowRight' });
  expect(screen.getByLabelText('2 of 3')).toBeInTheDocument();
  fireEvent.keyDown(region, { key: 'ArrowLeft' });
  fireEvent.keyDown(region, { key: 'ArrowLeft' });
  expect(screen.getByLabelText('3 of 3')).toBeInTheDocument();
});

test('arrow keys pressed inside a tile keep focus on the carousel', () => {
  render(
    <Harness
      renderItem={(item) => (
        <div>
          <h3>{item}</h3>
          <button type="button">{`Open ${item}`}</button>
        </div>
      )}
    />,
  );
  const open = screen.getByRole('button', { name: 'Open Alpha' });
  open.focus();
  fireEvent.keyDown(open, { key: 'ArrowRight' });
  expect(screen.getByLabelText('2 of 3')).toBeInTheDocument();
  expect(screen.getByRole('region', { name: 'Things' })).toHaveFocus();
});

test('a left swipe advances, a right swipe goes back', () => {
  const onChange = vi.fn();
  render(<Harness onChange={onChange} />);
  const region = screen.getByRole('region', { name: 'Things' });
  const swipe = (from, to) => {
    fireEvent.touchStart(region, { touches: [{ clientX: from, clientY: 100 }] });
    fireEvent.touchMove(region, { touches: [{ clientX: (from + to) / 2, clientY: 100 }] });
    fireEvent.touchMove(region, { touches: [{ clientX: to, clientY: 100 }] });
    fireEvent.touchEnd(region, { touches: [] });
  };
  swipe(300, 100);
  expect(onChange).toHaveBeenLastCalledWith(1);
  swipe(100, 300);
  expect(onChange).toHaveBeenLastCalledWith(0);
});

test('a single item does not move', () => {
  const onChange = vi.fn();
  render(<Harness items={['Only']} onChange={onChange} />);
  fireEvent.click(screen.getByRole('button', { name: 'Next' }));
  expect(onChange).not.toHaveBeenCalled();
  expect(screen.getByLabelText('1 of 1')).toBeInTheDocument();
});

test('Pager renders NumberFlow for the current number, then / total', () => {
  const onPrev = vi.fn();
  const onNext = vi.fn();
  render(<Pager index={4} total={7} onPrev={onPrev} onNext={onNext} />);
  const label = screen.getByLabelText('5 of 7');
  expect(screen.getByTestId('number-flow')).toHaveTextContent('5');
  expect(label).toHaveTextContent('5 of 75/ 7');
  expect(within(label).getByText('5 of 7')).toHaveClass('sr-only');
  fireEvent.click(screen.getByRole('button', { name: 'Previous' }));
  fireEvent.click(screen.getByRole('button', { name: 'Next' }));
  expect(onPrev).toHaveBeenCalledTimes(1);
  expect(onNext).toHaveBeenCalledTimes(1);
});
