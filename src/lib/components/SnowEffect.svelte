<script>
	import { onMount, onDestroy, tick } from 'svelte';
	import { browser } from '$app/environment';

	/** @type {HTMLCanvasElement | undefined} */
	let canvas;
	let isDecember = false;
	/** @type {number | null} */
	let animationFrameId = null;
	/** @type {(() => void) | null} */
	let resizeHandler = null;

	onMount(async () => {
		if (!browser) return;

		if (new Date().getMonth() !== 11) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		isDecember = true;
		await tick();

		const ctx = canvas?.getContext('2d');
		if (!ctx) return;

		let width = 0;
		let height = 0;
		/** @type {Array<{x: number, y: number, radius: number, speedY: number, speedX: number, opacity: number, swayOffset: number}>} */
		let flakes = [];

		const createFlakes = () => {
			const count = width < 768 ? 45 : 85;
			flakes = Array.from({ length: count }, () => ({
				x: Math.random() * width,
				y: Math.random() * height,
				radius: Math.random() * 2.5 + 1.2,
				speedY: Math.random() * 1.1 + 0.5,
				speedX: Math.random() * 0.6 - 0.3,
				opacity: Math.random() * 0.5 + 0.35,
				swayOffset: Math.random() * Math.PI * 2
			}));
		};

		resizeHandler = () => {
			if (!canvas) return;
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			width = window.innerWidth;
			height = window.innerHeight;
			canvas.width = width * dpr;
			canvas.height = height * dpr;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			if (flakes.length === 0) {
				createFlakes();
			}
		};

		resizeHandler();
		window.addEventListener('resize', resizeHandler);

		let frame = 0;
		const render = () => {
			frame += 0.015;
			ctx.clearRect(0, 0, width, height);

			for (const flake of flakes) {
				flake.y += flake.speedY;
				flake.x += flake.speedX + Math.sin(frame + flake.swayOffset) * 0.35;

				if (flake.y > height + 6) {
					flake.y = -6;
					flake.x = Math.random() * width;
				}
				if (flake.x > width + 6) {
					flake.x = -6;
				} else if (flake.x < -6) {
					flake.x = width + 6;
				}

				ctx.beginPath();
				ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
				ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
				ctx.shadowColor = 'rgba(148, 163, 184, 0.35)';
				ctx.shadowBlur = 3;
				ctx.fill();
			}

			animationFrameId = requestAnimationFrame(render);
		};

		animationFrameId = requestAnimationFrame(render);
	});

	onDestroy(() => {
		if (animationFrameId !== null) {
			cancelAnimationFrame(animationFrameId);
		}
		if (browser && resizeHandler) {
			window.removeEventListener('resize', resizeHandler);
		}
	});
</script>

{#if isDecember}
	<canvas
		bind:this={canvas}
		aria-hidden="true"
		class="fixed inset-0 w-screen h-screen pointer-events-none z-50"
	></canvas>
{/if}
