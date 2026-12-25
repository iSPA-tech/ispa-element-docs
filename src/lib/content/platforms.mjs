// The platforms of iSPA Element, in the order the site shows them. The keys are those of src/generated/platforms.json.
export const platforms = {
  vue: { label: 'Vue', href: '/getting-started/vue' },
  blade: { label: 'Blade + Alpine', href: '/getting-started/blade' },
  react: { label: 'React', href: '/getting-started/react' },
  html: { label: 'HTML', href: '/getting-started/html' },
  astro: { label: 'Astro', href: '/getting-started/astro' },
  svelte: { label: 'Svelte', href: '/getting-started/svelte' },
  mendix: { label: 'Mendix', href: '/getting-started/mendix' },
}

/** Only these have example sources. A Mendix widget is set up in Studio Pro. */
export const examplePlatforms = ['vue', 'blade', 'react', 'html', 'astro', 'svelte']
