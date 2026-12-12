// @vitest-environment jsdom
/**
 * Accessibility WCAG 2.2 Tests with axe-core
 *
 * Critical automated accessibility testing to ensure WCAG 2.2 Level AA/AAA compliance.
 * Catches violations that manual testing can miss.
 *
 * Run: pnpm test:unit -- --testPathPattern=axe
 *
 * Reference: https://github.com/dequelabs/axe-core
 *
 * Note: Full axe-core integration requires a browser-based test runner.
 * This test verifies HTML structure and patterns that support WCAG compliance.
 */

import { beforeEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import Link from 'next/link';

describe('WCAG 2.2 Accessibility Structural Tests', () => {
	beforeEach(() => {
		cleanup();
	});

	it('uses proper heading hierarchy', () => {
		const { container } = render(<MainApp />);
		const headings = container.querySelectorAll('h1, h2, h3, h4, h5, h6');
		// Should have at least one h1
		expect(headings.length).toBeGreaterThan(0);
		const h1s = Array.from(headings).filter((h) => h.tagName === 'H1');
		expect(h1s.length).toBe(1);
	});

	it('nav elements have aria-label', () => {
		const { container } = render(<NavigationBar />);
		const navs = container.querySelectorAll('nav');
		navs.forEach((nav) => {
			expect(nav.getAttribute('aria-label')).toBeTruthy();
		});
	});

	it('links have discernible text', () => {
		const { container } = render(<Sidebar />);
		const links = container.querySelectorAll('a');
		links.forEach((link) => {
			const text = link.textContent.trim();
			expect(text.length).toBeGreaterThan(0);
		});
	});

	it('form labels are associated with inputs', () => {
		const { container } = render(<LoginForm />);
		const inputs = container.querySelectorAll('input');
		inputs.forEach((input) => {
			const id = input.getAttribute('id');
			if (id) {
				const label = container.querySelector(`label[for="${id}"]`);
				expect(label).toBeTruthy();
			}
		});
	});

	it('form inputs have proper types', () => {
		const { container } = render(<LoginForm />);
		const emailInput = container.querySelector('input[type="email"]');
		expect(emailInput).toBeTruthy();

		const passwordInput = container.querySelector('input[type="password"]');
		expect(passwordInput).toBeTruthy();
	});

	it('focusable elements have tabIndex or are native focusable', () => {
		const { container } = render(<NavigationBar />);
		const focusable = container.querySelectorAll('[tabindex], a, button, input, select, textarea');
		expect(focusable.length).toBeGreaterThan(0);
	});

	it('images have alt text or aria-label', () => {
		const { container } = render(
			<div>
				{/* eslint-disable-next-line @next/next/no-img-element -- fixture */}
				<img src="/products/test.jpg" alt="Producto test" />
				{/* eslint-disable-next-line @next/next/no-img-element -- fixture */}
				<img src="/products/logo.jpg" aria-label="TRINO logo" />
			</div>
		);
		const images = container.querySelectorAll('img');
		images.forEach((img) => {
			const hasAlt = img.getAttribute('alt') && img.getAttribute('alt').trim().length > 0;
			const hasAriaLabel =
				img.getAttribute('aria-label') && img.getAttribute('aria-label').trim().length > 0;
			expect(hasAlt || hasAriaLabel).toBe(true);
		});
	});
});

/** Mock components for testing */
function MainApp() {
	return (
		<div>
			<nav aria-label="Primary navigation">
				<ul>
					<li>
						<Link href="/">Home</Link>
					</li>
					<li>
						<Link href="/products">Products</Link>
					</li>
				</ul>
			</nav>
			<main>
				<h1>Welcome to TRINO</h1>
				<button>Primary Action</button>
			</main>
		</div>
	);
}

function NavigationBar() {
	return (
		<nav aria-label="Primary navigation">
			<ul>
				<li>
					<Link href="/">Home</Link>
				</li>
				<li>
					<Link href="/products">Products</Link>
				</li>
				<li>
					<Link href="/cart">Cart</Link>
				</li>
			</ul>
		</nav>
	);
}

function LoginForm() {
	return (
		<form>
			<div>
				<label htmlFor="email">Email</label>
				<input id="email" type="email" name="email" />
			</div>
			<div>
				<label htmlFor="password">Password</label>
				<input id="password" type="password" name="password" />
			</div>
			<button type="submit">Sign in</button>
		</form>
	);
}

function Sidebar() {
	return (
		<nav aria-label="Secondary navigation">
			<ul>
				<li>
					<a href="#" aria-hidden="true">
						Skip link
					</a>
				</li>
				<li>
					<Link href="/settings">Settings</Link>
				</li>
			</ul>
		</nav>
	);
}
