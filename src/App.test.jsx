import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import App from './App';

async function signIn() {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByLabelText('Username'), 'demo');
  await user.type(screen.getByLabelText('Password'), 'demo');
  await user.click(screen.getByRole('button', { name: 'LOGIN' }));
  return user;
}

test('signing in shows the home page', async () => {
  await signIn();
  expect(screen.getByRole('heading', { name: 'WELCOME TO REELVIEWS!' })).toBeInTheDocument();
});

test('the navigation bar switches pages', async () => {
  const user = await signIn();
  await user.click(screen.getByRole('link', { name: 'Contact Us' }));
  expect(screen.getByRole('heading', { name: 'CONTACT US' })).toBeInTheDocument();
  expect(screen.getByLabelText('Name')).toHaveValue('demo');
});

test('a new blog post appears and the form clears', async () => {
  const user = await signIn();
  await user.click(screen.getByRole('link', { name: 'Blog' }));
  expect(screen.queryByRole('article')).not.toBeInTheDocument();

  await user.type(screen.getByLabelText('Title'), 'Dune');
  await user.type(screen.getByLabelText('Content'), 'Sand, mostly.');
  await user.click(screen.getByRole('button', { name: 'Add Post' }));

  expect(screen.getByRole('article')).toHaveTextContent('Dune');
  expect(screen.getByLabelText('Title')).toHaveValue('');
});
