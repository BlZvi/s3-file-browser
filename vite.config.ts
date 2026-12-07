import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
	// Load .env / .env.local / .env.<mode> into process.env so the
	// SvelteKit server runtime can read S3_* etc. via process.env.*.
	// Vite normally only exposes VITE_-prefixed vars to client code;
	// here we explicitly forward everything to the Node process.
	const env = loadEnv(mode, process.cwd(), '');
	for (const [key, value] of Object.entries(env)) {
		if (process.env[key] === undefined) {
			process.env[key] = value;
		}
	}

	return {
		plugins: [tailwindcss(), sveltekit()]
	};
});
